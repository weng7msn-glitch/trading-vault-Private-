#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第二軌第 1 批：BRK-01 ~ BRK-05（動能壓縮破位｜四均線真數據引擎 v2）
===================================================================
嚴守《策略圖說_SVG製圖守則》全部憲法：
1. 四均線（8EMA / 21EMA / 50EMA / 200SMA）100% 由 calc_ema / calc_sma 真實遞推，且一律繪於 K 棒下層
2. 明度 20 (#333333) 文件屬性、黃金四階字級 (20/16/14.5/13.5px)、無右上角灰字、純矢量 ✕
3. auto_bounds 滿版消除死黑空洞、去頂標滿寬 veto_card_shell、OB 1px/0.36 細框
"""
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    COLOR_OB, COLOR_PDH, COLOR_PDL, COLOR_TF, CYAN_BOS, EMA50_RED,
    FONT_L2, FONT_L3, FONT_L4, GREEN_OB, GREEN_TXT, RED_TXT,
    auto_bounds, build_continuous_candles, calc_ema, calc_sma,
    veto_card_shell,
)
from gen_rev_batch1_v2 import badge, draw_candles, svg_shell

OUT_DIR = Path(r"C:\Trading Vault\02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解")

# 動能壓縮破位專屬四均線色票（黑/銀灰 8EMA · 藍 21EMA · 紅 50EMA · 青 200SMA）
MA8_COL = "#94A3B8"
MA21_COL = "#3B82F6"
MA50_COL = EMA50_RED
MA200_COL = "#22D3EE"


def draw_4ma(b, candles, w8, w21, w50, w200, show_labels=True, label_x=None) -> str:
    """真實遞推四均線（8EMA / 21EMA / 50EMA / 200SMA），必須在 draw_candles 之前呼叫以確保均線在 K 棒下層。"""
    closes = [c[3] for c in candles]
    e8 = calc_ema(closes, 8, warmup_closes=w8)
    e21 = calc_ema(closes, 21, warmup_closes=w21)
    e50 = calc_ema(closes, 50, warmup_closes=w50)
    s200 = calc_sma(closes, 200, warmup_closes=w200)

    def pts(vals):
        return " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))

    out = [
        f'  <polyline points="{pts(s200)}" fill="none" stroke="{MA200_COL}" stroke-width="1.6" stroke-opacity="0.78" stroke-linecap="round"/>',
        f'  <polyline points="{pts(e50)}" fill="none" stroke="{MA50_COL}" stroke-width="1.8" stroke-opacity="0.88" stroke-linecap="round"/>',
        f'  <polyline points="{pts(e21)}" fill="none" stroke="{MA21_COL}" stroke-width="1.7" stroke-opacity="0.90" stroke-linecap="round"/>',
        f'  <polyline points="{pts(e8)}" fill="none" stroke="{MA8_COL}" stroke-width="1.5" stroke-opacity="0.88" stroke-linecap="round"/>',
    ]
    if show_labels:
        lx = label_x if label_x is not None else (b.bx(len(candles) - 1) + 10)
        out.append(f'  <text x="{lx:.1f}" y="{b.py(e8[-1]) + 4:.1f}" fill="{MA8_COL}" font-size="13.5" font-weight="700">8EMA</text>')
        out.append(f'  <text x="{lx:.1f}" y="{b.py(e21[-1]) + 4:.1f}" fill="{MA21_COL}" font-size="13.5" font-weight="700">21EMA</text>')
        out.append(f'  <text x="{lx:.1f}" y="{b.py(e50[-1]) + 4:.1f}" fill="{MA50_COL}" font-size="13.5" font-weight="700">50EMA</text>')
        out.append(f'  <text x="{lx:.1f}" y="{b.py(s200[-1]) + 4:.1f}" fill="{MA200_COL}" font-size="13.5" font-weight="700">200SMA</text>')
    return "\n".join(out)


def _ladder_3panel(code: str, tf_badge: str, tfs: list, titles_meta: dict) -> str:
    """共用三欄由下而上 5 時框階梯圖（BRK-01 5M 起步 / BRK-02 15M 起步）。"""
    # 面板 1（入場框）：窄箱壓縮蓄力後大實體破位
    c1 = build_continuous_candles(
        [98.4, 99.6, 100.8, 101.8, 101.0, 101.9, 101.1, 102.0, 101.2, 101.9, 104.8],
        open0=97.8,
        overrides={3: (100.8, 102.2, 100.6, 101.8), 7: (101.1, 102.2, 100.9, 102.0), 10: (101.9, 105.2, 101.7, 104.8)},
    )
    b1 = auto_bounds(44, 368, 114, 594, c1, extra_prices=[94.2, 106.8], n_bars=12, pad_x=12, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 面板 2（第 1/2 框）：HH/HL ＋ 四均線完美順排貼 8/21 EMA
    c2 = build_continuous_candles(
        [96.2, 97.6, 99.2, 98.4, 100.4, 102.0, 101.0, 103.2, 104.6, 103.8, 106.2],
        open0=95.4,
    )
    b2 = auto_bounds(436, 760, 114, 594, c2, extra_prices=[91.5, 108.0], n_bars=12, pad_x=12, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 面板 3（第 3/4 框）：大週期空間開闊至遠方目標
    c3 = build_continuous_candles(
        [95.8, 97.4, 96.6, 98.8, 100.8, 99.8, 102.2, 104.0, 103.2, 105.4, 107.0],
        open0=94.8,
    )
    b3 = auto_bounds(828, 1152, 114, 594, c3, extra_prices=[91.0, 113.2], n_bars=12, pad_x=12, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 四均線暖機序列
    w8 = [96.0 + 0.12 * i for i in range(15)]
    w21 = [94.8 + 0.10 * i for i in range(30)]
    w50 = [93.2 + 0.06 * i for i in range(60)]
    w200 = [91.8 + 0.015 * i for i in range(210)]

    # 面板 1 窄箱
    box_x0, box_x1 = b1.bx(3) - 10, b1.bx(9) + 10
    box_yt, box_yb = b1.py(102.3), b1.py(100.7)

    # 面板 3 目標線
    y_tp3 = b3.py(111.4)

    body = f'''  <!-- 面板 1：入場框（找窄箱壓縮） -->
  <rect x="28" y="46" width="360" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="44" y="76" font-size="16" font-weight="800"><tspan fill="#93C5FD">① 入場</tspan><tspan fill="{COLOR_TF}" dx="5">{tfs[0]}</tspan><tspan fill="#E2E8F0" dx="5">找窄箱破位</tspan></text>
  <text x="44" y="98" fill="#94A3B8" font-size="13.5" font-weight="700">15～100 根蓄力＋阻力×3 觸碰</text>
  <rect x="{box_x0:.1f}" y="{box_yt:.1f}" width="{box_x1 - box_x0:.1f}" height="{box_yb - box_yt:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <text x="{(box_x0 + box_x1)/2:.1f}" y="{box_yt - 10:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800" text-anchor="middle">窄箱壓縮區</text>
{draw_4ma(b1, c1, w8, w21, w50, w200, show_labels=False)}
{draw_candles(b1, c1, width=15.0, wick_w=1.6, hl={10: CYAN_BOS})}
  <text x="{b1.bx(10) - 6:.1f}" y="{b1.py(105.2) - 12:.1f}" fill="#38BDF8" font-size="13.5" font-weight="800" text-anchor="end">大實體破出</text>

  <!-- 箭頭 1 → 2 -->
  <path d="M 392,332 L 414,332" fill="none" stroke="#38BDF8" stroke-width="2.4" marker-end="url(#arrG)"/>

  <!-- 面板 2：第 1/2 框（HH/HL ＋ 四均線順排） -->
  <rect x="420" y="46" width="360" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="436" y="76" font-size="16" font-weight="800"><tspan fill="#34D399">② 第 1/2 框</tspan><tspan fill="{COLOR_TF}" dx="5">{tfs[1]}</tspan></text>
  <text x="436" y="98" fill="#94A3B8" font-size="13.5" font-weight="700">HH/HL ＋ 四均線順排貼 8/21</text>
{draw_4ma(b2, c2, [94.8 + 0.12 * i for i in range(15)], [93.6 + 0.10 * i for i in range(30)], [92.2 + 0.06 * i for i in range(60)], [91.2 + 0.01 * i for i in range(210)], show_labels=False)}
{draw_candles(b2, c2, width=15.0, wick_w=1.6, hl={10: GREEN_TXT})}
  <text x="442" y="576" font-size="13.5" font-weight="800"><tspan fill="{MA8_COL}">8EMA</tspan><tspan fill="#475569" dx="4">·</tspan><tspan fill="{MA21_COL}" dx="4">21EMA</tspan><tspan fill="#475569" dx="4">·</tspan><tspan fill="{MA50_COL}" dx="4">50EMA</tspan><tspan fill="#475569" dx="4">·</tspan><tspan fill="{MA200_COL}" dx="4">200SMA</tspan></text>
  <text x="{b2.bx(7):.1f}" y="{b2.py(104.6) - 18:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="middle">貼線剛推出最強</text>

  <!-- 箭頭 2 → 3 -->
  <path d="M 784,332 L 806,332" fill="none" stroke="#34D399" stroke-width="2.4" marker-end="url(#arrG)"/>

  <!-- 面板 3：第 3/4 框（定大空間與目標） -->
  <rect x="812" y="46" width="360" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="828" y="76" font-size="16" font-weight="800"><tspan fill="#34D399">③ 第 3/4 框</tspan><tspan fill="{COLOR_TF}" dx="5">{tfs[2]}</tspan></text>
  <text x="828" y="98" fill="#94A3B8" font-size="13.5" font-weight="700">確認無卡位障礙・鎖定目標</text>
  <rect x="828" y="{y_tp3:.1f}" width="328" height="{b3.py(107.0) - y_tp3:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <line x1="828" y1="{y_tp3:.1f}" x2="1156" y2="{y_tp3:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="1148" y="{y_tp3 - 9:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="end">大框目標空間開闊（TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3R）</text>
{draw_4ma(b3, c3, [94.4 + 0.12 * i for i in range(15)], [93.2 + 0.10 * i for i in range(30)], [91.8 + 0.06 * i for i in range(60)], [90.8 + 0.01 * i for i in range(210)], show_labels=False)}
{draw_candles(b3, c3, width=15.0, wick_w=1.6)}
  <path d="M {b3.bx(10) + 4:.1f},{b3.py(107.0) - 6:.1f} L {b3.bx(10) + 12:.1f},{y_tp3 + 12:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="5,4" marker-end="url(#arrG)"/>
'''
    return svg_shell(code, tf_badge, titles_meta, body, "", split=False)


def gen_brk_01() -> str:
    return _ladder_3panel(
        "BRK-01", "5M / 15M / 1H / 4H / 1D",
        ["5M", "15M · 1H", "4H · 1D"],
        {"judge": "判｜5M 找窄箱由下而上校驗", "act": "做｜15M/1H 順排・4H/1D 定目標", "ban": "禁｜98% 人禁用 1M 且必分帳"},
    )


def gen_brk_02() -> str:
    return _ladder_3panel(
        "BRK-02", "15M / 1H / 4H / 1D / 1W",
        ["15M", "1H · 4H", "1D · 1W"],
        {"judge": "判｜15M 找大一級窄箱壓縮", "act": "做｜1H/4H 順排・1D/1W 定目標", "ban": "禁｜時框順序不可跳級混看"},
    )


# ==============================================================================
# BRK-03：三大合法路徑 vs 禁止純內部震盪（2×2 滿版四宮格）
# ==============================================================================
def gen_brk_03() -> str:
    # 1. 左上：① 內縮直破昨高低
    c1 = build_continuous_candles(
        [96.6, 98.2, 99.6, 98.8, 99.7, 99.0, 99.8, 99.1, 102.6, 104.2],
        open0=95.8, overrides={8: (99.1, 103.0, 98.9, 102.6)},
    )
    b1 = auto_bounds(44, 566, 94, 304, c1, extra_prices=[94.6, 105.4], n_bars=11, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    y_pdh1 = b1.py(100.3)

    # 2. 右上：② 外側二次壓縮（衝出 PDH 後擠 3~5 根再破）
    c2 = build_continuous_candles(
        [96.4, 98.8, 101.6, 102.4, 101.5, 102.3, 101.6, 102.4, 105.2, 106.4],
        open0=95.6, overrides={8: (102.4, 105.6, 102.1, 105.2)},
    )
    b2 = auto_bounds(628, 1150, 94, 304, c2, extra_prices=[95.0, 107.4], n_bars=11, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    y_pdh2 = b2.py(100.2)

    # 3. 左下：③ 假破回內反轉（破 PDH 後急拉回內部壓縮破下）
    c3 = build_continuous_candles(
        [98.4, 100.2, 102.8, 99.4, 98.4, 99.2, 98.3, 99.0, 95.6, 94.4],
        open0=97.6, overrides={2: (100.2, 103.6, 99.8, 102.8), 8: (99.0, 99.2, 95.2, 95.6)},
    )
    b3 = auto_bounds(44, 566, 386, 598, c3, extra_prices=[93.6, 104.6], n_bars=11, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    y_pdh3 = b3.py(100.8)

    # 4. 右下：✕ 純內部震盪（100% 跳過）
    c4 = build_continuous_candles(
        [98.2, 100.2, 97.6, 100.4, 97.4, 100.0, 97.8, 99.8, 97.6, 99.2],
        open0=97.4,
    )
    b4 = auto_bounds(628, 1150, 386, 598, c4, extra_prices=[95.4, 102.4], n_bars=11, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    y_pdh4, y_pdl4 = b4.py(101.6), b4.py(96.2)

    body = f'''  <!-- 左上：① 內縮直破昨高低 -->
  <rect x="28" y="46" width="556" height="278" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="44" y="74" font-size="15.5" font-weight="800"><tspan fill="#34D399">路徑 ①</tspan><tspan fill="#E2E8F0" dx="5">內縮直破昨高低</tspan><tspan fill="#94A3B8" dx="8" font-size="13.5">蓄力後直接破出</tspan></text>
  <line x1="44" y1="{y_pdh1:.1f}" x2="566" y2="{y_pdh1:.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="560" y="{y_pdh1 - 7:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">PDH 昨日高</text>
  <rect x="{b1.bx(2)-8:.1f}" y="{y_pdh1 + 2:.1f}" width="{b1.bx(7)-b1.bx(2)+16:.1f}" height="{b1.py(98.4)-y_pdh1:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
{draw_candles(b1, c1, width=15.0, wick_w=1.5, hl={8: GREEN_TXT})}

  <!-- 右上：② 外側二次壓縮 -->
  <rect x="612" y="46" width="556" height="278" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="628" y="74" font-size="15.5" font-weight="800"><tspan fill="#34D399">路徑 ②</tspan><tspan fill="#E2E8F0" dx="5">外側二次壓縮</tspan><tspan fill="#94A3B8" dx="8" font-size="13.5">衝出後擠 3～5 根再破</tspan></text>
  <line x1="628" y1="{y_pdh2:.1f}" x2="1150" y2="{y_pdh2:.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="1144" y="{y_pdh2 + 17:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">PDH 昨日高</text>
  <rect x="{b2.bx(3)-8:.1f}" y="{b2.py(102.7):.1f}" width="{b2.bx(7)-b2.bx(3)+16:.1f}" height="{b2.py(101.2)-b2.py(102.7):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
{draw_candles(b2, c2, width=15.0, wick_w=1.5, hl={8: GREEN_TXT})}

  <!-- 左下：③ 假破回內反轉 -->
  <rect x="28" y="340" width="556" height="278" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="44" y="368" font-size="15.5" font-weight="800"><tspan fill="#38BDF8">路徑 ③</tspan><tspan fill="#E2E8F0" dx="5">假破回內反轉</tspan><tspan fill="#94A3B8" dx="8" font-size="13.5">拉回內部壓縮・可看 1:4R</tspan></text>
  <line x1="44" y1="{y_pdh3:.1f}" x2="566" y2="{y_pdh3:.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="560" y="{y_pdh3 - 7:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">PDH 昨日高（假突破）</text>
  <rect x="{b3.bx(4)-8:.1f}" y="{b3.py(99.5):.1f}" width="{b3.bx(7)-b3.bx(4)+16:.1f}" height="{b3.py(98.0)-b3.py(99.5):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
{draw_candles(b3, c3, width=15.0, wick_w=1.5, hl={2: EMA50_RED, 8: CYAN_BOS})}

  <!-- 右下：✕ 純內部震盪（100% 跳過） -->
  <rect x="612" y="340" width="556" height="278" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="628" y="368" font-size="15.5" font-weight="800"><tspan fill="#FB7185">✕ 純內部震盪</tspan><tspan fill="#FCA5A5" dx="8" font-size="13.5">全程卡昨高低內・100% 跳過</tspan></text>
  <line x1="628" y1="{y_pdh4:.1f}" x2="1150" y2="{y_pdh4:.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="1144" y="{y_pdh4 - 6:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">PDH 昨日高</text>
  <line x1="628" y1="{y_pdl4:.1f}" x2="1150" y2="{y_pdl4:.1f}" stroke="{COLOR_PDL}" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="1144" y="{y_pdl4 + 16:.1f}" fill="{COLOR_PDL}" font-size="13.5" font-weight="700" text-anchor="end">PDL 昨日低</text>
{draw_candles(b4, c4, width=15.0, wick_w=1.5)}
'''
    return svg_shell(
        "BRK-03", "5M / 15M",
        {"judge": "判｜確認屬三大合法路徑之一", "act": "做｜內縮直破／外側再縮／假破回內", "ban": "禁｜純卡昨高低內部震盪跳過"},
        body, "", split=False,
    )


# ==============================================================================
# BRK-04：15～100 根蓄力 ＋ 阻力 ×3 觸碰 ＋ 四均線順排（左主圖 ＋ 右雙滿寬否決卡）
# ==============================================================================
def gen_brk_04() -> str:
    closes = [
        95.2, 96.4, 97.8, 99.2, 100.8, 102.0,    # 0-5: 順勢上推觸頂 1
        101.0, 100.6, 101.6, 102.2,               # 6-9: 回貼 8/21EMA 觸頂 2
        101.2, 100.8, 101.4, 102.1,               # 10-13: 窄幅壓縮觸頂 3
        101.4, 101.2, 101.8, 105.4,               # 14-17: 蓄力完成大實體突破
    ]
    overrides = {
        5:  (100.8, 102.6, 100.6, 102.0),  # 阻力觸碰 1
        9:  (101.6, 102.6, 101.3, 102.2),  # 阻力觸碰 2
        13: (101.4, 102.6, 101.2, 102.1),  # 阻力觸碰 3
        17: (101.8, 105.8, 101.6, 105.4),  # 強動能破出
    }
    candles = build_continuous_candles(closes, open0=94.4, overrides=overrides)
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[91.8, 107.6], n_bars=21, pad_x=16, pad_top_ratio=0.05, pad_bot_ratio=0.06)

    w8 = [94.0 + 0.14 * i for i in range(15)]
    w21 = [93.0 + 0.10 * i for i in range(30)]
    w50 = [91.8 + 0.05 * i for i in range(60)]
    w200 = [90.8 + 0.01 * i for i in range(210)]

    y_res = b.py(102.6)
    x_box0, x_box1 = b.bx(5) - 10, b.bx(16) + 10

    # 右上卡：✕ 8/21 均線纏繞交叉
    cv1 = build_continuous_candles([100.2, 99.4, 100.6, 99.2, 100.4, 99.5, 100.3, 99.4, 100.1, 99.6], open0=99.8)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[98.0, 101.8], pad_x=12, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    e8_v1 = calc_ema([c[3] for c in cv1], 8, warmup_closes=[99.8]*12)
    e21_v1 = calc_ema([c[3] for c in cv1], 21, warmup_closes=[99.9]*25)
    p8_v1 = " ".join(f"{bv1.bx(i):.1f},{bv1.py(v):.1f}" for i, v in enumerate(e8_v1))
    p21_v1 = " ".join(f"{bv1.bx(i):.1f},{bv1.py(v):.1f}" for i, v in enumerate(e21_v1))

    # 右下卡：✕ 遠離 8EMA 乖離過大
    cv2 = build_continuous_candles([98.2, 99.8, 102.2, 105.0, 107.6, 106.0, 103.2, 100.8, 99.4], open0=97.6)
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.8, 109.0], pad_x=12, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    e8_v2 = calc_ema([c[3] for c in cv2], 8, warmup_closes=[97.0]*12)
    p8_v2 = " ".join(f"{bv2.bx(i):.1f},{bv2.py(v):.1f}" for i, v in enumerate(e8_v2))

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 15～100 根蓄力＋阻力 ×3</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 貼 8/21 順排大實體破位</tspan></text>

  <rect x="{x_box0:.1f}" y="{y_res:.1f}" width="{x_box1 - x_box0:.1f}" height="{b.py(100.4) - y_res:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1" stroke-opacity="0.36"/>
  <line x1="{x_box0 - 16:.1f}" y1="{y_res:.1f}" x2="{b.bx(17) + 18:.1f}" y2="{y_res:.1f}" stroke="#FBBF24" stroke-width="1.6" stroke-dasharray="6,4"/>
  <circle cx="{b.bx(5):.1f}" cy="{y_res:.1f}" r="4.5" fill="#FBBF24"/>
  <circle cx="{b.bx(9):.1f}" cy="{y_res:.1f}" r="4.5" fill="#FBBF24"/>
  <circle cx="{b.bx(13):.1f}" cy="{y_res:.1f}" r="4.5" fill="#FBBF24"/>
  <text x="{b.bx(9):.1f}" y="{y_res - 14:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">阻力 ×3 觸碰（Shift 計 15～100 根 K）</text>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=True, label_x=b.bx(17) + 14)}
{draw_candles(b, candles, width=15.0, wick_w=1.6, hl={17: GREEN_TXT})}
{badge(b.bx(9), y_res - 42, "1", "judge")}
{badge(b.bx(17), b.py(105.8) - 24, "2", "act")}

  <!-- 上卡：✕ 8/21 均線纏繞交叉 -->
{veto_card_shell(24, 288, "✕ 8/21 纏繞交叉", "無趨勢順排直接跳過")}
  <polyline points="{p21_v1}" fill="none" stroke="{MA21_COL}" stroke-width="1.8"/>
  <polyline points="{p8_v1}" fill="none" stroke="{MA8_COL}" stroke-width="1.6"/>
{draw_candles(bv1, cv1, width=14.0, wick_w=1.5)}

  <!-- 下卡：✕ 遠離 8EMA 乖離過大 -->
{veto_card_shell(328, 288, "✕ 遠離 8EMA 乖離", "乖離過大易急回掃損")}
  <polyline points="{p8_v2}" fill="none" stroke="{MA8_COL}" stroke-width="1.8"/>
{draw_candles(bv2, cv2, width=14.5, wick_w=1.5, hl={4: EMA50_RED})}
  <circle cx="{bv2.bx(4):.1f}" cy="{bv2.py(107.8):.1f}" r="4.5" fill="#F23645"/>
  <line x1="{bv2.bx(4):.1f}" y1="{bv2.py(107.2):.1f}" x2="{bv2.bx(4):.1f}" y2="{bv2.py(e8_v2[4]):.1f}" stroke="#F23645" stroke-width="1.4" stroke-dasharray="4,3"/>
'''
    return svg_shell(
        "BRK-04", "5M / 15M",
        {"judge": "判｜15~100 根蓄力＋阻力×3", "act": "做｜確認四均線順排貼 8/21", "ban": "禁｜均線交叉或遠離 8EMA 跳過"},
        body, "",
    )


# ==============================================================================
# BRK-05：大實體徹底撕裂最長影線（左主圖 ＋ 右雙滿寬否決卡）
# ==============================================================================
def gen_brk_05() -> str:
    closes = [
        97.4, 98.8, 100.2, 99.4, 100.4, 99.6, 100.6, 99.8, 100.4,  # 0-8: 壓縮箱體（Bar 4 有最長上影 101.8）
        104.2,                                                       # 9: ① 大實體收盤徹底超越最長影線 101.8！
        102.6, 101.4,                                                # 10-11: ② 慢回調至突破結構掛 Limit 進場
    ]
    overrides = {
        4:  (99.4, 101.8, 99.2, 100.4),  # 區間最長上影線 101.8
        9:  (100.4, 104.6, 100.2, 104.2), # 大實體徹底收盤高於 101.8
        11: (102.6, 102.8, 100.8, 101.4), # 回踩突破結構 Limit 成交
    }
    candles = build_continuous_candles(closes, open0=96.6, overrides=overrides)
    entry_p, sl_p = 101.2, 98.6
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 109.0 (3.0R)
    assert candles[9][3] > candles[4][1] + 2.0  # 強制斷言：突破收盤徹底超越最長影線！

    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[96.4, tp_p + 0.8], n_bars=16, pad_x=18, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    y_wick = b.py(101.8)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    x11 = b.bx(11)

    w8 = [96.6 + 0.08 * i for i in range(15)]
    w21 = [95.8 + 0.06 * i for i in range(30)]
    w50 = [94.8 + 0.04 * i for i in range(60)]
    w200 = [94.0 + 0.01 * i for i in range(210)]

    # 右上卡：✕ 收長上影 Pinbar 不進
    cv1 = build_continuous_candles([98.4, 99.6, 99.0, 99.8, 100.2, 98.4, 97.2], open0=97.8, overrides={4: (99.8, 103.6, 99.6, 100.2)})
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[96.4, 104.4], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v1 = bv1.py(100.6)

    # 右下卡：✕ 半空直接市價追高
    cv2 = build_continuous_candles([97.6, 99.0, 100.4, 103.8, 102.0, 100.2, 99.2], open0=97.0, overrides={3: (100.4, 104.2, 100.2, 103.8)})
    bv2 = auto_bounds(832, 1158, 390, 594, cv2, extra_prices=[96.4, 105.0], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.14)
    y_v2 = bv2.py(100.8)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 大實體收盤撕裂最長影線</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 結構處掛 Limit 不追價</tspan></text>

  <!-- 最長影線水平參考線 -->
  <line x1="44" y1="{y_wick:.1f}" x2="{b.bx(10) + 12:.1f}" y2="{y_wick:.1f}" stroke="#FBBF24" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="48" y="{y_wick - 9:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800">區間最長影線高點（實體必收超此線）</text>

  <!-- 右側 1:3R 盈虧盒 -->
  <rect x="{x11:.1f}" y="{y_tp:.1f}" width="{756 - x11:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x11:.1f}" y="{y_e:.1f}" width="{756 - x11:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x11 + 12:.1f}" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>
  <line x1="{x11 - 12:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="{x11 + 10:.1f}" y="{y_e + 19:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">結構掛 Limit</text>
  <line x1="{b.bx(8):.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="748" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">SL = 1.0R</text>
  <path d="M {x11 + 16:.1f},{y_e - 14:.1f} L 736,{y_tp + 20:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_4ma(b, candles, w8, w21, w50, w200, show_labels=False)}
{draw_candles(b, candles, width=16.5, wick_w=1.7, hl={9: CYAN_BOS, 11: GREEN_TXT})}
{badge(b.bx(9), b.py(104.6) - 24, "1", "judge")}
{badge(x11, b.py(102.8) - 24, "2", "act")}

  <!-- 上卡：✕ 收長上影 Pinbar 不進 -->
{veto_card_shell(24, 288, "✕ 收長影 Pinbar", "未實體站穩一律不進")}
  <line x1="832" y1="{y_v1:.1f}" x2="1158" y2="{y_v1:.1f}" stroke="#FBBF24" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv1, cv1, width=16.0, wick_w=1.6, hl={4: EMA50_RED})}
  <circle cx="{bv1.bx(4):.1f}" cy="{bv1.py(103.6):.1f}" r="4.5" fill="#F23645"/>

  <!-- 下卡：✕ 半空直接追價 -->
{veto_card_shell(328, 288, "✕ 半空直接追單", "嚴禁追價・等結構回調")}
  <line x1="832" y1="{y_v2:.1f}" x2="1158" y2="{y_v2:.1f}" stroke="#FBBF24" stroke-width="1.4" stroke-dasharray="5,3"/>
{draw_candles(bv2, cv2, width=16.0, wick_w=1.6, hl={3: EMA50_RED})}
  <circle cx="{bv2.bx(3):.1f}" cy="{bv2.py(104.2):.1f}" r="4.5" fill="#F23645"/>
'''
    return svg_shell(
        "BRK-05", "5M / 15M",
        {"judge": "判｜大實體收盤撕裂最長影線", "act": "做｜收盤後於結構掛 Limit", "ban": "禁｜收 Pinbar 或半空追單"},
        body, "",
    )


TARGETS = {
    "BRK-01_sq_tf_5m.svg": gen_brk_01,
    "BRK-02_sq_tf_15m.svg": gen_brk_02,
    "BRK-03_sq_path.svg": gen_brk_03,
    "BRK-04_sq_box.svg": gen_brk_04,
    "BRK-05_sq_brk.svg": gen_brk_05,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS brk batch1] Built {fname} ({len(svg_txt)} B)")
