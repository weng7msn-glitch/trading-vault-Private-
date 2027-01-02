#!/usr/bin/env python3
"""
Trading Vault JSON 驅動多母版批次 SVG 生成器
==============================================
讀取 NotebookLM 或人工編撰的 JSON 策略規格書，透過 Archetype Router
分派至對應固定幾何母版，使用 svg_chart_kit.py 數據引擎繪製 1200x640 SVG，
並強制執行幾何實據斷言與 0 碰撞檢測。

目前完整實作母版：
  - split_reversal : 左 64% 反轉主圖 ＋ 右 36% 雙反例紅卡（支援 long / short 雙向鏡像）
  - split_breakout : 左 64% 順勢突破回踩 ＋ 右 36% 雙反例紅卡（支援 long / short 雙向鏡像）
  - full_2x2_grid  : 100% 全寬 2x2 多形態圖鑑（支援 panels 或 steps 自動映射 4 格真 K 線）
預留擴充槽位（可於 ARCHETYPES 註冊）：
  - full_dual_tf   : 100% 全寬雙時框聯動對照
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import svg_chart_kit as kit

# ---------------------------------------------------------------------------
# 通用幾何驗證與碰撞檢測
# ---------------------------------------------------------------------------

def _char_width_units(ch: str) -> float:
    return 1.0 if ord(ch) > 0x2E80 else 0.56


def _estimate_text_width(text: str, font_size: float) -> float:
    return sum(_char_width_units(ch) for ch in text) * font_size


def _extract_full_text(el: ET.Element) -> str:
    return "".join(el.itertext()).strip()


def assert_svg_clean(svg_text: str, code: str = "UNKNOWN") -> None:
    """強制檢查：XML 合法性、字級下限 >= 13.5px、文字/K棒/步驟球 0 碰撞。"""
    root = ET.fromstring(svg_text)

    candle_boxes: List[Tuple[float, float, float, float]] = []
    badge_boxes: List[Tuple[float, float, float, float]] = []

    for el in root.iter():
        tag = el.tag.split("}")[-1]
        if tag == "rect":
            try:
                w = float(el.attrib.get("width", "0"))
                h = float(el.attrib.get("height", "0"))
                x = float(el.attrib.get("x", "0"))
                y = float(el.attrib.get("y", "0"))
                if 8.0 <= w <= 26.0 and h <= 240.0:
                    candle_boxes.append((x, y, x + w, y + h))
            except ValueError:
                pass
        elif tag == "line":
            try:
                x1 = float(el.attrib.get("x1", "0"))
                x2 = float(el.attrib.get("x2", "0"))
                y1 = float(el.attrib.get("y1", "0"))
                y2 = float(el.attrib.get("y2", "0"))
                if abs(x1 - x2) < 0.1 and abs(y1 - y2) > 2.0:
                    candle_boxes.append((x1 - 1.5, min(y1, y2), x1 + 1.5, max(y1, y2)))
            except ValueError:
                pass
        elif tag == "circle":
            try:
                r = float(el.attrib.get("r", "0"))
                cx = float(el.attrib.get("cx", "0"))
                cy = float(el.attrib.get("cy", "0"))
                if r >= 12.0:
                    badge_boxes.append((cx - r, cy - r, cx + r, cy + r))
            except ValueError:
                pass

    for el in root.iter():
        tag = el.tag.split("}")[-1]
        if tag != "text":
            continue
        txt = _extract_full_text(el)
        if not txt:
            continue
        fs = float(el.attrib.get("font-size", "14"))
        assert fs >= 13.5, f"[{code}] 字級 {fs}px 低於硬下限 13.5px: {txt}"

        # 跳過步驟球中央數字
        if txt in {"1", "2", "3", "4"} and el.attrib.get("text-anchor") == "middle":
            continue

        x = float(el.attrib.get("x", "0"))
        y = float(el.attrib.get("y", "0"))
        anchor = el.attrib.get("text-anchor", "start")
        tw = _estimate_text_width(txt, fs)
        if anchor == "middle":
            tx0, tx1 = x - tw / 2.0, x + tw / 2.0
        elif anchor == "end":
            tx0, tx1 = x - tw, x
        else:
            tx0, tx1 = x, x + tw
        ty0, ty1 = y - fs * 0.85, y + fs * 0.2

        pad_c = 2.5
        for bx0, by0, bx1, by1 in candle_boxes:
            if not (tx1 + pad_c < bx0 or tx0 - pad_c > bx1 or ty1 + pad_c < by0 or ty0 - pad_c > by1):
                raise AssertionError(
                    f"[{code}] 文字與 K 棒重疊: '{txt}' "
                    f"({tx0:.1f},{ty0:.1f})-({tx1:.1f},{ty1:.1f}) vs ({bx0:.1f},{by0:.1f})-({bx1:.1f},{by1:.1f})"
                )

        pad_b = 4.0
        for bx0, by0, bx1, by1 in badge_boxes:
            if not (tx1 + pad_b < bx0 or tx0 - pad_b > bx1 or ty1 + pad_b < by0 or ty0 - pad_b > by1):
                raise AssertionError(
                    f"[{code}] 文字與步驟球重疊: '{txt}' "
                    f"({tx0:.1f},{ty0:.1f})-({tx1:.1f},{ty1:.1f}) vs badge ({bx0:.1f},{by0:.1f})-({bx1:.1f},{by1:.1f})"
                )

    for bx0, by0, bx1, by1 in badge_boxes:
        for cx0, cy0, cx1, cy1 in candle_boxes:
            if not (bx1 + 4.0 < cx0 or bx0 - 4.0 > cx1 or by1 + 4.0 < cy0 or by0 - 4.0 > cy1):
                raise AssertionError(
                    f"[{code}] 步驟球與 K 棒重疊: badge ({bx0:.1f},{by0:.1f})-({bx1:.1f},{by1:.1f}) "
                    f"vs candle ({cx0:.1f},{cy0:.1f})-({cx1:.1f},{cy1:.1f})"
                )


# ---------------------------------------------------------------------------
# 語意解析輔助函式
# ---------------------------------------------------------------------------

def _strip_ts(text: str) -> str:
    """移除括號內時間戳如 (10:33) / (15:04, 17:12)，維持圖面極簡精煉。"""
    cleaned = re.sub(r"[（(]\s*\d{1,2}:\d{2}(?:\s*,\s*\d{1,2}:\d{2})*\s*[）)]", "", text)
    return re.sub(r"\s+", " ", cleaned).strip()


def _strip_step_prefix(text: str) -> str:
    return re.sub(r"^(?:[①②③④]|\d+[.)、])\s*", "", _strip_ts(text)).strip()


def _infer_direction(spec: Dict[str, Any], mode: str = "reversal") -> str:
    explicit = str(spec.get("direction", "")).strip().lower()
    if explicit in {"long", "bull", "bullish"}:
        return "long"
    if explicit in {"short", "bear", "bearish"}:
        return "short"
    tb = str(spec.get("main_chart", {}).get("trend_before", "")).strip().lower()
    if mode == "trend":
        if any(k in tb for k in ("down", "bear", "下跌", "空頭")):
            return "short"
        return "long"
    if any(k in tb for k in ("up", "bull", "上漲", "多頭")):
        return "short"
    return "long"


def _fmt_veto_card(
    veto_cards: List[Dict[str, Any]],
    idx: int,
    default_title: str,
    default_reason: str,
) -> Tuple[str, str]:
    card = veto_cards[idx] if len(veto_cards) > idx and isinstance(veto_cards[idx], dict) else {}
    raw_t = _strip_ts(str(card.get("title", default_title)))
    title = raw_t if raw_t.startswith("×") else f"× {raw_t}"
    reason = _strip_ts(str(card.get("reason", card.get("desc", default_reason))))
    return title, reason


def _build_header_steps(spec: Dict[str, Any], default_steps: Tuple[str, str, str]) -> Tuple[str, str, str]:
    custom = spec.get("header_steps")
    if isinstance(custom, list) and len(custom) >= 3:
        return (
            f"① {_strip_step_prefix(str(custom[0]))}",
            f"② {_strip_step_prefix(str(custom[1]))}",
            f"③ {_strip_step_prefix(str(custom[2]))}",
        )
    raw = spec.get("steps")
    if isinstance(raw, list) and len(raw) >= 3:
        s1 = _strip_step_prefix(str(raw[0]))
        s2 = _strip_step_prefix(str(raw[1]))
        s3 = _strip_step_prefix(str(raw[2]))
        if len(raw) >= 4:
            s4 = _strip_step_prefix(str(raw[3]))
            return (f"① {s1}・{s2}", f"② {s3}・{s4}", default_steps[2])
        return (f"① {s1}", f"② {s2}", f"③ {s3}")
    return default_steps


def _init_builder(
    code: str, tf: str, h1: str, h2: str, h3: str, is_short: bool = False, sep: str = " → "
) -> kit.SvgChartBuilder:
    builder = kit.SvgChartBuilder(width=1200, height=640)
    if is_short:
        builder.defs_extra = '''
    <linearGradient id="tpGradDown" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="slGradUp" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#F23645" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#F23645" stop-opacity="0.05"/>
    </linearGradient>'''
    builder.add(
        f'  <text x="22.0" y="28.0" font-size="13.5" font-weight="700" font-family="ui-monospace,monospace">'
        f'<tspan fill="#64748B">{code}</tspan><tspan fill="#64748B"> · </tspan><tspan fill="{kit.COLOR_TF}">{tf}</tspan></text>'
    )
    builder.add(f'''
  <circle cx="33.0" cy="58.0" r="9" fill="{kit.COLOR_TP}"/>
  <polyline points="28.5,58.0 31.8,61.5 37.8,54.5" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="50.0" y="65.0" font-size="20.0" font-weight="800"><tspan fill="{kit.CYAN_BOS}">{h1}</tspan><tspan fill="#94A3B8">{sep}</tspan><tspan fill="{kit.GREEN_TXT}">{h2}</tspan><tspan fill="#94A3B8">{sep}</tspan><tspan fill="{kit.AMBER_TXT}">{h3}</tspan></text>''')
    return builder


def _add_rr_boxes(
    builder: kit.SvgChartBuilder,
    x0: float, x1: float,
    yt: float, ye: float, ys: float,
    lbl_tp: str, lbl_sl: str,
    is_long: bool,
) -> None:
    if is_long:
        builder.add(f'''
  <rect x="{x0:.1f}" y="{yt:.1f}" width="{x1 - x0:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="{kit.COLOR_TP}" stroke-width="1.0" stroke-opacity="0.35"/>
  <rect x="{x0:.1f}" y="{ye:.1f}" width="{x1 - x0:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="{kit.COLOR_EMA50}" stroke-width="1.0" stroke-opacity="0.35"/>
  <text x="{x0 + 12:.1f}" y="{yt + 24:.1f}" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800" text-anchor="start">{lbl_tp}</text>
  <text x="{x1 - 10:.1f}" y="{ys - 10:.1f}" fill="{kit.RED_TXT}" font-size="14.5" font-weight="800" text-anchor="end">{lbl_sl}</text>''')
    else:
        builder.add(f'''
  <rect x="{x0:.1f}" y="{ye:.1f}" width="{x1 - x0:.1f}" height="{yt - ye:.1f}" fill="url(#tpGradDown)" stroke="{kit.COLOR_TP}" stroke-width="1.0" stroke-opacity="0.35"/>
  <rect x="{x0:.1f}" y="{ys:.1f}" width="{x1 - x0:.1f}" height="{ye - ys:.1f}" fill="url(#slGradUp)" stroke="{kit.COLOR_EMA50}" stroke-width="1.0" stroke-opacity="0.35"/>
  <text x="{x0 + 12:.1f}" y="{yt - 12:.1f}" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800" text-anchor="start">{lbl_tp}</text>
  <text x="{x1 - 10:.1f}" y="{ys + 22:.1f}" fill="{kit.RED_TXT}" font-size="14.5" font-weight="800" text-anchor="end">{lbl_sl}</text>''')


def _find_key_level(levels: List[str], keywords: Tuple[str, ...], fallback: str) -> str:
    for lv in levels:
        clean = _strip_ts(str(lv))
        if any(k in clean.upper() for k in keywords):
            return clean
    return fallback


# ---------------------------------------------------------------------------
# 母版 A：split_reversal（左 64% 反轉主圖 ＋ 右 36% 雙反例紅卡，支援多/空鏡像）
# ---------------------------------------------------------------------------

def render_split_reversal(spec: Dict[str, Any]) -> str:
    code = str(spec.get("code", "REV-5M-ANY")).strip()
    mc = spec.get("main_chart", {})
    tf = str(mc.get("timeframe", "5M")).strip() or "5M"
    direction = _infer_direction(spec)
    is_long = direction == "long"

    pivot = 104.0
    def m(p: float) -> float:
        return p if is_long else (2.0 * pivot - p)

    # 1. 標準多頭 14 根實據骨架（可透過 spec["geometry"] 覆寫）
    geom = spec.get("geometry", {})
    default_closes = [
        104.6, 102.0, 104.0, 103.8, 102.2, 101.5,
        104.2, 106.4, 108.0, 108.4, 106.4, 104.5, 103.4, 104.6,
    ]
    closes_base = geom.get("closes", default_closes)
    open0_base = float(geom.get("open0", 107.0))
    overrides_base: Dict[int, Tuple[float, float, float, float]] = {
        0: (107.0, 107.4, 104.2, 104.6),
        1: (104.6, 104.8, 101.2, 102.0),
        3: (104.0, 105.6, 103.6, 103.8),
        5: (102.2, 102.8, 99.6, 101.5),
        9: (108.0, 109.2, 107.6, 108.4),
        12: (104.5, 104.7, 101.9, 103.4),
        13: (103.4, 105.0, 102.8, 104.6),
    }

    closes = [m(p) for p in closes_base]
    open0 = m(open0_base)
    overrides: Dict[int, Tuple[float, float, float, float]] = {}
    for k, (o, h, l, c) in overrides_base.items():
        if is_long:
            overrides[k] = (o, h, l, c)
        else:
            overrides[k] = (m(o), m(l), m(h), m(c))

    candles = kit.build_continuous_candles(closes, open0=open0, overrides=overrides)
    ema50 = kit.calc_ema(closes, 50, warmup_closes=[m(103.4)] * 50)

    # 幾何實據斷言
    if is_long:
        assert candles[13][3] > ema50[13], f"[{code}] 進場棒未站穩 EMA50"
        asia_lvl = candles[1][2]
        assert candles[5][2] < asia_lvl < candles[5][3], f"[{code}] 假突破掃低失敗"
        tl_fn = lambda i: 107.6 - 0.90 * i
        for i in range(6):
            o, _, _, c = candles[i]
            assert max(o, c) < tl_fn(i), f"[{code}] 下降趨勢線切穿 bar {i}"
        assert candles[6][3] > tl_fn(6), f"[{code}] bar 6 未突破趨勢線"
        neckline_lvl = candles[3][1]
        assert candles[7][3] > neckline_lvl, f"[{code}] bar 7 未 BOS 突破頸線"
        ob_lo, ob_hi = candles[5][2], candles[5][1]
        assert ob_lo <= candles[12][2] <= ob_hi, f"[{code}] 右肩未踩入 OB"
        sw_lo, sw_hi = candles[5][2], candles[9][1]
        ote_hi = sw_hi - 0.60 * (sw_hi - sw_lo)
        ote_lo = sw_hi - 0.79 * (sw_hi - sw_lo)
        assert ote_lo <= candles[12][2] <= ote_hi, f"[{code}] 右肩未踩入 OTE"
        assert candles[12][2] > candles[5][2], f"[{code}] 右肩低點不可破頭部"
        entry_p = candles[13][3]
        sl_p = float(geom.get("sl_p", 99.2))
        tp_p = float(geom.get("tp_p", 121.4))
        rr = (tp_p - entry_p) / (entry_p - sl_p)
        extra_prices = [sl_p - 0.6, tp_p + 0.8]
    else:
        assert candles[13][3] < ema50[13], f"[{code}] 進場棒未壓在 EMA50 下方"
        asia_lvl = candles[1][1]
        assert candles[5][3] < asia_lvl < candles[5][1], f"[{code}] 假突破掃高失敗"
        tl_fn = lambda i: m(107.6 - 0.90 * i)
        for i in range(6):
            o, _, _, c = candles[i]
            assert min(o, c) > tl_fn(i), f"[{code}] 上升趨勢線切穿 bar {i}"
        assert candles[6][3] < tl_fn(6), f"[{code}] bar 6 未跌破趨勢線"
        neckline_lvl = candles[3][2]
        assert candles[7][3] < neckline_lvl, f"[{code}] bar 7 未 BOS 跌破頸線"
        ob_lo, ob_hi = candles[5][2], candles[5][1]
        assert ob_lo <= candles[12][1] <= ob_hi, f"[{code}] 右肩未反彈觸及 OB"
        sw_hi, sw_lo = candles[5][1], candles[9][2]
        ote_lo = sw_lo + 0.60 * (sw_hi - sw_lo)
        ote_hi = sw_lo + 0.79 * (sw_hi - sw_lo)
        assert ote_lo <= candles[12][1] <= ote_hi, f"[{code}] 右肩未反彈進入 OTE"
        assert candles[12][1] < candles[5][1], f"[{code}] 右肩高點不可破頭部"
        entry_p = candles[13][3]
        sl_p = float(geom.get("sl_p", m(99.2)))
        tp_p = float(geom.get("tp_p", m(121.4)))
        rr = (entry_p - tp_p) / (sl_p - entry_p)
        extra_prices = [tp_p - 0.8, sl_p + 0.6]

    assert rr >= 3.0, f"[{code}] 風險報酬比不足 3.0: {rr:.2f}"

    b = kit.auto_bounds(
        x0=44.0, x1=540.0, y0=112.0, y1=572.0,
        candles=candles, extra_prices=extra_prices,
        n_bars=len(candles), pad_x=22.0, pad_top_ratio=0.05, pad_bot_ratio=0.06,
    )

    builder = kit.SvgChartBuilder(width=1200, height=640)
    if not is_long:
        builder.defs_extra = '''
    <linearGradient id="tpGradDown" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="slGradUp" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#F23645" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#F23645" stop-opacity="0.05"/>
    </linearGradient>'''

    # 標籤語意映射
    levels = [str(x) for x in mc.get("key_levels", [])]
    default_h = (
        ("① 頭肩底・雙底・趨勢線破位", "② 回調 OB・OTE・EMA50 進", "③ 外側 SL・TP ≥ 1:3R")
        if is_long
        else ("① 頭肩頂・雙頂・趨勢線跌破", "② 反彈 OB・OTE・受壓 EMA50", "③ 外側 SL・TP ≥ 1:3R")
    )
    h1, h2, h3 = _build_header_steps(spec, default_h)

    lbl_sweep = _find_key_level(levels, ("亞盤", "ASH", "ASL", "PDH", "PDL"), "左肩・亞盤低位掃低" if is_long else "左肩・亞盤高位掃高")
    if "掃" not in lbl_sweep:
        lbl_sweep = f"左肩・{lbl_sweep}{'掃低' if is_long else '掃高'}"
    lbl_ob = _find_key_level(levels, ("OB",), "5M OB 訂單塊（頭部掃低）" if is_long else "5M OB 訂單塊（頭部掃高）")
    if "訂單塊" not in lbl_ob:
        lbl_ob = f"{lbl_ob} 訂單塊（{'頭部掃低' if is_long else '頭部掃高'}）"
    lbl_ote = _find_key_level(levels, ("OTE", "60"), "OTE 60%–79%").replace("60-79%", "60%–79%")
    lbl_entry = "右肩站穩 EMA50 進" if is_long else "右肩受壓 EMA50 空"
    lbl_tp = "TP ≥ 1:3R（嚴禁縮損湊數）"
    lbl_sl = "SL 形態外側 + 點差"
    footer_note = str(spec.get("footer_note", "")).strip() or (
        f"原則：{'頭肩底／雙底' if is_long else '頭肩頂／雙頂'}／破位不限單招｜回調 OB・OTE・EMA50 進｜持倉只看 1H"
    )

    # 1. 左上角識別碼
    builder.add(
        f'  <text x="22.0" y="28.0" font-size="13.5" font-weight="700" font-family="ui-monospace,monospace">'
        f'<tspan fill="#64748B">{code}</tspan><tspan fill="#64748B"> · </tspan><tspan fill="{kit.COLOR_TF}">{tf}</tspan></text>'
    )
    # 2. 頂部主導讀
    builder.add(f'''
  <circle cx="33.0" cy="58.0" r="9" fill="{kit.COLOR_TP}"/>
  <polyline points="28.5,58.0 31.8,61.5 37.8,54.5" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="50.0" y="65.0" font-size="20.0" font-weight="800"><tspan fill="{kit.CYAN_BOS}">{h1}</tspan><tspan fill="#94A3B8"> → </tspan><tspan fill="{kit.GREEN_TXT}">{h2}</tspan><tspan fill="#94A3B8"> → </tspan><tspan fill="{kit.AMBER_TXT}">{h3}</tspan></text>''')

    # ==================== 圖層 1：區域底色 ====================
    x_ob = b.bx(5) - 9.0
    x_ob_end = b.bx(13) + 128.0
    y_ob_top, y_ob_bot = b.py(ob_hi), b.py(ob_lo)
    ob_lbl_y = (y_ob_bot + 16.0) if is_long else (y_ob_top - 7.0)
    builder.add(f'''
  <rect x="{x_ob:.1f}" y="{y_ob_top:.1f}" width="{x_ob_end - x_ob:.1f}" height="{y_ob_bot - y_ob_top:.1f}" fill="url(#obGrad)" stroke="{kit.COLOR_OB}" stroke-width="1.0" stroke-opacity="0.40"/>
  <text x="{x_ob_end - 6:.1f}" y="{ob_lbl_y:.1f}" fill="{kit.AMBER_TXT}" font-size="13.5" font-weight="800" text-anchor="end">{lbl_ob}</text>''')

    x_ote = b.bx(9)
    y_ote_top, y_ote_bot = b.py(ote_hi), b.py(ote_lo)
    ote_lbl_y = (y_ote_top - 6.0) if is_long else (y_ote_bot + 16.0)
    builder.add(f'''
  <rect x="{x_ote:.1f}" y="{y_ote_top:.1f}" width="{x_ob_end - x_ote:.1f}" height="{y_ote_bot - y_ote_top:.1f}" fill="{kit.CYAN_BOS}" fill-opacity="0.09" stroke="{kit.CYAN_BOS}" stroke-width="1.2" stroke-dasharray="5,3" stroke-opacity="0.72"/>
  <text x="{x_ob_end - 6:.1f}" y="{ote_lbl_y:.1f}" fill="{kit.CYAN_BOS}" font-size="13.5" font-weight="800" text-anchor="end">{lbl_ote}</text>''')

    x_rr0 = b.bx(13) + 12.0
    x_rr1 = 764.0
    yt, ye, ys = b.py(tp_p), b.py(entry_p), b.py(sl_p)
    if is_long:
        builder.add(f'''
  <rect x="{x_rr0:.1f}" y="{yt:.1f}" width="{x_rr1 - x_rr0:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="{kit.COLOR_TP}" stroke-width="1.0" stroke-opacity="0.35"/>
  <rect x="{x_rr0:.1f}" y="{ye:.1f}" width="{x_rr1 - x_rr0:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="{kit.COLOR_EMA50}" stroke-width="1.0" stroke-opacity="0.35"/>
  <text x="{x_rr0 + 12:.1f}" y="{yt + 24:.1f}" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800" text-anchor="start">{lbl_tp}</text>
  <text x="{x_rr1 - 10:.1f}" y="{ys - 10:.1f}" fill="{kit.RED_TXT}" font-size="14.5" font-weight="800" text-anchor="end">{lbl_sl}</text>''')
    else:
        builder.add(f'''
  <rect x="{x_rr0:.1f}" y="{ye:.1f}" width="{x_rr1 - x_rr0:.1f}" height="{yt - ye:.1f}" fill="url(#tpGradDown)" stroke="{kit.COLOR_TP}" stroke-width="1.0" stroke-opacity="0.35"/>
  <rect x="{x_rr0:.1f}" y="{ys:.1f}" width="{x_rr1 - x_rr0:.1f}" height="{ye - ys:.1f}" fill="url(#slGradUp)" stroke="{kit.COLOR_EMA50}" stroke-width="1.0" stroke-opacity="0.35"/>
  <text x="{x_rr0 + 12:.1f}" y="{yt - 12:.1f}" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800" text-anchor="start">{lbl_tp}</text>
  <text x="{x_rr1 - 10:.1f}" y="{ys + 22:.1f}" fill="{kit.RED_TXT}" font-size="14.5" font-weight="800" text-anchor="end">{lbl_sl}</text>''')

    # ==================== 圖層 2：EMA50（必在 K 棒下層） ====================
    pts_ema = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))
    ema_lbl_y = b.py(ema50[0]) + (20.0 if is_long else -10.0)
    builder.add(f'''
  <polyline points="{pts_ema}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{b.x0:.1f}" y="{ema_lbl_y:.1f}" fill="{kit.COLOR_EMA50}" font-size="14.5" font-weight="800">EMA50</text>''')

    # ==================== 圖層 3：K 棒 ====================
    builder.add_candles(
        b, candles, width=16.0,
        highlight_strokes={1: kit.COLOR_ASIA, 5: kit.CYAN_BOS, 12: kit.CYAN_BOS, 13: kit.COLOR_TP},
    )

    # ==================== 圖層 4：趨勢線、BOS、亞盤、Fib、進場箭頭、步驟球 ====================
    tl_lbl_y = b.py(tl_fn(0)) + (-12.0 if is_long else 24.0)
    builder.add(f'''
  <line x1="{b.bx(0):.1f}" y1="{b.py(tl_fn(0)):.1f}" x2="{b.bx(6):.1f}" y2="{b.py(tl_fn(6)):.1f}" stroke="{kit.PURPLE_PIVOT}" stroke-width="1.6"/>
  <text x="{b.bx(2):.1f}" y="{tl_lbl_y:.1f}" fill="{kit.PURPLE_PIVOT}" font-size="14.5" font-weight="800">{'點對點趨勢線破位' if is_long else '點對點趨勢線跌破'}</text>''')

    y_bos = b.py(neckline_lvl)
    bos_lbl_y = y_bos + (-10.0 if is_long else 22.0)
    builder.add(f'''
  <line x1="{b.bx(3):.1f}" y1="{y_bos:.1f}" x2="{b.bx(7):.1f}" y2="{y_bos:.1f}" stroke="{kit.CYAN_BOS}" stroke-width="1.4" stroke-dasharray="5,4"/>
  <circle cx="{b.bx(7):.1f}" cy="{y_bos:.1f}" r="3.0" fill="{kit.CYAN_BOS}"/>
  <text x="{b.bx(7) - 14:.1f}" y="{bos_lbl_y:.1f}" fill="{kit.CYAN_BOS}" font-size="14.5" font-weight="800" text-anchor="end">{'頸線 BOS 破位' if is_long else '頸線 BOS 跌破'}</text>''')

    y_asia = b.py(asia_lvl)
    asia_lbl_y = y_asia + (22.0 if is_long else -10.0)
    builder.add(f'''
  <line x1="{b.bx(1):.1f}" y1="{y_asia:.1f}" x2="{b.bx(6):.1f}" y2="{y_asia:.1f}" stroke="{kit.COLOR_ASIA}" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="{b.bx(1) - 10:.1f}" y="{asia_lbl_y:.1f}" fill="{kit.COLOR_ASIA}" font-size="13.5" font-weight="700">{lbl_sweep}</text>''')

    x_f0, y_f0 = b.bx(5), b.py(sw_lo if is_long else sw_hi)
    x_f1, y_f1 = b.bx(9), b.py(sw_hi if is_long else sw_lo)
    f0_lbl_y = y_f0 + (18.0 if is_long else -10.0)
    f1_lbl_y = y_f1 + (-10.0 if is_long else 18.0)
    builder.add(f'''
  <line x1="{x_f0:.1f}" y1="{y_f0:.1f}" x2="{x_f1:.1f}" y2="{y_f1:.1f}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.38"/>
  <circle cx="{x_f0:.1f}" cy="{y_f0:.1f}" r="3" fill="#94A3B8" fill-opacity="0.72"/>
  <circle cx="{x_f1:.1f}" cy="{y_f1:.1f}" r="3" fill="#94A3B8" fill-opacity="0.72"/>
  <text x="{x_f1:.1f}" y="{f1_lbl_y:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">Fib 0%</text>
  <text x="{x_f0:.1f}" y="{f0_lbl_y:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">100%</text>''')

    ye_px = b.py(entry_p)
    entry_lbl_y = ye_px + (-10.0 if is_long else 22.0)
    builder.add(f'''
  <polygon points="{x_rr0:.1f},{ye_px - 6:.1f} {x_rr0 - 10:.1f},{ye_px:.1f} {x_rr0:.1f},{ye_px + 6:.1f}" fill="{kit.GREEN_TXT}"/>
  <text x="{x_rr0 + 12:.1f}" y="{entry_lbl_y:.1f}" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800">{lbl_entry}</text>''')

    # 步驟球 ① ② ③（對稱自適應位置，遠離 K 棒與 SL 框）
    if is_long:
        builder.add_step_badge(b.bx(7), 372.0, "1", "#0284C7", kit.CYAN_BOS)
        builder.add_step_badge(496.0, 396.0, "2", "#059669", kit.GREEN_TXT)
        builder.add_step_badge(x_rr1 - 28.0, yt + 66.0, "3", "#D97706", kit.AMBER_TXT)
    else:
        builder.add_step_badge(b.bx(7), 312.0, "1", "#0284C7", kit.CYAN_BOS)
        builder.add_step_badge(496.0, 288.0, "2", "#059669", kit.GREEN_TXT)
        builder.add_step_badge(x_rr1 - 28.0, yt - 66.0, "3", "#D97706", kit.AMBER_TXT)

    builder.add(
        f'  <text x="44.0" y="618.0" fill="#E2E8F0" font-size="13.5" font-weight="600">{footer_note}</text>'
    )

    # ==================== 右側 36% 雙反例紅卡 ====================
    builder.add('  <line x1="796.0" y1="92.0" x2="796.0" y2="614.0" stroke="#64748B" stroke-width="1.2" stroke-opacity="0.35" stroke-dasharray="4,4"/>')

    veto_cards = spec.get("veto_cards") or []
    v1 = veto_cards[0] if len(veto_cards) >= 1 else {"title": "× 未等成型偷跑", "reason": "未站穩 EMA50 搶進"}
    v2 = veto_cards[1] if len(veto_cards) >= 2 else {"title": "× 縮損湊 1:3R", "reason": "SL 放內側被掃出"}

    def _fmt_veto_title(t: str) -> str:
        t_c = _strip_ts(str(t))
        return t_c if t_c.startswith("×") else f"× {t_c}"

    v1_title = _fmt_veto_title(v1.get("title", "× 未等成型偷跑"))
    v1_desc = _strip_ts(v1.get("reason", v1.get("desc", "未站穩 EMA50 搶進")))
    v2_title = _fmt_veto_title(v2.get("title", "× 縮損湊 1:3R"))
    v2_desc = _strip_ts(v2.get("reason", v2.get("desc", "SL 放內側被掃出")))

    # 反例卡 1（鏡像支援）
    builder.add(kit.veto_card_shell(y=96.0, h=250.0, title=v1_title, desc=v1_desc))
    v1_closes = [m(p) for p in [104.2, 102.6, 103.1, 101.0, 98.8, 97.2]]
    v1_ov = {2: (m(102.6), m(103.4), m(102.4), m(103.1))} if is_long else {2: (m(102.6), m(102.4), m(103.4), m(103.1))}
    c_v1 = kit.build_continuous_candles(v1_closes, open0=m(105.0), overrides=v1_ov)
    ema_v1 = kit.calc_ema([c[3] for c in c_v1], 50, warmup_closes=[m(106.4)] * 48)
    bv1 = kit.auto_bounds(832.0, 1158.0, 152.0, 326.0, c_v1, extra_prices=ema_v1 + [m(96.5)], pad_x=18.0)
    pts_v1 = " ".join(f"{bv1.bx(i):.1f},{bv1.py(v):.1f}" for i, v in enumerate(ema_v1))
    builder.add(f'''
  <polyline points="{pts_v1}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{bv1.bx(0) - 8:.1f}" y="{bv1.py(ema_v1[0]) + (-10.0 if is_long else 20.0):.1f}" fill="{kit.COLOR_EMA50}" font-size="14.5" font-weight="800">EMA50</text>''')
    builder.add_candles(bv1, c_v1, width=16.0, highlight_strokes={2: kit.COLOR_EMA50})
    builder.add(f'''
  <text x="1158.0" y="{bv1.py(ema_v1[5]) + (-10.0 if is_long else 22.0):.1f}" fill="{kit.RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">{'未過 EMA50 搶進遭掃' if is_long else '未破 EMA50 搶空遭掃'}</text>''')

    # 反例卡 2（鏡像支援）
    builder.add(kit.veto_card_shell(y=364.0, h=250.0, title=v2_title, desc=v2_desc))
    v2_closes = [m(p) for p in [100.8, 103.6, 102.0, 100.2, 103.4, 107.2]]
    v2_ov = {3: (m(102.0), m(102.2), m(99.8), m(100.6))} if is_long else {3: (m(102.0), m(99.8), m(102.2), m(100.6))}
    c_v2 = kit.build_continuous_candles(v2_closes, open0=m(99.6), overrides=v2_ov)
    ema_v2 = kit.calc_ema([c[3] for c in c_v2], 50, warmup_closes=[m(100.0)] * 48)
    bv2 = kit.auto_bounds(832.0, 1048.0, 420.0, 594.0, c_v2, extra_prices=ema_v2 + [m(97.8)], pad_x=18.0)
    pts_v2 = " ".join(f"{bv2.bx(i):.1f},{bv2.py(v):.1f}" for i, v in enumerate(ema_v2))
    builder.add(f'''
  <polyline points="{pts_v2}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="1158.0" y="{bv2.py(ema_v2[5]) + (5.0 if is_long else 0.0):.1f}" fill="{kit.COLOR_EMA50}" font-size="14.5" font-weight="800" text-anchor="end">EMA50</text>''')
    builder.add_candles(bv2, c_v2, width=16.0, highlight_strokes={3: kit.COLOR_EMA50})
    y_sl_bad = bv2.py(m(100.4))
    y_sl_ok = bv2.py(m(98.4))
    builder.add(f'''
  <line x1="{bv2.bx(1):.1f}" y1="{y_sl_bad:.1f}" x2="1158.0" y2="{y_sl_bad:.1f}" stroke="{kit.COLOR_EMA50}" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="1158.0" y="{y_sl_bad + (-8.0 if is_long else 18.0):.1f}" fill="{kit.RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">內側窄 SL 被掃</text>
  <line x1="{bv2.bx(1):.1f}" y1="{y_sl_ok:.1f}" x2="1158.0" y2="{y_sl_ok:.1f}" stroke="{kit.GREEN_TXT}" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="1158.0" y="{y_sl_ok + (18.0 if is_long else -8.0):.1f}" fill="{kit.GREEN_TXT}" font-size="13.5" font-weight="700" text-anchor="end">形態外側才安全</text>''')

    svg_out = builder.render()
    assert_svg_clean(svg_out, code=code)
    return svg_out


# ---------------------------------------------------------------------------
# 母版 B：split_breakout（左 64% 順勢壓縮破位回踩 ＋ 右 36% 雙反例紅卡）
# ---------------------------------------------------------------------------

def render_split_breakout(spec: Dict[str, Any]) -> str:
    code = str(spec.get("code", "BRK-5M-BOX")).strip()
    mc = spec.get("main_chart", {})
    tf = str(mc.get("timeframe", "5M / 15M")).strip() or "5M / 15M"
    direction = _infer_direction(spec, mode="trend")
    is_long = direction == "long"

    pivot = 101.0
    def m(p: float) -> float:
        return p if is_long else (2.0 * pivot - p)

    geom = spec.get("geometry", {})
    default_closes = [
        97.4, 98.8, 100.2, 99.4, 100.4, 99.6,
        100.6, 99.8, 100.4, 104.2, 102.6, 101.4, 102.8,
    ]
    closes_base = geom.get("closes", default_closes)
    open0_base = float(geom.get("open0", 96.6))
    overrides_base: Dict[int, Tuple[float, float, float, float]] = {
        4: (99.4, 101.8, 99.2, 100.4),   # 區間最長影線 101.8
        9: (100.4, 104.6, 100.2, 104.2), # 大實體收盤超越最長影線
        11: (102.6, 102.8, 100.8, 101.4),# 回踩結構 Limit 進場
        12: (101.4, 103.2, 101.2, 102.8),# 站穩 EMA50 續推
    }

    closes = [m(p) for p in closes_base]
    open0 = m(open0_base)
    overrides: Dict[int, Tuple[float, float, float, float]] = {}
    for k, (o, h, l, c) in overrides_base.items():
        overrides[k] = (o, h, l, c) if is_long else (m(o), m(l), m(h), m(c))

    candles = kit.build_continuous_candles(closes, open0=open0, overrides=overrides)
    ema50 = kit.calc_ema(closes, 50, warmup_closes=[m(98.8)] * 48)

    wick_lvl = m(101.8)
    box_lo = m(99.2)
    entry_p = float(geom.get("entry_p", m(101.4)))
    sl_p = float(geom.get("sl_p", m(98.8)))
    tp_p = float(geom.get("tp_p", m(109.2)))

    if is_long:
        assert candles[9][3] > candles[4][1], f"[{code}] 突破棒收盤未超越最長影線"
        assert candles[12][3] > ema50[12], f"[{code}] 回踩續推未站穩 EMA50"
    else:
        assert candles[9][3] < candles[4][2], f"[{code}] 跌破棒收盤未跌破最長下影線"
        assert candles[12][3] < ema50[12], f"[{code}] 回抽續跌未受壓 EMA50"
    rr_val = abs(tp_p - entry_p) / abs(entry_p - sl_p)
    assert rr_val >= 3.0 - 1e-9, f"[{code}] 盈虧比必須 >= 3.0R，實際 {rr_val:.2f}R"

    b = kit.auto_bounds(
        44.0, 560.0, 102.0, 588.0,
        candles,
        extra_prices=ema50 + [sl_p, tp_p],
        n_bars=len(candles),
        pad_x=18.0,
        pad_top_ratio=0.05,
        pad_bot_ratio=0.06,
    )

    levels = mc.get("key_levels", [])
    lbl_box = _find_key_level(levels, ("箱", "壓縮", "阻力", "支撐", "BOX"), "窄箱壓縮區（阻力×3）" if is_long else "窄箱壓縮區（支撐×3）")
    lbl_ema = _find_key_level(levels, ("EMA50", "EMA", "均線"), "EMA50")
    lbl_entry = _strip_ts(str(mc.get("entry_trigger", ""))) or ("回踩不破 Limit 進" if is_long else "反抽不過 Limit 空")
    if len(lbl_entry) > 16:
        lbl_entry = "回踩不破 Limit 進" if is_long else "反抽不過 Limit 空"
    lbl_sl = _strip_ts(str(mc.get("sl_rule", ""))) or "SL 箱體外側"
    if len(lbl_sl) > 14:
        lbl_sl = "SL 箱體外側"
    lbl_tp = _strip_ts(str(mc.get("tp_rr", ""))) or "TP ≥ 1:3R"
    if len(lbl_tp) > 14:
        lbl_tp = "TP ≥ 1:3R"

    s1, s2, s3 = _build_header_steps(
        spec,
        (
            "① 窄箱壓縮蓄力",
            "② 大實體撕裂影線" if is_long else "② 大實體跌破影線",
            "③ 回踩進場 1:3R+" if is_long else "③ 回抽進空 1:3R+",
        ),
    )
    footer_note = _strip_ts(str(spec.get("footer_note", mc.get("pattern", ""))))
    if not footer_note or len(footer_note) > 48:
        footer_note = "動能原則：突破 K 收盤徹底超越最長影線，回踩不破再進 1:3R+" if is_long else "動能原則：跌破 K 收盤徹底破位最長下影，回抽不過再空 1:3R+"

    builder = _init_builder(code, tf, s1, s2, s3, is_short=(not is_long), sep=" → ")

    # ==================== 圖層 1：壓縮箱體與 RR 目標盒 ====================
    x_box0, x_box1 = b.bx(2) - 10.0, b.bx(8) + 10.0
    y_wick = b.py(wick_lvl)
    y_box_lo = b.py(box_lo)
    box_yt, box_yb = min(y_wick, y_box_lo), max(y_wick, y_box_lo)
    builder.add(
        f'  <rect x="{x_box0:.1f}" y="{box_yt:.1f}" width="{x_box1 - x_box0:.1f}" height="{box_yb - box_yt:.1f}" '
        f'fill="url(#obGrad)" stroke="{kit.COLOR_OB}" stroke-width="1.1" stroke-opacity="0.45"/>'
    )
    box_lbl_y = box_yt - 10.0 if is_long else box_yb + 20.0
    builder.add(
        f'  <text x="{(x_box0 + x_box1) / 2:.1f}" y="{box_lbl_y:.1f}" fill="{kit.AMBER_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">{lbl_box}</text>'
    )

    x_rr0, x_rr1 = b.bx(12) + 12.0, 764.0
    _add_rr_boxes(
        builder, x_rr0, x_rr1,
        b.py(tp_p), b.py(entry_p), b.py(sl_p),
        lbl_tp, lbl_sl, is_long,
    )

    # ==================== 圖層 2：EMA50 均線 ====================
    pts_ema = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))
    ema_lbl_y = b.py(ema50[0]) + (-24.0 if is_long else 34.0)
    builder.add(f'''
  <polyline points="{pts_ema}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{b.x0:.1f}" y="{ema_lbl_y:.1f}" fill="{kit.COLOR_EMA50}" font-size="14.5" font-weight="800">{lbl_ema}</text>''')

    # ==================== 圖層 3：連續真實 K 線 ====================
    builder.add_candles(
        b, candles, width=16.0,
        highlight_strokes={4: kit.COLOR_OB, 9: kit.CYAN_BOS, 11: kit.COLOR_TP, 12: kit.COLOR_TP},
    )

    # ==================== 圖層 4：最長影線突破基準、進場箭頭、步驟球 ====================
    builder.add(f'''
  <line x1="{x_box0:.1f}" y1="{y_wick:.1f}" x2="{b.bx(11):.1f}" y2="{y_wick:.1f}" stroke="{kit.CYAN_BOS}" stroke-width="1.4" stroke-dasharray="5,4"/>
  <circle cx="{b.bx(4):.1f}" cy="{y_wick:.1f}" r="4.0" fill="{kit.AMBER_TXT}"/>
  <circle cx="{b.bx(9):.1f}" cy="{y_wick:.1f}" r="3.5" fill="{kit.CYAN_BOS}"/>''')

    ye_px = b.py(entry_p)
    entry_lbl_y = ye_px + (-10.0 if is_long else 22.0)
    builder.add(f'''
  <polygon points="{x_rr0:.1f},{ye_px - 6:.1f} {x_rr0 - 10:.1f},{ye_px:.1f} {x_rr0:.1f},{ye_px + 6:.1f}" fill="{kit.GREEN_TXT}"/>
  <text x="{x_rr0 + 12:.1f}" y="{entry_lbl_y:.1f}" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800">{lbl_entry}</text>''')

    if is_long:
        builder.add_step_badge(b.bx(5), b.py(box_lo) + 34.0, "1", "#0284C7", kit.CYAN_BOS)
        builder.add_step_badge(b.bx(9), b.py(candles[9][1]) - 30.0, "2", "#059669", kit.GREEN_TXT)
        builder.add_step_badge(x_rr1 - 28.0, b.py(tp_p) + 66.0, "3", "#D97706", kit.AMBER_TXT)
    else:
        builder.add_step_badge(b.bx(5), b.py(box_lo) - 34.0, "1", "#0284C7", kit.CYAN_BOS)
        builder.add_step_badge(b.bx(9), b.py(candles[9][2]) + 30.0, "2", "#059669", kit.GREEN_TXT)
        builder.add_step_badge(x_rr1 - 28.0, b.py(tp_p) - 66.0, "3", "#D97706", kit.AMBER_TXT)

    builder.add(f'  <text x="44.0" y="618.0" fill="#E2E8F0" font-size="13.5" font-weight="600">{footer_note}</text>')

    # ==================== 右側 36% 雙反例紅卡 ====================
    builder.add('  <line x1="796.0" y1="92.0" x2="796.0" y2="614.0" stroke="#64748B" stroke-width="1.2" stroke-opacity="0.35" stroke-dasharray="4,4"/>')

    veto_cards = spec.get("veto_cards") or []
    v1_title, v1_desc = _fmt_veto_card(veto_cards, 0, "× 影線假破反吞", "收盤未破最長影線即搶進")
    v2_title, v2_desc = _fmt_veto_card(veto_cards, 1, "× 遠離均線追高" if is_long else "× 遠離均線追空", "乖離過大無回踩直接追單")

    builder.add(kit.veto_card_shell(y=96.0, h=250.0, title=v1_title, desc=v1_desc))
    v1_closes = [m(p) for p in [99.6, 100.4, 101.2, 99.4, 98.0, 97.0]]
    v1_ov = {2: (m(100.4), m(102.6), m(100.2), m(101.2))} if is_long else {2: (m(100.4), m(100.2), m(102.6), m(101.2))}
    c_v1 = kit.build_continuous_candles(v1_closes, open0=m(99.2), overrides=v1_ov)
    ema_v1 = kit.calc_ema([c[3] for c in c_v1], 50, warmup_closes=[m(100.2)] * 48)
    bv1 = kit.auto_bounds(832.0, 1158.0, 152.0, 326.0, c_v1, extra_prices=ema_v1 + [m(96.5)], pad_x=18.0)
    pts_v1 = " ".join(f"{bv1.bx(i):.1f},{bv1.py(v):.1f}" for i, v in enumerate(ema_v1))
    y_fake = bv1.py(m(101.8))
    builder.add(f'''
  <polyline points="{pts_v1}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round"/>
  <line x1="{bv1.bx(0):.1f}" y1="{y_fake:.1f}" x2="1158.0" y2="{y_fake:.1f}" stroke="{kit.AMBER_TXT}" stroke-width="1.2" stroke-dasharray="4,3"/>''')
    builder.add_candles(bv1, c_v1, width=16.0, highlight_strokes={2: kit.COLOR_EMA50})
    builder.add(f'  <text x="1158.0" y="{bv1.py(ema_v1[5]) + (-10.0 if is_long else 22.0):.1f}" fill="{kit.RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">{"插針收低反吞" if is_long else "插針收高反吞"}</text>')

    builder.add(kit.veto_card_shell(y=364.0, h=250.0, title=v2_title, desc=v2_desc))
    v2_closes = [m(p) for p in [99.4, 101.8, 104.6, 106.8, 103.8, 101.0]]
    v2_ov = {3: (m(104.6), m(107.2), m(104.4), m(106.8))} if is_long else {3: (m(104.6), m(104.4), m(107.2), m(106.8))}
    c_v2 = kit.build_continuous_candles(v2_closes, open0=m(98.6), overrides=v2_ov)
    ema_v2 = kit.calc_ema([c[3] for c in c_v2], 50, warmup_closes=[m(98.4)] * 48)
    bv2 = kit.auto_bounds(832.0, 1158.0, 420.0, 594.0, c_v2, extra_prices=ema_v2 + [m(98.0)], pad_x=18.0)
    pts_v2 = " ".join(f"{bv2.bx(i):.1f},{bv2.py(v):.1f}" for i, v in enumerate(ema_v2))
    builder.add(f'  <polyline points="{pts_v2}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round"/>')
    builder.add_candles(bv2, c_v2, width=16.0, highlight_strokes={3: kit.COLOR_EMA50})
    builder.add(f'  <text x="1158.0" y="{bv2.py(ema_v2[5]) + (18.0 if is_long else -10.0):.1f}" fill="{kit.RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">{"遠離 EMA50 追單遭回殺" if is_long else "遠離 EMA50 追空遭反彈"}</text>')

    svg_out = builder.render()
    assert_svg_clean(svg_out, code=code)
    return svg_out


# ---------------------------------------------------------------------------
# 母版 C：full_2x2_grid（100% 全寬 2x2 多形態圖鑑，四格獨立真 K 線）
# ---------------------------------------------------------------------------

_GRID_PATTERNS: Dict[str, Dict[str, Any]] = {
    "reversal": {
        "closes": [105.0, 102.4, 103.8, 101.6, 103.4, 105.6, 104.2, 106.4],
        "open0": 106.2,
        "hl": {3: kit.COLOR_ASIA, 5: kit.CYAN_BOS, 7: kit.COLOR_TP},
        "line_kind": "bos",
        "lvl": 104.0,
        "default_note": "破位頸線 BOS ＋ 站穩 EMA50",
    },
    "breakout": {
        "closes": [99.2, 100.4, 99.6, 100.5, 99.8, 100.6, 103.8, 105.2],
        "open0": 98.8,
        "hl": {5: kit.COLOR_OB, 6: kit.CYAN_BOS, 7: kit.COLOR_TP},
        "line_kind": "box",
        "lvl": 100.8,
        "default_note": "窄箱蓄力觸碰 ＋ 大實體突破",
    },
    "sweep": {
        "closes": [103.2, 101.4, 99.8, 102.6, 104.4, 103.4, 105.4, 106.6],
        "open0": 104.0,
        "hl": {2: kit.COLOR_ASIA, 4: kit.CYAN_BOS, 7: kit.COLOR_TP},
        "line_kind": "sweep",
        "lvl": 100.8,
        "default_note": "掃流動性假破 ＋ 收回加速",
    },
    "pullback": {
        "closes": [99.0, 101.4, 103.6, 102.4, 101.2, 102.8, 104.8, 106.4],
        "open0": 98.4,
        "hl": {2: kit.CYAN_BOS, 4: kit.COLOR_OB, 7: kit.COLOR_TP},
        "line_kind": "ob",
        "lvl": 101.2,
        "default_note": "回調踩 OB / 均線續推",
    },
}


def _match_grid_pattern(text: str, fallback_key: str) -> str:
    t = text.lower()
    if any(k in t for k in ("掃", "假破", "海龜", "流動", "asia", "pdl", "pdh", "sweep")):
        return "sweep"
    if any(k in t for k in ("回調", "回踩", "ob", "ote", "均線", "pullback")):
        return "pullback"
    if any(k in t for k in ("箱", "壓縮", "突破", "brk", "breakout")):
        return "breakout"
    if any(k in t for k in ("反轉", "頭肩", "雙底", "bos", "頸線", "rev")):
        return "reversal"
    return fallback_key


def render_full_2x2_grid(spec: Dict[str, Any]) -> str:
    code = str(spec.get("code", "GRID-2X2")).strip()
    mc = spec.get("main_chart", {})
    tf = str(mc.get("timeframe", "5M / 15M")).strip() or "5M / 15M"
    s1, s2, s3 = _build_header_steps(
        spec,
        ("① 四象限結構對照", "② 同向共識進場", "③ 嚴守外側 SL 1:3R+"),
    )

    builder = _init_builder(code, tf, s1, s2, s3, is_short=False, sep=" ｜ ")

    raw_panels = spec.get("panels")
    if not isinstance(raw_panels, list) or len(raw_panels) == 0:
        raw_steps = spec.get("steps") or []
        fallback_titles = ["形態 1：反轉破位", "形態 2：窄箱突破", "形態 3：掃低假破", "形態 4：回調 OB"]
        raw_panels = [
            {
                "title": _strip_ts(str(raw_steps[i])) if i < len(raw_steps) else fallback_titles[i],
                "desc": "",
            }
            for i in range(4)
        ]

    slots = [
        (24.0, 94.0, 564.0, 252.0),
        (612.0, 94.0, 564.0, 252.0),
        (24.0, 364.0, 564.0, 252.0),
        (612.0, 364.0, 564.0, 252.0),
    ]
    default_keys = ["reversal", "breakout", "sweep", "pullback"]
    step_colors = [kit.CYAN_BOS, kit.GREEN_TXT, kit.AMBER_TXT, kit.PURPLE_PIVOT]

    for idx, (px, py, pw, ph) in enumerate(slots):
        p_spec = raw_panels[idx] if idx < len(raw_panels) and isinstance(raw_panels[idx], dict) else {}
        p_title = _strip_ts(str(p_spec.get("title", f"型態 {idx + 1}")))
        p_pat = str(p_spec.get("pattern", ""))
        pat_key = p_pat if p_pat in _GRID_PATTERNS else _match_grid_pattern(f"{p_title} {p_pat}", default_keys[idx])
        pat = _GRID_PATTERNS[pat_key]

        p_dir = str(p_spec.get("direction", "")).strip().lower()
        is_long = p_dir not in {"short", "bear", "bearish"}
        pivot = 102.5
        def mp(val: float) -> float:
            return val if is_long else (2.0 * pivot - val)

        closes = [mp(v) for v in pat["closes"]]
        open0 = mp(pat["open0"])
        candles = kit.build_continuous_candles(closes, open0=open0)
        ema50 = kit.calc_ema(closes, 50, warmup_closes=[mp(101.8)] * 48)
        b = kit.auto_bounds(
            px + 20.0, px + pw - 20.0,
            py + 48.0, py + ph - 34.0,
            candles, extra_prices=ema50, pad_x=16.0,
        )

        # 子卡外框與標題
        builder.add(f'''
  <rect x="{px:.1f}" y="{py:.1f}" width="{pw:.1f}" height="{ph:.1f}" rx="8" fill="#19202D" fill-opacity="0.48" stroke="#3B455B" stroke-width="1.1" stroke-opacity="0.55"/>
  <text x="{px + 18:.1f}" y="{py + 28:.1f}" fill="{step_colors[idx]}" font-size="16.0" font-weight="800">{idx + 1}. {p_title}</text>''')

        # 結構線 / 輔助區（在 K 棒下層）
        y_lvl = b.py(mp(pat["lvl"]))
        if pat["line_kind"] == "box":
            y_lo = b.py(mp(99.2))
            bt, bb = min(y_lvl, y_lo), max(y_lvl, y_lo)
            builder.add(f'  <rect x="{b.bx(1) - 8:.1f}" y="{bt:.1f}" width="{b.bx(5) - b.bx(1) + 16:.1f}" height="{bb - bt:.1f}" fill="url(#obGrad)" stroke="{kit.COLOR_OB}" stroke-width="1.0" stroke-opacity="0.45"/>')
        elif pat["line_kind"] == "ob":
            y_ob_lo = b.py(mp(100.4))
            ot, ob_b = min(y_lvl, y_ob_lo), max(y_lvl, y_ob_lo)
            builder.add(f'  <rect x="{b.bx(3) - 8:.1f}" y="{ot:.1f}" width="{b.bx(5) - b.bx(3) + 16:.1f}" height="{ob_b - ot:.1f}" fill="url(#obGrad)" stroke="{kit.COLOR_OB}" stroke-width="1.0" stroke-opacity="0.45"/>')
        else:
            lcol = kit.COLOR_ASIA if pat["line_kind"] == "sweep" else kit.CYAN_BOS
            builder.add(f'  <line x1="{b.bx(0):.1f}" y1="{y_lvl:.1f}" x2="{b.bx(6):.1f}" y2="{y_lvl:.1f}" stroke="{lcol}" stroke-width="1.3" stroke-dasharray="5,4"/>')

        pts_e = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))
        builder.add(f'  <polyline points="{pts_e}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="1.8" stroke-linecap="round"/>')
        builder.add_candles(b, candles, width=15.0, highlight_strokes=pat["hl"])

        p_desc = _strip_ts(str(p_spec.get("desc", p_spec.get("conclusion", "")))) or pat["default_note"]
        builder.add(f'  <text x="{px + pw - 16:.1f}" y="{py + ph - 12:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="end">{p_desc}</text>')

    svg_out = builder.render()
    assert_svg_clean(svg_out, code=code)
    return svg_out


# ---------------------------------------------------------------------------
# 母版 D：full_dual_tf（100% 全寬雙時框：左 4H/1H 大週期 POI ＋ 右 5M 精準入場 1:3R+）
# ---------------------------------------------------------------------------

def render_full_dual_tf(spec: Dict[str, Any]) -> str:
    code = str(spec.get("code", "MTF-DUAL-TF")).strip()
    mc = spec.get("main_chart", {})
    htf_spec = spec.get("htf_chart", {})
    ltf_spec = spec.get("ltf_chart", {})
    htf_tf = str(htf_spec.get("timeframe", "4H / 1H")).strip() or "4H / 1H"
    ltf_tf = str(ltf_spec.get("timeframe", "5M")).strip() or "5M"
    tf = str(mc.get("timeframe", f"{htf_tf} → {ltf_tf}")).strip()

    direction = _infer_direction(spec, mode="trend")
    is_long = direction == "long"

    pivot = 104.0
    def m(p: float) -> float:
        return p if is_long else (2.0 * pivot - p)

    # 左側 HTF 10 根連續真實 K 線：順勢 BOS ＋ 回調進入 HTF POI/OB
    htf_closes_base = [101.6, 100.8, 103.0, 102.2, 105.6, 108.2, 106.8, 104.8, 103.2, 104.4]
    htf_ov_base: Dict[int, Tuple[float, float, float, float]] = {
        2: (100.8, 103.4, 100.6, 103.0),  # HTF 前高結構
        3: (103.0, 103.2, 101.4, 102.2),  # HTF POI / OB
        5: (105.6, 108.8, 105.4, 108.2),  # 波段高
        8: (104.8, 105.0, 102.0, 103.2),  # 精準回踩 HTF POI
    }
    htf_closes = [m(p) for p in htf_closes_base]
    htf_ov = {
        k: ((o, h, l, c) if is_long else (m(o), m(l), m(h), m(c)))
        for k, (o, h, l, c) in htf_ov_base.items()
    }
    htf_candles = kit.build_continuous_candles(htf_closes, open0=m(100.0), overrides=htf_ov)
    htf_ema = kit.calc_ema(htf_closes, 50, warmup_closes=[m(98.5)] * 48)

    # 右側 LTF 10 根連續真實 K 線：POI 內 5M 掃低 ＋ BOS 破位 ＋ 站穩 EMA50 進場 1:3R+
    ltf_closes_base = [102.6, 103.4, 102.0, 101.6, 103.8, 104.8, 103.6, 102.9, 104.2, 105.0]
    ltf_ov_base: Dict[int, Tuple[float, float, float, float]] = {
        1: (102.6, 103.6, 102.4, 103.4),  # 5M 頸線
        3: (102.0, 102.4, 100.8, 101.6),  # 掃低假破
        4: (101.6, 104.0, 101.4, 103.8),  # 5M BOS 破位
        7: (103.6, 103.8, 102.0, 102.9),  # 回踩 5M OB
        8: (102.9, 104.4, 102.7, 104.2),  # 站穩 EMA50 進場
    }
    ltf_closes = [m(p) for p in ltf_closes_base]
    ltf_ov = {
        k: ((o, h, l, c) if is_long else (m(o), m(l), m(h), m(c)))
        for k, (o, h, l, c) in ltf_ov_base.items()
    }
    ltf_candles = kit.build_continuous_candles(ltf_closes, open0=m(104.0), overrides=ltf_ov)
    ltf_ema = kit.calc_ema(ltf_closes, 50, warmup_closes=[m(102.6)] * 48)

    entry_p = m(104.2)
    sl_p = m(100.6)
    tp_p = m(115.2)

    if is_long:
        assert htf_candles[4][3] > htf_candles[2][1], f"[{code}] HTF 未完成 BOS 突破"
        assert htf_candles[3][2] <= htf_candles[8][2] <= htf_candles[3][1], f"[{code}] HTF 未回調至 POI"
        assert ltf_candles[4][3] > ltf_candles[1][1], f"[{code}] LTF 未完成 5M BOS"
        assert ltf_candles[8][3] > ltf_ema[8], f"[{code}] LTF 進場棒未站穩 EMA50"
    else:
        assert htf_candles[4][3] < htf_candles[2][2], f"[{code}] HTF 未完成跌破 BOS"
        assert htf_candles[3][2] <= htf_candles[8][1] <= htf_candles[3][1], f"[{code}] HTF 未反彈至 POI"
        assert ltf_candles[4][3] < ltf_candles[1][2], f"[{code}] LTF 未完成 5M 跌破 BOS"
        assert ltf_candles[8][3] < ltf_ema[8], f"[{code}] LTF 進場棒未受壓 EMA50"

    rr_val = abs(tp_p - entry_p) / abs(entry_p - sl_p)
    assert rr_val >= 3.0 - 1e-9, f"[{code}] 盈虧比不足 3.0R: {rr_val:.2f}"

    s1, s2, s3 = _build_header_steps(
        spec,
        (
            f"① {htf_tf} 順勢確立方向",
            "② 回調進入大週期 POI" if is_long else "② 反彈進入大週期 POI",
            f"③ 切 {ltf_tf} 破位進場 1:3R+",
        ),
    )
    footer_note = _strip_ts(str(spec.get("footer_note", mc.get("pattern", ""))))
    if not footer_note or len(footer_note) > 52:
        footer_note = f"多時框法則：{htf_tf} 鎖定趨勢與關鍵 POI，切 {ltf_tf} 等結構破位與 EMA50 確認進場（≥ 1:3R）"

    builder = _init_builder(code, tf, s1, s2, s3, is_short=(not is_long), sep=" → ")

    # ==================== 左區：HTF 大週期結構卡片 ====================
    htf_title = _strip_ts(str(htf_spec.get("title", f"{htf_tf} 大週期結構（定方向＋POI）")))
    ltf_title = _strip_ts(str(ltf_spec.get("title", f"{ltf_tf} 小週期執行（破位＋1:3R+）")))
    builder.add(f'''
  <rect x="24.0" y="94.0" width="540.0" height="502.0" rx="8" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1.1" stroke-opacity="0.55"/>
  <text x="42.0" y="124.0" fill="{kit.CYAN_BOS}" font-size="16.0" font-weight="800">{htf_title}</text>
  <line x1="588.0" y1="94.0" x2="588.0" y2="596.0" stroke="#64748B" stroke-width="1.2" stroke-opacity="0.35" stroke-dasharray="4,4"/>
  <rect x="612.0" y="94.0" width="564.0" height="502.0" rx="8" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1.1" stroke-opacity="0.55"/>
  <text x="630.0" y="124.0" fill="{kit.GREEN_TXT}" font-size="16.0" font-weight="800">{ltf_title}</text>''')

    b_htf = kit.auto_bounds(
        44.0, 544.0, 154.0, 566.0,
        htf_candles, extra_prices=htf_ema, pad_x=18.0,
    )
    y_htf_bos = b_htf.py(htf_candles[2][1] if is_long else htf_candles[2][2])
    x_poi0, x_poi1 = b_htf.bx(3) - 10.0, b_htf.bx(9) + 12.0
    y_poi_a, y_poi_b = b_htf.py(htf_candles[3][1]), b_htf.py(htf_candles[3][2])
    poi_yt, poi_yb = min(y_poi_a, y_poi_b), max(y_poi_a, y_poi_b)

    builder.add(f'''
  <rect x="{x_poi0:.1f}" y="{poi_yt:.1f}" width="{x_poi1 - x_poi0:.1f}" height="{poi_yb - poi_yt:.1f}" fill="url(#obGrad)" stroke="{kit.COLOR_OB}" stroke-width="1.1" stroke-opacity="0.5"/>
  <text x="{b_htf.bx(7) - 8.0:.1f}" y="{poi_yb + 20.0 if is_long else poi_yt - 10.0:.1f}" fill="{kit.AMBER_TXT}" font-size="13.5" font-weight="800" text-anchor="end">{htf_tf} POI / OB 區</text>
  <line x1="{b_htf.bx(2):.1f}" y1="{y_htf_bos:.1f}" x2="{b_htf.bx(5):.1f}" y2="{y_htf_bos:.1f}" stroke="{kit.CYAN_BOS}" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="{b_htf.bx(2):.1f}" y="{y_htf_bos + (-10.0 if is_long else 20.0):.1f}" fill="{kit.CYAN_BOS}" font-size="13.5" font-weight="800">HTF BOS</text>''')

    pts_he = " ".join(f"{b_htf.bx(i):.1f},{b_htf.py(v):.1f}" for i, v in enumerate(htf_ema))
    builder.add(f'''
  <polyline points="{pts_he}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round"/>
  <text x="{b_htf.bx(0):.1f}" y="{b_htf.py(htf_ema[0]) + (20.0 if is_long else -10.0):.1f}" fill="{kit.COLOR_EMA50}" font-size="13.5" font-weight="800">EMA50</text>''')
    builder.add_candles(b_htf, htf_candles, width=16.0, highlight_strokes={3: kit.COLOR_OB, 4: kit.CYAN_BOS, 8: kit.COLOR_TP})

    builder.add_step_badge(b_htf.bx(4), b_htf.py(htf_candles[4][1] if is_long else htf_candles[4][2]) + (-26.0 if is_long else 26.0), "1", "#0284C7", kit.CYAN_BOS)
    builder.add_step_badge(b_htf.bx(8), b_htf.py(htf_candles[8][2] if is_long else htf_candles[8][1]) + (28.0 if is_long else -28.0), "2", "#D97706", kit.AMBER_TXT)

    # 跨時框放大連線（HTF POI 右緣 -> LTF 卡片左緣）
    poi_mid_y = (poi_yt + poi_yb) / 2.0
    builder.add(f'''
  <line x1="{x_poi1:.1f}" y1="{poi_mid_y:.1f}" x2="612.0" y2="{poi_mid_y:.1f}" stroke="{kit.AMBER_TXT}" stroke-width="1.6" stroke-dasharray="5,4"/>
  <polygon points="604.0,{poi_mid_y - 5:.1f} 612.0,{poi_mid_y:.1f} 604.0,{poi_mid_y + 5:.1f}" fill="{kit.AMBER_TXT}"/>''')

    # ==================== 右區：LTF 小週期執行與 RR 盒 ====================
    b_ltf = kit.auto_bounds(
        630.0, 960.0, 154.0, 566.0,
        ltf_candles, extra_prices=ltf_ema + [sl_p, tp_p], pad_x=16.0,
    )
    x_rr0, x_rr1 = 972.0, 1158.0
    _add_rr_boxes(
        builder, x_rr0, x_rr1,
        b_ltf.py(tp_p), b_ltf.py(entry_p), b_ltf.py(sl_p),
        "TP ≥ 1:3R", "SL 結構外側", is_long,
    )

    y_ltf_bos = b_ltf.py(ltf_candles[1][1] if is_long else ltf_candles[1][2])
    pts_le = " ".join(f"{b_ltf.bx(i):.1f},{b_ltf.py(v):.1f}" for i, v in enumerate(ltf_ema))
    builder.add(f'''
  <line x1="{b_ltf.bx(1):.1f}" y1="{y_ltf_bos:.1f}" x2="{b_ltf.bx(5):.1f}" y2="{y_ltf_bos:.1f}" stroke="{kit.CYAN_BOS}" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="{b_ltf.bx(1):.1f}" y="{y_ltf_bos + (-10.0 if is_long else 20.0):.1f}" fill="{kit.CYAN_BOS}" font-size="13.5" font-weight="800">5M BOS</text>
  <polyline points="{pts_le}" fill="none" stroke="{kit.COLOR_EMA50}" stroke-width="2.0" stroke-linecap="round"/>''')
    builder.add_candles(b_ltf, ltf_candles, width=15.0, highlight_strokes={3: kit.COLOR_ASIA, 4: kit.CYAN_BOS, 8: kit.COLOR_TP})

    ye_px = b_ltf.py(entry_p)
    builder.add(f'''
  <polygon points="{x_rr0:.1f},{ye_px - 6:.1f} {x_rr0 - 10:.1f},{ye_px:.1f} {x_rr0:.1f},{ye_px + 6:.1f}" fill="{kit.GREEN_TXT}"/>
  <text x="{x_rr0 + 12:.1f}" y="{ye_px + (-10.0 if is_long else 22.0):.1f}" fill="{kit.GREEN_TXT}" font-size="14.5" font-weight="800">{"站穩 EMA50 進" if is_long else "受壓 EMA50 空"}</text>''')
    builder.add_step_badge(x_rr1 - 26.0, b_ltf.py(tp_p) + (64.0 if is_long else -64.0), "3", "#059669", kit.GREEN_TXT)

    builder.add(f'  <text x="24.0" y="618.0" fill="#E2E8F0" font-size="13.5" font-weight="600">{footer_note}</text>')

    svg_out = builder.render()
    assert_svg_clean(svg_out, code=code)
    return svg_out


# ---------------------------------------------------------------------------
# Archetype Router（母版註冊與分派）
# ---------------------------------------------------------------------------

ARCHETYPES: Dict[str, Callable[[Dict[str, Any]], str]] = {
    "split_reversal": render_split_reversal,
    "split_breakout": render_split_breakout,
    "full_2x2_grid": render_full_2x2_grid,
    "full_dual_tf": render_full_dual_tf,
}


def resolve_archetype(spec: Dict[str, Any]) -> str:
    explicit = str(spec.get("archetype", "")).strip()
    if explicit:
        return explicit
    layout = str(spec.get("layout", "split")).strip().lower()
    if layout in {"dual", "dual_tf", "mtf", "full_dual_tf", "4h_5m", "1h_5m"} or "htf_chart" in spec:
        return "full_dual_tf"
    if layout in {"2x2", "grid", "full", "full_2x2_grid"}:
        return "full_2x2_grid"
    if layout == "split":
        code = str(spec.get("code", "")).upper()
        mc = spec.get("main_chart", {})
        hint = f"{code} {spec.get('title', '')} {mc.get('pattern', '')}".lower()
        is_brk = code.startswith("BRK") or (
            any(k in hint for k in ("窄箱", "壓縮", "突破", "破位"))
            and not any(k in hint for k in ("反轉", "頭肩", "雙底", "海龜", "ote", "rev-"))
        )
        return "split_breakout" if is_brk else "split_reversal"
    return "full_2x2_grid"


def generate_from_spec(spec: Dict[str, Any], out_dir: Path) -> Path:
    code = str(spec.get("code", "UNTITLED")).strip()
    archetype = resolve_archetype(spec)
    if archetype not in ARCHETYPES:
        available = ", ".join(sorted(ARCHETYPES.keys()))
        raise NotImplementedError(
            f"[{code}] 指定的母版 '{archetype}' 尚未實作；目前已註冊：{available}"
        )
    svg_text = ARCHETYPES[archetype](spec)
    out_dir.mkdir(parents=True, exist_ok=True)
    out_file = out_dir / f"{code}.svg"
    out_file.write_text(svg_text, encoding="utf-8")
    return out_file


def load_specs(input_path: Path) -> List[Dict[str, Any]]:
    if input_path.is_dir():
        files = sorted(input_path.glob("*.json"))
        specs: List[Dict[str, Any]] = []
        for f in files:
            data = json.loads(f.read_text(encoding="utf-8"))
            if isinstance(data, list):
                specs.extend(data)
            elif isinstance(data, dict):
                specs.append(data)
        return specs
    data = json.loads(input_path.read_text(encoding="utf-8"))
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        return [data]
    raise ValueError(f"不支援的 JSON 根型態: {type(data).__name__}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Trading Vault JSON 驅動多母版批次 SVG 生成器")
    parser.add_argument("--input", required=True, help="輸入 JSON 檔案或包含 *.json 的資料夾")
    parser.add_argument("--out", required=True, help="輸出 SVG 資料夾")
    args = parser.parse_args()

    in_path = Path(args.input)
    out_dir = Path(args.out)
    specs = load_specs(in_path)
    if not specs:
        print("[WARN] 找不到任何 JSON 規格可生成。")
        return 1

    ok_count = 0
    for spec in specs:
        out_file = generate_from_spec(spec, out_dir)
        arch = resolve_archetype(spec)
        dir_lbl = "multi" if arch == "full_2x2_grid" else _infer_direction(
            spec, mode=("trend" if arch in {"split_breakout", "full_dual_tf"} else "reversal")
        )
        print(f"[PASS] {spec.get('code')} ({arch} / {dir_lbl}) -> {out_file}")
        ok_count += 1
    print(f"[DONE] 批次完成：{ok_count}/{len(specs)} 張通過實據與 0 碰撞驗收。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
