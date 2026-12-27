#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第一軌 REV 第 3 批收官（REV-11～13｜持倉管理與時間止損｜100% 全寬滿版真數據引擎）
====================================================================================
- REV-11：風險砍半至 -0.5R（倉位不變・拉近止損；達 0.8~1.0R／連三次受阻／通道內小通道）
- REV-12：平價保護（BE）與 1H EMA50 三階移動止損（觸 Pivot 推 BE → 沿 1H EMA50 後方階梯移損 → 大浮盈緊追 1H 前低）
- REV-13：8 小時時間止損（情境① 連走 8 根 1H 無動能 ＋ 情境② OB 屢觸無法衝出 → 主動平倉保本）
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    COLOR_MONTH, COLOR_OB, COLOR_TF, COLOR_TP,
    CYAN_BOS, EMA50_RED, FONT_L2, FONT_L3, FONT_L4,
    GREEN_TXT, RED_TXT,
    ChartBounds, auto_bounds, build_continuous_candles, calc_ema,
)

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"


def svg_shell(code: str, tf_badge: str, titles: dict, body: str, right_note: str) -> str:
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")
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
    <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#F23645"/>
    </marker>
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
  </defs>
  <text x="20" y="29" font-size="{FONT_L4}" font-weight="700" font-family="ui-monospace,monospace"><tspan fill="#64748B" opacity="0.82">{code}</tspan><tspan fill="#475569" dx="4">·</tspan><tspan fill="{COLOR_TF}" font-weight="800" dx="4">{tf_badge}</tspan></text>
  <text x="1176" y="29" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">{right_note}</text>
{body}
</svg>
'''


def badge(cx: float, cy: float, txt: str, kind: str = "judge") -> str:
    pal = {"judge": ("#0284C7", "#E0F2FE"), "act": ("#059669", "#D1FAE5")}
    fill, stroke = pal[kind]
    return (
        f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="14.5" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>\n'
        f'  <text x="{cx:.1f}" y="{cy + 5.5:.1f}" fill="#FFFFFF" font-size="{FONT_L2}" font-weight="900" text-anchor="middle">{txt}</text>'
    )


def draw_candles(b: ChartBounds, candles, width=18.0, wick_w=1.8, hl=None) -> str:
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


# ==============================================================================
# REV-11：風險砍半至 -0.5R（視覺引導性強化：三次受阻箭頭＋因果流線＋風險面積砍半對比）
# ==============================================================================
def gen_rev_11() -> str:
    # 18 根真實連續 K 棒：進場推進至 0.8~1.0R → 連三次受阻／退化為通道內小通道
    closes = [
        100.6, 101.8, 102.8, 104.2,                              # 0-3: 進場起漲推達 0.8~1.0R
        103.6, 104.4, 103.4, 103.9, 103.2, 104.4, 103.5, 104.0,  # 4-11: 第 1、2 次受阻
        103.3, 104.4, 103.6, 103.8, 103.4, 103.9,                # 12-17: 第 3 次受阻＋小通道停滯
    ]
    overrides = {
        5: (103.6, 104.9, 103.2, 104.4),   # 1st 受阻
        9: (103.2, 104.9, 102.9, 104.4),   # 2nd 受阻
        13: (103.3, 104.9, 103.0, 104.4),  # 3rd 受阻
    }
    candles = build_continuous_candles(closes, open0=100.0, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[98.8 + 0.03 * i for i in range(45)])

    entry_p, sl_old, sl_new, r1_p = 100.0, 95.0, 97.5, 105.0
    b = auto_bounds(54, 1146, 102, 594, candles, extra_prices=[r1_p + 1.4, sl_old - 0.8], n_bars=22, pad_x=20, pad_top_ratio=0.05, pad_bot_ratio=0.05)
    y_r1, y_e, y_new, y_old = b.py(r1_p), b.py(entry_p), b.py(sl_new), b.py(sl_old)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema))

    x_split = b.bx(13) + 18
    # 三次受阻鮮明小紅箭頭（1st / 2nd / 3rd）
    rej_arrows = ""
    for lbl, idx in [("1st", 5), ("2nd", 9), ("3rd", 13)]:
        rx = b.bx(idx)
        ry_top = b.py(106.0)
        ry_tip = b.py(105.0) - 3
        rej_arrows += (
            f'  <line x1="{rx:.1f}" y1="{ry_top:.1f}" x2="{rx:.1f}" y2="{ry_tip:.1f}" stroke="#F23645" stroke-width="2.0" marker-end="url(#arrR)"/>\n'
            f'  <text x="{rx:.1f}" y="{ry_top - 5:.1f}" fill="#FB7185" font-size="{FONT_L4}" font-weight="800" text-anchor="middle" font-family="ui-monospace,monospace">{lbl}</text>\n'
        )

    body = f'''  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="79" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 浮盈 0.8~1.0R 或連三阻停滯</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 倉位不變・拉近止損至 -0.5R</tspan></text>

  <!-- 左半原風險區（-1.0R 淡紅） vs 右半砍半後新風險區（-0.5R 淡紅）＋ 已移除 50% 風險（淡綠） -->
  <rect x="54" y="{y_e:.1f}" width="{x_split - 54:.1f}" height="{y_old - y_e:.1f}" fill="#F23645" fill-opacity="0.08"/>
  <rect x="{x_split:.1f}" y="{y_e:.1f}" width="{1146 - x_split:.1f}" height="{y_new - y_e:.1f}" fill="#F23645" fill-opacity="0.12"/>
  <rect x="{x_split:.1f}" y="{y_new:.1f}" width="{1146 - x_split:.1f}" height="{y_old - y_new:.1f}" fill="#10B981" fill-opacity="0.09" stroke="#10B981" stroke-width="1" stroke-dasharray="4,4" stroke-opacity="0.45"/>
  <text x="{(x_split + 1146)/2 + 12:.1f}" y="{(y_new + y_old)/2 + 5:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">✓ 已移除 50% 風險（倉位不變）</text>

  <!-- 0.8~1.0R 目標阻力線 -->
  <line x1="54" y1="{y_r1:.1f}" x2="1146" y2="{y_r1:.1f}" stroke="{COLOR_TP}" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.82"/>
  <text x="1140" y="{y_r1 - 9:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">浮盈 0.8～1.0R 阻力區</text>

  <!-- 通道內小通道紅虛框 ＋ 三次受阻向下紅箭頭 -->
  <rect x="{b.bx(4) - 14:.1f}" y="{b.py(105.0):.1f}" width="{b.bx(17) - b.bx(4) + 28:.1f}" height="{b.py(102.7) - b.py(105.0):.1f}" fill="#F23645" fill-opacity="0.07" stroke="#F23645" stroke-width="1.3" stroke-dasharray="5,4"/>
{rej_arrows}
  <text x="{b.bx(17) + 14:.1f}" y="{b.py(103.8) + 5:.1f}" fill="#FB7185" font-size="{FONT_L3}" font-weight="800">通道內小通道停滯</text>

  <!-- 因果引導虛線：從第 3 次受阻流向右下方移損動作 -->
  <path d="M {b.bx(17) + 8:.1f},{b.py(102.7) + 4:.1f} Q {b.bx(18) + 22:.1f},{y_e:.1f} {x_split + 24:.1f},{y_new - 12:.1f}" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="5,4" stroke-opacity="0.78" marker-end="url(#arrG)"/>

  <!-- 進場線 / 新止損 -0.5R / 原止損 -1.0R -->
  <line x1="54" y1="{y_e:.1f}" x2="1146" y2="{y_e:.1f}" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="6,5" stroke-opacity="0.72"/>
  <text x="1140" y="{y_e - 8:.1f}" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="700" text-anchor="end">進場 Entry（0R）</text>

  <line x1="{x_split:.1f}" y1="{y_new:.1f}" x2="1146" y2="{y_new:.1f}" stroke="#34D399" stroke-width="2.6" stroke-dasharray="8,4"/>
  <text x="1140" y="{y_new - 10:.1f}" fill="#34D399" font-size="{FONT_L2}" font-weight="800" text-anchor="end">新止損 -0.5R（風險砍半）</text>

  <line x1="54" y1="{y_old:.1f}" x2="{x_split + 40:.1f}" y2="{y_old:.1f}" stroke="#F23645" stroke-width="2.2"/>
  <text x="58" y="{y_old - 9:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800">原止損 SL（-1.0R）</text>

  <!-- 止損上移大箭頭 -->
  <line x1="{x_split:.1f}" y1="{y_old - 4:.1f}" x2="{x_split:.1f}" y2="{y_new + 10:.1f}" stroke="#34D399" stroke-width="3.6" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=15.0, wick_w=1.6, hl={5: CYAN_BOS, 9: CYAN_BOS, 13: CYAN_BOS})}
  <polyline points="{ema_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="1.8" stroke-opacity="0.72" stroke-linecap="round"/>

