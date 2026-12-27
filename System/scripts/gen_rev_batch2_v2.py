#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第一軌 REV 第 2 批精校正（REV-05～09｜滿版 Auto-Fit ＋ 真數據引擎 ＋ 右側真 K 棒反例 ＋ 亮青時框）
====================================================================================================
- REV-05：5M 進場最高標竿（BOS → 慢回調未測 OB / OTE 60%～79% 掛 Limit ≥ 1:3R，純當下視角）
- REV-06：新第一招（4H ＋ 1H 雙時框同步回調踩穩紅 EMA50）
- REV-07：新第二招（4H 維持順勢側 ＋ 1H 回調踩穩紅 EMA50）
- REV-08：新第三招（1H 回調、4H 仍在反側 → 保守止盈鎖 4H EMA50）
- REV-09：原第三招永久淘汰（4H 誘多 ＋ 1H 實體砸破 EMA50，勝率 38%）
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_TF, COLOR_TP,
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
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="slGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F23645" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#F23645" stop-opacity="0.05"/>
    </linearGradient>
    <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#F23645"/>
    </marker>
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
  </defs>
{div_line}  <text x="20" y="29" font-size="{FONT_L4}" font-weight="700" font-family="ui-monospace,monospace"><tspan fill="#64748B" opacity="0.82">{code}</tspan><tspan fill="#475569" dx="4">·</tspan><tspan fill="{COLOR_TF}" font-weight="800" dx="4">{tf_badge}</tspan></text>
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


