#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第三軌第 3 批：LIQ-11 ~ LIQ-15（三大禁區 ＋ 反推止損留白 ＋ 動態保本 ＋ 10/20 EMA 離場 ＋ 百筆真倉試煉）
====================================================================================================
嚴守《策略圖說_SVG製圖守則》全部憲法：真數據引擎、auto_bounds 滿版、純矢量 ✕、細框 1px/0.36、無右上灰字、≥ Arial。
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
# LIQ-11：三大嚴格禁止盤面（三欄紅框對比：中軸內耗 ｜ 單看 PDH ｜ 被掃原地重進）
# ==============================================================================
def gen_liq_11() -> str:
    c1 = build_continuous_candles([100.4, 101.6, 99.6, 101.8, 99.8, 101.4, 100.0, 101.2], open0=100.0)
    b1 = auto_bounds(44, 368, 128, 574, c1, extra_prices=[96.8, 104.6], n_bars=9, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)

    c2 = build_continuous_candles([102.4, 101.0, 99.6, 100.4, 98.4, 97.2, 96.4], open0=103.0)
    b2 = auto_bounds(436, 760, 128, 574, c2, extra_prices=[95.4, 104.2], n_bars=8, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)

    c3 = build_continuous_candles([101.6, 99.8, 97.6, 99.2, 96.8, 95.4, 94.6], open0=102.4, overrides={2: (99.8, 100.0, 97.0, 97.6), 4: (99.2, 99.4, 96.2, 96.8)})
    b3 = auto_bounds(828, 1152, 128, 574, c3, extra_prices=[93.6, 103.4], n_bars=8, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)

    body = f'''  <!-- 禁區 1：50% 中軸內耗 -->
  <rect x="28" y="46" width="360" height="572" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="44" y="76" font-size="16" font-weight="800"><tspan fill="#FB7185">✕ 禁區 ①</tspan><tspan fill="#E2E8F0" dx="5">50% 中軸內耗</tspan></text>
  <text x="44" y="98" fill="#FCA5A5" font-size="13.5" font-weight="700">不在外側流動性・雙向打臉</text>
  <rect x="44" y="{b1.py(102.0):.1f}" width="328" height="{b1.py(99.2)-b1.py(102.0):.1f}" fill="#F23645" fill-opacity="0.14"/>
  <line x1="44" y1="{b1.py(100.6):.1f}" x2="372" y2="{b1.py(100.6):.1f}" stroke="#F23645" stroke-width="1.4" stroke-dasharray="5,4"/>
{draw_candles(b1, c1, width=16.0, wick_w=1.6, hl={3: EMA50_RED})}

  <!-- 禁區 2：只看 PDH/PDL 定偏向 -->
  <rect x="420" y="46" width="360" height="572" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="436" y="76" font-size="16" font-weight="800"><tspan fill="#FB7185">✕ 禁區 ②</tspan><tspan fill="#E2E8F0" dx="5">單看 PDH/PDL</tspan></text>
  <text x="436" y="98" fill="#FCA5A5" font-size="13.5" font-weight="700">忽略 1D 外部區間逆主趨勢</text>
  <line x1="436" y1="{b2.py(100.8):.1f}" x2="764" y2="{b2.py(100.8):.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="756" y="{b2.py(100.8) - 8:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">只盯 PDH 誤判方向</text>
{draw_candles(b2, c2, width=17.0, wick_w=1.6, hl={3: EMA50_RED})}

  <!-- 禁區 3：被掃止損原地重進 -->
  <rect x="812" y="46" width="360" height="572" rx="6" fill="#23161D" fill-opacity="0.62" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="828" y="76" font-size="16" font-weight="800"><tspan fill="#FB7185">✕ 禁區 ③</tspan><tspan fill="#E2E8F0" dx="5">被掃原地重進</tspan></text>
  <text x="828" y="98" fill="#FCA5A5" font-size="13.5" font-weight="700">報復重進連吞雙倍虧損</text>
  <line x1="828" y1="{b3.py(98.2):.1f}" x2="1156" y2="{b3.py(98.2):.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1148" y="{b3.py(98.2) - 8:.1f}" fill="#FCA5A5" font-size="13.5" font-weight="800" text-anchor="end">止損掃掉仍原地再進</text>
{draw_candles(b3, c3, width=17.0, wick_w=1.6, hl={2: EMA50_RED, 4: EMA50_RED})}
  <circle cx="{b3.bx(2):.1f}" cy="{b3.py(97.0):.1f}" r="5" fill="#F23645"/>
  <circle cx="{b3.bx(4):.1f}" cy="{b3.py(96.2):.1f}" r="5" fill="#F23645"/>
'''
    return svg_shell(
        "LIQ-11", "1D / 1H",
        {"judge": "判｜中軸／單看 PDH／被掃原地重進", "act": "做｜遇到立即放棄換下一品種", "ban": "禁｜三大禁區 100% 嚴格禁止"},
        body, "", split=False,
    )