{badge(b.bx(9), b.py(106.0) - 34, "1", "judge")}
{badge(x_split - 24, y_new - 20, "2", "act")}
'''
    return svg_shell(
        "REV-11", "5M",
        {"judge": "判｜0.8~1.0R 或連三阻停滯", "act": "做｜拉近止損砍半至 -0.5R", "ban": "禁｜嚴禁過早出半倉稀釋大R"},
        body,
        "風控核心：5M 進場後均虧壓縮至 -0.5R（絕不出半倉）",
    )


# ==============================================================================
# REV-12：依 v5 Day 2 原文精準校正（階梯移損嚴格置於 1H EMA50 後方下方 ＋ 兩階緊追 1H 結構前低）
# ==============================================================================
def gen_rev_12() -> str:
    closes = [
        98.4, 99.8, 101.6, 103.6, 105.6,                        # 0-4: 進場起漲觸首個 Pivot → 推 BE (0R)
        104.6, 104.0, 105.4, 107.6, 109.6, 110.6,               # 5-10: 第一波主升
        109.4, 108.6, 109.8, 112.2, 114.6, 115.8,               # 11-16: 第二波創高（沿 1H EMA50 後方階梯移損）
        114.4, 113.4, 114.8, 117.4, 119.6, 120.8,               # 17-22: 大浮盈形成 1H 結構前低 1 (112.8)
        119.4, 118.4, 119.8, 122.4, 124.2,                      # 23-27: 續創新高形成更緊的 1H 結構前低 2 (117.8)
        122.0, 119.4, 116.2, 115.2,                             # 28-31: Bar 30 實體打破前低 2 鎖利出場！
    ]
    overrides = {
        4: (103.6, 106.0, 103.2, 105.6),    # 觸首個 Pivot
        18: (114.4, 114.8, 112.8, 113.4),   # 1H 結構前低 1 = 112.8
        24: (119.4, 119.8, 117.8, 118.4),   # 1H 結構前低 2 = 117.8（更緊鎖利！）
        30: (119.4, 119.8, 115.6, 116.2),   # 實體打破前低 2 鎖利出場
    }
    candles = build_continuous_candles(closes, open0=97.6, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[96.8 + 0.05 * i for i in range(50)])

    entry_p, sl_p, piv_p, st1_p, st2_p = 98.2, 95.0, 105.4, 112.8, 117.8
    # 嚴格依 v5 Day 2 原話斷言：階梯移損線 s1/s2/s3 必須 100% 在紅 1H EMA50 的「後方（下方）」！
    s1_p = round(ema[4] - 1.2, 2)
    s2_p = round(ema[11] - 1.2, 2)
    s3_p = round(ema[17] - 1.2, 2)
    assert s1_p < ema[4] and s2_p < ema[11] and s3_p < ema[17]  # 100% 數學鎖死在 1H EMA50 後方（下方）！

    b = auto_bounds(54, 1146, 98, 594, candles, extra_prices=[sl_p - 0.8, 125.6, s1_p] + ema, n_bars=34, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.05)
    y_piv, y_e, y_sl, y_st1, y_st2 = b.py(piv_p), b.py(entry_p), b.py(sl_p), b.py(st1_p), b.py(st2_p)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema))

    step_pts = (
        f"{b.bx(4):.1f},{b.py(s1_p):.1f} {b.bx(11):.1f},{b.py(s1_p):.1f} "
        f"{b.bx(11):.1f},{b.py(s2_p):.1f} {b.bx(17):.1f},{b.py(s2_p):.1f} "
        f"{b.bx(17):.1f},{b.py(s3_p):.1f} {b.bx(21):.1f},{b.py(s3_p):.1f}"
    )

    body = f'''  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="79" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 觸 Pivot 推 BE</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 沿</tspan><tspan fill="{COLOR_TF}" dx="4">1H</tspan><tspan fill="#34D399" dx="4">EMA50 後方移損・大浮盈兩階緊追前低</tspan></text>

  <!-- 首個 Pivot 樞軸線 -->
  <line x1="54" y1="{y_piv:.1f}" x2="{b.bx(7):.1f}" y2="{y_piv:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="58" y="{y_piv - 8:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L3}" font-weight="800">首個 Pivot 樞軸線</text>

  <!-- 原止損 SL → 推 BE 0R -->
  <line x1="54" y1="{y_sl:.1f}" x2="{b.bx(6):.1f}" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="2.0"/>
  <text x="58" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800">原止損 SL</text>
  <line x1="{b.bx(4):.1f}" y1="{y_sl - 4:.1f}" x2="{b.bx(4):.1f}" y2="{b.py(s1_p) + 8:.1f}" stroke="#34D399" stroke-width="2.6" marker-end="url(#arrG)"/>
  <text x="{b.bx(4) + 12:.1f}" y="{b.py(s1_p) + 18:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">推 BE（0R）</text>

  <!-- 階段 2：嚴格沿 1H EMA50 後方（下方）階梯移損 -->
  <polyline points="{step_pts}" fill="none" stroke="#34D399" stroke-width="2.4" stroke-dasharray="7,4"/>
  <line x1="{b.bx(14):.1f}" y1="{b.py(s1_p) - 2:.1f}" x2="{b.bx(14):.1f}" y2="{b.py(s2_p) + 6:.1f}" stroke="#34D399" stroke-width="2.0" marker-end="url(#arrG)"/>
  <line x1="{b.bx(19):.1f}" y1="{b.py(s2_p) - 2:.1f}" x2="{b.bx(19):.1f}" y2="{b.py(s3_p) + 6:.1f}" stroke="#34D399" stroke-width="2.0" marker-end="url(#arrG)"/>
  <text x="{b.bx(16):.1f}" y="{b.py(s1_p) + 18:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="#34D399">階段 2：沿</tspan><tspan fill="{COLOR_TF}" dx="3">1H</tspan><tspan fill="#F23645" dx="3">EMA50</tspan><tspan fill="#34D399" dx="3">後方（下方）階梯移損</tspan></text>

  <!-- 階段 3：大浮盈兩階越追越緊鎖住 1H 結構前低（v5 Day 2 1:35:30 原意） -->
  <line x1="{b.bx(18) - 10:.1f}" y1="{y_st1:.1f}" x2="{b.bx(24):.1f}" y2="{y_st1:.1f}" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,4"/>
  <line x1="{b.bx(21):.1f}" y1="{b.py(s3_p) - 4:.1f}" x2="{b.bx(21):.1f}" y2="{y_st1 + 10:.1f}" stroke="#34D399" stroke-width="2.2" stroke-dasharray="4,3" marker-end="url(#arrG)"/>
  <text x="{b.bx(21) - 12:.1f}" y="{y_st1 + 22:.1f}" fill="#34D399" font-size="{FONT_L4}" font-weight="800" text-anchor="end">鎖前低 1</text>

  <line x1="{b.bx(24) - 10:.1f}" y1="{y_st2:.1f}" x2="1144" y2="{y_st2:.1f}" stroke="#34D399" stroke-width="2.4" stroke-dasharray="7,4"/>
  <line x1="{b.bx(25):.1f}" y1="{y_st1 - 4:.1f}" x2="{b.bx(25):.1f}" y2="{y_st2 + 10:.1f}" stroke="#34D399" stroke-width="2.2" stroke-dasharray="4,3" marker-end="url(#arrG)"/>
  <text x="{b.bx(30) - 24:.1f}" y="{b.py(115.6) + 33:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="end"><tspan fill="#34D399">創高鎖前低 2 → 打破</tspan><tspan fill="{COLOR_TF}" dx="3">1H</tspan><tspan fill="#34D399" dx="3">結構鎖利出場</tspan></text>
  <text x="{b.bx(26):.1f}" y="{b.py(124.2) - 16:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">大浮盈・不設固定止盈天花板</text>

