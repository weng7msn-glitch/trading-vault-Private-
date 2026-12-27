#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第一軌 REV 第 1 批終極滿版標竿（REV-01～04｜auto_bounds 滿版 ＋ 真波段引擎 ＋ 單一色票 ＋ 時框亮青）
====================================================================================================
- 畫面平衡性 × 適讀滿版：所有主圖與子窗格全面採用 auto_bounds，消滅死黑空洞
- 真數據引擎增強：陰陽交替、實體強弱節奏、真算紅 EMA50、右側反例真 K 棒化
- 圖說第一性原則：標題提及的元素 100% 具象呈現（REV-03 完整繪製淺灰 PDH ＋ 深灰 PDL）
- 時框 0.3 秒辨識：左上防呆碼旁、導讀標題、均線標籤的時框代號統一護眼亮青 #38BDF8
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_PDL, COLOR_TF, COLOR_WEEK,
    CYAN_BOS, EMA50_RED, FONT_L2, FONT_L3, FONT_L4,
    GREEN_TXT, RED_TXT,
    ChartBounds, auto_bounds, build_continuous_candles, calc_ema, veto_card_shell,
)

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"


def svg_shell(code: str, tf_badge: str, titles: dict, body: str, right_note: str = "唯一均線：紅 EMA50", split: bool = True) -> str:
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")
    div_line = '  <line x1="796" y1="22" x2="796" y2="618" stroke="#3B455B" stroke-width="1.2" stroke-opacity="0.42"/>\n' if split else ""
    note_x = 772 if split else 1176
    return f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" data-v2-titles='{t_attr}' viewBox="0 0 1200 640"
     font-family="'Microsoft JhengHei','PingFang TC','Noto Sans TC',sans-serif"
     xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
     xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
     xmlns="http://www.w3.org/2000/svg">
  <sodipodi:namedview pagecolor="#333333" inkscape:deskcolor="#333333" inkscape:pageopacity="0.0" bordercolor="#000000" borderopacity="0.25" inkscape:pagecheckerboard="0" />
  <defs>
    <linearGradient id="obGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="tpGrad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="slGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F23645" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#F23645" stop-opacity="0.05"/>
    </linearGradient>
    <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#F23645"/>
    </marker>
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
  </defs>
{div_line}  <text x="20" y="29" font-size="{FONT_L4}" font-weight="700" font-family="ui-monospace,monospace"><tspan fill="#64748B" opacity="0.82">{code}</tspan><tspan fill="#475569"> · </tspan><tspan fill="{COLOR_TF}" font-weight="800">{tf_badge}</tspan></text>
  <text x="{note_x}" y="29" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">{right_note}</text>
{body}
</svg>
'''


def badge(cx: float, cy: float, txt: str, kind: str = "judge") -> str:
    pal = {
        "judge": ("#0284C7", "#E0F2FE"),
        "act": ("#059669", "#D1FAE5"),
        "ban": ("#DC2626", "#FFE4E6"),
    }
    fill, stroke = pal[kind]
    return (
        f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="14.5" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>\n'
        f'  <text x="{cx:.1f}" y="{cy + 5.5:.1f}" fill="#FFFFFF" font-size="{FONT_L2}" font-weight="900" text-anchor="middle">{txt}</text>'
    )


def right_veto_header(title: str = "兩大否決禁區（觸犯跳過）") -> str:
    return (
        '  <circle cx="836" cy="40" r="10.5" fill="#F23645"/>\n'
        '  <line x1="831" y1="35" x2="841" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>\n'
        '  <line x1="841" y1="35" x2="831" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>\n'
        f'  <text x="858" y="48" fill="#FDA4AF" font-size="19" font-weight="800">{title}</text>'
    )


def veto_divider() -> str:
    return '  <line x1="824" y1="322" x2="1172" y2="322" stroke="#3B455B" stroke-width="1.1" stroke-dasharray="5,5" stroke-opacity="0.55"/>'


def draw_candles(b: ChartBounds, candles, width=16.0, wick_w=1.8, hl=None) -> str:
    hl = hl or {}
    out = []
    for idx, (o, h, l, c) in enumerate(candles):
        cx = b.bx(idx)
        yh, yl, yo, yc = b.py(h), b.py(l), b.py(o), b.py(c)
        top_y = min(yo, yc)
        body_h = max(2.0, abs(yc - yo))
        is_bull = c >= o
        fill = BULL_FILL if is_bull else BEAR_FILL
        stroke = hl.get(idx, BULL_STROKE if is_bull else BEAR_STROKE)
        wick = BULL_WICK if is_bull else BEAR_WICK
        sw = "2.2" if idx in hl else "1.25"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="{wick_w}"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{body_h:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def draw_ema(b: ChartBounds, vals, tf_prefix="", label_pos="left", dy=22.0) -> str:
    pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))
    lbl = ""
    if tf_prefix or label_pos != "none":
        txt_inner = (
            f'<tspan fill="{COLOR_TF}">{tf_prefix}</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan>'
            if tf_prefix else f'<tspan fill="{EMA50_RED}">EMA50</tspan>'
        )
        if label_pos == "left":
            lbl = f'\n  <text x="{b.x0 + 4:.1f}" y="{b.py(vals[0]) + dy:.1f}" font-size="{FONT_L3}" font-weight="800">{txt_inner}</text>'
        elif label_pos == "right":
            lbl = f'\n  <text x="{b.bx(len(vals)-1) + 8:.1f}" y="{b.py(vals[-1]) + 5:.1f}" font-size="{FONT_L3}" font-weight="800">{txt_inner}</text>'
    return f'  <polyline points="{pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>{lbl}'


# ==============================================================================
# REV-01：標準四分屏｜四格全面 auto_bounds 滿版 ＋ 18 根真實波段 K 棒 ＋ 亮青時框
# ==============================================================================
def gen_rev_01() -> str:
    def make_pane(x, y, w, h, tf_code, tf_rest, tag, closes, open0, warmup, extra_prices, extra_fn):
        c = build_continuous_candles(closes, open0=open0)
        e = calc_ema([bar[3] for bar in c], period=50, warmup_closes=warmup)
        b = auto_bounds(
            x + 16, x + w - 16, y + 48, y + h - 14,
            c, extra_prices=list(extra_prices) + e,
            pad_x=12, pad_top_ratio=0.14, pad_bot_ratio=0.08,
        )
        extra = extra_fn(b, c, e)
        return f'''  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#19202D" fill-opacity="0.52" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="{x + 16}" y="{y + 28}" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">{tf_code}</tspan><tspan fill="#E2E8F0"> {tf_rest}</tspan></text>
  <text x="{x + w - 16}" y="{y + 27}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">{tag}</text>
{extra}
{draw_candles(b, c, width=12.5, wick_w=1.5)}
{draw_ema(b, e, label_pos="none")}'''

    # 1D：18 根真實推進波段 ＋ 上月高／月 Pivot 紫線（滿版撐開！）
    p1 = make_pane(
        28, 46, 560, 276, "1D", "日線｜大局空間", "上月高低 ＋ 紅 EMA50",
        [95.4, 96.8, 96.0, 97.6, 99.4, 98.4, 100.6, 102.2, 101.0, 102.8, 104.6, 103.6, 105.8, 107.6, 106.4, 108.8, 111.2, 112.4],
        94.4, [92.6 + 0.08 * i for i in range(45)], [115.0],
        lambda b, c, e: (
            f'  <line x1="40" y1="{b.py(115.0):.1f}" x2="576" y2="{b.py(115.0):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.78"/>\n'
            f'  <text x="570" y="{b.py(115.0) - 7:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">上月高 / 月 Pivot</text>'
        ),
    )

    # 4H：18 根真實波段（推進 → 慢回調踩 4H EMA50 → 續攻）＋ 上週高翡翠綠
    p2 = make_pane(
        612, 46, 560, 276, "4H", "四小時｜秒定新三招", "上週高低 ＋ 紅 EMA50",
        [96.6, 98.4, 100.2, 99.4, 102.0, 104.4, 106.2, 107.6, 106.0, 104.6, 105.2, 103.4, 102.0, 101.2, 102.6, 104.8, 107.4, 109.6],
        95.6, [95.0 + 0.11 * i for i in range(45)], [112.6],
        lambda b, c, e: (
            f'  <line x1="624" y1="{b.py(112.6):.1f}" x2="1158" y2="{b.py(112.6):.1f}" stroke="{COLOR_WEEK}" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.78"/>\n'
            f'  <text x="1152" y="{b.py(112.6) - 7:.1f}" fill="{COLOR_WEEK}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">上週高</text>'
        ),
    )

    # 1H：18 根真實陰陽慢回調（全程留在淺灰 PDH 下方、深灰 PDL 上方）
    p3 = make_pane(
        28, 340, 560, 278, "1H", "一小時｜慢回調不碰昨高低", "PDH/PDL ＋ 紅 EMA50",
        [96.4, 98.2, 100.8, 103.6, 106.8, 109.0, 108.0, 108.6, 107.0, 107.4, 105.6, 104.2, 104.8, 103.2, 102.0, 101.4, 103.0, 105.2],
        95.6, [95.0 + 0.12 * i for i in range(45)], [111.8, 94.2],
        lambda b, c, e: (
            f'  <line x1="40" y1="{b.py(111.8):.1f}" x2="576" y2="{b.py(111.8):.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.85"/>\n'
            f'  <text x="570" y="{b.py(111.8) - 7:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">PDH 昨日高（禁碰）</text>\n'
            f'  <line x1="40" y1="{b.py(94.2):.1f}" x2="576" y2="{b.py(94.2):.1f}" stroke="{COLOR_PDL}" stroke-width="1.3" stroke-dasharray="6,4" stroke-opacity="0.72"/>\n'
            f'  <text x="570" y="{b.py(94.2) - 5:.1f}" fill="{COLOR_PDL}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">PDL 昨日低</text>'
        ),
    )

    # 5M：18 根真實盤面（亞盤 KZ 整理 → 倫敦 KZ 突破回踩起飛）＋ 純 P 軸
    p4 = make_pane(
        612, 340, 560, 278, "5M", "執行圖｜純 P 軸 ＋ Killzones", "關 S/R ＋ 紅 EMA50",
        [97.4, 98.6, 97.8, 99.0, 98.2, 97.6, 98.8, 97.2, 99.8, 103.0, 106.2, 105.0, 103.8, 102.6, 101.8, 103.8, 106.6, 108.8],
        96.6, [96.6 + 0.06 * i for i in range(45)], [111.2],
        lambda b, c, e: (
            f'  <rect x="{b.bx(0) - 8:.1f}" y="388" width="{b.bx(5) - b.bx(0) + 16:.1f}" height="218" fill="#60A5FA" fill-opacity="0.06"/>\n'
            f'  <text x="{(b.bx(0) + b.bx(5))/2:.1f}" y="405" fill="#60A5FA" font-size="{FONT_L4}" font-weight="700" text-anchor="middle">亞盤 KZ 19-23</text>\n'
            f'  <rect x="{b.bx(7) - 8:.1f}" y="388" width="{b.bx(14) - b.bx(7) + 16:.1f}" height="218" fill="#10B981" fill-opacity="0.06"/>\n'
            f'  <text x="{(b.bx(7) + b.bx(14))/2:.1f}" y="405" fill="#34D399" font-size="{FONT_L4}" font-weight="700" text-anchor="middle">倫敦 KZ 01-05</text>\n'
            f'  <line x1="624" y1="{b.py(111.2):.1f}" x2="1158" y2="{b.py(111.2):.1f}" stroke="{COLOR_WEEK}" stroke-width="1.4" stroke-dasharray="5,4" stroke-opacity="0.72"/>\n'
            f'  <text x="1152" y="{b.py(111.2) - 6:.1f}" fill="{COLOR_WEEK}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">Pivot 純 P 軸</text>'
        ),
    )

    body = f'''{p1}
{p2}
{p3}
{p4}
{badge(600, 48, "1", "judge")}
{badge(600, 330, "2", "act")}
'''
    return svg_shell(
        "REV-01", "1D / 4H / 1H / 5M",
        {"judge": "判｜四分屏與唯一紅 EMA50", "act": "做｜5M 純 P 軸與 Killzones", "ban": "禁｜禁掛雜訊均線與 S/R"},
        body,
        "全域同步：商品 ＋ 十字準線 ＋ 紐約時區",
        split=False,
    )


# ==============================================================================
# REV-02：1D 純強動能 K 線（視覺三分法｜auto_bounds 滿版 ＋ 亮青 1D 時框）
# ==============================================================================
def gen_rev_02() -> str:
    closes = [95.6, 96.8, 95.9, 97.6, 98.4, 97.5, 99.2, 100.4, 99.6, 101.4, 102.6, 114.6]
    overrides = {
        11: (102.6, 115.6, 102.0, 114.6),
    }
    candles = build_continuous_candles(closes, open0=94.6, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[92.2 + 0.08 * i for i in range(45)])

    o11, h11, l11, c11 = candles[11]
    assert (c11 - l11) / (h11 - l11) >= 2.0 / 3.0

    b = auto_bounds(
        46, 758, 104, 598, candles,
        extra_prices=[121.8, min(ema) - 0.8],
        n_bars=16, pad_x=22, pad_top_ratio=0.04, pad_bot_ratio=0.06,
    )
    cx11 = b.bx(11)
    y_top, y_bot = b.py(h11), b.py(l11)
    h_tot = y_bot - y_top
    y_t2 = y_top + h_tot * 2.0 / 3.0

    # 右側上卡（滿寬 358x264）：夾在月 Pivot 與 1D EMA50 雙障礙間的 10 根真實震盪 K 棒
    c_trap = build_continuous_candles(
        [100.8, 102.2, 100.4, 102.0, 99.8, 101.6, 100.2, 102.1, 100.6, 101.4],
        open0=100.0,
    )
    b_trap = auto_bounds(832, 1158, 134, 314, c_trap, extra_prices=[103.6, 98.4], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.16)
    y_piv_t, y_ema_t = b_trap.py(103.6), b_trap.py(98.4)

    body = f'''  <text x="46" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">①</tspan><tspan fill="{COLOR_TF}" dx="4">1D</tspan><tspan fill="#93C5FD" dx="4">前日 K 收極端上 1/3</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 確認前方空間開闊無阻</tspan></text>

  <rect x="{cx11 + 22:.1f}" y="102" width="{758 - (cx11 + 22):.1f}" height="{b.py(c11) - 102:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.34"/>
  <text x="{(cx11 + 22 + 758)/2:.1f}" y="148" fill="#34D399" font-size="{FONT_L2}" font-weight="800" text-anchor="middle">上方空間開闊</text>
  <text x="{(cx11 + 22 + 758)/2:.1f}" y="172" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="middle">無 1D EMA50 / 月 Pivot 阻擋</text>
  <path d="M {cx11 + 40:.1f},{b.py(c11) - 6:.1f} L {(cx11 + 22 + 758)/2:.1f},198" fill="none" stroke="#34D399" stroke-width="2.1" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

  <rect x="{cx11 - 46:.1f}" y="{y_top:.1f}" width="92" height="{h_tot/3:.1f}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="{cx11 - 46:.1f}" y1="{y_t2:.1f}" x2="{cx11 + 46:.1f}" y2="{y_t2:.1f}" stroke="#64748B" stroke-width="1.1" stroke-dasharray="3,3" stroke-opacity="0.65"/>
  <text x="{cx11 - 54:.1f}" y="{y_top + h_tot/6 + 5:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">極端上 1/3 收盤</text>

