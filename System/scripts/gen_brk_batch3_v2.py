#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第二軌第 3 批：BRK-11 ~ BRK-15（禁止情境 ＋ 0721 掛撤單 ＋ +1.2R 零風險 ＋ 4R 斐波鎖利 ＋ 停盤紅線）
====================================================================================================
嚴守《策略圖說_SVG製圖守則》：四均線真算置於 K 棒下層、auto_bounds 滿版、純矢量 ✕、OB 1px/0.36 細框、無右上灰字。
"""
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    COLOR_OB, COLOR_PDH, COLOR_PDL, COLOR_TF, CYAN_BOS, EMA50_RED,
    FONT_L2, FONT_L3, FONT_L4, GREEN_OB, GREEN_TXT, RED_TXT,
    auto_bounds, build_continuous_candles, calc_ema, veto_card_shell,
)
from gen_rev_batch1_v2 import badge, draw_candles, svg_shell
from gen_brk_batch1_v2 import MA8_COL, MA21_COL, MA50_COL, MA200_COL, draw_4ma

OUT_DIR = Path(r"C:\Trading Vault\02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解")
GE = '<tspan font-family="Arial,sans-serif">&#8805;</tspan>'


# ==============================================================================
# BRK-11：100% 禁止情境（左：純卡昨高低內部震盪 ｜ 右：遠離 8EMA 貼 4H 200SMA）
# ==============================================================================
def gen_brk_11() -> str:
    cl = build_continuous_candles(
        [98.4, 100.6, 97.4, 100.8, 97.2, 100.4, 97.6, 100.2, 97.8, 99.6, 98.2],
        open0=97.6,
    )
    bl = auto_bounds(46, 568, 106, 592, cl, extra_prices=[95.4, 102.8], n_bars=12, pad_x=16, pad_top_ratio=0.06, pad_bot_ratio=0.06)
    y_pdh, y_pdl = bl.py(101.8), bl.py(96.4)

    cr = build_continuous_candles(
        [96.4, 97.8, 99.6, 101.8, 104.2, 106.4, 105.0, 102.2, 99.8, 98.4],
        open0=95.8, overrides={5: (104.2, 107.2, 103.8, 106.4)},
    )
    br = auto_bounds(628, 1150, 106, 592, cr, extra_prices=[94.8, 108.6], n_bars=11, pad_x=16, pad_top_ratio=0.06, pad_bot_ratio=0.06)
    e8_r = calc_ema([c[3] for c in cr], 8, warmup_closes=[95.2] * 12)
    p8_r = " ".join(f"{br.bx(i):.1f},{br.py(v):.1f}" for i, v in enumerate(e8_r))
    y_200 = br.py(106.8)

    body = f'''  <!-- 左禁區：全程卡昨高低內純震盪 -->
  <rect x="28" y="46" width="558" height="572" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="46" y="76" font-size="16" font-weight="800"><tspan fill="#FB7185">✕ 禁區 ①</tspan><tspan fill="#E2E8F0" dx="5">全程卡在昨高低內純震盪</tspan></text>
  <line x1="46" y1="{y_pdh:.1f}" x2="568" y2="{y_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="560" y="{y_pdh - 8:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDH 昨日高點</text>
  <line x1="46" y1="{y_pdl:.1f}" x2="568" y2="{y_pdl:.1f}" stroke="{COLOR_PDL}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="560" y="{y_pdl + 18:.1f}" fill="{COLOR_PDL}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDL 昨日低點</text>
  <text x="48" y="{y_pdh - 8:.1f}" fill="#FCA5A5" font-size="{FONT_L3}" font-weight="800">未破出昨高低・上下雙巴（100% 跳過）</text>
{draw_candles(bl, cl, width=17.0, wick_w=1.6)}

  <!-- 右禁區：遠離 8EMA 硬撞 4H 200SMA -->
  <rect x="614" y="46" width="558" height="572" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="632" y="76" font-size="16" font-weight="800"><tspan fill="#FB7185">✕ 禁區 ②</tspan><tspan fill="#E2E8F0" dx="5">遠離 8EMA 貼</tspan><tspan fill="{COLOR_TF}" dx="4">4H</tspan><tspan fill="{MA200_COL}" dx="4">200SMA</tspan></text>
  <line x1="628" y1="{y_200:.1f}" x2="1150" y2="{y_200:.1f}" stroke="{MA200_COL}" stroke-width="2.2"/>
  <text x="1142" y="{y_200 - 9:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="end"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{MA200_COL}" dx="4">200SMA 強天花板</tspan></text>
  <polyline points="{p8_r}" fill="none" stroke="{MA8_COL}" stroke-width="1.8"/>
  <text x="{br.bx(4) + 18:.1f}" y="{br.py(e8_r[4]) + 34:.1f}" fill="{MA8_COL}" font-size="13.5" font-weight="800">8EMA（乖離過大）</text>
  <line x1="{br.bx(5):.1f}" y1="{br.py(106.4):.1f}" x2="{br.bx(5):.1f}" y2="{br.py(e8_r[5]):.1f}" stroke="#F23645" stroke-width="1.6" stroke-dasharray="4,3"/>
{draw_candles(br, cr, width=17.0, wick_w=1.6, hl={5: EMA50_RED})}
  <circle cx="{br.bx(5):.1f}" cy="{y_200:.1f}" r="5.5" fill="#F23645"/>
  <text x="{br.bx(5) + 14:.1f}" y="{br.py(104.2):.1f}" fill="#FCA5A5" font-size="{FONT_L3}" font-weight="800">撞大均線直接反殺</text>
'''
    return svg_shell(
        "BRK-11", "5M / 4H",
        {"judge": "判｜卡昨高低內或撞 4H 200SMA", "act": "做｜直接切下一品種找 A+ 機會", "ban": "禁｜此兩類盤面 100% 跳過不做"},
        body, "", split=False,
    )


# ==============================================================================
# BRK-12：4 倍手數與 0721 掛單撤單紅線（左主圖 ＋ 右雙滿寬撤單紅線卡）
# ==============================================================================
def gen_brk_12() -> str:
    closes = [
        97.8, 98.8, 98.2, 99.0, 98.4, 99.1,   # 0-5: 壓縮箱體
        102.4,                                  # 6: ① 突破 K 收盤，掛 4 的倍數 Limit
        100.8, 99.8,                            # 7-8: ② 2 根 K 內回踩突破結構精準成交
        102.6, 105.0,                           # 9-10: 順暢推進
    ]
    overrides = {6: (99.1, 102.8, 98.9, 102.4), 8: (100.8, 101.0, 99.2, 99.8)}
    candles = build_continuous_candles(closes, open0=97.2, overrides=overrides)
    entry_p, sl_p = 99.6, 97.6
    r12_p = entry_p + 1.2 * (entry_p - sl_p)  # 102.0
    tp_p = entry_p + 3.0 * (entry_p - sl_p)   # 105.6
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[96.4, tp_p + 0.8], n_bars=14, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    x8 = b.bx(8)

    # 右上卡：✕ 逾 2 根 K 未成交秒撤
    cv1 = build_continuous_candles([98.6, 99.2, 102.4, 102.8, 102.2, 103.0, 102.4], open0=98.2, overrides={2: (99.2, 102.8, 99.0, 102.4)})
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[97.6, 104.2], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_lim1 = bv1.py(99.6)

    # 右下卡：✕ 未成交先觸 1:1.2R 秒撤
    cv2 = build_continuous_candles([98.6, 99.2, 102.2, 103.8, 105.0, 103.6, 101.0], open0=98.2, overrides={2: (99.2, 102.4, 99.0, 102.2)})
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[97.6, 106.0], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_lim2, y_12 = bv2.py(99.6), bv2.py(103.8)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 4 倍手數（0.04/0.4/4）結構掛 Limit</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 2 根 K 內成交</tspan></text>

  <rect x="{x8:.1f}" y="{y_tp:.1f}" width="{756 - x8:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x8:.1f}" y="{y_e:.1f}" width="{756 - x8:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <line x1="{b.bx(6) - 10:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="748" y="{y_e + 19:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">Limit 成交（市價進收 Pinbar 秒平）</text>
  <line x1="{b.bx(5):.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="748" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">SL = 1.0R</text>
  <text x="{b.bx(7):.1f}" y="{b.py(100.8) - 14:.1f}" fill="#94A3B8" font-size="13.5" font-weight="800" text-anchor="middle">1K</text>
  <text x="{b.bx(8):.1f}" y="{b.py(99.2) + 20:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="middle">2K 內成交</text>
  <text x="748" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">4 倍手數方便平 25%</text>

{draw_candles(b, candles, width=17.5, wick_w=1.7, hl={6: CYAN_BOS, 8: GREEN_TXT})}
{badge(b.bx(6), b.py(102.8) - 24, "1", "judge")}
{badge(x8, b.py(101.0) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 逾 2 根 K 未成交", "第 2 根收盤沒回踩秒撤單")}
  <line x1="832" y1="{y_lim1:.1f}" x2="1158" y2="{y_lim1:.1f}" stroke="#34D399" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="1152" y="{y_lim1 - 7:.1f}" fill="#FCA5A5" font-size="13.5" font-weight="800" text-anchor="end">掛單懸空 → 秒撤</text>
{draw_candles(bv1, cv1, width=15.0, wick_w=1.5, hl={4: EMA50_RED})}
  <text x="{bv1.bx(3):.1f}" y="{bv1.py(103.2) - 6:.1f}" fill="#94A3B8" font-size="13" font-weight="700" text-anchor="middle">1K</text>
  <text x="{bv1.bx(4):.1f}" y="{bv1.py(103.2) - 6:.1f}" fill="#FB7185" font-size="13" font-weight="800" text-anchor="middle">2K 撤</text>

{veto_card_shell(328, 288, "✕ 先衝 1:1.2R 未成交", "已跑離場立刻撤單不追")}
  <line x1="832" y1="{y_12:.1f}" x2="1158" y2="{y_12:.1f}" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="836" y="{y_12 - 10:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800">先觸 1:1.2R → 秒撤</text>
  <line x1="832" y1="{y_lim2:.1f}" x2="1158" y2="{y_lim2:.1f}" stroke="#34D399" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=15.0, wick_w=1.5, hl={3: EMA50_RED})}
'''
    return svg_shell(
        "BRK-12", "5M / 15M",
        {"judge": "判｜用 4 倍手數於結構掛 Limit", "act": "做｜2 根 K 內回踩成交啟動", "ban": "禁｜逾 2K 或先觸 1:1.2R 秒撤"},
        body, "",
    )


# ==============================================================================
# BRK-13：+1.2R 零風險點（26 根細膩多浪 ＋ 真算四均線 ＋ 壓縮破位回踩進場 ＋ 平 25% 鎖 +0.3R ＋ 移損）
# ==============================================================================
def gen_brk_13() -> str:
    closes = [
        96.4, 97.2, 98.2, 97.8, 98.8,           # 0-4: 順勢上推至箱體前緣
        99.4, 98.6, 99.5, 98.8, 99.4,           # 5-9: 窄箱壓縮蓄力（前低支撐 ~98.3）
        101.6,                                   # 10: 大實體強勢破位
        100.8, 100.2,                            # 11-12: 回踩突破結構進場（Entry=100.0, SL=98.0, 1R=2.0）
        100.9, 101.6, 101.2, 102.6,              # 13-16: 細膩推進，Bar 16 觸及 +1.2R (102.4)！
        102.0, 101.2, 101.8, 103.2, 104.4,       # 17-21: 零風險回測新止損上方後再次啟動
        103.8, 105.2, 106.4, 107.2,              # 22-25: 剩餘 75% 順 8/21 EMA 安心奔跑至 +3.6R
    ]
    overrides = {
        5:  (98.8, 99.7, 98.5, 99.4),
        9:  (98.8, 99.7, 98.4, 99.4),
        10: (99.4, 102.0, 99.2, 101.6),          # 突破 K
        12: (100.8, 101.0, 99.8, 100.2),         # 回踩進場
        16: (101.2, 102.8, 101.0, 102.6),        # ① 觸及 +1.2R (102.4)
        18: (102.0, 102.2, 100.4, 101.2),        # 零風險回踩測試（守住新止損上方）
        25: (106.4, 107.6, 106.2, 107.2),
    }
    candles = build_continuous_candles(closes, open0=95.8, overrides=overrides)
    entry_p, sl_old, r12_p, sl_new = 100.0, 98.0, 102.4, 99.4
    assert abs((r12_p - entry_p) / (entry_p - sl_old) - 1.2) < 1e-6
    assert candles[16][1] >= r12_p and candles[18][2] > sl_new

    b = auto_bounds(
        52, 1148, 104, 594, candles,
        extra_prices=[94.6, 108.8], n_bars=28, pad_x=18, pad_top_ratio=0.06, pad_bot_ratio=0.06,
    )
    y_e, y_old, y_12, y_new = b.py(entry_p), b.py(sl_old), b.py(r12_p), b.py(sl_new)
    x10, x12, x16 = b.bx(10), b.bx(12), b.bx(16)

    w8 = [95.2 + 0.08 * i for i in range(15)]
    w21 = [94.4 + 0.06 * i for i in range(30)]
    w50 = [93.4 + 0.04 * i for i in range(60)]
    w200 = [92.2 + 0.01 * i for i in range(210)]

    body = f'''  <rect x="28" y="46" width="1144" height="572" rx="6" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="76" font-size="16.5" font-weight="800"><tspan fill="#93C5FD">① 觸及 +1.2R 零風險點</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 先平 25%（鎖 +0.3R）＋ 止損拉至破位前低附近</tspan></text>
  <text x="1146" y="76" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="end">三目標：1.移風險 → 2.最大化 → 3.鎖利潤</text>

  <!-- 壓縮箱體（破位前低支撐區） -->
  <rect x="{b.bx(5) - 8:.1f}" y="{b.py(99.8):.1f}" width="{b.bx(9) - b.bx(5) + 16:.1f}" height="{b.py(98.3) - b.py(99.8):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{b.bx(7):.1f}" y="{b.py(99.8) - 10:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800" text-anchor="middle">壓縮箱體前低</text>

  <!-- +1.2R 觸發線 -->
  <line x1="{x12 - 12:.1f}" y1="{y_12:.1f}" x2="{b.bx(25):.1f}" y2="{y_12:.1f}" stroke="#34D399" stroke-width="1.7" stroke-dasharray="7,4"/>
  <text x="{x16 - 20:.1f}" y="{y_12 - 10:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">+1.2R 零風險點（1 手平 0.25，落袋鎖 +0.3R）</text>

  <!-- 進場價參考線 -->
  <line x1="{x12 - 12:.1f}" y1="{y_e:.1f}" x2="{x16 + 24:.1f}" y2="{y_e:.1f}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.65"/>
  <text x="56" y="{y_e - 8:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700">未達 +1.2R 前不減險（正常承擔 -1R）</text>

  <!-- 原止損 SL (-1R) → 拉近至破位前低附近 -->
  <line x1="54" y1="{y_old:.1f}" x2="{x16 + 18:.1f}" y2="{y_old:.1f}" stroke="#F23645" stroke-width="2.0"/>
  <text x="{b.bx(6):.1f}" y="{y_old + 20:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800">原止損 SL（-1.0R）</text>

  <line x1="{x16:.1f}" y1="{y_new:.1f}" x2="{b.bx(25):.1f}" y2="{y_new:.1f}" stroke="#34D399" stroke-width="2.3" stroke-dasharray="8,4"/>
  <text x="{b.bx(25) - 6:.1f}" y="{y_new + 22:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">新止損：破位前低附近（剩餘 75% 零風險奔跑）</text>

  <!-- 止損上移大箭頭 -->
  <line x1="{x16:.1f}" y1="{y_old - 4:.1f}" x2="{x16:.1f}" y2="{y_new + 9:.1f}" stroke="#34D399" stroke-width="3.0" marker-end="url(#arrG)"/>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=True, label_x=b.bx(25) + 12)}
{draw_candles(b, candles, width=13.5, wick_w=1.5, hl={10: CYAN_BOS, 12: CYAN_BOS, 16: GREEN_TXT})}
{badge(x16, b.py(102.8) - 24, "1", "judge")}
{badge(x16 + 34, y_new - 18, "2", "act")}
'''
    return svg_shell(
        "BRK-13", "5M / 15M",
        {"judge": "判｜未達 1.2R 不動・觸及即啟動", "act": "做｜平 25% 鎖 +0.3R ＋ 拉近止損", "ban": "禁｜未達 +1.2R 前禁提前減險"},
        body, "", split=False,
    )


# ==============================================================================
# BRK-14：4R 斐波鎖利刻度（0 / 0.25 / 0.6 / 0.75 / 1）＋ 右側三情境主觀處置
# ==============================================================================
def gen_brk_14() -> str:
    # 左 65% 主圖：從 0 (100.0) 一路拉到 1 (110.0, >4R)，完整畫出 0 / 0.25 / 0.6 / 0.75 / 1 斐波鎖利刻度！
    closes = [
        100.4, 101.4, 102.6, 102.0, 103.6, 104.8, 104.2, 106.0, 107.6, 106.8, 108.6, 110.0, 109.2,
    ]
    candles = build_continuous_candles(closes, open0=99.8, overrides={11: (108.6, 110.2, 108.4, 110.0)})
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[98.8, 111.4], n_bars=15, pad_x=16, pad_top_ratio=0.05, pad_bot_ratio=0.06)

    p0, p25, p60, p75, p100 = 100.0, 102.5, 106.0, 107.5, 110.0
    fib_lines = [
        (p100, "1.00（高點 > 4R）", "#94A3B8", "4,4"),
        (p75,  "0.75（> 4R 鎖 75% 利潤）", "#34D399", "7,4"),
        (p60,  "0.60（波動太快平 25%＋鎖 40%）", "#FBBF24", "6,4"),
        (p25,  "0.25（&lt; 4R 鎖 25% 利潤）", "#38BDF8", "6,4"),
        (p0,   "0.00（進場基準）", "#64748B", "4,4"),
    ]
    fib_svg = []
    for p, lbl, col, dash in fib_lines:
        yp = b.py(p)
        fib_svg.append(f'  <line x1="44" y1="{yp:.1f}" x2="754" y2="{yp:.1f}" stroke="{col}" stroke-width="1.5" stroke-dasharray="{dash}" stroke-opacity="0.82"/>')
        fib_svg.append(f'  <text x="750" y="{yp - 6:.1f}" fill="{col}" font-size="13.5" font-weight="800" text-anchor="end">{lbl}</text>')

    # 右 35% 三張主觀處置卡（x=802..1172，高各 180，間距 16）
    def mini_card(y_top: float, tag: str, title: str, sub: str, inner: str) -> str:
        return f'''  <rect x="802" y="{y_top:.0f}" width="370" height="180" rx="8" fill="#18202E" fill-opacity="0.78" stroke="#3B455B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="816" y="{y_top + 25:.0f}" font-size="14.5" font-weight="800"><tspan fill="#34D399">{tag}</tspan><tspan fill="#E2E8F0" dx="5">{title}</tspan></text>
  <text x="1158" y="{y_top + 25:.0f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="end">{sub}</text>
  <line x1="816" y1="{y_top + 35:.0f}" x2="1158" y2="{y_top + 35:.0f}" stroke="#3B455B" stroke-width="1" stroke-opacity="0.45"/>
{inner}'''

    # a. 沒動能一段時間 → 手動出場
    ca = build_continuous_candles([100.4, 102.2, 101.8, 102.1, 101.7, 102.0, 101.6, 101.9, 101.7], open0=99.8)
    ba = auto_bounds(818, 1152, 88, 214, ca, extra_prices=[99.2, 103.6], n_bars=10, pad_x=10, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    inner_a = f'''{draw_candles(ba, ca, width=14.0, wick_w=1.4, hl={8: GREEN_TXT})}
  <text x="1152" y="{ba.py(103.1):.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="end">久盤不推 → 主動手動出場</text>'''

    # b. 大數據快公布 → 直接出完／平一部分
    cb = build_continuous_candles([99.6, 101.2, 102.4, 103.2, 103.8, 100.2, 104.8], open0=99.0, overrides={5: (103.8, 104.2, 99.6, 100.2), 6: (100.2, 105.2, 99.8, 104.8)})
    bb = auto_bounds(818, 1152, 284, 410, cb, extra_prices=[98.8, 106.0], n_bars=8, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    inner_b = f'''  <line x1="{bb.bx(5):.1f}" y1="286" x2="{bb.bx(5):.1f}" y2="412" stroke="#F23645" stroke-width="1.5" stroke-dasharray="4,3"/>
{draw_candles(bb, cb, width=16.0, wick_w=1.5, hl={4: GREEN_TXT, 5: EMA50_RED})}
  <text x="{bb.bx(4) - 8:.1f}" y="{bb.py(104.8):.1f}" fill="#FCA5A5" font-size="13.5" font-weight="800" text-anchor="end">數據前直接出完／減倉</text>'''

    # c. 轉中長線機會 → 移損改跟第 1 時框 EMA21
    cc = build_continuous_candles([98.6, 100.2, 101.6, 100.8, 102.6, 104.2, 103.4, 105.6, 107.0], open0=98.0)
    bc = auto_bounds(818, 1152, 480, 606, cc, extra_prices=[97.4, 108.2], n_bars=10, pad_x=10, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    e21_c = calc_ema([c[3] for c in cc], 21, warmup_closes=[97.4 + 0.08 * i for i in range(25)])
    p21_c = " ".join(f"{bc.bx(i):.1f},{bc.py(v):.1f}" for i, v in enumerate(e21_c))
    inner_c = f'''  <polyline points="{p21_c}" fill="none" stroke="{MA21_COL}" stroke-width="2.0"/>
{draw_candles(bc, cc, width=14.0, wick_w=1.4, hl={8: GREEN_TXT})}
  <text x="1152" y="{bc.py(e21_c[-1]) + 16:.1f}" fill="{MA21_COL}" font-size="13.5" font-weight="800" text-anchor="end">跟第 1 時框 21EMA 移損</text>'''

    body = f'''  <rect x="28" y="46" width="742" height="572" rx="6" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="44" y="76" font-size="16.5" font-weight="800"><tspan fill="#93C5FD">① 拉鎖利斐波（0/0.25/0.6/0.75/1）</tspan><tspan fill="#475569" dx="5">→</tspan><tspan fill="#34D399" dx="5">② >4R 鎖 75%</tspan></text>
{chr(10).join(fib_svg)}
{draw_candles(b, candles, width=16.5, wick_w=1.6, hl={11: GREEN_TXT})}
{badge(b.bx(4), b.py(104.8) - 24, "1", "judge")}
{badge(b.bx(11), b.py(110.2) - 22, "2", "act")}

  <line x1="786" y1="46" x2="786" y2="618" stroke="#334155" stroke-width="1.2" stroke-opacity="0.5"/>
{mini_card(46, "a.", "沒動能一段時間", "主動手動出場", inner_a)}
{mini_card(242, "b.", "大數據快公布", "提前減倉／出完", inner_b)}
{mini_card(438, "c.", "轉中長線機會", "改跟第 1 框 21EMA", inner_c)}
'''
    return svg_shell(
        "BRK-14", "5M / 15M",
        {"judge": "判｜小於4R鎖25%・大於4R鎖75%", "act": "做｜波動快鎖 0.6・轉長線跟 21EMA", "ban": "禁｜數據前或死盤忌硬扛不退"},
        body, "", split=False,
    )


# ==============================================================================
# BRK-15：不過夜與日 3 / 週 5 / 月 10 強制停盤紅線（左右雙區風控總覽）
# ==============================================================================
def gen_brk_15() -> str:
    # 左區：1M/5M 短線不過夜時間軸 ＋ AXI 持滿 3 分鐘
    cl = build_continuous_candles([99.4, 100.8, 102.2, 101.6, 103.0, 103.8, 97.6], open0=98.8, overrides={6: (98.8, 99.0, 97.2, 97.6)})
    bl = auto_bounds(46, 568, 128, 536, cl, extra_prices=[96.4, 105.2], n_bars=8, pad_x=18, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    x_close = (bl.bx(5) + bl.bx(6)) / 2

    body = f'''  <!-- 左區：1M / 5M 短線嚴禁過夜（防隔夜跳空） -->
  <rect x="28" y="46" width="558" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="46" y="76" font-size="16.5" font-weight="800"><tspan fill="#93C5FD">①</tspan><tspan fill="{COLOR_TF}" dx="4">1M / 5M</tspan><tspan fill="#E2E8F0" dx="4">短線當日收盤前清倉</tspan></text>
  <text x="46" y="100" fill="#94A3B8" font-size="13.5" font-weight="700">AXI 機構規則：每筆單須持滿 3 分鐘以上</text>

  <line x1="{x_close:.1f}" y1="126" x2="{x_close:.1f}" y2="546" stroke="#F23645" stroke-width="2.0" stroke-dasharray="6,4"/>
  <text x="{x_close - 10:.1f}" y="148" fill="#34D399" font-size="14" font-weight="800" text-anchor="end">收盤前主動平倉 ✓</text>
  <text x="{x_close + 10:.1f}" y="148" fill="#FB7185" font-size="14" font-weight="800">隔夜跳空風險 ✕</text>
{draw_candles(bl, cl, width=20.0, wick_w=1.8, hl={5: GREEN_TXT, 6: EMA50_RED})}
  <rect x="46" y="556" width="522" height="44" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1" stroke-opacity="0.5"/>
  <text x="307" y="583" fill="#FCA5A5" font-size="14.5" font-weight="800" text-anchor="middle">✕ 1M / 5M 短線單嚴禁過夜・獨立帳戶隔離不與回流混打</text>

  <!-- 右區：三級連虧強制熔斷停盤紅線 -->
  <rect x="614" y="46" width="558" height="572" rx="6" fill="#23161D" fill-opacity="0.52" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="634" y="78" font-size="16.5" font-weight="800"><tspan fill="#FB7185">② 三級連虧強制停盤紅線</tspan></text>
  <text x="634" y="102" fill="#94A3B8" font-size="13.5" font-weight="700">平保（BE）不計入連虧次數・觸線立即強制關機</text>

  <!-- 日連虧 3 -->
  <rect x="634" y="132" width="518" height="130" rx="8" fill="#18202E" fill-opacity="0.82" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.6"/>
  <text x="654" y="168" fill="#FCA5A5" font-size="18" font-weight="800">日連虧 3 筆</text>
  <text x="1132" y="168" fill="#FB7185" font-size="16" font-weight="800" text-anchor="end">當日強制關機停盤</text>
  <rect x="654" y="192" width="146" height="22" rx="4" fill="#F23645" fill-opacity="0.85"/>
  <rect x="812" y="192" width="146" height="22" rx="4" fill="#F23645" fill-opacity="0.85"/>
  <rect x="970" y="192" width="146" height="22" rx="4" fill="#F23645" fill-opacity="0.85"/>
  <text x="654" y="242" fill="#94A3B8" font-size="13.5" font-weight="700">防情緒失控報復交易・今日徹底收工</text>

  <!-- 週連虧 5 -->
  <rect x="634" y="286" width="518" height="130" rx="8" fill="#18202E" fill-opacity="0.82" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.6"/>
  <text x="654" y="322" fill="#FBBF24" font-size="18" font-weight="800">週連虧 5 筆</text>
  <text x="1132" y="322" fill="#FBBF24" font-size="16" font-weight="800" text-anchor="end">本週剩餘時間停盤</text>
  <rect x="654" y="346" width="84" height="22" rx="4" fill="#F59E0B" fill-opacity="0.85"/>
  <rect x="748" y="346" width="84" height="22" rx="4" fill="#F59E0B" fill-opacity="0.85"/>
  <rect x="842" y="346" width="84" height="22" rx="4" fill="#F59E0B" fill-opacity="0.85"/>
  <rect x="936" y="346" width="84" height="22" rx="4" fill="#F59E0B" fill-opacity="0.85"/>
  <rect x="1030" y="346" width="84" height="22" rx="4" fill="#F59E0B" fill-opacity="0.85"/>
  <text x="654" y="396" fill="#94A3B8" font-size="13.5" font-weight="700">市場節奏不對盤・全面覆盤本週所有虧損單</text>

  <!-- 月連虧 10 -->
  <rect x="634" y="440" width="518" height="156" rx="8" fill="#18202E" fill-opacity="0.82" stroke="#F23645" stroke-width="1.4" stroke-opacity="0.72"/>
  <text x="654" y="476" fill="#FB7185" font-size="18" font-weight="800">月連虧 10 筆</text>
  <text x="1132" y="476" fill="#FB7185" font-size="16" font-weight="800" text-anchor="end">本月封盤徹底檢修</text>
  <rect x="654" y="500" width="462" height="22" rx="4" fill="#F23645" fill-opacity="0.85"/>
  <text x="885" y="516" fill="#FFFFFF" font-size="13.5" font-weight="800" text-anchor="middle">10 LOSSES — HARD CIRCUIT BREAKER</text>
  <text x="654" y="550" fill="#94A3B8" font-size="13.5" font-weight="700">強制退回重播模擬盤・修正系統偏差後再歸隊</text>
  <text x="654" y="576" fill="#34D399" font-size="13.5" font-weight="800">※ 平保出場（BE）不計入日／週／月連虧</text>
'''
    return svg_shell(
        "BRK-15", "5M / 15M",
        {"judge": "判｜確認當日收盤與連虧計數", "act": "做｜收盤前清倉・觸線強制關機", "ban": "禁｜短線過夜或無視熔斷硬打"},
        body, "", split=False,
    )


TARGETS = {
    "BRK-11_sq_sub_ban.svg": gen_brk_11,
    "BRK-12_sq_tl_limit.svg": gen_brk_12,
    "BRK-13_sq_tl_be.svg": gen_brk_13,
    "BRK-14_sq_tl_4r.svg": gen_brk_14,
    "BRK-15_sq_tl_rule.svg": gen_brk_15,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS brk batch3] Built {fname} ({len(svg_txt)} B)")