def draw_candles(b: ChartBounds, candles, width=15.0, wick_w=1.7, hl=None) -> str:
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
# REV-05：5M BOS → 慢回調未測 OB / OTE (60%~79%) 掛 Limit ≥ 1:3R（26 根細膩多浪 ＋ 右下卡圖文完全相符）
# ==============================================================================
def gen_rev_05() -> str:
    # 25 根細膩真實 5M 多浪波段（前段雙波築底 → 完整陰線 OB → 多根強動能破 BOS 至 Fib 0% → 細膩陰陽慢回調進 OB + OTE 掛 Limit）
    closes = [
        97.8, 99.0, 100.4, 99.2, 98.0, 98.8, 97.2, 95.8, 94.0,     # 0-8: 前段結構高 100.8 回落築底，Bar 8 完整陰線 OB [92.8, 96.2]
        96.6, 99.6, 102.8, 105.4, 107.0,                            # 9-13: 強動能多根連陽破前高 BOS (> 100.8) 至高點 107.6 (Fib 0%)
        105.8, 106.4, 104.8, 105.2, 103.4, 102.0, 102.6, 100.4, 98.8, 97.4, 95.6,  # 14-24: 11 根陰陽交替細膩慢回調進 OB + OTE 掛 Limit
    ]
    overrides = {
        2: (99.0, 100.8, 98.6, 100.4),   # 前高 BOS 基準 = 100.8
        8: (95.8, 96.2, 92.8, 94.0),     # 完整底部陰線 OB [92.8, 96.2]
        13: (105.4, 107.6, 104.8, 107.0),# 動能頂點 Fib 0% = 107.6
        24: (97.4, 97.8, 94.8, 95.6),    # ② Limit 掛單進場棒
    }
    candles = build_continuous_candles(closes, open0=97.0, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[97.0 - 0.02 * i for i in range(45)])

    bos_p = candles[2][1]                        # 100.8
    fib_100 = candles[8][2]                      # 92.8
    fib_0 = candles[13][1]                       # 107.6
    ote_60 = fib_0 - 0.60 * (fib_0 - fib_100)    # 98.72
    ote_79 = fib_0 - 0.79 * (fib_0 - fib_100)    # 95.91
    ob_top, ob_bot = candles[8][1], candles[8][2]
    entry_p = 95.8
    sl_p = 91.6
    tp_p = entry_p + 3.0 * (entry_p - sl_p)      # 108.4 (3.0R)

    assert candles[11][3] > bos_p
    assert ob_top == candles[8][1] and ob_bot == candles[8][2]
    assert ob_bot <= entry_p <= ob_top and sl_p < fib_100
    assert (tp_p - entry_p) / (entry_p - sl_p) >= 3.0

    b = auto_bounds(
        46, 764, 96, 602, candles,
        extra_prices=[tp_p + 1.0, sl_p - 0.6],
        n_bars=32, pad_x=16, pad_top_ratio=0.05, pad_bot_ratio=0.04,
    )
    x2, x8, x11, x13, x24 = b.bx(2), b.bx(8), b.bx(11), b.bx(13), b.bx(24)
    y_bos = b.py(bos_p)
    y_ob_t, y_ob_b = b.py(ob_top), b.py(ob_bot)
    y_60, y_79 = b.py(ote_60), b.py(ote_79)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)

    # 上卡（滿寬 358x288，100% 圖文相符！）：突破 BOS 後不回調下方未測 OB，直接連陽半空追高被套！
    c_v1 = build_continuous_candles(
        [96.4, 97.6, 95.8, 94.6, 97.8, 101.6, 105.6, 109.2, 107.6, 103.8],
        open0=95.6,
        overrides={1: (96.4, 98.2, 96.0, 97.6), 3: (95.8, 96.0, 93.8, 94.6), 7: (105.6, 110.0, 105.2, 109.2)},
    )
    bv1 = auto_bounds(832, 1158, 82, 296, c_v1, pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.08)

    # 下卡（滿寬 358x288，100% 圖文相符！）：前方強阻過近（空間僅 0.8R）→ 硬把 SL 縮進結構內側遭瞬間掃損！
    c_v2 = build_continuous_candles(
        [96.6, 98.0, 99.6, 98.4, 97.6, 99.2, 97.4, 100.6],
        open0=96.0,
        overrides={5: (97.6, 99.6, 97.4, 99.2), 6: (99.2, 99.4, 97.0, 98.2)},
    )
    bv2 = auto_bounds(832, 1158, 392, 594, c_v2, extra_prices=[101.6, 95.8], n_bars=12, pad_x=14, pad_top_ratio=0.10, pad_bot_ratio=0.08)
    x_e2 = bv2.bx(5)
    y_res2, y_e2, y_bad_sl, y_real_sl = bv2.py(101.2), bv2.py(99.2), bv2.py(97.8), bv2.py(96.0)

    body = f'''  <text x="46" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">①</tspan><tspan fill="{COLOR_TF}" dx="4">5M</tspan><tspan fill="#93C5FD" dx="4">強動能破 BOS</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 慢回調 OB / OTE 掛 Limit</tspan></text>

  <!-- Fib 100% -> 0% 極淡對角錨點 -->
  <line x1="{x8:.1f}" y1="{b.py(fib_100):.1f}" x2="{x13:.1f}" y2="{b.py(fib_0):.1f}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.34"/>
  <text x="{x13:.1f}" y="{b.py(fib_0) - 10:.1f}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">Fib 0%</text>

  <!-- BOS 結構破壞虛線 -->
  <line x1="{x2 - 10:.1f}" y1="{y_bos:.1f}" x2="{x13 + 26:.1f}" y2="{y_bos:.1f}" stroke="#E2E8F0" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.82"/>
  <text x="{x13 + 32:.1f}" y="{y_bos + 5:.1f}" fill="#E2E8F0" font-size="{FONT_L3}" font-weight="800">BOS</text>

  <!-- OTE 60%~79% 藍虛線區 -->
  <rect x="{x13 + 12:.1f}" y="{y_60:.1f}" width="{x24 + 12 - (x13 + 12):.1f}" height="{y_79 - y_60:.1f}" fill="#38BDF8" fill-opacity="0.09" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5,3" stroke-opacity="0.72"/>
  <text x="{x13 + 18:.1f}" y="{y_60 + 18:.1f}" fill="#38BDF8" font-size="{FONT_L4}" font-weight="800">OTE 60%～79%</text>

  <!-- 琥珀金未測 OB（100% 完整包覆 Bar 8 陰線） -->
  <rect x="{x8 - 8:.1f}" y="{y_ob_t:.1f}" width="{x24 + 12 - (x8 - 8):.1f}" height="{y_ob_b - y_ob_t:.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1.3" stroke-opacity="0.82"/>
  <text x="{(x8 + x24)/2:.1f}" y="{y_ob_b - 8:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="#FBBF24">未測 OB（可切</tspan><tspan fill="{COLOR_TF}" dx="3">3M</tspan><tspan fill="#FBBF24">）</tspan></text>

  <!-- 1:3R 精算 TP / SL 盒 -->
  <rect x="{x24:.1f}" y="{y_tp:.1f}" width="{764 - x24:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{COLOR_TP}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x24:.1f}" y="{y_e:.1f}" width="{764 - x24:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x24 + 12:.1f}" y="{y_tp + 24:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>
  <line x1="{x24 - 10:.1f}" y1="{y_e:.1f}" x2="764" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{x8 - 12:.1f}" y1="{y_sl:.1f}" x2="764" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="758" y="{y_sl - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">SL = 1.0R（結構外+點差）</text>

  <!-- 預期起飛虛線箭頭（純當下視角，不畫實心未來 K 棒） -->
  <path d="M {x24 + 14:.1f},{y_e - 18:.1f} Q {x24 + 68:.1f},{b.py(102.8):.1f} 740,{y_tp + 22:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=10.5, wick_w=1.4, hl={11: CYAN_BOS, 24: GREEN_TXT})}
{draw_ema(b, ema, tf_prefix="5M", dy=24.0)}
  <polygon points="{x24:.1f},{y_e + 2:.1f} {x24 - 5.5:.1f},{y_e + 11:.1f} {x24 + 5.5:.1f},{y_e + 11:.1f}" fill="#34D399"/>
  <text x="{x24 + 10:.1f}" y="{y_e + 16:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">Limit 掛單</text>

{badge(x11, b.py(candles[11][1]) - 26, "1", "judge")}
{badge(x24, b.py(candles[24][1]) - 26, "2", "act")}

  <!-- 上卡：起飛盲目追高（滿寬 358x288，清楚呈現破 BOS 不回調下方 OB 直接半空追高） -->
{veto_card_shell(24, 288, "✕ 起飛盲目追高", "不回調直接放過不追")}
  <line x1="832" y1="{bv1.py(98.2):.1f}" x2="1040" y2="{bv1.py(98.2):.1f}" stroke="#E2E8F0" stroke-width="1.3" stroke-dasharray="5,4" stroke-opacity="0.72"/>
  <text x="1046" y="{bv1.py(98.2) + 4:.1f}" fill="#CBD5E1" font-size="12.5" font-weight="700">BOS</text>
  <rect x="{bv1.bx(3) - 8:.1f}" y="{bv1.py(96.0):.1f}" width="{1154 - (bv1.bx(3) - 8):.1f}" height="{bv1.py(93.8) - bv1.py(96.0):.1f}" fill="url(#obGrad)" stroke="{COLOR_OB}" stroke-width="1.1" stroke-opacity="0.75"/>
  <text x="1150" y="{bv1.py(93.8) - 5:.1f}" fill="#FBBF24" font-size="12.5" font-weight="700" text-anchor="end">未回踩 OB</text>
{draw_candles(bv1, c_v1, width=14.0, wick_w=1.5, hl={7: EMA50_RED})}
  <circle cx="{bv1.bx(7):.1f}" cy="{bv1.py(110.0):.1f}" r="4.5" fill="#F23645"/>
  <text x="{bv1.bx(7) - 10:.1f}" y="{bv1.py(110.0) - 6:.1f}" fill="#FB7185" font-size="13" font-weight="800" text-anchor="end">半空追高</text>

  <!-- 下卡：硬縮止損湊數（滿寬 358x288，清楚畫出空間不足＋硬縮 SL 遭影線掃出） -->
{veto_card_shell(328, 288, "✕ 硬縮止損湊數", "空間不足 1:1.2R 跳過")}
  <line x1="832" y1="{y_res2:.1f}" x2="1158" y2="{y_res2:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.7" stroke-dasharray="5,4"/>
  <text x="1154" y="{y_res2 - 7:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">前方強阻（空間 &lt; 1.2R）</text>
  <rect x="{x_e2:.1f}" y="{y_res2:.1f}" width="{1156 - x_e2:.1f}" height="{y_e2 - y_res2:.1f}" fill="#10B981" fill-opacity="0.12" stroke="#10B981" stroke-width="1"/>
  <rect x="{x_e2:.1f}" y="{y_e2:.1f}" width="{1156 - x_e2:.1f}" height="{y_bad_sl - y_e2:.1f}" fill="#F23645" fill-opacity="0.18" stroke="#F23645" stroke-width="1.2"/>
  <line x1="{x_e2 - 8:.1f}" y1="{y_bad_sl:.1f}" x2="1156" y2="{y_bad_sl:.1f}" stroke="#F23645" stroke-width="2.0"/>
  <text x="1152" y="{y_bad_sl + 17:.1f}" fill="#FB7185" font-size="{FONT_L4}" font-weight="800" text-anchor="end">硬縮 SL → 瞬間掃損</text>
  <line x1="832" y1="{y_real_sl:.1f}" x2="1156" y2="{y_real_sl:.1f}" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="1152" y="{y_real_sl - 5:.1f}" fill="#94A3B8" font-size="12.5" font-weight="600" text-anchor="end">合理結構外 SL</text>
{draw_candles(bv2, c_v2, width=13.0, wick_w=1.5, hl={6: EMA50_RED})}
  <circle cx="{bv2.bx(6):.1f}" cy="{bv2.py(97.0):.1f}" r="4.5" fill="#F23645"/>
'''
    return svg_shell(
        "REV-05", "5M / 3M",
        {"judge": "判｜5M 強動能破前高 BOS", "act": "做｜慢回調 OB/OTE 掛 Limit", "ban": "禁｜起飛不追・勿縮止損"},
        body,
        "唯一均線：紅 5M EMA50",
    )