# ==============================================================================
# LIQ-12：反推入場＆止損留白（≥ 1:2R、安全損 1:1.3R、被掃禁原地重進）
# ==============================================================================
def gen_liq_12() -> str:
    closes = [103.6, 101.6, 99.6, 97.6, 100.4, 101.2, 100.2, 103.4, 106.2]
    overrides = {3: (99.6, 99.8, 96.4, 97.6), 4: (97.6, 100.8, 97.4, 100.4), 6: (101.2, 101.4, 99.6, 100.2)}
    candles = build_continuous_candles(closes, open0=104.6, overrides=overrides)
    entry_p, sl_p, tp_p = 100.2, 95.8, 109.2  # > 2.0R（含留白 0.6）
    b = auto_bounds(44, 756, 100, 598, candles, extra_prices=[94.6, 110.4], n_bars=12, pad_x=20, pad_top_ratio=0.05, pad_bot_ratio=0.06)
    x6 = b.bx(6)
    y_e, y_sl, y_tp, y_low = b.py(entry_p), b.py(sl_p), b.py(tp_p), b.py(96.4)

    body = f'''  <text x="44" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 先定外側留白止損＋對側目標</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 反推入場達 {GE} 1:2R</tspan></text>

  <rect x="{x6:.1f}" y="{y_tp:.1f}" width="{756 - x6:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x6:.1f}" y="{y_e:.1f}" width="{756 - x6:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <line x1="44" y1="{y_tp:.1f}" x2="756" y2="{y_tp:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="748" y="{y_tp - 8:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">對側流動性目標（TP {GE} 2.0R）</text>

  <line x1="{x6 - 10:.1f}" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="748" y="{y_e + 19:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="end">反推入場價（安全損達 1:1.3R 不切激進損）</text>

  <!-- 止損留白呼吸帶 -->
  <rect x="{b.bx(3) - 10:.1f}" y="{y_low:.1f}" width="{756 - (b.bx(3) - 10):.1f}" height="{y_sl - y_low:.1f}" fill="#F59E0B" fill-opacity="0.16"/>
  <line x1="{b.bx(3) - 10:.1f}" y1="{y_sl:.1f}" x2="756" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.8"/>
  <text x="748" y="{y_sl + 18:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">外側安全止損（刻意留白防甩尾）</text>

{draw_candles(b, candles, width=19.0, wick_w=1.8, hl={3: CYAN_BOS, 6: GREEN_TXT})}
{badge(b.bx(3), y_sl + 24, "1", "judge")}
{badge(x6, b.py(101.4) - 26, "2", "act")}

{veto_card_shell(24, 288, "✕ 貼影線零留白", "極易遭點差甩尾秒掃")}
  <text x="995" y="176" fill="#FCA5A5" font-size="16" font-weight="800" text-anchor="middle">止損緊貼影線尖端</text>
  <text x="995" y="210" fill="#FB7185" font-size="15" font-weight="800" text-anchor="middle">一次小回測即掃損起飛</text>
  <text x="995" y="246" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">必留呼吸空間防甩尾</text>

{veto_card_shell(328, 288, "✕ 被掃止損原地重進", "紀律破口・絕對禁止")}
  <text x="995" y="476" fill="#FCA5A5" font-size="16" font-weight="800" text-anchor="middle">被掃代表結構需重估</text>
  <text x="995" y="510" fill="#FB7185" font-size="15" font-weight="800" text-anchor="middle">嚴禁同位置再補一單</text>
  <text x="995" y="546" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">靜待下一輪完整形態</text>
'''
    return svg_shell(
        "LIQ-12", "15M / 5M",
        {"judge": "判｜先定留白止損再反推入場", "act": "做｜達 ≥ 1:2R（安全損 1:1.3R）", "ban": "禁｜零留白或被掃原地重進"},
        body, "",
    )


