#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第三軌第 2 批：LIQ-06 ~ LIQ-10（空間 1:2R ＋ 四大進場招式｜v7.0 流動性純價格行為引擎 v2）
========================================================================================
嚴守《策略圖說_SVG製圖守則》：無 EMA50（僅 LIQ-10 高階加倉使用真算 10/20 EMA 置於 K 下）、auto_bounds 滿版、純矢量 ✕、≥ Arial。
"""
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_TF, CYAN_BOS, EMA50_RED,
    FONT_L2, FONT_L3, FONT_L4, GREEN_OB, GREEN_TXT, RED_TXT,
    auto_bounds, build_continuous_candles, calc_ema, veto_card_shell,
)
from gen_rev_batch1_v2 import badge, draw_candles, svg_shell

OUT_DIR = Path(r"C:\Trading Vault\02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解")
GE = '<tspan font-family="Arial,sans-serif">&#8805;</tspan>'


# ==============================================================================
# LIQ-06：空間與安全損門檻 ≥ 1:2R（安全損達 1:1.3R 不切激進損）
# ==============================================================================
def gen_liq_06() -> str:
    closes = [103.0, 101.2, 99.4, 97.6, 100.2, 101.2, 100.4]
    overrides = {3: (99.4, 99.6, 96.4, 97.6), 4: (97.6, 100.6, 97.4, 100.2), 6: (101.2, 101.4, 99.8, 100.4)}
    candles = build_continuous_candles(closes, open0=104.2, overrides=overrides)
    entry_p, sl_p, tp_p = 100.2, 96.2, 108.6  # 2.1R (>= 2R)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[95.2, 109.8], n_bars=11, pad_x=22, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    x6 = b.bx(6)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)

    cv1 = build_continuous_candles([102.0, 100.4, 98.8, 100.8, 101.4], open0=102.8)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[97.0, 103.6], pad_x=18, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    cv2 = build_continuous_candles([102.4, 100.4, 98.6, 100.4, 97.6, 102.6], open0=103.2, overrides={4: (100.4, 100.6, 97.0, 97.6)})
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.0, 104.0], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 先定外側安全止損（留呼吸空間）</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 至對側流動性 {GE} 1:2R</tspan></text>

  <rect x="{x6:.1f}" y="{y_tp:.1f}" width="{756 - x6:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x6:.1f}" y="{y_e:.1f}" width="{756 - x6:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <line x1="44" y1="{y_tp:.1f}" x2="756" y2="{y_tp:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="{x6 + 14:.1f}" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">對側流動性 TP {GE} 2.0R</text>
  <text x="{x6 + 14:.1f}" y="{y_tp + 48:.1f}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="700">安全損門檻 1:1.3R（達標不切激進損）</text>
  <line x1="{x6 - 10:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{b.bx(3) - 10:.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.8"/>
  <text x="748" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">外側安全止損（防甩尾留白）</text>
  <path d="M {x6 + 16:.1f},{y_e - 14:.1f} L 734,{y_tp + 62:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=20.0, wick_w=1.8, hl={3: CYAN_BOS, 6: GREEN_TXT})}
{badge(b.bx(3), b.py(96.4) + 22, "1", "judge")}
{badge(x6, b.py(101.4) - 26, "2", "act")}

{veto_card_shell(24, 288, "✕ 空間不足 1:2R", "切微觀／等回調或棄單")}
  <line x1="832" y1="{bv1.py(102.6):.1f}" x2="1158" y2="{bv1.py(102.6):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="1152" y="{bv1.py(102.6) - 7:.1f}" fill="#FCA5A5" font-size="13.5" font-weight="800" text-anchor="end">障礙太近 &lt; 2R</text>
{draw_candles(bv1, cv1, width=17.0, wick_w=1.6, hl={4: EMA50_RED})}

{veto_card_shell(328, 288, "✕ 硬縮止損遭甩尾", "不留呼吸空間秒掃損")}
  <line x1="832" y1="{bv2.py(98.2):.1f}" x2="1158" y2="{bv2.py(98.2):.1f}" stroke="#F23645" stroke-width="1.6"/>
{draw_candles(bv2, cv2, width=16.5, wick_w=1.6, hl={4: EMA50_RED})}
  <circle cx="{bv2.bx(4):.1f}" cy="{bv2.py(97.0):.1f}" r="4.5" fill="#F23645"/>
'''
    return svg_shell(
        "LIQ-06", "15M / 5M",
        {"judge": "判｜先定外側止損再量對側空間", "act": "做｜達 ≥ 1:2R（安全損 1:1.3R）", "ban": "禁｜空間過窄硬縮止損湊數"},
        body, "",
    )


# ==============================================================================
# LIQ-07：招式 ① 六大微觀形態（U轉 / QM / W掃 / 頭肩雙掃 / PO3 / 橫盤壓縮 38.2~48%）
# ==============================================================================
def gen_liq_07() -> str:
    # 主圖：掃蕩 SSL → W 雙掃／QM 破結構 → 壓縮回調 38.2%~48% 黃金區 → 啟動衝向對側 BSL
    closes = [104.0, 102.0, 99.6, 97.6, 100.4, 98.4, 96.6, 100.6, 103.6, 102.4, 101.6, 101.2, 104.8]
    overrides = {
        3: (99.6, 99.8, 97.0, 97.6),
        6: (98.4, 98.6, 95.6, 96.6),   # W 雙掃 / QM 掃低
        8: (100.6, 104.0, 100.4, 103.6), # 強動能破結構
        11: (101.6, 101.8, 100.6, 101.2), # 38.2%~48% 壓縮回調點
    }
    candles = build_continuous_candles(closes, open0=105.0, overrides=overrides)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[94.6, 108.4], n_bars=15, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_ssl, y_f38, y_f48 = b.py(97.2), b.py(101.2), b.py(100.4)

    cv1 = build_continuous_candles([97.6, 100.8, 103.6, 101.4, 99.2, 97.8], open0=97.0)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[96.2, 104.6], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_50 = bv1.py(100.4)

    cv2 = build_continuous_candles([97.4, 99.6, 103.8, 106.4, 104.6, 102.2], open0=96.8, overrides={2: (99.6, 104.2, 99.4, 103.8)})
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.0, 107.4], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    body = f'''  <text x="44" y="72" font-size="16.5" font-weight="800"><tspan fill="#93C5FD">① 掃蕩見六大微觀形態</tspan><tspan fill="#475569" dx="5">→</tspan><tspan fill="#34D399" dx="5">② 回調 38.2%～48% 右側進場</tspan></text>
  <text x="44" y="94" fill="#94A3B8" font-size="13.5" font-weight="700">U 轉 / QM / W 掃 / 頭肩雙掃 / PO3 / 橫盤壓縮</text>

  <line x1="44" y1="{y_ssl:.1f}" x2="{b.bx(8):.1f}" y2="{y_ssl:.1f}" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="48" y="{y_ssl + 18:.1f}" fill="#60A5FA" font-size="13.5" font-weight="800">掃蕩 SSL 邊界</text>

  <rect x="{b.bx(9)-8:.1f}" y="{y_f38:.1f}" width="{756 - (b.bx(9)-8):.1f}" height="{y_f48 - y_f38:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="748" y="{y_f48 + 18:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">黃金壓縮回調 38.2%～48%</text>
  <path d="M {b.bx(12)+10:.1f},{b.py(104.8)-4:.1f} L 736,{b.py(107.6):.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=16.5, wick_w=1.6, hl={6: CYAN_BOS, 11: GREEN_TXT})}
{badge(b.bx(6), b.py(95.6) + 22, "1", "judge")}
{badge(b.bx(11), b.py(101.8) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 回調超過 50%", "深回調動能喪失必棄")}
  <line x1="832" y1="{y_50:.1f}" x2="1158" y2="{y_50:.1f}" stroke="#F23645" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="1152" y="{y_50 - 7:.1f}" fill="#FCA5A5" font-size="13.5" font-weight="800" text-anchor="end">50% 中軸破位</text>
{draw_candles(bv1, cv1, width=17.0, wick_w=1.6, hl={4: EMA50_RED})}

{veto_card_shell(328, 288, "✕ 大 K 走遠不追", "錯過回調直接放棄")}
{draw_candles(bv2, cv2, width=17.0, wick_w=1.6, hl={3: EMA50_RED})}
  <circle cx="{bv2.bx(3):.1f}" cy="{bv2.py(106.6):.1f}" r="4.5" fill="#F23645"/>
'''
    return svg_shell(
        "LIQ-07", "15M / 5M",
        {"judge": "判｜掃蕩見六大微觀形態之一", "act": "做｜回調 38.2%~48% 右側進", "ban": "禁｜回調 > 50% 或大 K 走遠必棄"},
        body, "",
    )


# ==============================================================================
# LIQ-08：招式 ② 大實體真破位（單根強動能衝出站穩，瞄準下個未測流動性池）
# ==============================================================================
def gen_liq_08() -> str:
    closes = [97.4, 98.8, 98.2, 99.2, 98.6, 99.4, 103.6, 104.8, 106.8]
    overrides = {6: (99.4, 104.0, 99.2, 103.6)}
    candles = build_continuous_candles(closes, open0=96.6, overrides=overrides)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[95.6, 110.2], n_bars=12, pad_x=22, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_bnd, y_nxt = b.py(100.0), b.py(109.0)

    cv1 = build_continuous_candles([98.2, 99.4, 100.2, 98.2, 97.2], open0=97.6, overrides={2: (99.4, 103.4, 99.2, 100.2)})
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[96.4, 104.4], pad_x=18, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    cv2 = build_continuous_candles([97.4, 99.8, 103.6, 105.0, 103.2, 101.4], open0=96.8)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.0, 106.2], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 單根強動能大實體衝出站穩</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 順勢瞄準下個未測流動性池</tspan></text>

  <line x1="44" y1="{y_nxt:.1f}" x2="756" y2="{y_nxt:.1f}" stroke="#34D399" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="748" y="{y_nxt - 8:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">下個未測流動性池（TP {GE} 2.0R）</text>

  <line x1="44" y1="{y_bnd:.1f}" x2="756" y2="{y_bnd:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="48" y="{y_bnd - 8:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800">外部區間邊界（大實體收超）</text>
  <path d="M {b.bx(8)+10:.1f},{b.py(106.8)-4:.1f} L 736,{y_nxt + 12:.1f}" fill="none" stroke="#34D399" stroke-width="2.4" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=21.0, wick_w=1.8, hl={6: GREEN_TXT})}
{badge(b.bx(6), b.py(104.0) - 26, "1", "judge")}
{badge(b.bx(7), b.py(105.2) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 長上影假突破", "實體未站出邊界外")}
  <line x1="832" y1="{bv1.py(100.4):.1f}" x2="1158" y2="{bv1.py(100.4):.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv1, cv1, width=18.0, wick_w=1.6, hl={2: EMA50_RED})}

{veto_card_shell(328, 288, "✕ 下個池子距離過近", "空間不足 1:2R 不追")}
  <line x1="832" y1="{bv2.py(105.4):.1f}" x2="1158" y2="{bv2.py(105.4):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.6" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=16.5, wick_w=1.6, hl={3: EMA50_RED})}
'''
    return svg_shell(
        "LIQ-08", "15M / 5M",
        {"judge": "判｜單根大實體衝出邊界站穩", "act": "做｜順破位瞄準下個流動性池", "ban": "禁｜長影假破或目標過近硬追"},
        body, "",
    )


# ==============================================================================
# LIQ-09：招式 ③ 1H 經典 K 簡化（Pin Bar / 吞噬 / 晨星夜星）
# ==============================================================================
def gen_liq_09() -> str:
    # 左：1H Pin Bar 掃蕩收回 ｜ 右：1H 吞噬確認（看不清 5M 六形態的極簡解法）
    cl = build_continuous_candles([104.2, 102.4, 100.6, 98.8, 100.4, 103.6, 105.8], open0=105.2, overrides={4: (98.8, 100.8, 95.4, 100.4)})
    bl = auto_bounds(46, 568, 104, 594, cl, extra_prices=[94.2, 107.6], n_bars=8, pad_x=22, pad_top_ratio=0.06, pad_bot_ratio=0.06)

    cr = build_continuous_candles([104.2, 102.2, 100.2, 98.2, 96.8, 101.6, 104.8], open0=105.2, overrides={4: (98.2, 98.6, 96.2, 96.8), 5: (96.8, 102.0, 96.4, 101.6)})
    br = auto_bounds(628, 1150, 104, 594, cr, extra_prices=[95.0, 107.0], n_bars=8, pad_x=22, pad_top_ratio=0.06, pad_bot_ratio=0.06)

    body = f'''  <!-- 左框：1H Pin Bar 掃蕩邊界 -->
  <rect x="28" y="46" width="558" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="46" y="76" font-size="16" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#93C5FD" dx="5">Pin Bar（長下影掃蕩收回）</tspan></text>
  <line x1="46" y1="{bl.py(98.4):.1f}" x2="568" y2="{bl.py(98.4):.1f}" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="560" y="{bl.py(98.4) + 18:.1f}" fill="#60A5FA" font-size="13.5" font-weight="800" text-anchor="end">SSL 外部邊界</text>
{draw_candles(bl, cl, width=22.0, wick_w=1.8, hl={4: GREEN_TXT})}
{badge(bl.bx(4), bl.py(100.8) - 26, "1", "judge")}

  <!-- 右框：1H 吞噬／晨星夜星 -->
  <rect x="614" y="46" width="558" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="632" y="76" font-size="16" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#34D399" dx="5">吞噬 / 晨星夜星</tspan><tspan fill="#FBBF24" dx="6" font-size="13.5">損大毀賠率則等回調或棄單</tspan></text>
  <line x1="628" y1="{br.py(97.8):.1f}" x2="1150" y2="{br.py(97.8):.1f}" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="1142" y="{br.py(97.8) + 18:.1f}" fill="#60A5FA" font-size="13.5" font-weight="800" text-anchor="end">掃蕩邊界後大陽吞噬</text>
{draw_candles(br, cr, width=22.0, wick_w=1.8, hl={5: GREEN_TXT})}
{badge(br.bx(5), br.py(102.0) - 26, "2", "act")}
'''
    return svg_shell(
        "LIQ-09", "1H",
        {"judge": "判｜看不清 5M 改看 1H 經典 K", "act": "做｜Pin Bar／吞噬／晨夜星進場", "ban": "禁｜止損過大毀賠率不硬進"},
        body, "", split=False,
    )


# ==============================================================================
# LIQ-10：招式 ④ 高階 10/20 EMA 加倉（僅限穩盈個人帳；自營考核嚴禁）
# ==============================================================================
def gen_liq_10() -> str:
    closes = [
        97.4, 99.6, 101.8, 103.2,             # 0-3: 底倉進場推進並已推 BE 保本
        102.6, 103.4, 102.8, 103.5, 103.0,    # 4-8: ① 15M 沿 10/20 EMA 壓縮蓄力
        106.2, 108.0, 109.6,                   # 9-11: ② 收盤破位觸發獨立加倉！
    ]
    overrides = {9: (103.0, 106.6, 102.8, 106.2)}
    candles = build_continuous_candles(closes, open0=96.6, overrides=overrides)
    e10 = calc_ema([c[3] for c in candles], 10, warmup_closes=[96.2 + 0.1 * i for i in range(15)])
    e20 = calc_ema([c[3] for c in candles], 20, warmup_closes=[95.4 + 0.08 * i for i in range(25)])

    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[94.6, 111.0], n_bars=14, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    p10 = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(e10))
    p20 = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(e20))
    y_be = b.py(98.2)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 底倉推 BE 後</tspan><tspan fill="{COLOR_TF}" dx="4">15M</tspan><tspan fill="#93C5FD" dx="4">10/20 EMA 壓縮</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 收盤破位獨立加倉</tspan></text>

  <line x1="44" y1="{y_be:.1f}" x2="{b.bx(8):.1f}" y2="{y_be:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="48" y="{y_be - 8:.1f}" fill="#34D399" font-size="13.5" font-weight="800">底倉已推 BE（無風險前提）</text>

  <rect x="{b.bx(4)-8:.1f}" y="{b.py(103.8):.1f}" width="{b.bx(8)-b.bx(4)+16:.1f}" height="{b.py(102.2)-b.py(103.8):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{b.bx(6):.1f}" y="{b.py(103.8) - 10:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800" text-anchor="middle">10/20 EMA 壓縮區</text>

  <polyline points="{p20}" fill="none" stroke="#3B82F6" stroke-width="2.0"/>
  <polyline points="{p10}" fill="none" stroke="#94A3B8" stroke-width="1.8"/>
  <text x="{b.bx(11)+12:.1f}" y="{b.py(e10[-1])+4:.1f}" fill="#94A3B8" font-size="13.5" font-weight="800">10EMA</text>
  <text x="{b.bx(11)+12:.1f}" y="{b.py(e20[-1])+4:.1f}" fill="#3B82F6" font-size="13.5" font-weight="800">20EMA</text>

{draw_candles(b, candles, width=17.5, wick_w=1.7, hl={9: GREEN_TXT})}
{badge(b.bx(6), b.py(103.8) - 36, "1", "judge")}
{badge(b.bx(9), b.py(106.6) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 自營考核嚴禁加倉", "防機構判單邊押注違規")}
  <text x="995" y="176" fill="#FCA5A5" font-size="16" font-weight="800" text-anchor="middle">Prop Firm / 自營考核</text>
  <text x="995" y="210" fill="#FB7185" font-size="15" font-weight="800" text-anchor="middle">一律 0 加倉（單筆單打）</text>
  <text x="995" y="246" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">僅限穩盈個人帳戶使用</text>

{veto_card_shell(328, 288, "✕ 底倉未推 BE 禁加", "嚴禁浮虧攤平放大風險")}
  <text x="995" y="476" fill="#FCA5A5" font-size="16" font-weight="800" text-anchor="middle">底倉尚承擔 -1R 風險</text>
  <text x="995" y="510" fill="#FB7185" font-size="15" font-weight="800" text-anchor="middle">絕對禁止提前加倉</text>
  <text x="995" y="546" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">每筆加倉須視為獨立 1:2R</text>
'''
    return svg_shell(
        "LIQ-10", "15M",
        {"judge": "判｜底倉推 BE＋15M 壓縮破位", "act": "做｜穩盈個人帳觸發獨立加倉", "ban": "禁｜自營考核嚴禁加倉防違規"},
        body, "",
    )


TARGETS = {
    "LIQ-06_v7_rr.svg": gen_liq_06,
    "LIQ-07_v7_sub_1.svg": gen_liq_07,
    "LIQ-08_v7_sub_2.svg": gen_liq_08,
    "LIQ-09_v7_sub_3.svg": gen_liq_09,
    "LIQ-10_v7_sub_4.svg": gen_liq_10,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS liq batch2] Built {fname} ({len(svg_txt)} B)")