# ==============================================================================
# 共用左右雙區雙時框（REV-06 新第一招 / REV-07 新第二招）
# ==============================================================================
def gen_dual_tf_sub(code, titles, top_tf, top_rest, bot_tf, bot_rest, c_top, e_top, hl_top, c_bot, e_bot, hl_bot, b1_idx, b2_idx, v1_card, v2_card):
    bt = auto_bounds(44, 758, 90, 306, c_top, extra_prices=e_top, pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.10)
    bb = auto_bounds(44, 758, 372, 594, c_bot, extra_prices=e_bot, pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.10)
    body = f'''  <rect x="30" y="48" width="742" height="272" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="76" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">{top_tf}</tspan><tspan fill="#E2E8F0" dx="4">{top_rest}</tspan></text>
{draw_candles(bt, c_top, width=15.0, wick_w=1.6, hl=hl_top)}
{draw_ema(bt, e_top, tf_prefix=top_tf, label_pos="none")}
  <text x="{bt.bx(6):.1f}" y="{bt.py(e_top[6]) + 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="{COLOR_TF}">{top_tf}</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>
{badge(bt.bx(b1_idx), bt.py(c_top[b1_idx][1]) - 24, "1", "judge")}

  <rect x="30" y="334" width="742" height="274" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="362" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">{bot_tf}</tspan><tspan fill="#E2E8F0" dx="4">{bot_rest}</tspan></text>
{draw_candles(bb, c_bot, width=14.0, wick_w=1.6, hl=hl_bot)}
{draw_ema(bb, e_bot, tf_prefix=bot_tf, label_pos="none")}
  <text x="{bb.bx(6):.1f}" y="{bb.py(e_bot[6]) + 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="{COLOR_TF}">{bot_tf}</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>
{badge(bb.bx(b2_idx), bb.py(c_bot[b2_idx][1]) - 24, "2", "act")}

{v1_card}
{v2_card}
'''
    return svg_shell(code, "4H / 1H", titles, body, "唯一均線：紅 4H / 1H EMA50")