# ==============================================================================
# LIQ-13：動態保本與分批（飛離成本／遇 PMH/PML／反側掃蕩不創新高）
# ==============================================================================
def gen_liq_13() -> str:
    closes = [
        97.6, 99.4, 101.8, 104.2, 105.8,       # 0-4: 飛離成本區觸及 PMH/PML 阻礙
        104.6, 106.2, 105.4, 106.0, 104.8,     # 5-9: 反側掃蕩卻不創新高 → 分批落袋／推 BE
        107.6, 109.8, 111.4,                    # 10-12: 剩餘倉位無風險奔向目標
    ]
    overrides = {4: (104.2, 106.4, 103.8, 105.8), 6: (104.6, 106.6, 104.4, 106.2)}
    candles = build_continuous_candles(closes, open0=97.0, overrides=overrides)
    b = auto_bounds(54, 1146, 102, 594, candles, extra_prices=[94.6, 113.0], n_bars=15, pad_x=22, pad_top_ratio=0.06, pad_bot_ratio=0.06)
    y_e, y_sl, y_pmh = b.py(97.6), b.py(95.4), b.py(106.4)
    x4 = b.bx(4)

    body = f'''  <rect x="28" y="46" width="1144" height="572" rx="6" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="78" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 飛離成本／遇 PMH·PML／反側不創新高</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 分批減半或推 BE 保本</tspan></text>

  <line x1="54" y1="{y_pmh:.1f}" x2="1146" y2="{y_pmh:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.7" stroke-dasharray="6,4"/>
  <text x="58" y="{y_pmh - 9:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L3}" font-weight="800">PMH / PML 關鍵阻礙（防急推洗出可先減半倉）</text>

  <line x1="54" y1="{y_sl:.1f}" x2="{x4 + 24:.1f}" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="2.0"/>
  <text x="58" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800">原止損 SL</text>

  <line x1="{x4:.1f}" y1="{y_e:.1f}" x2="1146" y2="{y_e:.1f}" stroke="#34D399" stroke-width="2.3" stroke-dasharray="8,4"/>
  <text x="1138" y="{y_e + 20:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">止損推至成本價 BE（0R 保本・先減半鎖利防洗出）</text>

  <line x1="{x4:.1f}" y1="{y_sl - 4:.1f}" x2="{x4:.1f}" y2="{y_e + 10:.1f}" stroke="#34D399" stroke-width="3.0" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=19.0, wick_w=1.8, hl={0: CYAN_BOS, 4: GREEN_TXT, 6: COLOR_OB})}
{badge(x4, b.py(106.4) - 26, "1", "judge")}
{badge(x4 + 44, y_e - 18, "2", "act")}
'''
    return svg_shell(
        "LIQ-13", "1H / 15M",
        {"judge": "判｜飛離成本或遇 PMH/PML 受阻", "act": "做｜先減半倉或推 BE 保本", "ban": "禁｜見反側不創新高還死扛全倉"},
        body, "", split=False,
    )


