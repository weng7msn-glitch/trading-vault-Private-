#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第二軌第 2 批：BRK-06 ~ BRK-10（前方障礙空間 ＋ 四大子招式｜四均線真數據引擎 v2）
==================================================================================
嚴守《策略圖說_SVG製圖守則》：四均線真算置於 K 棒下層、auto_bounds 滿版、純矢量 ✕、OB 1px/0.36 細框、無右上灰字、≥ 強制 Arial。
"""
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_TF, CYAN_BOS, EMA50_RED,
    FONT_L2, FONT_L3, FONT_L4, GREEN_OB, GREEN_TXT, RED_TXT,
    auto_bounds, build_continuous_candles, calc_ema, calc_sma, veto_card_shell,
)
from gen_rev_batch1_v2 import badge, draw_candles, svg_shell
from gen_brk_batch1_v2 import MA8_COL, MA21_COL, MA50_COL, MA200_COL, draw_4ma

OUT_DIR = Path(r"C:\Trading Vault\02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解")
GE = '<tspan font-family="Arial,sans-serif">&#8805;</tspan>'


# ==============================================================================
# BRK-06：前方障礙空間與紅標數據濾網（左主圖 ＋ 右雙滿寬否決卡）
# ==============================================================================
def gen_brk_06() -> str:
    closes = [
        96.2, 97.6, 99.0, 98.4, 99.2, 98.6, 99.4, 98.8, 99.5, 102.6, 101.4,
    ]
    overrides = {9: (99.5, 103.0, 99.3, 102.6), 10: (102.6, 102.8, 100.8, 101.4)}
    candles = build_continuous_candles(closes, open0=95.4, overrides=overrides)
    entry_p, sl_p, tp_p = 101.2, 98.8, 108.4  # 3.0R
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[95.2, 110.2], n_bars=15, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    x10 = b.bx(10)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)

    w8 = [95.0 + 0.08 * i for i in range(15)]
    w21 = [94.2 + 0.06 * i for i in range(30)]
    w50 = [93.2 + 0.04 * i for i in range(60)]
    w200 = [92.2 + 0.01 * i for i in range(210)]

    # 右上卡：✕ 遠離 8EMA 貼 4H 200SMA 反殺
    cv1 = build_continuous_candles([97.2, 99.0, 101.4, 104.2, 105.6, 103.2, 100.4, 98.6], open0=96.6, overrides={4: (104.2, 106.4, 103.8, 105.6)})
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[95.8, 107.6], pad_x=12, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    e8_v1 = calc_ema([c[3] for c in cv1], 8, warmup_closes=[96.0]*12)
    p8_v1 = " ".join(f"{bv1.bx(i):.1f},{bv1.py(v):.1f}" for i, v in enumerate(e8_v1))
    y_200 = bv1.py(106.2)

    # 右下卡：✕ 雙障礙卡位／數據前硬進
    cv2 = build_continuous_candles([99.4, 100.6, 99.2, 100.8, 99.0, 100.4, 98.8, 100.2], open0=99.0)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[97.6, 102.2], pad_x=12, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_top2, y_bot2 = bv2.py(101.6), bv2.py(98.2)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 進場後 0.5～1h 無大數據</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 確認大框開闊空間 {GE} 2R～3R</tspan></text>

  <rect x="{x10:.1f}" y="{y_tp:.1f}" width="{756 - x10:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x10:.1f}" y="{y_e:.1f}" width="{756 - x10:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x10 + 12:.1f}" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">開闊無障礙（TP {GE} 3.0R）</text>
  <text x="{x10 + 12:.1f}" y="{y_tp + 48:.1f}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="700">美指等 09:30 後・避銅／鉑金</text>
  <line x1="{x10 - 12:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{b.bx(7):.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="748" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">SL = 1.0R</text>
  <path d="M {x10 + 16:.1f},{y_e - 14:.1f} L 734,{y_tp + 62:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=False)}
{draw_candles(b, candles, width=16.5, wick_w=1.7, hl={9: CYAN_BOS, 10: GREEN_TXT})}
{badge(b.bx(9), b.py(103.0) - 24, "1", "judge")}
{badge(x10, b.py(102.8) - 24, "2", "act")}

  <!-- 上卡：✕ 遠離 8EMA 貼 4H 200SMA -->
{veto_card_shell(24, 288, "✕ 貼 4H 200SMA", "遠離 8EMA 撞大均線跳過")}
  <line x1="832" y1="{y_200:.1f}" x2="1158" y2="{y_200:.1f}" stroke="{MA200_COL}" stroke-width="2.0"/>
  <text x="1154" y="{y_200 - 7:.1f}" font-size="13.5" font-weight="800" text-anchor="end"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{MA200_COL}" dx="4">200SMA</tspan></text>
  <polyline points="{p8_v1}" fill="none" stroke="{MA8_COL}" stroke-width="1.6"/>
{draw_candles(bv1, cv1, width=15.0, wick_w=1.5, hl={4: EMA50_RED})}
  <circle cx="{bv1.bx(4):.1f}" cy="{y_200:.1f}" r="4.5" fill="#F23645"/>

  <!-- 下卡：✕ 雙障礙卡位／數據雷區 -->
{veto_card_shell(328, 288, "✕ 雙障礙／數據前", "空間不足・數據前先減平")}
  <rect x="832" y="{y_top2:.1f}" width="326" height="{y_bot2 - y_top2:.1f}" fill="#F23645" fill-opacity="0.10"/>
  <line x1="832" y1="{y_top2:.1f}" x2="1158" y2="{y_top2:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="1154" y="{y_top2 - 7:.1f}" fill="{COLOR_MONTH}" font-size="13.5" font-weight="800" text-anchor="end">上方強阻 / 紅標數據</text>
  <line x1="832" y1="{y_bot2:.1f}" x2="1158" y2="{y_bot2:.1f}" stroke="{EMA50_RED}" stroke-width="1.8"/>
{draw_candles(bv2, cv2, width=15.0, wick_w=1.5)}
'''
    return svg_shell(
        "BRK-06", "4H / 1D",
        {"judge": "判｜確認後半~1h 無大數據", "act": "做｜量測大框空間 ≥ 2R~3R", "ban": "禁｜貼 4H 200SMA 或雙障礙"},
        body, "",
    )


# ==============================================================================
# BRK-07：招式 ① 內縮直破昨高低（左主圖 ＋ 右雙滿寬否決卡）
# ==============================================================================
def gen_brk_07() -> str:
    closes = [
        96.4, 97.8, 99.2, 98.4, 99.3, 98.6, 99.4, 98.8, 99.5,  # 0-8: PDH(100.2) 內側窄箱蓄力
        103.2,                                                   # 9: ① 大實體直破 PDH
        101.6, 100.6,                                            # 10-11: ② 回踩 PDH / 結構掛 Limit
    ]
    overrides = {9: (99.5, 103.6, 99.3, 103.2), 11: (101.6, 101.8, 100.0, 100.6)}
    candles = build_continuous_candles(closes, open0=95.6, overrides=overrides)
    pdh, entry_p, sl_p = 100.2, 100.4, 98.2
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 107.0
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[95.4, tp_p + 0.8], n_bars=16, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_pdh, y_e, y_sl, y_tp = b.py(pdh), b.py(entry_p), b.py(sl_p), b.py(tp_p)
    x11 = b.bx(11)

    w8 = [95.2 + 0.08 * i for i in range(15)]
    w21 = [94.4 + 0.06 * i for i in range(30)]
    w50 = [93.4 + 0.04 * i for i in range(60)]
    w200 = [92.4 + 0.01 * i for i in range(210)]

    # 右上卡：✕ 未破 PDH 提前偷跑
    cv1 = build_continuous_candles([97.4, 98.8, 99.6, 98.2, 97.0, 96.4], open0=96.8)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[95.6, 101.4], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v1 = bv1.py(100.4)

    # 右下卡：✕ 破後收回 PDH 內（假突破）
    cv2 = build_continuous_candles([98.2, 99.4, 101.4, 99.2, 97.6, 96.8], open0=97.6, overrides={2: (99.4, 102.2, 99.2, 101.4)})
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[95.8, 103.0], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v2 = bv2.py(100.2)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 昨高低內縮蓄力直破 PDH</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 收盤於結構掛 Limit 順勢做</tspan></text>

  <rect x="{b.bx(2)-8:.1f}" y="{y_pdh + 2:.1f}" width="{b.bx(8)-b.bx(2)+16:.1f}" height="{b.py(98.2)-y_pdh:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <line x1="44" y1="{y_pdh:.1f}" x2="756" y2="{y_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="48" y="{y_pdh - 9:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800">PDH 昨日高點（內縮直破）</text>

  <rect x="{x11:.1f}" y="{y_tp:.1f}" width="{756 - x11:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x11:.1f}" y="{y_e:.1f}" width="{756 - x11:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x11 + 12:.1f}" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP {GE} 3.0R</text>
  <line x1="{x11 - 10:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="{x11 + 10:.1f}" y="{y_e + 19:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">回踩 PDH 掛 Limit</text>
  <line x1="{b.bx(8):.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <path d="M {x11 + 16:.1f},{y_e - 14:.1f} L 736,{y_tp + 20:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=False)}
{draw_candles(b, candles, width=16.5, wick_w=1.7, hl={9: CYAN_BOS, 11: GREEN_TXT})}
{badge(b.bx(9), b.py(103.6) - 24, "1", "judge")}
{badge(x11, b.py(101.8) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 未破 PDH 偷跑", "沒站出昨高低不進")}
  <line x1="832" y1="{y_v1:.1f}" x2="1158" y2="{y_v1:.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv1, cv1, width=17.0, wick_w=1.6, hl={2: EMA50_RED})}
  <circle cx="{bv1.bx(2):.1f}" cy="{bv1.py(99.8):.1f}" r="4.5" fill="#F23645"/>

{veto_card_shell(328, 288, "✕ 破後收回假突破", "跌回 PDH 內立即放棄")}
  <line x1="832" y1="{y_v2:.1f}" x2="1158" y2="{y_v2:.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=17.0, wick_w=1.6, hl={2: EMA50_RED, 3: EMA50_RED})}
'''
    return svg_shell(
        "BRK-07", "5M / 15M",
        {"judge": "判｜昨高低內窄箱直接破出", "act": "做｜收盤於突破結構掛 Limit", "ban": "禁｜未破偷跑或假突破收回"},
        body, "",
    )


# ==============================================================================
# BRK-08：招式 ② 外側二次壓縮（衝出昨高低外側 → 擠 3～5 根窄箱再破）
# ==============================================================================
def gen_brk_08() -> str:
    closes = [
        96.4, 98.4, 101.2,                     # 0-2: 先衝出 PDH(99.8) 站上外側
        102.0, 101.3, 102.1, 101.4, 102.0,     # 3-7: ① 外側擠出 5 根窄箱二次壓縮
        105.4,                                  # 8: 二次大實體破位
        103.6, 102.6,                           # 9-10: ② 回踩外側結構掛 Limit 跟進
    ]
    overrides = {8: (102.0, 105.8, 101.8, 105.4), 10: (103.6, 103.8, 102.0, 102.6)}
    candles = build_continuous_candles(closes, open0=95.6, overrides=overrides)
    pdh, entry_p, sl_p = 99.8, 102.3, 100.4
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 108.0
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[95.4, tp_p + 0.8], n_bars=15, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_pdh, y_e, y_sl, y_tp = b.py(pdh), b.py(entry_p), b.py(sl_p), b.py(tp_p)
    x10 = b.bx(10)

    w8 = [95.0 + 0.10 * i for i in range(15)]
    w21 = [94.2 + 0.08 * i for i in range(30)]
    w50 = [93.2 + 0.05 * i for i in range(60)]
    w200 = [92.2 + 0.01 * i for i in range(210)]

    # 右上卡：✕ 剛衝出 PDH 直接追高
    cv1 = build_continuous_candles([97.0, 99.0, 102.6, 101.2, 99.6, 98.8], open0=96.4, overrides={2: (99.0, 103.0, 98.8, 102.6)})
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[96.0, 103.8], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v1 = bv1.py(99.8)

    # 右下卡：✕ 外側跌破回 PDH 內失效
    cv2 = build_continuous_candles([97.4, 100.6, 101.4, 100.8, 98.4, 97.2], open0=96.8)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.2, 102.6], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v2 = bv2.py(99.8)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 衝出 PDH 外側擠 3～5 根窄箱</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 二次破位掛 Limit 跟進</tspan></text>

  <line x1="44" y1="{y_pdh:.1f}" x2="756" y2="{y_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="748" y="{y_pdh + 18:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDH 昨日高點（已站上外側）</text>

  <rect x="{b.bx(3)-8:.1f}" y="{b.py(102.4):.1f}" width="{b.bx(7)-b.bx(3)+16:.1f}" height="{b.py(101.0)-b.py(102.4):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{b.bx(5):.1f}" y="{b.py(102.4) - 10:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">外側 3～5 根二次壓縮</text>

  <rect x="{x10:.1f}" y="{y_tp:.1f}" width="{756 - x10:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x10:.1f}" y="{y_e:.1f}" width="{756 - x10:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x10 + 12:.1f}" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP {GE} 3.0R</text>
  <line x1="{x10 - 10:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{b.bx(7):.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <path d="M {x10 + 16:.1f},{y_e - 14:.1f} L 736,{y_tp + 20:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=False)}
{draw_candles(b, candles, width=16.5, wick_w=1.7, hl={8: CYAN_BOS, 10: GREEN_TXT})}
{badge(b.bx(5), b.py(102.4) - 38, "1", "judge")}
{badge(x10, b.py(103.8) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 剛衝出半空硬追", "沒等外側二次壓縮不追")}
  <line x1="832" y1="{y_v1:.1f}" x2="1158" y2="{y_v1:.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv1, cv1, width=17.0, wick_w=1.6, hl={2: EMA50_RED})}
  <circle cx="{bv1.bx(2):.1f}" cy="{bv1.py(103.0):.1f}" r="4.5" fill="#F23645"/>

{veto_card_shell(328, 288, "✕ 外側跌回 PDH 內", "結構失效立刻取消")}
  <line x1="832" y1="{y_v2:.1f}" x2="1158" y2="{y_v2:.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=17.0, wick_w=1.6, hl={4: EMA50_RED})}
'''
    return svg_shell(
        "BRK-08", "5M / 15M",
        {"judge": "判｜衝出昨高低外側再擠窄箱", "act": "做｜二次破位結構掛 Limit", "ban": "禁｜半空追高或跌回昨高低"},
        body, "",
    )


# ==============================================================================
# BRK-09：招式 ③ 假破回內反轉（目標可看 1:4R）
# ==============================================================================
def gen_brk_09() -> str:
    closes = [
        100.2, 102.0, 104.6,                    # 0-2: 衝破 PDH(102.8) 假突破
        101.2, 100.4, 101.0, 100.2, 100.8,      # 3-7: ① 急拉回內部貼 8/21 窄箱壓縮
        97.4,                                    # 8: 向下大實體破位
        98.8, 99.6,                              # 9-10: ② 回踩結構掛 Limit 抓反轉（1:4R）
    ]
    overrides = {
        2:  (102.0, 105.4, 101.8, 104.6),
        8:  (100.8, 101.0, 97.0, 97.4),
        10: (98.8, 100.0, 98.4, 99.6),
    }
    candles = build_continuous_candles(closes, open0=99.4, overrides=overrides)
    pdh, entry_p, sl_p = 102.8, 99.8, 101.8
    tp_p = entry_p - 4.0 * (sl_p - entry_p)  # 91.8 (4.0R!)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[tp_p - 0.8, 106.2], n_bars=15, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_pdh, y_e, y_sl, y_tp = b.py(pdh), b.py(entry_p), b.py(sl_p), b.py(tp_p)
    x10 = b.bx(10)

    w8 = [101.8 - 0.04 * i for i in range(15)]
    w21 = [102.2 - 0.03 * i for i in range(30)]
    w50 = [103.0 - 0.02 * i for i in range(60)]
    w200 = [104.0 - 0.005 * i for i in range(210)]

    # 右上卡：✕ 未拉回壓縮直接摸頂
    cv1 = build_continuous_candles([99.2, 101.0, 103.6, 105.2, 106.8, 107.6], open0=98.6)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[98.0, 108.4], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v1 = bv1.py(102.6)

    # 右下卡：✕ 第 2 框前方有障礙硬空
    cv2 = build_continuous_candles([103.2, 101.4, 100.4, 99.8, 101.2, 102.8], open0=103.8)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[98.4, 104.6], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v2 = bv2.py(99.2)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 假破 PDH 急拉回內部壓縮</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 向下破位掛 Limit（看 1:4R）</tspan></text>

  <line x1="44" y1="{y_pdh:.1f}" x2="756" y2="{y_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="748" y="{y_pdh - 8:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDH 昨日高點（假突破）</text>

  <rect x="{b.bx(4)-8:.1f}" y="{b.py(101.3):.1f}" width="{b.bx(7)-b.bx(4)+16:.1f}" height="{b.py(99.9)-b.py(101.3):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{b.bx(5):.1f}" y="{b.py(99.9) + 18:.1f}" fill="#FBBF24" font-size="{FONT_L4}" font-weight="800" text-anchor="middle">回內貼 8/21 壓縮</text>

  <rect x="{x10:.1f}" y="{y_sl:.1f}" width="{756 - x10:.1f}" height="{y_e - y_sl:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <rect x="{x10:.1f}" y="{y_e:.1f}" width="{756 - x10:.1f}" height="{y_tp - y_e:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <text x="{x10 + 12:.1f}" y="{y_tp - 12:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP = 4.0R（反轉大盈虧比）</text>
  <line x1="{x10 - 10:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{b.bx(7):.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <path d="M {x10 + 16:.1f},{y_e + 14:.1f} L 736,{y_tp - 26:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=False)}
{draw_candles(b, candles, width=16.5, wick_w=1.7, hl={2: EMA50_RED, 8: CYAN_BOS, 10: GREEN_TXT})}
{badge(b.bx(5), b.py(101.3) - 22, "1", "judge")}
{badge(x10, b.py(100.0) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 未拉回直接摸頂", "強單邊硬空易遭輾壓")}
  <line x1="832" y1="{y_v1:.1f}" x2="1158" y2="{y_v1:.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv1, cv1, width=17.0, wick_w=1.6, hl={2: EMA50_RED})}
  <circle cx="{bv1.bx(2):.1f}" cy="{bv1.py(103.8):.1f}" r="4.5" fill="#F23645"/>

{veto_card_shell(328, 288, "✕ 第 2 框有強支撐", "下方無空間不逆勢硬空")}
  <line x1="832" y1="{y_v2:.1f}" x2="1158" y2="{y_v2:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.8" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=17.0, wick_w=1.6, hl={3: EMA50_RED})}
'''
    return svg_shell(
        "BRK-09", "5M / 15M",
        {"judge": "判｜假破昨高低急拉回壓縮", "act": "做｜貼 8/21 破位掛單看 1:4R", "ban": "禁｜未回壓縮摸頂或無空間"},
        body, "",
    )


# ==============================================================================
# BRK-10：招式 ④ 逆大框短打（第 3/4 框反向 → 止盈鎖死最近 OB ≥ 1:2R）
# ==============================================================================
def gen_brk_10() -> str:
    # 左框：第 3/4 時框（4H / 1D）均線反向空頭，上方有最近未測 OB 強阻
    cl = build_continuous_candles(
        [108.4, 106.8, 105.2, 106.0, 103.6, 101.8, 102.6, 100.0, 98.4, 99.6, 101.4],
        open0=109.2,
    )
    bl = auto_bounds(46, 568, 104, 594, cl, extra_prices=[96.8, 111.2], n_bars=12, pad_x=16, pad_top_ratio=0.06, pad_bot_ratio=0.06)
    e50_l = calc_ema([c[3] for c in cl], 50, warmup_closes=[112.0 - 0.06 * i for i in range(50)])
    p50_l = " ".join(f"{bl.bx(i):.1f},{bl.py(v):.1f}" for i, v in enumerate(e50_l))
    y_ob_t, y_ob_b = bl.py(106.6), bl.py(104.8)

    # 右框：入場框（5M / 15M）短線壓縮破位，止盈鎖死最近 OB（≥ 1:2R）
    cr = build_continuous_candles(
        [97.8, 99.0, 98.4, 99.2, 98.6, 99.3, 101.8, 100.8, 100.2],
        open0=97.2, overrides={6: (99.3, 102.2, 99.1, 101.8), 8: (100.8, 101.0, 99.8, 100.2)},
    )
    br = auto_bounds(628, 1150, 104, 594, cr, extra_prices=[96.8, 106.4], n_bars=13, pad_x=16, pad_top_ratio=0.06, pad_bot_ratio=0.06)
    y_e, y_sl, y_tp = br.py(100.1), br.py(98.2), br.py(104.3)  # > 2.2R
    x8 = br.bx(8)

    body = f'''  <!-- 左框：第 3/4 框均線反向 -->
  <rect x="28" y="46" width="558" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="46" y="76" font-size="16" font-weight="800"><tspan fill="{COLOR_TF}">4H / 1D</tspan><tspan fill="#93C5FD" dx="5">均線反向偏空</tspan><tspan fill="#475569" dx="5">｜</tspan><tspan fill="#FBBF24" dx="5">上方即最近 OB 強阻</tspan></text>
  <rect x="{bl.bx(2)-8:.1f}" y="{y_ob_t:.1f}" width="{568 - (bl.bx(2)-8):.1f}" height="{y_ob_b - y_ob_t:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="556" y="{y_ob_t - 8:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">最近 OB 強阻（短打天花板）</text>
  <polyline points="{p50_l}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0"/>
  <text x="556" y="{bl.py(e50_l[-1]) - 8:.1f}" font-size="13.5" font-weight="800" text-anchor="end"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{EMA50_RED}" dx="4">50EMA</tspan></text>
{draw_candles(bl, cl, width=16.5, wick_w=1.6, hl={10: CYAN_BOS})}
{badge(bl.bx(10), bl.py(101.8) - 24, "1", "judge")}

  <!-- 右框：入場框短打鎖 OB >= 1:2R -->
  <rect x="614" y="46" width="558" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="632" y="76" font-size="16" font-weight="800"><tspan fill="{COLOR_TF}">5M / 15M</tspan><tspan fill="#34D399" dx="5">只打短波段</tspan><tspan fill="#475569" dx="5">｜</tspan><tspan fill="#FBBF24" dx="5">止盈鎖死最近 OB</tspan></text>
  <rect x="{x8:.1f}" y="{y_tp:.1f}" width="{1150 - x8:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x8:.1f}" y="{y_e:.1f}" width="{1150 - x8:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <line x1="632" y1="{y_tp:.1f}" x2="1150" y2="{y_tp:.1f}" stroke="#FBBF24" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="1142" y="{y_tp - 9:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">最近 OB 止盈（需 {GE} 1:2R）</text>
  <line x1="{x8 - 10:.1f}" y1="{y_e:.1f}" x2="1150" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{br.bx(5):.1f}" y1="{y_sl:.1f}" x2="1150" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <path d="M {x8 + 14:.1f},{y_e - 12:.1f} L 1126,{y_tp + 14:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>
{draw_4ma(br, cr, [97.0 + 0.06 * i for i in range(15)], [96.4 + 0.05 * i for i in range(30)], [95.6 + 0.03 * i for i in range(60)], [94.8 + 0.01 * i for i in range(210)], show_labels=False)}
{draw_candles(br, cr, width=16.5, wick_w=1.6, hl={6: CYAN_BOS, 8: GREEN_TXT})}
{badge(x8, br.py(101.0) - 24, "2", "act")}
'''
    return svg_shell(
        "BRK-10", "4H / 5M",
        {"judge": "判｜第 3/4 框均線反向偏逆勢", "act": "做｜只打短波段鎖 OB ≥ 1:2R", "ban": "禁｜逆大框忌貪大波段硬抱"},
        body, "", split=False,
    )


TARGETS = {
    "BRK-06_sq_obs.svg": gen_brk_06,
    "BRK-07_sq_sub_1.svg": gen_brk_07,
    "BRK-08_sq_sub_2.svg": gen_brk_08,
    "BRK-09_sq_sub_3.svg": gen_brk_09,
    "BRK-10_sq_sub_4.svg": gen_brk_10,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS brk batch2] Built {fname} ({len(svg_txt)} B)")