{draw_candles(b, candles, width=11.5, wick_w=1.4, hl={4: CYAN_BOS, 30: GREEN_TXT})}
  <polyline points="{ema_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.1" stroke-linecap="round"/>
  <text x="{b.bx(31) + 10:.1f}" y="{b.py(ema[-1]) + 5:.1f}" font-size="{FONT_L3}" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>

{badge(b.bx(4), b.py(106.0) - 26, "1", "judge")}
{badge(b.bx(30), b.py(115.6) + 28, "2", "act")}
'''
    return svg_shell(
        "REV-12", "1H",
        {"judge": "判｜觸 Pivot 或 1H 結構推進", "act": "做｜推 BE 並沿 1H EMA50 移損", "ban": "禁｜不設固定止盈讓利潤奔跑"},
        body,
        "v5 Day 2 22:01 / 1:35:30｜1H EMA50 後方移損 ＋ 緊追結構前低",
    )


# ==============================================================================
# REV-13：8 小時時間止損｜雙情境滿版真波段（情境① 連走 8 根 1H 無動能 ＋ 情境② OB 屢觸不彈）
# ==============================================================================
def gen_rev_13() -> str:
    # 左框：進場後連走 8 根 1H 橫盤無動能 → 第 8 根收線主動保本離場
    c_l = build_continuous_candles(
        [98.6, 100.2, 100.6, 99.8, 100.5, 99.6, 100.4, 99.7, 100.3, 99.8],
        open0=97.6,
    )
    bl = auto_bounds(46, 568, 104, 592, c_l, extra_prices=[103.6, 95.8], n_bars=12, pad_x=18, pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右框：多次回踩 OB 屢觸無法衝出（動能消耗）→ 主動手動平倉（優於減半硬扛）
    c_r = build_continuous_candles(
        [102.4, 100.2, 101.6, 99.6, 101.0, 99.4, 100.4, 99.2, 95.8],
        open0=103.4, overrides={8: (99.2, 99.6, 95.2, 95.8)},
    )
    br = auto_bounds(628, 1150, 104, 592, c_r, extra_prices=[104.2, 94.6], n_bars=11, pad_x=18, pad_top_ratio=0.06, pad_bot_ratio=0.06)

    xl0, xl1 = bl.bx(2) - 14, bl.bx(9) + 14
    yt_l, yb_l = bl.py(101.6), bl.py(98.6)
    h_lbls = "".join(
        f'  <text x="{bl.bx(i+2):.1f}" y="{yb_l + 22:.1f}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">{i+1}H</text>\n'
        for i in range(8)
    )

    body = f'''  <!-- 左框：情境 ① 橫盤滿 8 根 1H 無動能 -->
  <rect x="30" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="78" font-size="16.5" font-weight="800"><tspan fill="#93C5FD">情境 ①</tspan><tspan fill="#E2E8F0" dx="6">連走 8 根</tspan><tspan fill="{COLOR_TF}" dx="4">1H</tspan><tspan fill="#E2E8F0" dx="4">橫盤無動能</tspan></text>

  <rect x="{xl0:.1f}" y="{yt_l:.1f}" width="{xl1 - xl0:.1f}" height="{yb_l - yt_l:.1f}" fill="#F59E0B" fill-opacity="0.11" stroke="{COLOR_OB}" stroke-width="1.4" stroke-dasharray="6,4"/>
  <text x="{(xl0 + xl1)/2:.1f}" y="{yt_l - 12:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">8 小時橫盤不推（時間止損觸發）</text>
  <line x1="46" y1="{bl.py(97.0):.1f}" x2="568" y2="{bl.py(97.0):.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="562" y="{bl.py(97.0) - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">原止損 SL</text>
{h_lbls}
  <path d="M {bl.bx(9) + 16:.1f},{bl.py(99.8):.1f} L {bl.bx(11) + 12:.1f},{bl.py(99.8):.1f}" fill="none" stroke="#34D399" stroke-width="2.4" marker-end="url(#arrG)"/>
  <text x="{bl.bx(10) + 14:.1f}" y="{bl.py(99.8) - 12:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">主動保本平倉</text>
{draw_candles(bl, c_l, width=16.5, wick_w=1.7, hl={9: GREEN_TXT})}
{badge((xl0 + xl1)/2, yt_l - 42, "1", "judge")}

  <!-- 右框：情境 ② OB 屢觸無法衝出（動能消耗） -->
  <rect x="612" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="630" y="78" font-size="16.5" font-weight="800"><tspan fill="#34D399">情境 ②</tspan><tspan fill="#FBBF24" dx="6">OB</tspan><tspan fill="#E2E8F0" dx="4">屢觸無法衝出（動能消耗）</tspan></text>

  <rect x="640" y="{br.py(100.4):.1f}" width="498" height="{br.py(98.4) - br.py(100.4):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1.3" stroke-opacity="0.82"/>
  <text x="652" y="{br.py(98.7):.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800">多次回踩 OB 卻無法彈出</text>
  <line x1="628" y1="{br.py(96.6):.1f}" x2="1150" y2="{br.py(96.6):.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="634" y="{br.py(96.6) - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L4}" font-weight="800">原止損 SL</text>
  <text x="{br.bx(7):.1f}" y="{br.py(102.6):.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">第 3～4 次不彈即果斷抽身</text>
  <text x="{br.bx(8):.1f}" y="{br.py(95.2) + 22:.1f}" fill="#FB7185" font-size="{FONT_L4}" font-weight="800" text-anchor="middle">硬扛易遭掃損</text>
{draw_candles(br, c_r, width=18.0, wick_w=1.8, hl={7: GREEN_TXT, 8: EMA50_RED})}
{badge(br.bx(7), br.py(100.4) - 28, "2", "act")}
'''
    return svg_shell(
        "REV-13", "1H",
        {"judge": "判｜連走 8 根 1H 或 OB 不彈", "act": "做｜主動手動平倉保本離場", "ban": "禁｜死寂橫盤勿減半硬扛"},
        body,
        "時間風控：1H 時框 8 根上限（久盤必先掃）",
    )


TARGETS = {
    "REV-11_rev_tl_be.svg": gen_rev_11,
    "REV-12_rev_tl_trail.svg": gen_rev_12,
    "REV-13_rev_tl_time_exit.svg": gen_rev_13,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS batch3 finale] Built {fname} ({len(svg_txt)} B)")