# ==============================================================================
# LIQ-14：加倉風控＆ 10/20 EMA 離場（每筆加倉獨立 1:2R ＋ 移損 20EMA 外 ＋ 交叉全平）
# ==============================================================================
def gen_liq_14() -> str:
    closes = [
        97.2, 99.0, 100.8, 100.2, 102.4, 104.2,    # 0-5: 底倉起漲＋加倉 1（獨立 1:2R）
        103.4, 105.6, 107.4, 106.8, 108.6,          # 6-10: 加倉 2，止損同步推至 20EMA 外
        107.2, 105.6, 104.0, 102.2, 100.8,          # 11-15: 動能轉弱，10/20 EMA 死亡交叉 → 全部平倉落袋！
    ]
    candles = build_continuous_candles(closes, open0=96.4)
    e10 = calc_ema([c[3] for c in candles], 10, warmup_closes=[96.0 + 0.08 * i for i in range(15)])
    e20 = calc_ema([c[3] for c in candles], 20, warmup_closes=[95.2 + 0.06 * i for i in range(25)])

    b = auto_bounds(54, 1146, 102, 594, candles, extra_prices=[94.6, 110.2], n_bars=18, pad_x=20, pad_top_ratio=0.06, pad_bot_ratio=0.06)
    p10 = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(e10))
    p20 = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(e20))

    body = f'''  <rect x="28" y="46" width="1144" height="572" rx="6" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="78" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 每筆加倉獨立 1:2R・止損推至 20EMA 外</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#FBBF24" dx="6">② 10/20 EMA 交叉全部平倉落袋</tspan></text>

  <polyline points="{p20}" fill="none" stroke="#3B82F6" stroke-width="2.2"/>
  <polyline points="{p10}" fill="none" stroke="#94A3B8" stroke-width="2.0"/>
  <text x="{b.bx(15)+12:.1f}" y="{b.py(e10[-1])+4:.1f}" fill="#94A3B8" font-size="13.5" font-weight="800">10EMA</text>
  <text x="{b.bx(15)+12:.1f}" y="{b.py(e20[-1])-10:.1f}" fill="#3B82F6" font-size="13.5" font-weight="800">20EMA</text>

  <!-- 20EMA 外階梯止損線 -->
  <line x1="{b.bx(4):.1f}" y1="{b.py(e20[4] - 1.0):.1f}" x2="{b.bx(8):.1f}" y2="{b.py(e20[4] - 1.0):.1f}" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,4"/>
  <line x1="{b.bx(8):.1f}" y1="{b.py(e20[8] - 1.0):.1f}" x2="{b.bx(12):.1f}" y2="{b.py(e20[8] - 1.0):.1f}" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="{b.bx(6):.1f}" y="{b.py(e20[4] - 1.0) + 19:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="middle">止損隨趨勢推至 20EMA 外</text>

  <!-- 交叉全平標記 -->
  <circle cx="{b.bx(13):.1f}" cy="{b.py(e20[13]):.1f}" r="8" fill="#F59E0B" fill-opacity="0.28" stroke="#FBBF24" stroke-width="2.0"/>
  <text x="{b.bx(13):.1f}" y="{b.py(104.0) + 64:.1f}" fill="#FBBF24" font-size="{FONT_L2}" font-weight="800" text-anchor="middle">10/20 交叉 → 全部平倉落袋</text>

{draw_candles(b, candles, width=17.5, wick_w=1.7, hl={4: CYAN_BOS, 8: CYAN_BOS, 13: COLOR_OB})}
{badge(b.bx(4), b.py(102.8) - 24, "1", "judge")}
{badge(b.bx(13), b.py(104.0) + 34, "2", "act")}
'''
    return svg_shell(
        "LIQ-14", "15M",
        {"judge": "判｜每筆加倉視為獨立 1:2R 單", "act": "做｜移損 20EMA 外・交叉全平", "ban": "禁｜自營考核禁加倉・交叉不扛"},
        body, "", split=False,
    )


