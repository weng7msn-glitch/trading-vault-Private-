#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第三軌第 1 批：LIQ-01 ~ LIQ-05（v7.0 流動性系統｜純價格行為真數據引擎 v2）
==========================================================================
嚴守《策略圖說_SVG製圖守則》全部憲法：
1. 純價格行為（無 EMA50），專注外部流動性 BSL/SSL/PMH/PML/PDH/PDL 與內部容錯區塊
2. 明度 20 (#333333)、四階字級、無右上灰字、純矢量 ✕、細框 1px/0.36、≥ 強制 Arial
"""
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_PDL, COLOR_TF, CYAN_BOS, EMA50_RED,
    FONT_L2, FONT_L3, FONT_L4, GREEN_OB, GREEN_TXT, RED_TXT,
    auto_bounds, build_continuous_candles, veto_card_shell,
)
from gen_rev_batch1_v2 import badge, draw_candles, svg_shell

OUT_DIR = Path(r"C:\Trading Vault\02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解")
GE = '<tspan font-family="Arial,sans-serif">&#8805;</tspan>'


def _v7_ladder_3panel(code: str, tf_badge: str, tfs: list, titles_meta: dict) -> str:
    """共用三欄 v7.0 流動性時框階梯（LIQ-01 標準雙時框 / LIQ-02 日內等價）。"""
    # 面板 1（外部區間）：上下兩點 BSL/SSL ＋ PMH/L · PDH/L
    c1 = build_continuous_candles(
        [102.0, 105.4, 108.6, 106.2, 103.0, 100.2, 97.6, 99.8, 102.4, 101.0],
        open0=100.4, overrides={2: (105.4, 109.4, 105.0, 108.6), 6: (100.2, 100.6, 96.8, 97.6)},
    )
    b1 = auto_bounds(44, 368, 114, 594, c1, extra_prices=[95.4, 111.0], n_bars=11, pad_x=14, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 面板 2（訂單流 Order Flow）：單一清晰方向推進，內部流動性框容錯區
    c2 = build_continuous_candles(
        [97.4, 99.2, 101.2, 100.0, 102.4, 104.2, 102.8, 105.4, 107.2, 106.0],
        open0=96.6,
    )
    b2 = auto_bounds(436, 760, 114, 594, c2, extra_prices=[95.4, 109.0], n_bars=11, pad_x=14, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 面板 3（右側進場）：掃蕩 SSL 邊界 → 實體收回 → 指向對側 BSL
    c3 = build_continuous_candles(
        [102.4, 100.8, 99.2, 97.4, 99.8, 101.4, 100.4, 103.2, 105.8],
        open0=103.2, overrides={3: (99.2, 99.4, 96.2, 97.4), 4: (97.4, 100.2, 97.2, 99.8)},
    )
    b3 = auto_bounds(828, 1152, 114, 594, c3, extra_prices=[95.2, 108.6], n_bars=10, pad_x=14, pad_top_ratio=0.06, pad_bot_ratio=0.08)
    y_ssl3, y_bsl3 = b3.py(98.2), b3.py(107.2)

    body = f'''  <!-- 面板 1：外部區間 -->
  <rect x="28" y="46" width="360" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="44" y="76" font-size="16" font-weight="800"><tspan fill="#93C5FD">① 外部區間</tspan><tspan fill="{COLOR_TF}" dx="5">{tfs[0]}</tspan></text>
  <text x="44" y="98" fill="#94A3B8" font-size="13.5" font-weight="700">{tfs[3]}</text>
  <line x1="44" y1="{b1.py(109.4):.1f}" x2="372" y2="{b1.py(109.4):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="366" y="{b1.py(109.4) - 7:.1f}" fill="{COLOR_MONTH}" font-size="13.5" font-weight="800" text-anchor="end">BSL 外部高點</text>
  <line x1="44" y1="{b1.py(96.8):.1f}" x2="372" y2="{b1.py(96.8):.1f}" stroke="{COLOR_PDL}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="366" y="{b1.py(96.8) + 17:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="800" text-anchor="end">SSL 外部低點</text>
{draw_candles(b1, c1, width=16.0, wick_w=1.6, hl={2: COLOR_MONTH, 6: CYAN_BOS})}

  <path d="M 392,332 L 414,332" fill="none" stroke="#38BDF8" stroke-width="2.4" marker-end="url(#arrG)"/>

  <!-- 面板 2：訂單流方向 -->
  <rect x="420" y="46" width="360" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="436" y="76" font-size="16" font-weight="800"><tspan fill="#34D399">② 訂單流</tspan><tspan fill="{COLOR_TF}" dx="5">{tfs[1]}</tspan></text>
  <text x="436" y="98" fill="#94A3B8" font-size="13.5" font-weight="700">單一方向不雙刷・框容錯區</text>
  <rect x="{b2.bx(3)-10:.1f}" y="{b2.py(100.8):.1f}" width="{b2.bx(7)-b2.bx(3)+20:.1f}" height="{b2.py(99.2)-b2.py(100.8):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{b2.bx(5):.1f}" y="{b2.py(99.2) + 18:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800" text-anchor="middle">內部流動性容錯區塊</text>
{draw_candles(b2, c2, width=16.0, wick_w=1.6, hl={8: GREEN_TXT})}
  <text x="600" y="576" fill="#94A3B8" font-size="13.5" font-weight="800" text-anchor="middle">純價格行為（無 EMA50）</text>

  <path d="M 784,332 L 806,332" fill="none" stroke="#34D399" stroke-width="2.4" marker-end="url(#arrG)"/>

  <!-- 面板 3：右側掃蕩進場 -->
  <rect x="812" y="46" width="360" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="828" y="76" font-size="16" font-weight="800"><tspan fill="#34D399">③ 右側進場</tspan><tspan fill="{COLOR_TF}" dx="5">{tfs[2]}</tspan></text>
  <text x="828" y="98" fill="#94A3B8" font-size="13.5" font-weight="700">{tfs[4]}</text>
  <line x1="828" y1="{y_bsl3:.1f}" x2="1156" y2="{y_bsl3:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="1148" y="{y_bsl3 - 8:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="end">目標：對側流動性（{GE} 2R）</text>
  <line x1="828" y1="{y_ssl3:.1f}" x2="1156" y2="{y_ssl3:.1f}" stroke="#60A5FA" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="1148" y="{y_ssl3 + 17:.1f}" fill="#60A5FA" font-size="13.5" font-weight="800" text-anchor="end">掃蕩邊界 → 實體收回</text>
{draw_candles(b3, c3, width=16.5, wick_w=1.6, hl={3: EMA50_RED, 4: GREEN_TXT})}
  <path d="M {b3.bx(8)+6:.1f},{b3.py(105.8)-4:.1f} L {b3.bx(8)+14:.1f},{y_bsl3+12:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#arrG)"/>
'''
    return svg_shell(code, tf_badge, titles_meta, body, "", split=False)


def gen_liq_01() -> str:
    return _v7_ladder_3panel(
        "LIQ-01", "1D / 1H / 15M·5M",
        ["1D", "1H", "15M / 5M", "畫上下兩點＋PMH/L·PDH/L", "寫好劇本設警報（或 1H 經典 K）"],
        {"judge": "判｜1D 畫兩點＋1H 看訂單流", "act": "做｜切 15M/5M 等掃蕩右側確認", "ban": "禁｜純裸 K 無均線勿瞎加指標"},
    )


def gen_liq_02() -> str:
    return _v7_ladder_3panel(
        "LIQ-02", "4H / 30M / 5M",
        ["4H", "30M", "5M", "畫現價上下兩點外部區間", "掃蕩右側進場（加倉看 15M）"],
        {"judge": "判｜4H 畫區間＋30M 定訂單流", "act": "做｜切 5M 右側確認（加倉 15M）", "ban": "禁｜時框不可與標準組混搭"},
    )


# ==============================================================================
# LIQ-03：1D 外部區間 ＋ 1H Order Flow 單一方向對齊
# ==============================================================================
def gen_liq_03() -> str:
    closes = [96.4, 98.2, 100.4, 99.0, 101.6, 103.4, 101.8, 104.8, 106.6, 105.2, 108.4]
    candles = build_continuous_candles(closes, open0=95.6)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[94.4, 111.2], n_bars=13, pad_x=20, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_bsl, y_ssl = b.py(110.0), b.py(95.4)

    cv1 = build_continuous_candles([100.0, 102.4, 98.8, 102.6, 98.6, 102.2, 99.0, 101.8], open0=99.6)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[97.6, 103.6], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    cv2 = build_continuous_candles([101.6, 100.4, 99.2, 100.0, 98.2, 97.4], open0=102.2)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.4, 103.2], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_pdh2 = bv2.py(100.8)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">①</tspan><tspan fill="{COLOR_TF}" dx="4">1D</tspan><tspan fill="#93C5FD" dx="4">鎖定上下兩點區間</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">②</tspan><tspan fill="{COLOR_TF}" dx="4">1H</tspan><tspan fill="#34D399" dx="4">訂單流單一方向推進</tspan></text>

  <line x1="44" y1="{y_bsl:.1f}" x2="756" y2="{y_bsl:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="748" y="{y_bsl - 8:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">1D 外部高點 BSL / PMH</text>
  <line x1="44" y1="{y_ssl:.1f}" x2="756" y2="{y_ssl:.1f}" stroke="{COLOR_PDL}" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="748" y="{y_ssl - 8:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">1D 外部低點 SSL / PML</text>

  <rect x="{b.bx(3)-10:.1f}" y="{b.py(100.2):.1f}" width="{b.bx(6)-b.bx(3)+20:.1f}" height="{b.py(98.4)-b.py(100.2):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{b.bx(4)+18:.1f}" y="{b.py(98.4) + 19:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">1H 順勢回踩容錯區</text>
  <path d="M {b.bx(10)+12:.1f},{b.py(108.4):.1f} L {b.bx(11)+10:.1f},{y_bsl + 10:.1f}" fill="none" stroke="#34D399" stroke-width="2.4" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=20.0, wick_w=1.8, hl={3: CYAN_BOS, 10: GREEN_TXT})}
{badge(b.bx(3), b.py(100.4) - 26, "1", "judge")}
{badge(b.bx(10), b.py(108.8) - 24, "2", "act")}

{veto_card_shell(24, 288, "✕ 1H 混亂雙刷", "積累震盪期直接跳過")}
{draw_candles(bv1, cv1, width=15.0, wick_w=1.5)}

{veto_card_shell(328, 288, "✕ 單看 PDH/PDL 定偏向", "不看大區間易逆主趨勢")}
  <line x1="832" y1="{y_pdh2:.1f}" x2="1158" y2="{y_pdh2:.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="1152" y="{y_pdh2 - 7:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">只看 PDH 誤判</text>
{draw_candles(bv2, cv2, width=16.5, wick_w=1.6, hl={3: EMA50_RED})}
'''
    return svg_shell(
        "LIQ-03", "1D / 1H",
        {"judge": "判｜1D 區間與 1H 訂單流對齊", "act": "做｜順單一方向找外側機會", "ban": "禁｜1H 雙刷或單看 PDH 定向"},
        body, "",
    )


# ==============================================================================
# LIQ-04：位於流動性外側（BSL/SSL），絕不在 50% 中軸內耗
# ==============================================================================
def gen_liq_04() -> str:
    closes = [104.2, 101.8, 99.6, 97.4, 95.2, 97.8, 100.6, 103.4, 106.2]
    overrides = {4: (97.4, 97.6, 93.8, 95.2), 5: (95.2, 98.2, 95.0, 97.8)}
    candles = build_continuous_candles(closes, open0=105.6, overrides=overrides)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[92.6, 109.2], n_bars=11, pad_x=24, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_bsl, y_mid, y_ssl = b.py(107.6), b.py(101.6), b.py(95.6)

    cv1 = build_continuous_candles([101.0, 102.2, 100.6, 102.4, 100.8, 102.0, 101.2], open0=101.4)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[98.0, 105.0], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_m1 = bv1.py(101.5)

    cv2 = build_continuous_candles([102.4, 100.8, 99.4, 100.2, 98.8, 101.6], open0=103.0)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[97.6, 104.2], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 價格抵達流動性外側（BSL/SSL）</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 掃蕩收回瞄準對側</tspan></text>

  <line x1="44" y1="{y_bsl:.1f}" x2="756" y2="{y_bsl:.1f}" stroke="#34D399" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="748" y="{y_bsl - 8:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">對側 BSL 目標區</text>

  <!-- 50% 中軸死亡內耗帶 -->
  <rect x="44" y="{b.py(103.0):.1f}" width="712" height="{b.py(100.2) - b.py(103.0):.1f}" fill="#F23645" fill-opacity="0.11"/>
  <line x1="44" y1="{y_mid:.1f}" x2="756" y2="{y_mid:.1f}" stroke="#F23645" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="230" y="{b.py(103.0) - 8:.1f}" fill="#FCA5A5" font-size="{FONT_L3}" font-weight="800">50% 箱體中軸（禁區：嚴禁開單內耗）</text>

  <line x1="44" y1="{y_ssl:.1f}" x2="756" y2="{y_ssl:.1f}" stroke="#60A5FA" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="748" y="{y_ssl + 19:.1f}" fill="#60A5FA" font-size="{FONT_L3}" font-weight="800" text-anchor="end">SSL / PDL 外部流動性邊界</text>

{draw_candles(b, candles, width=22.0, wick_w=1.8, hl={4: CYAN_BOS, 5: GREEN_TXT})}
{badge(b.bx(4), b.py(93.8) + 22, "1", "judge")}
{badge(b.bx(5), b.py(98.2) - 26, "2", "act")}

{veto_card_shell(24, 288, "✕ 50% 中軸開單內耗", "盈虧比差・雙向止損")}
  <rect x="832" y="{bv1.py(102.8):.1f}" width="326" height="{bv1.py(100.2) - bv1.py(102.8):.1f}" fill="#F23645" fill-opacity="0.14"/>
  <line x1="832" y1="{y_m1:.1f}" x2="1158" y2="{y_m1:.1f}" stroke="#F23645" stroke-width="1.5" stroke-dasharray="4,3"/>
{draw_candles(bv1, cv1, width=16.0, wick_w=1.5, hl={3: EMA50_RED})}

{veto_card_shell(328, 288, "✕ 單線抓內部流動性", "必框選整個容錯區塊")}
  <rect x="832" y="{bv2.py(100.4):.1f}" width="326" height="{bv2.py(98.6) - bv2.py(100.4):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="1152" y="{bv2.py(98.6) + 16:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800" text-anchor="end">正確：框整個容錯區</text>
{draw_candles(bv2, cv2, width=16.5, wick_w=1.6, hl={4: GREEN_TXT})}
'''
    return svg_shell(
        "LIQ-04", "1D / 1H",
        {"judge": "判｜價至 BSL/SSL 外側流動性", "act": "做｜只做外側・內部框容錯區", "ban": "禁｜絕不在 50% 中軸開單內耗"},
        body, "",
    )


# ==============================================================================
# LIQ-05：右側實體確認（先寫劇本設警報，掃蕩後等實體收回或真破位）
# ==============================================================================
def gen_liq_05() -> str:
    closes = [103.6, 102.0, 100.2, 98.4, 96.6, 99.6, 101.4, 100.2, 103.8, 106.4]
    overrides = {4: (98.4, 98.6, 95.0, 96.6), 5: (96.6, 100.0, 96.4, 99.6)}
    candles = build_continuous_candles(closes, open0=104.8, overrides=overrides)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[94.0, 108.6], n_bars=12, pad_x=22, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_ssl, y_bos = b.py(97.8), b.py(100.2)

    cv1 = build_continuous_candles([103.2, 101.2, 99.0, 96.8, 94.6, 93.2], open0=104.2)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[92.2, 105.0], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v1 = bv1.py(98.0)

    cv2 = build_continuous_candles([102.2, 100.4, 98.6, 97.4, 96.8, 95.2], open0=103.0, overrides={3: (98.6, 99.2, 96.0, 97.4)})
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[94.4, 103.8], pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v2 = bv2.py(98.2)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 寫好劇本設警報・掃蕩邊界</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 右側實體收回／BOS 進場</tspan></text>

  <line x1="44" y1="{y_ssl:.1f}" x2="756" y2="{y_ssl:.1f}" stroke="#60A5FA" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="48" y="{y_ssl + 19:.1f}" fill="#60A5FA" font-size="{FONT_L3}" font-weight="800">SSL 流動性邊界（預先設警報）</text>
  <line x1="{b.bx(4):.1f}" y1="{y_bos:.1f}" x2="756" y2="{y_bos:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="748" y="{y_bos + 22:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">右側實體收回＋BOS 確認（OB 必掃蕩＋BOS）</text>

{draw_candles(b, candles, width=20.0, wick_w=1.8, hl={4: EMA50_RED, 5: GREEN_TXT, 8: CYAN_BOS})}
{badge(b.bx(4), b.py(95.0) + 22, "1", "judge")}
{badge(b.bx(5), b.py(100.0) - 26, "2", "act")}

{veto_card_shell(24, 288, "✕ 左側盲猜接飛刀", "未收回邊界硬抄底")}
  <line x1="832" y1="{y_v1:.1f}" x2="1158" y2="{y_v1:.1f}" stroke="#60A5FA" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv1, cv1, width=17.0, wick_w=1.6, hl={3: EMA50_RED})}
  <circle cx="{bv1.bx(3):.1f}" cy="{bv1.py(96.8):.1f}" r="4.5" fill="#F23645"/>

{veto_card_shell(328, 288, "✕ 僅留影線未實體收回", "收在邊界外不成立")}
  <line x1="832" y1="{y_v2:.1f}" x2="1158" y2="{y_v2:.1f}" stroke="#60A5FA" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=17.0, wick_w=1.6, hl={3: EMA50_RED})}
'''
    return svg_shell(
        "LIQ-05", "15M / 5M",
        {"judge": "判｜預寫劇本設警報等掃蕩", "act": "做｜右側實體收回或真破位進", "ban": "禁｜嚴禁左側盲猜摸頂抄底"},
        body, "",
    )


TARGETS = {
    "LIQ-01_v7_tf_std.svg": gen_liq_01,
    "LIQ-02_v7_tf_intra.svg": gen_liq_02,
    "LIQ-03_v7_range.svg": gen_liq_03,
    "LIQ-04_v7_outer.svg": gen_liq_04,
    "LIQ-05_v7_pat.svg": gen_liq_05,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS liq batch1] Built {fname} ({len(svg_txt)} B)")