{draw_candles(b, candles, width=18.0, wick_w=1.8, hl={11: CYAN_BOS})}
{draw_ema(b, ema, tf_prefix="1D", dy=24.0)}
{badge(cx11, y_top - 26, "1", "judge")}
{badge((cx11 + 22 + 758)/2, 108, "2", "act")}

{right_veto_header()}
  <!-- 上卡：夾在雙障礙間（滿寬 358x264，10 根真實夾心震盪 K 棒） -->
{veto_card_shell(70, 264, "❌ 夾在雙障礙間", "尷尬卡位直接觀望")}
  <rect x="832" y="{y_piv_t:.1f}" width="326" height="{y_ema_t - y_piv_t:.1f}" fill="#F23645" fill-opacity="0.10"/>
  <line x1="832" y1="{y_piv_t:.1f}" x2="1158" y2="{y_piv_t:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="1154" y="{y_piv_t - 7:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">月 Pivot</text>
{draw_candles(b_trap, c_trap, width=14.0, wick_w=1.6)}
  <line x1="832" y1="{y_ema_t:.1f}" x2="1158" y2="{y_ema_t:.1f}" stroke="{EMA50_RED}" stroke-width="2.0"/>
  <text x="1154" y="{y_ema_t + 19:.1f}" font-size="{FONT_L4}" font-weight="800" text-anchor="end"><tspan fill="{COLOR_TF}">1D</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>

  <!-- 下卡：釘形 / 高重疊 K（滿寬 358x264，完整保留主人分組留距美學） -->
{veto_card_shell(348, 266, "❌ 釘形／高重疊 K", "未收極端 1/3 即無效")}
  <!-- 左組：獨立長上影釘形 K -->
  <text x="898" y="416" fill="#94A3B8" font-size="{FONT_L4}" font-weight="700" text-anchor="middle">長影釘形</text>
  <line x1="898" y1="432" x2="898" y2="592" stroke="#CBD5E1" stroke-width="2.2"/>
  <rect x="886" y="534" width="24" height="36" fill="#8B9BB4" stroke="#F23645" stroke-width="1.8"/>
  <!-- 中間極淡分隔線 -->
  <line x1="974" y1="406" x2="974" y2="596" stroke="#3B455B" stroke-width="1.1" stroke-dasharray="4,4" stroke-opacity="0.55"/>
  <!-- 右組：高重疊無動能 3 根 K 棒 -->
  <text x="1074" y="416" fill="#94A3B8" font-size="{FONT_L4}" font-weight="700" text-anchor="middle">高重疊無動能</text>
  <line x1="1028" y1="444" x2="1028" y2="582" stroke="#64748B" stroke-width="2.1"/>
  <rect x="1017" y="468" width="22" height="86" fill="#161A23" stroke="#64748B" stroke-width="1.4"/>
  <line x1="1072" y1="452" x2="1072" y2="588" stroke="#CBD5E1" stroke-width="2.1"/>
  <rect x="1061" y="476" width="22" height="82" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.4"/>
  <line x1="1116" y1="448" x2="1116" y2="584" stroke="#64748B" stroke-width="2.1"/>
  <rect x="1105" y="472" width="22" height="84" fill="#161A23" stroke="#F23645" stroke-width="1.6"/>
'''
    return svg_shell(
        "REV-02", "1D",
        {"judge": "判｜前日 K 收極端前 1/3", "act": "做｜確認前方開闊無障礙", "ban": "禁｜夾障礙或釘形觀望"},
        body,
        "唯一均線：紅 1D EMA50",
    )


# ==============================================================================
# REV-03：0721 新規｜1H 回調不碰昨日高低位（完整補齊深灰 PDL ＋ 滿版真 K 棒 ＋ 亮青 1H）
# ==============================================================================
def gen_rev_03() -> str:
    closes = [
        95.6, 96.6, 96.0, 97.8, 100.6, 103.4, 106.4, 108.6, 109.8,
        108.4, 109.1, 107.5, 108.1, 106.3, 106.8, 104.9, 103.5, 102.4,
    ]
    overrides = {
        8: (108.6, 110.4, 108.0, 109.8),
        17: (103.5, 103.9, 101.2, 102.4),
    }
    candles = build_continuous_candles(closes, open0=94.8, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[94.2 + 0.14 * i for i in range(45)])

    pdh = 113.0
    pdl = 93.2
    assert max(c[1] for c in candles) < pdh - 2.0
    assert min(c[2] for c in candles) > pdl + 0.5  # 嚴格留在 PDH 與 PDL 之間！

    b = auto_bounds(
        46, 760, 104, 602, candles,
        extra_prices=[pdh + 0.8, pdl - 0.5],
        n_bars=22, pad_x=20, pad_top_ratio=0.04, pad_bot_ratio=0.05,
    )
    y_pdh, y_pdl = b.py(pdh), b.py(pdl)
    cx8, cx17 = b.bx(8), b.bx(17)

    # 右側上反例（真 K 棒微縮：先碰/破淺灰 PDH 假突破反殺）
    c_v1 = build_continuous_candles(
        [98.0, 101.4, 105.2, 108.8, 107.2, 102.6, 98.4, 95.8],
        open0=96.0,
        overrides={3: (105.2, 112.4, 104.8, 107.2), 4: (107.2, 107.6, 102.2, 102.6)},
    )
    bv1 = auto_bounds(814, 976, 114, 286, c_v1, extra_prices=[109.4], pad_x=10, pad_top_ratio=0.10, pad_bot_ratio=0.08)
    y_v1_pdh = bv1.py(109.4)

    # 右側下反例（真 K 棒微縮：V 型急砸實體穿破 1H EMA50）
    c_v2 = build_continuous_candles(
        [99.6, 103.6, 108.2, 106.4, 101.2, 95.6, 96.4, 94.8],
        open0=98.0,
        overrides={4: (106.4, 106.8, 100.8, 101.2), 5: (101.2, 101.6, 95.0, 95.6)},
    )
    e_v2 = calc_ema([c[3] for c in c_v2], period=20, warmup_closes=[98.8] * 25)
    bv2 = auto_bounds(814, 976, 366, 548, c_v2, extra_prices=e_v2, pad_x=10, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    e_v2_pts = " ".join(f"{bv2.bx(i):.1f},{bv2.py(v):.1f}" for i, v in enumerate(e_v2))

    body = f'''  <text x="46" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① </tspan><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#93C5FD"> 慢回調全程未碰昨高低</tspan><tspan fill="#475569">  →  </tspan><tspan fill="#34D399">② 踩穩 </tspan><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#34D399"> EMA50 續攻</tspan></text>

  <!-- PDH 昨日高點（淺灰 #CCCCCC）＆ PDL 昨日低點（深灰 #808080）完整成對呈現 -->
  <line x1="46" y1="{y_pdh:.1f}" x2="760" y2="{y_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.8" stroke-dasharray="7,5" stroke-opacity="0.88"/>
  <text x="756" y="{y_pdh - 10:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDH 昨日高點（回調前嚴禁觸碰）</text>

  <line x1="46" y1="{y_pdl:.1f}" x2="760" y2="{y_pdl:.1f}" stroke="{COLOR_PDL}" stroke-width="1.6" stroke-dasharray="7,5" stroke-opacity="0.85"/>
  <text x="756" y="{y_pdl - 8:.1f}" fill="{COLOR_PDL}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDL 昨日低點（做空鏡像禁碰）</text>

  <line x1="{cx8:.1f}" y1="{y_pdh + 4:.1f}" x2="{cx8:.1f}" y2="{b.py(110.4) - 4:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="3,3"/>
  <text x="{cx8 + 20:.1f}" y="{(y_pdh + b.py(110.4))/2 + 5:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">全程留在 PDH / PDL 內 ✓</text>

  <path d="M {cx8 + 20:.1f},{b.py(109.8):.1f} L {cx17 - 8:.1f},{b.py(105.0):.1f}" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5,4" stroke-opacity="0.72"/>
  <text x="{(cx8 + cx17)/2 + 36:.1f}" y="{(b.py(109.8) + b.py(105.0))/2 - 14:.1f}" fill="#38BDF8" font-size="{FONT_L3}" font-weight="700">低動能慢回調（陰陽漸縮）</text>
  <path d="M {cx17 + 16:.1f},{b.py(102.6):.1f} Q {cx17 + 68:.1f},{b.py(107.6):.1f} {cx17 + 112:.1f},{y_pdh + 18:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=15.5, wick_w=1.7, hl={17: GREEN_TXT})}
{draw_ema(b, ema, tf_prefix="1H", label_pos="right")}
{badge(cx8, b.py(110.4) - 24, "1", "judge")}
{badge(cx17, b.py(103.9) - 26, "2", "act")}

{right_veto_header()}
  <line x1="812" y1="{y_v1_pdh:.1f}" x2="978" y2="{y_v1_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="5,4" stroke-opacity="0.88"/>
  <text x="976" y="{y_v1_pdh - 7:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">PDH</text>
{draw_candles(bv1, c_v1, width=11.0, wick_w=1.5, hl={3: EMA50_RED, 4: EMA50_RED})}
  <circle cx="{bv1.bx(3):.1f}" cy="{bv1.py(112.4):.1f}" r="4.5" fill="#F23645"/>
  <text x="1088" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 先碰/破 PDH</text>
  <text x="1088" y="212" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="600" text-anchor="middle">易成假突破反轉跳過</text>
{veto_divider()}
{draw_candles(bv2, c_v2, width=11.0, wick_w=1.5, hl={4: EMA50_RED, 5: EMA50_RED})}
  <polyline points="{e_v2_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="1.8" stroke-linecap="round"/>
  <text x="1088" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ V型急砸穿均線</text>
  <text x="1088" y="468" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="600" text-anchor="middle">動能消耗過度直接棄單</text>
'''
    return svg_shell(
        "REV-03", "1H",
        {"judge": "判｜慢回調全程未碰昨高低", "act": "做｜確認安全切 4H/1H 看力竭", "ban": "禁｜先碰昨高低或急砸跳過"},
        body,
        "唯一均線：紅 1H EMA50",
    )


# ==============================================================================
# REV-04：4H / 1H 煞車力竭（全面真波段陰陽減速 ＋ auto_bounds 滿版 ＋ 亮青時框）
# ==============================================================================
def gen_rev_04() -> str:
    # 4H（15 根真實盤面：前高推升 → 陰陽交替慢回調減速 → 踩 OB 長下影煞車 → 吞噬確認）
    c4_closes = [
        104.2, 106.8, 108.6, 107.4, 105.6, 106.4, 104.0, 102.2, 102.9, 100.8, 99.4, 98.2, 97.2, 99.0, 103.6,
    ]
    c4 = build_continuous_candles(
        c4_closes, open0=102.4,
        overrides={
            13: (97.2, 99.8, 92.6, 99.0),   # 4H 踩 OB 長下影釘形煞車
            14: (99.0, 104.2, 98.4, 103.6), # 4H 吞噬確認
        },
    )
    e4 = calc_ema([c[3] for c in c4], period=50, warmup_closes=[94.6 + 0.06 * i for i in range(45)])
    b4 = auto_bounds(46, 570, 100, 594, c4, extra_prices=[92.2, 110.2] + e4, pad_x=16, pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 1H（16 根真實盤面：前高回落 → 陰陽交替慢減速 → 1H OB 共振長下影煞車 → 吞噬確認切 5M）
    c1_closes = [
        104.8, 107.2, 108.4, 106.8, 107.4, 105.2, 103.8, 104.4, 102.4, 101.0, 101.5, 99.6, 98.2, 97.0, 98.2, 102.8,
    ]
    c1 = build_continuous_candles(
        c1_closes, open0=103.2,
        overrides={
            14: (97.0, 98.8, 92.8, 98.2),   # 1H 踩 OB 長下影煞車
            15: (98.2, 103.4, 97.6, 102.8), # 1H 吞噬確認收盤
        },
    )
    e1 = calc_ema([c[3] for c in c1], period=50, warmup_closes=[94.6 + 0.06 * i for i in range(45)])
    b1 = auto_bounds(626, 1150, 100, 594, c1, extra_prices=[92.2, 110.2] + e1, pad_x=16, pad_top_ratio=0.06, pad_bot_ratio=0.06)

    body = f'''  <rect x="30" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="78" font-size="16.5" font-weight="800"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="#93C5FD"> 煞車力竭</tspan><tspan fill="#475569"> ｜ </tspan><tspan fill="#E2E8F0">1～2 根長影線／釘形／吞噬</tspan></text>
  <rect x="172" y="{b4.py(97.2):.1f}" width="398" height="{b4.py(93.4) - b4.py(97.2):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1.3" stroke-opacity="0.8"/>
  <text x="186" y="{b4.py(94.4):.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="#FBBF24"> OB 結構位</tspan></text>
{draw_candles(b4, c4, width=15.0, wick_w=1.7, hl={13: CYAN_BOS, 14: GREEN_TXT})}
{draw_ema(b4, e4, tf_prefix="4H", dy=24.0)}
{badge(b4.bx(13), b4.py(99.8) - 28, "1", "judge")}

  <rect x="612" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="630" y="78" font-size="16.5" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#34D399"> 同步見煞車</tspan><tspan fill="#475569"> ｜ </tspan><tspan fill="#E2E8F0">確認收盤 → 切 </tspan><tspan fill="{COLOR_TF}">5M</tspan><tspan fill="#E2E8F0"> 等 BOS</tspan></text>
  <rect x="752" y="{b1.py(97.2):.1f}" width="398" height="{b1.py(93.4) - b1.py(97.2):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1.3" stroke-opacity="0.8"/>
  <text x="766" y="{b1.py(94.4):.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#FBBF24"> OB 共振位</tspan></text>
{draw_candles(b1, c1, width=14.0, wick_w=1.6, hl={14: CYAN_BOS, 15: GREEN_TXT})}
{draw_ema(b1, e1, tf_prefix="1H", dy=24.0)}
{badge(b1.bx(15), b1.py(103.4) - 28, "2", "act")}
  <text x="{b1.bx(15) - 6:.1f}" y="{b1.py(103.4) - 54:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="end"><tspan fill="#34D399">確認收盤 → 切 </tspan><tspan fill="{COLOR_TF}">5M</tspan></text>
'''
    return svg_shell(
        "REV-04", "4H / 1H",
        {"judge": "判｜4H / 1H 同步見煞車力竭", "act": "做｜確認收盤切 5M 等 BOS", "ban": "禁｜未煞車前禁空手接飛刀"},
        body,
        "唯一均線：紅 4H / 1H EMA50",
        split=False,
    )


TARGETS = {
    "REV-01_rev_tf_4.svg": gen_rev_01,
    "REV-02_rev_d1.svg": gen_rev_02,
    "REV-03_rev_1h.svg": gen_rev_03,
    "REV-04_rev_4h.svg": gen_rev_04,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS batch1 v2-final] Built {fname} ({len(svg_txt)} B)")