def gen_rev_06() -> str:
    # 4H（14 根大波段 4H K 棒：穩健推升 → 5 根慢回調精準踩穩真算 4H EMA50 收下影護盤）
    c_top = build_continuous_candles(
        [95.2, 97.6, 96.6, 100.2, 103.6, 107.2, 109.8, 108.4, 109.0, 106.8, 105.0, 103.4, 102.0, 104.2],
        open0=94.2,
        overrides={12: (103.4, 103.8, 100.8, 102.0), 13: (102.0, 104.8, 101.2, 104.2)},
    )
    e_top = calc_ema([c[3] for c in c_top], period=50, warmup_closes=[94.0 + 0.16 * i for i in range(45)])

    # 1H（26 根細膩真實 1H K 棒：真實體現 4H 內部微結構多浪推進 → 12 根陰陽漸縮慢回調同步踩穩真算 1H EMA50）
    c_bot = build_continuous_candles(
        [
            95.6, 96.8, 96.2, 97.8, 99.6, 98.8, 101.2, 103.4, 102.6, 105.0, 107.4, 109.2, 110.2,  # 0-12: 1H 多浪推升
            109.0, 109.6, 108.2, 108.7, 107.2, 106.0, 106.6, 105.0, 103.8, 104.2, 102.8, 101.8, 104.0,  # 13-25: 陰陽交替慢回調踩穩 EMA50
        ],
        open0=94.8,
        overrides={24: (102.8, 103.2, 100.9, 101.8), 25: (101.8, 104.6, 101.2, 104.0)},
    )
    e_bot = calc_ema([c[3] for c in c_bot], period=50, warmup_closes=[94.6 + 0.14 * i for i in range(45)])

    bt = auto_bounds(44, 758, 90, 306, c_top, extra_prices=e_top, pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.10)
    bb = auto_bounds(44, 758, 372, 594, c_bot, extra_prices=e_bot, pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.10)

    # 上卡（滿寬 358x288）：10 根真實波段衝破淺灰 PDH 留長上影假突破反殺
    cv1 = build_continuous_candles(
        [97.0, 99.2, 101.8, 105.0, 108.4, 106.2, 102.0, 98.8, 99.6, 96.2],
        open0=96.0,
        overrides={4: (105.0, 112.4, 104.6, 106.6), 5: (106.6, 107.2, 101.6, 102.0)},
    )
    bv1 = auto_bounds(832, 1158, 82, 296, cv1, extra_prices=[109.2], pad_x=14, pad_top_ratio=0.10, pad_bot_ratio=0.08)
    v1_card = (
        veto_card_shell(24, 288, "✕ 回調前已碰 PDH", "違反 0721 直接跳過") + "\n"
        f'  <line x1="832" y1="{bv1.py(109.2):.1f}" x2="1158" y2="{bv1.py(109.2):.1f}" stroke="{COLOR_PDH}" stroke-width="1.7" stroke-dasharray="5,4"/>\n'
        f'  <text x="1154" y="{bv1.py(109.2) - 7:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">PDH 昨日高</text>\n'
        + draw_candles(bv1, cv1, width=14.5, wick_w=1.6, hl={4: EMA50_RED, 5: EMA50_RED})
        + f'\n  <circle cx="{bv1.bx(4):.1f}" cy="{bv1.py(112.4):.1f}" r="5" fill="#F23645"/>'
    )

    # 下卡（滿寬 358x288）：10 根真實波段大實體陰線砸穿 1H EMA50（標籤置左下方 0 壓線）
    cv2 = build_continuous_candles(
        [102.4, 104.0, 105.4, 104.2, 102.8, 97.4, 94.8, 95.8, 93.6, 92.4],
        open0=101.6,
        overrides={5: (102.8, 103.2, 96.8, 97.4), 6: (97.4, 97.8, 94.2, 94.8)},
    )
    ev2 = calc_ema([c[3] for c in cv2], period=20, warmup_closes=[101.6] * 25)
    bv2 = auto_bounds(832, 1158, 386, 598, cv2, extra_prices=ev2, pad_x=14, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    ev2_pts = " ".join(f"{bv2.bx(i):.1f},{bv2.py(v):.1f}" for i, v in enumerate(ev2))
    v2_card = (
        veto_card_shell(328, 288, "✕ 1H 實體破 EMA50", "動能結構失效不做") + "\n"
        + draw_candles(bv2, cv2, width=14.5, wick_w=1.6, hl={5: EMA50_RED, 6: EMA50_RED})
        + f'\n  <polyline points="{ev2_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0"/>\n'
        + f'  <text x="836" y="{bv2.py(ev2[0]) + 22:.1f}" font-size="{FONT_L4}" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>'
    )

    body = f'''  <rect x="30" y="48" width="742" height="272" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="76" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="#E2E8F0" dx="4">同步回調踩穩 EMA50（大波段共振）</tspan></text>
{draw_candles(bt, c_top, width=16.0, wick_w=1.7, hl={13: CYAN_BOS})}
{draw_ema(bt, e_top, tf_prefix="4H", label_pos="none")}
  <text x="{bt.bx(6):.1f}" y="{bt.py(e_top[6]) + 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>
{badge(bt.bx(13), bt.py(c_top[13][1]) - 24, "1", "judge")}

  <rect x="30" y="334" width="742" height="274" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="362" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#E2E8F0" dx="4">細膩多浪慢回調踩穩 EMA50 → 切</tspan><tspan fill="{COLOR_TF}" dx="4">5M</tspan><tspan fill="#E2E8F0" dx="4">等 BOS</tspan></text>
{draw_candles(bb, c_bot, width=10.5, wick_w=1.4, hl={25: GREEN_TXT})}
{draw_ema(bb, e_bot, tf_prefix="1H", label_pos="none")}
  <text x="{bb.bx(11):.1f}" y="{bb.py(e_bot[11]) + 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>
{badge(bb.bx(25), bb.py(c_bot[25][1]) - 24, "2", "act")}

{v1_card}
{v2_card}
'''
    return svg_shell("REV-06", "4H / 1H", {"judge": "判｜4H＋1H 雙時框同步踩 50", "act": "做｜切 5M 等 BOS 確認進場", "ban": "禁｜先碰 PDH 或破均線跳過"}, body, "唯一均線：紅 4H / 1H EMA50")


def gen_rev_07() -> str:
    # 4H（14 根大波段 4H K 棒：穩健站上紅 4H EMA50 順勢側上方高檔整理，與均線保持清晰安全距離未碰 50）
    c_top = build_continuous_candles(
        [96.8, 99.4, 102.2, 101.2, 104.6, 108.0, 110.8, 113.2, 111.8, 110.4, 111.4, 110.0, 111.0, 112.8],
        open0=95.6,
    )
    e_top = calc_ema([c[3] for c in c_top], period=50, warmup_closes=[91.8 + 0.14 * i for i in range(45)])

    # 1H（26 根細膩真實 1H 微結構：多浪推進 → 12 根陰陽漸縮慢回調踩穩真算紅 1H EMA50）
    c_bot = build_continuous_candles(
        [
            95.8, 97.2, 96.6, 98.4, 100.4, 99.6, 102.0, 104.2, 103.4, 106.0, 108.4, 110.0, 110.8,
            109.4, 110.0, 108.4, 109.0, 107.4, 106.2, 106.8, 105.2, 104.0, 104.4, 103.0, 102.0, 104.4,
        ],
        open0=95.0,
        overrides={24: (103.0, 103.4, 101.0, 102.0), 25: (102.0, 105.0, 101.4, 104.4)},
    )
    e_bot = calc_ema([c[3] for c in c_bot], period=50, warmup_closes=[94.8 + 0.14 * i for i in range(45)])

    bt = auto_bounds(44, 758, 90, 306, c_top, extra_prices=e_top, pad_x=16, pad_top_ratio=0.14, pad_bot_ratio=0.10)
    bb = auto_bounds(44, 758, 372, 594, c_bot, extra_prices=e_bot, pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.10)

    # 上卡（滿寬 358x288）：1D 卡雙障礙間 10 根真實震盪 K 棒
    cv1 = build_continuous_candles([100.4, 101.8, 100.2, 101.6, 99.8, 101.4, 100.0, 101.5, 100.4, 101.0], open0=99.8)
    bv1 = auto_bounds(832, 1158, 86, 290, cv1, extra_prices=[103.0, 98.4], pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.16)
    v1_card = (
        veto_card_shell(24, 288, "✕ 1D 卡雙障礙間", "夾在 EMA50／月 Pivot") + "\n"
        f'  <rect x="832" y="{bv1.py(103.0):.1f}" width="326" height="{bv1.py(98.4) - bv1.py(103.0):.1f}" fill="#F23645" fill-opacity="0.10"/>\n'
        f'  <line x1="832" y1="{bv1.py(103.0):.1f}" x2="1158" y2="{bv1.py(103.0):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.8" stroke-dasharray="6,4"/>\n'
        f'  <text x="1154" y="{bv1.py(103.0) - 7:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">月 Pivot</text>\n'
        + draw_candles(bv1, cv1, width=14.5, wick_w=1.6)
        + f'\n  <line x1="832" y1="{bv1.py(98.4):.1f}" x2="1158" y2="{bv1.py(98.4):.1f}" stroke="{EMA50_RED}" stroke-width="2.0"/>\n'
        + f'  <text x="1154" y="{bv1.py(98.4) + 19:.1f}" font-size="{FONT_L4}" font-weight="800" text-anchor="end"><tspan fill="{COLOR_TF}">1D</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>'
    )

    # 下卡（滿寬 358x288）：真數據 K 棒進場對比「上方僅 0.8R 壓縮空間 vs 下方 1.0R 止損」
    cv2 = build_continuous_candles([98.8, 99.6, 100.8, 100.0, 99.4, 100.4], open0=98.2)
    bv2 = auto_bounds(832, 1158, 392, 594, cv2, extra_prices=[102.6, 97.4], n_bars=11, pad_x=14, pad_top_ratio=0.10, pad_bot_ratio=0.08)
    x_e2 = bv2.bx(5)
    y_res2, y_e2, y_sl2 = bv2.py(102.4), bv2.py(100.4), bv2.py(97.8)
    v2_card = (
        veto_card_shell(328, 288, "✕ 空間 &lt; 1:1.2R", "無保本空間直接跳過") + "\n"
        f'  <line x1="832" y1="{y_res2:.1f}" x2="1158" y2="{y_res2:.1f}" stroke="{COLOR_MONTH}" stroke-width="1.8" stroke-dasharray="6,4"/>\n'
        f'  <text x="1154" y="{y_res2 - 7:.1f}" fill="{COLOR_MONTH}" font-size="{FONT_L4}" font-weight="800" text-anchor="end">前方強阻力</text>\n'
        f'  <rect x="{x_e2:.1f}" y="{y_res2:.1f}" width="{1156 - x_e2:.1f}" height="{y_e2 - y_res2:.1f}" fill="#10B981" fill-opacity="0.14" stroke="#10B981" stroke-width="1"/>\n'
        f'  <text x="{(x_e2 + 1156)/2:.1f}" y="{(y_res2 + y_e2)/2 + 5:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">空間 0.8R</text>\n'
        f'  <rect x="{x_e2:.1f}" y="{y_e2:.1f}" width="{1156 - x_e2:.1f}" height="{y_sl2 - y_e2:.1f}" fill="#F23645" fill-opacity="0.16" stroke="#F23645" stroke-width="1"/>\n'
        f'  <text x="{(x_e2 + 1156)/2:.1f}" y="{(y_e2 + y_sl2)/2 + 5:.1f}" fill="#FB7185" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">SL 1.0R</text>\n'
        + draw_candles(bv2, cv2, width=13.5, wick_w=1.5, hl={5: EMA50_RED})
    )

    body = f'''  <rect x="30" y="48" width="742" height="272" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="76" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="#E2E8F0" dx="4">維持在 EMA50 順勢側（節奏放慢・未碰 50）</tspan></text>
{draw_candles(bt, c_top, width=16.0, wick_w=1.7, hl={13: CYAN_BOS})}
{draw_ema(bt, e_top, tf_prefix="4H", label_pos="none")}
  <text x="{bt.bx(6):.1f}" y="{bt.py(e_top[6]) + 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>
{badge(bt.bx(13), bt.py(c_top[13][1]) - 24, "1", "judge")}

  <rect x="30" y="334" width="742" height="274" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="362" font-size="{FONT_L2}" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#E2E8F0" dx="4">細膩多浪慢回調踩穩 EMA50 → 順</tspan><tspan fill="{COLOR_TF}" dx="4">1D</tspan><tspan fill="#E2E8F0" dx="4">看大空間</tspan></text>
{draw_candles(bb, c_bot, width=10.5, wick_w=1.4, hl={25: GREEN_TXT})}
{draw_ema(bb, e_bot, tf_prefix="1H", label_pos="none")}
  <text x="{bb.bx(11):.1f}" y="{bb.py(e_bot[11]) + 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan></text>
{badge(bb.bx(25), bb.py(c_bot[25][1]) - 24, "2", "act")}

{v1_card}
{v2_card}
'''
    return svg_shell("REV-07", "4H / 1H", {"judge": "判｜4H 順勢側＋1H 回調 EMA50", "act": "做｜順 1D 趨勢延伸大空間", "ban": "禁｜卡障礙或空間不足跳過"}, body, "唯一均線：紅 4H / 1H EMA50")


# ==============================================================================
# REV-08：新第三招（100% 全寬雙框：4H 在反側偏逆勢 → 保守止盈鎖 4H EMA50）
# ==============================================================================
def gen_rev_08() -> str:
    c4 = build_continuous_candles(
        [106.4, 104.2, 102.0, 102.8, 100.2, 97.8, 98.4, 95.8, 94.2, 95.6, 97.4, 96.8, 99.2, 101.0],
        open0=107.6,
    )
    e4 = calc_ema([c[3] for c in c4], period=50, warmup_closes=[111.2 - 0.06 * i for i in range(45)])
    b4 = auto_bounds(46, 570, 98, 594, c4, extra_prices=e4, pad_x=16, pad_top_ratio=0.10, pad_bot_ratio=0.08)

    c1 = build_continuous_candles(
        [94.4, 96.2, 98.8, 101.6, 104.0, 105.4, 104.2, 104.8, 103.0, 101.8, 102.2, 100.6, 99.8, 101.8],
        open0=93.6, overrides={13: (99.8, 102.4, 99.0, 101.8)},
    )
    e1 = calc_ema([c[3] for c in c1], period=50, warmup_closes=[94.6 + 0.11 * i for i in range(45)])
    b1 = auto_bounds(626, 1150, 98, 594, c1, extra_prices=[108.6] + e1, n_bars=17, pad_x=16, pad_top_ratio=0.08, pad_bot_ratio=0.08)

    y_e4_end = b4.py(e4[-1])
    y_c4_end = b4.py(c4[-1][3])

    body = f'''  <rect x="30" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="78" font-size="16.5" font-weight="800"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="#93C5FD" dx="4">仍在</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan><tspan fill="#93C5FD" dx="4">反側</tspan><tspan fill="#475569"> ｜ </tspan><tspan fill="#FBBF24">偏逆勢・上方即強阻</tspan></text>
  <rect x="{b4.bx(9):.1f}" y="{y_e4_end:.1f}" width="{570 - b4.bx(9):.1f}" height="{y_c4_end - y_e4_end:.1f}" fill="url(#tpGrad)" stroke="{COLOR_TP}" stroke-width="1" stroke-opacity="0.34"/>
  <text x="564" y="{y_e4_end - 22:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="end"><tspan fill="#FBBF24">▲ 保守止盈：</tspan><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{EMA50_RED}" dx="3">EMA50</tspan><tspan fill="#94A3B8" dx="3">/</tspan><tspan fill="{COLOR_TF}" dx="3">1D</tspan><tspan fill="#FBBF24" dx="3">結構</tspan></text>
{draw_candles(b4, c4, width=15.5, wick_w=1.7, hl={13: CYAN_BOS})}
{draw_ema(b4, e4, tf_prefix="4H", dy=-12.0)}
{badge(b4.bx(13), b4.py(c4[13][1]) - 26, "1", "judge")}

  <rect x="612" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="630" y="78" font-size="16.5" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#34D399" dx="4">慢回調</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan><tspan fill="#475569"> ｜ </tspan><tspan fill="#E2E8F0">止盈鎖</tspan><tspan fill="{COLOR_TF}" dx="3">4H</tspan><tspan fill="{EMA50_RED}" dx="3">EMA50</tspan><tspan fill="#94A3B8" dx="3">/</tspan><tspan fill="{COLOR_TF}" dx="3">1D</tspan><tspan fill="#E2E8F0" dx="3">結構</tspan></text>
  <line x1="628" y1="{b1.py(108.0):.1f}" x2="1152" y2="{b1.py(108.0):.1f}" stroke="{EMA50_RED}" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.82"/>
  <text x="1146" y="{b1.py(108.0) - 9:.1f}" font-size="{FONT_L3}" font-weight="800" text-anchor="end"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="{EMA50_RED}" dx="3">EMA50</tspan><tspan fill="#94A3B8" dx="3">/</tspan><tspan fill="{COLOR_TF}" dx="3">1D</tspan><tspan fill="#E2E8F0" dx="3">結構止盈</tspan></text>
  <path d="M {b1.bx(13) + 18:.1f},{b1.py(101.8):.1f} L {b1.bx(13) + 78:.1f},{b1.py(107.6):.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>
{draw_candles(b1, c1, width=14.5, wick_w=1.6, hl={13: GREEN_TXT})}
{draw_ema(b1, e1, tf_prefix="1H", label_pos="right")}
{badge(b1.bx(13), b1.py(c1[13][1]) - 26, "2", "act")}
'''
    return svg_shell(
        "REV-08", "4H / 1H",
        {"judge": "判｜1H 回調、4H 仍在反側", "act": "做｜保守止盈鎖 4H EMA50", "ban": "禁｜偏逆勢禁貪戀大格局"},
        body,
        "唯一均線：紅 4H / 1H EMA50",
        split=False,
    )


# ==============================================================================
# REV-09：原第三招永久淘汰（100% 全寬雙框：4H 誘多 ＋ 1H 實體砸破 EMA50）
# ==============================================================================
def gen_rev_09() -> str:
    c4 = build_continuous_candles(
        [108.4, 106.8, 107.4, 105.2, 103.6, 104.2, 102.2, 100.8, 101.4, 100.2, 101.2, 100.4],
        open0=109.2,
    )
    e4 = calc_ema([c[3] for c in c4], period=50, warmup_closes=[96.8 + 0.08 * i for i in range(45)])
    b4 = auto_bounds(46, 570, 98, 594, c4, extra_prices=e4, pad_x=18, pad_top_ratio=0.10, pad_bot_ratio=0.10)

    c1 = build_continuous_candles(
        [108.2, 106.8, 107.2, 105.4, 103.8, 104.2, 102.4, 100.8, 96.4, 94.2, 95.0, 92.6],
        open0=109.0, overrides={8: (100.8, 101.2, 95.8, 96.4), 9: (96.4, 96.8, 93.4, 94.2)},
    )
    e1 = calc_ema([c[3] for c in c1], period=50, warmup_closes=[102.8 - 0.04 * i for i in range(45)])
    b1 = auto_bounds(626, 1150, 98, 594, c1, extra_prices=e1, pad_x=18, pad_top_ratio=0.10, pad_bot_ratio=0.12)

    body = f'''  <rect x="30" y="48" width="558" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="78" font-size="16.5" font-weight="800"><tspan fill="{COLOR_TF}">4H</tspan><tspan fill="#E2E8F0" dx="4">看似碰觸</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan><tspan fill="#E2E8F0" dx="4">（誘多視覺陷阱）</tspan></text>
{draw_candles(b4, c4, width=17.5, wick_w=1.8, hl={11: CYAN_BOS})}
{draw_ema(b4, e4, tf_prefix="4H", dy=24.0)}
{badge(b4.bx(11), b4.py(c4[11][1]) - 26, "1", "judge")}

  <rect x="612" y="48" width="558" height="568" fill="#23161D" fill-opacity="0.45" stroke="#F23645" stroke-width="1.2" stroke-opacity="0.48"/>
  <text x="630" y="78" font-size="16.5" font-weight="800"><tspan fill="{COLOR_TF}">1H</tspan><tspan fill="#FDA4AF" dx="4">實體跌破</tspan><tspan fill="{EMA50_RED}" dx="4">EMA50</tspan><tspan fill="#FDA4AF" dx="4">→ 永久淘汰（勝率 38%）</tspan></text>
  <rect x="{b1.bx(8) - 22:.1f}" y="{b1.py(e1[8]):.1f}" width="{1150 - (b1.bx(8) - 22):.1f}" height="{586 - b1.py(e1[8]):.1f}" fill="#F23645" fill-opacity="0.14" stroke="#F23645" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="{(b1.bx(8) - 22 + 1150)/2:.1f}" y="572" fill="#FB7185" font-size="{FONT_L2}" font-weight="800" text-anchor="middle">10 筆虧 6.5 筆・無條件棄單</text>
{draw_candles(b1, c1, width=17.5, wick_w=1.8, hl={8: EMA50_RED, 9: EMA50_RED, 11: EMA50_RED})}
{draw_ema(b1, e1, tf_prefix="1H", dy=24.0)}
{badge(b1.bx(8), b1.py(c1[8][1]) - 26, "✕", "ban")}
'''
    return svg_shell(
        "REV-09", "4H / 1H",
        {"judge": "判｜4H 看似碰 50、1H 已跌破", "act": "做｜無條件跳過（永久淘汰）", "ban": "禁｜勝率僅 38% 嚴禁抄底"},
        body,
        "唯一均線：紅 4H / 1H EMA50",
        split=False,
    )


TARGETS = {
    "REV-05_rev_5m.svg": gen_rev_05,
    "REV-06_rev_sub_1.svg": gen_rev_06,
    "REV-07_rev_sub_2.svg": gen_rev_07,
    "REV-08_rev_sub_3.svg": gen_rev_08,
    "REV-09_rev_sub_ban.svg": gen_rev_09,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS batch2 true-engine] Built {fname} ({len(svg_txt)} B)")