# ==============================================================================
# LIQ-15：百筆小真倉試煉（固定風險 1% 打滿 100 筆重塑機率大腦）
# ==============================================================================
def gen_liq_15() -> str:
    # 模擬 100 筆正期望值機率權益曲線（有連虧回撤，但滿百筆穩定上行！）
    eq_pts_val = [100, 102, 101, 104, 103, 102, 101, 105, 108, 107, 111, 110, 109, 108, 113, 116, 115, 120, 124, 123, 129, 134]
    xs = [60 + i * 23.2 for i in range(len(eq_pts_val))]
    ys = [520 - (v - 98) * 9.5 for v in eq_pts_val]
    poly = " ".join(f"{x:.1f},{y:.1f}" for x, y in zip(xs, ys))

    body = f'''  <!-- 左區：百筆小真倉機率權益曲線 -->
  <rect x="28" y="46" width="558" height="572" rx="6" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="46" y="76" font-size="16.5" font-weight="800"><tspan fill="#93C5FD">① 小真倉固定風險（1%）打滿 100 筆</tspan></text>
  <text x="46" y="100" fill="#94A3B8" font-size="13.5" font-weight="700">重塑機率大腦・滿百筆再做 EV 期望值分級</text>

  <line x1="56" y1="501" x2="560" y2="501" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="556" y="494" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="end">起始淨值 0R</text>
  <polyline points="{poly}" fill="none" stroke="#34D399" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="{xs[0]:.1f}" cy="{ys[0]:.1f}" r="5" fill="#38BDF8"/>
  <circle cx="{xs[-1]:.1f}" cy="{ys[-1]:.1f}" r="6" fill="#34D399"/>
  <text x="{xs[-1] - 8:.1f}" y="{ys[-1] - 14:.1f}" fill="#34D399" font-size="15" font-weight="800" text-anchor="end">滿 100 筆 → 統計 EV 分級</text>

  <rect x="46" y="544" width="522" height="54" rx="6" fill="#18202E" fill-opacity="0.82" stroke="#38BDF8" stroke-width="1" stroke-opacity="0.45"/>
  <text x="307" y="576" fill="#7DD3FC" font-size="14.5" font-weight="800" text-anchor="middle">單筆輸贏隨機・百筆大數法則才見真功夫</text>

  <!-- 右區：三大鐵血紀律紅線 -->
  <rect x="614" y="46" width="558" height="572" rx="6" fill="#23161D" fill-opacity="0.52" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.58"/>
  <text x="634" y="78" font-size="16.5" font-weight="800"><tspan fill="#FB7185">② 百筆試煉三大鐵血紅線</tspan></text>
  <text x="634" y="102" fill="#94A3B8" font-size="13.5" font-weight="700">嚴守一致性・絕不偷工減料</text>

  <rect x="634" y="132" width="518" height="134" rx="8" fill="#18202E" fill-opacity="0.82" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.6"/>
  <text x="654" y="168" fill="#FB7185" font-size="17" font-weight="800">✕ 嚴禁模擬盤／重播充數</text>
  <text x="654" y="204" fill="#E2E8F0" font-size="14.5" font-weight="700">必須用「小真倉」承受真實滑點與情緒波動</text>
  <text x="654" y="236" fill="#94A3B8" font-size="13.5" font-weight="700">無真實金錢壓力無法練出機率思維</text>

  <rect x="634" y="290" width="518" height="134" rx="8" fill="#18202E" fill-opacity="0.82" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.6"/>
  <text x="654" y="326" fill="#FBBF24" font-size="17" font-weight="800">⚡ 連虧 10 單 → 風險減半（0.5%）</text>
  <text x="654" y="362" fill="#E2E8F0" font-size="14.5" font-weight="700">保護本金與心態，度過不利波動週期</text>
  <text x="654" y="394" fill="#94A3B8" font-size="13.5" font-weight="700">穩住執行後再逐步恢復原 1% 風險</text>

  <rect x="634" y="448" width="518" height="146" rx="8" fill="#18202E" fill-opacity="0.82" stroke="#F23645" stroke-width="1.4" stroke-opacity="0.72"/>
  <text x="654" y="484" fill="#FB7185" font-size="17" font-weight="800">✕ 中途換策略 → 計數歸零重算</text>
  <text x="654" y="520" fill="#E2E8F0" font-size="14.5" font-weight="700">100 筆內嚴禁亂改規則或跳槽別的系統</text>
  <text x="654" y="556" fill="#34D399" font-size="13.5" font-weight="800">✓ 完整打滿 100 筆 → 再用真實 EV 數據做升級</text>
'''
    return svg_shell(
        "LIQ-15", "100 TRADES",
        {"judge": "判｜固定 1% 小真倉計滿 100 筆", "act": "做｜連虧 10 單減半・滿百筆算 EV", "ban": "禁｜模擬充數或中途換策略歸零"},
        body, "", split=False,
    )


TARGETS = {
    "LIQ-11_v7_sub_ban.svg": gen_liq_11,
    "LIQ-12_v7_tl_rr.svg": gen_liq_12,
    "LIQ-13_v7_tl_be.svg": gen_liq_13,
    "LIQ-14_v7_tl_add.svg": gen_liq_14,
    "LIQ-15_v7_tl_100.svg": gen_liq_15,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS liq batch3] Built {fname} ({len(svg_txt)} B)")
