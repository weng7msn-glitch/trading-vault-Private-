#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
基礎手冊（Gate 1 裸 K 地圖與看盤標準）12 張公版數據引擎 SVG 生成器
======================================================================
嚴格遵循 svg_chart_kit.py v2 製程標準準則：
  - 畫布：viewBox="0 0 1200 640"、純透明無外框、data-tos-v2="1"
  - 左上角：CODE · TF（CODE 灰 #64748B，TF 亮青 #38BDF8，13.5px 等寬）
  - 頂部短導讀：FONT_L1 (20px)，全庫最小字級硬下限 13.5px
  - 數據引擎：build_continuous_candles + auto_bounds + calc_ema（EMA50 必在 K 線下層）
  - 四模式色票：陽線 #8B9BB4/#CBD5E1、陰線 #161A23/#64748B，支援深灰/紅綠/淺黑白/淺紅綠
  - 雙軌版型：
      * 左右雙區（左 64% 主圖 ＋ 右 36% veto_card_shell 真 K 棒反例）：SNR-01~04, TL-01~02, SD-01~02, WV-01~02
      * 100% 全寬版型：SYS-01（2x2 四分屏）、SYS-02（Gate 1 → Gate 2 雙框銜接）
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from svg_chart_kit import (
    AMBER_OB, AMBER_TXT, BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK, COLOR_ASIA, COLOR_EMA50,
    COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_PDL, COLOR_TF, COLOR_TP,
    COLOR_WEEK, CYAN_BOS, EMA50_RED, FONT_L1, FONT_L2, FONT_L3, FONT_L4,
    GREEN_OB, GREEN_TXT, PURPLE_PIVOT, RED_TXT, ChartBounds,
    auto_bounds, build_continuous_candles, calc_ema, veto_card_shell,
)

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/基礎圖解"


def svg_shell(
    code: str,
    tf: str,
    titles: dict,
    body: str,
    split: bool = True,
) -> str:
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")
    div_line = (
        '  <line x1="796" y1="22" x2="796" y2="618" stroke="#3B455B" '
        'stroke-width="1.2" stroke-opacity="0.42"/>\n'
        if split else ""
    )
    return f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" data-v2-titles='{t_attr}' viewBox="0 0 1200 640"
     font-family="'HarmonyOS Sans TC','MiSans TC','PingFang TC','Microsoft JhengHei','Noto Sans TC',sans-serif"
     xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
     xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
     xmlns="http://www.w3.org/2000/svg">
  <sodipodi:namedview pagecolor="#333333" inkscape:deskcolor="#333333" inkscape:pageopacity="0.0" bordercolor="#000000" borderopacity="0.25" inkscape:pagecheckerboard="0" />
  <defs>
    <linearGradient id="obGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="tpGrad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.06"/>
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
    <marker id="arrC" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#38BDF8"/>
    </marker>
    <marker id="arrA" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#FBBF24"/>
    </marker>
  </defs>
{div_line}  <text x="22" y="28" fill="#64748B" font-size="13.5" font-weight="700" font-family="ui-monospace,monospace">{code} · <tspan fill="{COLOR_TF}">{tf}</tspan></text>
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
        f'  <text x="{cx:.1f}" y="{cy + 5.5:.1f}" fill="#FFFFFF" font-size="16" font-weight="900" text-anchor="middle">{txt}</text>'
    )


def draw_candles(
    b: ChartBounds,
    candles: List[Tuple[float, float, float, float]],
    width: float = 18.0,
    hl: Optional[Dict[int, str]] = None,
) -> str:
    hl = hl or {}
    out = []
    for idx, (o, h, l, c) in enumerate(candles):
        cx = b.bx(idx)
        yh, yl, yo, yc = b.py(h), b.py(l), b.py(o), b.py(c)
        top_y = min(yo, yc)
        body_h = max(2.5, abs(yc - yo))
        is_bull = c >= o
        fill = BULL_FILL if is_bull else BEAR_FILL
        stroke = hl.get(idx, BULL_STROKE if is_bull else BEAR_STROKE)
        wick = BULL_WICK if is_bull else BEAR_WICK
        sw = "2.2" if idx in hl else "1.35"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="1.9"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{body_h:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def draw_ema(b: ChartBounds, vals: List[float], label: str = "", label_pos: str = "right", opacity: float = 0.92) -> str:
    pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))
    lbl = ""
    if label:
        if label_pos == "right":
            lbl = f'\n  <text x="{b.bx(len(vals)-1) + 8:.1f}" y="{b.py(vals[-1]) + 5:.1f}" fill="{EMA50_RED}" font-size="13.5" font-weight="800">{label}</text>'
        elif label_pos == "left":
            lbl = f'\n  <text x="{b.x0 + 4:.1f}" y="{b.py(vals[0]) + 18:.1f}" fill="{EMA50_RED}" font-size="13.5" font-weight="800">{label}</text>'
    return f'  <polyline points="{pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-opacity="{opacity:.2f}" stroke-linecap="round" stroke-linejoin="round"/>{lbl}'


def h_zone(x0: float, x1: float, y_top: float, y_bot: float, color: str, fill_op: float = 0.14, stroke_op: float = 0.55) -> str:
    h = max(4.0, y_bot - y_top)
    return f'  <rect x="{x0:.1f}" y="{y_top:.1f}" width="{x1 - x0:.1f}" height="{h:.1f}" fill="{color}" fill-opacity="{fill_op:.2f}" stroke="{color}" stroke-width="1.1" stroke-opacity="{stroke_op:.2f}"/>'


# ==============================================================================
# 1. SNR-01：近場只留 2 支撐 ＋ 2 阻力
# ==============================================================================
def gen_snr_01() -> str:
    closes = [97.8, 99.6, 101.8, 104.2, 105.6, 103.8, 101.4, 99.2, 97.6, 99.8, 102.4, 104.8, 105.8, 103.6, 100.8, 98.4, 100.6, 102.8]
    candles = build_continuous_candles(closes, open0=96.8)
    b = auto_bounds(42, 764, 98, 596, candles, extra_prices=[92.2, 96.4, 106.4, 110.2], pad_top_ratio=0.05, pad_bot_ratio=0.05)

    # 右上反例：蜘蛛網多線
    rc1 = build_continuous_candles([99.0, 101.2, 103.0, 101.6, 100.2, 102.4, 104.0, 102.0, 100.6, 102.2], open0=98.2)
    rb1 = auto_bounds(832, 1158, 90, 294, rc1, extra_prices=[97.0, 105.5], pad_x=14)
    spider_lines = "\n".join(
        f'  <line x1="830" y1="{rb1.py(p):.1f}" x2="1160" y2="{rb1.py(p):.1f}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,3" stroke-opacity="0.72"/>'
        for p in [97.6, 98.8, 100.0, 101.2, 102.4, 103.6, 104.8]
    )

    # 右下反例：斜歪手畫線
    rc2 = build_continuous_candles([98.8, 101.0, 103.4, 104.8, 102.6, 100.4, 101.8, 103.8, 102.2, 100.8], open0=98.0)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[97.0, 106.0], pad_x=14)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 鎖定近場 2 支撐 ＋ 2 阻力</tspan> → <tspan fill="{GREEN_TXT}">② 遠處歷史線全隱藏</tspan></text>

  <line x1="42" y1="{b.py(110.0):.1f}" x2="764" y2="{b.py(110.0):.1f}" stroke="{EMA50_RED}" stroke-width="1.5" stroke-dasharray="7,5" stroke-opacity="0.72"/>
  <text x="760" y="{b.py(110.0) - 8:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="700" text-anchor="end">R2 近場第二阻力（Shift / Alt+H 鎖平）</text>

{h_zone(42, 764, b.py(106.5), b.py(105.1), EMA50_RED, 0.14, 0.45)}
  <text x="760" y="{b.py(106.5) - 7:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="700" text-anchor="end">R1 近場第一阻力緩衝區</text>

{h_zone(42, 764, b.py(98.1), b.py(96.7), GREEN_OB, 0.14, 0.45)}
  <text x="760" y="{b.py(96.7) + 18:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="700" text-anchor="end">S1 近場第一支撐緩衝區</text>

  <line x1="42" y1="{b.py(92.6):.1f}" x2="764" y2="{b.py(92.6):.1f}" stroke="{GREEN_OB}" stroke-width="1.5" stroke-dasharray="7,5" stroke-opacity="0.72"/>
  <text x="760" y="{b.py(92.6) + 18:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="700" text-anchor="end">S2 近場第二支撐（其餘遠處線全隱藏）</text>

{draw_candles(b, candles, width=19.0, hl={4: RED_TXT, 8: GREEN_TXT, 12: RED_TXT})}
{badge(b.bx(4), b.py(106.5) - 22, "1", "judge")}
{badge(b.bx(8), b.py(96.7) + 26, "2", "act")}

{veto_card_shell(30, 282, "× 蜘蛛網多線", "十幾條線干擾判斷")}
{spider_lines}
{draw_candles(rb1, rc1, width=15.0)}

{veto_card_shell(330, 282, "× 斜歪手畫水平線", "必按 Shift / Alt+H")}
{draw_candles(rb2, rc2, width=15.0)}
  <line x1="836" y1="{rb2.py(105.2):.1f}" x2="1152" y2="{rb2.py(101.6):.1f}" stroke="{EMA50_RED}" stroke-width="2.4" stroke-dasharray="6,4"/>
  <text x="1152" y="420" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">歪斜失去價格共識</text>
'''
    return svg_shell("SNR-01", "4H / 1H", {"judge": "判｜近場 2+2 支撐阻力", "act": "做｜Shift 鎖平或切線圖", "ban": "禁｜禁蜘蛛網多線"}, body, split=True)


# ==============================================================================
# 2. SNR-02：初次 U 轉零交易價值（必等二次測試）
# ==============================================================================
def gen_snr_02() -> str:
    closes = [95.4, 97.6, 100.2, 103.0, 105.2, 103.0, 100.4, 98.2, 96.4, 97.2, 96.6, 98.0, 100.4, 103.0, 105.1, 102.6, 99.8, 97.8]
    candles = build_continuous_candles(
        closes, open0=94.2,
        overrides={
            4: (103.0, 106.4, 102.6, 105.2),   # 首次 U 轉頂
            14: (103.0, 106.2, 102.8, 105.1),  # 二次測試插針
            15: (105.1, 105.5, 102.0, 102.6),  # 二次確認長陰
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.2, 107.6], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：首次 U 轉盲接被拉爆
    rc1 = build_continuous_candles([98.2, 100.4, 102.6, 101.6, 103.4, 105.8, 107.8, 109.2], open0=97.0)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[96.5, 110.2], pad_x=18)

    # 右下：測試過多越碰越弱
    rc2 = build_continuous_candles([99.2, 102.2, 100.2, 102.3, 100.8, 102.4, 101.4, 102.5, 105.6, 107.8], open0=98.2)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[97.5, 108.8], pad_x=14)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{AMBER_TXT}">① 首次 U 轉只畫區不進</tspan> → <tspan fill="{GREEN_TXT}">② 脫離後二次測試確認</tspan></text>

{h_zone(42, 764, b.py(106.6), b.py(104.8), COLOR_OB, 0.16, 0.65)}
  <text x="760" y="{b.py(106.6) - 8:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="700" text-anchor="end">阻力緩衝區（首次形成 → 二次確認）</text>

{draw_candles(b, candles, width=19.0, hl={4: AMBER_TXT, 14: CYAN_BOS, 15: GREEN_TXT})}
{badge(b.bx(4), b.py(106.6) - 24, "1", "judge")}
  <text x="{b.bx(4) + 22:.1f}" y="{b.py(106.6) - 18:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="800">首次 U 轉（零交易價值）</text>

  <path d="M {b.bx(7):.1f} {b.py(95.6):.1f} Q {b.bx(9.5):.1f} {b.py(93.4):.1f} {b.bx(12):.1f} {b.py(96.6):.1f}" fill="none" stroke="{COLOR_TF}" stroke-width="2.0" stroke-dasharray="6,4" marker-end="url(#arrC)"/>
  <text x="{b.bx(9.5):.1f}" y="{b.py(93.4) + 16:.1f}" fill="{COLOR_TF}" font-size="{FONT_L3}" font-weight="700" text-anchor="middle">徹底脫離拉開時間與空間</text>

{badge(b.bx(14), b.py(106.6) - 24, "2", "act")}
  <line x1="{b.bx(15) + 12:.1f}" y1="{b.py(102.4):.1f}" x2="{b.bx(17) + 24:.1f}" y2="{b.py(95.8):.1f}" stroke="{GREEN_TXT}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#arrG)"/>
  <text x="{b.bx(15) + 24:.1f}" y="{b.py(103.6):.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800">二次確認 ✓</text>

{veto_card_shell(30, 282, "× 首次 U 轉左側盲接", "主力防守尚未驗證")}
{h_zone(830, 1160, rb1.py(103.2), rb1.py(102.2), COLOR_OB, 0.16, 0.55)}
{draw_candles(rb1, rc1, width=16.0, hl={3: EMA50_RED})}
  <circle cx="{rb1.bx(3):.1f}" cy="{rb1.py(101.6) + 14:.1f}" r="5" fill="{EMA50_RED}"/>
  <text x="1152" y="294" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">盲接空單被拉爆</text>

{veto_card_shell(330, 282, "× 測試過多越碰越弱", "碰 3～4 次易破位")}
{h_zone(830, 1160, rb2.py(103.0), rb2.py(102.0), EMA50_RED, 0.15, 0.55)}
{draw_candles(rb2, rc2, width=15.0, hl={8: EMA50_RED})}
  <text x="{rb2.bx(1):.1f}" y="{rb2.py(103.5):.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">1</text>
  <text x="{rb2.bx(3):.1f}" y="{rb2.py(103.5):.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">2</text>
  <text x="{rb2.bx(5):.1f}" y="{rb2.py(103.5):.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">3</text>
  <text x="{rb2.bx(7):.1f}" y="{rb2.py(103.5):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">4 破</text>
'''
    return svg_shell("SNR-02", "4H / 1H", {"judge": "判｜一次形成二次確認", "act": "做｜脫離後二測才交易", "ban": "禁｜禁盲接首次 U 轉"}, body, split=True)


# ==============================================================================
# 3. SNR-03：緩衝區域畫法 ＋ 時間隔離原則
# ==============================================================================
def gen_snr_03() -> str:
    closes = [104.0, 101.6, 99.2, 97.6, 99.8, 102.6, 104.8, 105.6, 103.8, 101.8, 100.2, 98.4, 97.5, 99.6, 102.2, 104.6]
    candles = build_continuous_candles(
        closes, open0=105.2,
        overrides={
            3: (99.2, 99.6, 95.8, 97.6),   # 長下影定義緩衝區下緣 95.8 ~ 實體 97.6
            12: (98.4, 98.8, 96.1, 97.5),  # 時間隔離後回踩緩衝區
            13: (97.5, 100.2, 97.1, 99.6), # 看漲反彈確認
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[94.4, 107.0], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：單線思維被針掃
    rc1 = build_continuous_candles([102.0, 100.2, 98.8, 99.6, 101.8, 103.6, 105.0], open0=103.2,
                                   overrides={2: (100.2, 100.6, 96.8, 98.8)})
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[96.0, 106.0], pad_x=20)

    # 右下：原地連碰無隔離
    rc2 = build_continuous_candles([102.0, 99.4, 98.2, 99.0, 98.1, 98.8, 96.2, 94.6], open0=103.0)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[94.0, 103.6], pad_x=18)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{AMBER_TXT}">① 影線極值 ↔ 實體收盤畫緩衝區</tspan> → <tspan fill="{GREEN_TXT}">② 拉開時間隔離再測</tspan></text>

{h_zone(42, 764, b.py(97.6), b.py(95.8), COLOR_OB, 0.18, 0.72)}
  <text x="52" y="{b.py(95.8) + 20:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="800">支撐緩衝區（上緣：實體收盤 ↔ 下緣：影線極值）</text>

{draw_candles(b, candles, width=20.0, hl={3: AMBER_TXT, 12: CYAN_BOS, 13: GREEN_TXT})}
{badge(b.bx(3), b.py(99.6) - 22, "1", "judge")}
{badge(b.bx(12), b.py(98.8) - 24, "2", "act")}

  <line x1="{b.bx(4):.1f}" y1="{b.py(106.3):.1f}" x2="{b.bx(11):.1f}" y2="{b.py(106.3):.1f}" stroke="{COLOR_TF}" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="{(b.bx(4)+b.bx(11))/2:.1f}" y="{b.py(106.3) - 8:.1f}" fill="{COLOR_TF}" font-size="{FONT_L3}" font-weight="700" text-anchor="middle">時間與空間隔離（徹底脫離後才算次測）</text>

  <line x1="{b.bx(13) + 14:.1f}" y1="{b.py(100.2):.1f}" x2="{b.bx(15) + 18:.1f}" y2="{b.py(105.6):.1f}" stroke="{GREEN_TXT}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#arrG)"/>

{veto_card_shell(30, 282, "× 單一細線思維", "影線微刺即掃損")}
  <line x1="830" y1="{rb1.py(98.4):.1f}" x2="1160" y2="{rb1.py(98.4):.1f}" stroke="{EMA50_RED}" stroke-width="1.6" stroke-dasharray="5,4"/>
{draw_candles(rb1, rc1, width=17.0, hl={2: EMA50_RED})}
  <circle cx="{rb1.bx(2):.1f}" cy="{rb1.py(96.8):.1f}" r="4.5" fill="{EMA50_RED}"/>
  <text x="{rb1.bx(2) + 14:.1f}" y="{rb1.py(96.8) + 4:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700">微刺掃損後才起飛</text>

{veto_card_shell(330, 282, "× 原地連碰無隔離", "不構成第二次測試")}
{h_zone(830, 1160, rb2.py(98.8), rb2.py(97.6), COLOR_OB, 0.14, 0.5)}
{draw_candles(rb2, rc2, width=16.0, hl={2: EMA50_RED, 4: EMA50_RED})}
  <text x="{(rb2.bx(2)+rb2.bx(4))/2:.1f}" y="{rb2.py(100.4):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">原地晃動非次測</text>
'''
    return svg_shell("SNR-03", "4H / 1H", {"judge": "判｜緩衝區與時間隔離", "act": "做｜框影線到實體收盤", "ban": "禁｜禁細線與原地連碰"}, body, split=True)


# ==============================================================================
# 4. SNR-04：實體站穩真破位 & 頂底互換
# ==============================================================================
def gen_snr_04() -> str:
    closes = [95.0, 97.4, 99.6, 100.4, 98.4, 96.8, 98.6, 100.2, 103.6, 105.2, 103.4, 101.2, 100.7, 103.0, 105.8, 108.2]
    candles = build_continuous_candles(
        closes, open0=94.0,
        overrides={
            8: (100.2, 104.2, 99.8, 103.6),   # 大實體站穩真破位
            12: (101.2, 101.6, 99.9, 100.7),  # 回踩舊阻力轉支撐
            13: (100.7, 103.6, 100.4, 103.0), # 極性轉換確認
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.2, 109.4], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：影線假突破
    rc1 = build_continuous_candles([97.2, 99.4, 100.0, 98.0, 96.0, 94.8], open0=96.2,
                                   overrides={2: (99.4, 103.8, 99.0, 100.0)})
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[94.0, 104.6], pad_x=24)

    # 右下：破位原地追高套頂
    rc2 = build_continuous_candles([98.0, 100.2, 104.6, 102.4, 100.6, 101.2, 103.2], open0=97.0)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[96.5, 105.8], pad_x=20)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 大實體收盤站穩真破位</tspan> → <tspan fill="{GREEN_TXT}">② 回踩舊阻轉新撐</tspan></text>

{h_zone(42, 764, b.py(101.0), b.py(99.8), COLOR_OB, 0.16, 0.65)}
  <text x="52" y="{b.py(101.0) - 8:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="700">舊阻力區</text>
  <text x="760" y="{b.py(99.8) + 20:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">極性轉換：新支撐緩衝區 ✓</text>

{draw_candles(b, candles, width=20.0, hl={8: CYAN_BOS, 12: AMBER_TXT, 13: GREEN_TXT})}
{badge(b.bx(8), b.py(104.2) - 22, "1", "judge")}
{badge(b.bx(12), b.py(99.8) + 26, "2", "act")}
  <line x1="{b.bx(13) + 12:.1f}" y1="{b.py(103.4):.1f}" x2="{b.bx(15) + 16:.1f}" y2="{b.py(108.8):.1f}" stroke="{GREEN_TXT}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#arrG)"/>

{veto_card_shell(30, 282, "× 影線刺穿假突破", "收盤收回區內即無效")}
{h_zone(830, 1160, rb1.py(100.8), rb1.py(99.8), COLOR_OB, 0.15, 0.55)}
{draw_candles(rb1, rc1, width=18.0, hl={2: EMA50_RED})}
  <circle cx="{rb1.bx(2):.1f}" cy="{rb1.py(103.8):.1f}" r="4.5" fill="{EMA50_RED}"/>
  <text x="{rb1.bx(2) + 14:.1f}" y="{rb1.py(103.4):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700">僅影線刺破・收盤失敗</text>

{veto_card_shell(330, 282, "× 破位頂端追高", "不等回踩極易掃損")}
{h_zone(830, 1160, rb2.py(101.0), rb2.py(100.0), COLOR_OB, 0.15, 0.55)}
{draw_candles(rb2, rc2, width=17.0, hl={2: EMA50_RED})}
  <circle cx="{rb2.bx(2):.1f}" cy="{rb2.py(105.0):.1f}" r="4.5" fill="{EMA50_RED}"/>
  <text x="1152" y="592" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">追頂立刻回踩洗出</text>
'''
    return svg_shell("SNR-04", "4H / 1H", {"judge": "判｜實體收盤站穩真破位", "act": "做｜回踩極性轉換順勢", "ban": "禁｜禁影線假突與追高"}, body, split=True)


# ==============================================================================
# 5. TL-01：趨勢線可穿影線，嚴禁切過 K 線實體
# ==============================================================================
def gen_tl_01() -> str:
    # 趨勢線公式：tl(idx) = 94.0 + 0.65 * idx
    # 嚴格數學保證：每一根 K 棒實體下緣 min(o, c) > tl(idx) + 0.35（全程 100% 零切實體！）
    tl = lambda i: 94.0 + 0.65 * i
    closes = [96.2, 98.8, 101.2, 100.0, 99.0, 98.4, 101.0, 103.8, 105.6, 104.2, 102.8, 102.3, 104.8, 107.6, 110.0, 108.8, 107.6]
    candles = build_continuous_candles(
        closes, open0=95.0,
        overrides={
            0: (95.0, 96.8, 94.0, 96.2),      # 第 1 低點影線精準觸線 94.0，實體下緣 95.0 > 94.0
            5: (99.0, 99.4, 96.5, 98.4),      # 影線微穿尖刺 96.5（線位 97.25），實體下緣 98.4 > 97.25
            11: (102.8, 103.2, 101.15, 102.3),  # 第 3 低點影線精準觸線 101.15，實體下緣 102.3 > 101.15
        },
    )
    for i, (o, h, l, c) in enumerate(candles):
        assert min(o, c) > tl(i) + 0.25, f"TL-01 bar {i} body cut by trendline: min(o,c)={min(o,c)} vs tl={tl(i)}"
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.0, 111.4], pad_top_ratio=0.06, pad_bot_ratio=0.06)
    x_s, y_s = b.bx(0) - 10, b.py(tl(-0.2))
    x_e, y_e = b.bx(16) + 12, b.py(tl(16.3))

    # 右上：斜線硬切實體
    rc1 = build_continuous_candles([96.5, 99.2, 101.4, 98.2, 96.6, 99.8, 102.6, 104.2], open0=95.4)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[94.6, 105.2], pad_x=18)

    # 右下：強行微調湊點
    rc2 = build_continuous_candles([96.0, 98.8, 100.2, 98.6, 101.6, 103.0, 100.8, 102.2], open0=95.0)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[94.2, 104.2], pad_x=18)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 優先貼合多數波段低點影線</tspan> → <tspan fill="{GREEN_TXT}">② 絕不切過任何實體</tspan></text>

{draw_candles(b, candles, width=19.0, hl={0: CYAN_BOS, 5: AMBER_TXT, 11: GREEN_TXT})}
  <line x1="{x_s:.1f}" y1="{y_s:.1f}" x2="{x_e:.1f}" y2="{y_e:.1f}" stroke="{COLOR_TF}" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="{b.bx(0):.1f}" cy="{b.py(94.0):.1f}" r="5.5" fill="{COLOR_TF}"/>
  <circle cx="{b.bx(5):.1f}" cy="{b.py(97.25):.1f}" r="5.5" fill="{AMBER_TXT}"/>
  <circle cx="{b.bx(11):.1f}" cy="{b.py(101.15):.1f}" r="5.5" fill="{GREEN_TXT}"/>
{badge(b.bx(5), b.py(96.6) + 26, "1", "judge")}
  <text x="{b.bx(5) + 22:.1f}" y="{b.py(96.6) + 31:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="700">可微穿極端尖刺影線</text>
{badge(b.bx(11), b.py(100.8) + 26, "2", "act")}
  <text x="{b.bx(11) + 22:.1f}" y="{b.py(100.8) + 31:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800">全程零切實體 ✓</text>

{veto_card_shell(30, 282, "× 斜線硬切 K 線實體", "破壞趨勢客觀結構")}
{draw_candles(rb1, rc1, width=16.0, hl={3: EMA50_RED, 4: EMA50_RED})}
  <line x1="{rb1.bx(0):.1f}" y1="{rb1.py(95.6):.1f}" x2="{rb1.bx(7):.1f}" y2="{rb1.py(102.6):.1f}" stroke="{EMA50_RED}" stroke-width="2.4" stroke-dasharray="6,4"/>
  <text x="1152" y="294" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">切穿實體即無效</text>

{veto_card_shell(330, 282, "× 強行湊點歪扭斜率", "主觀自欺畫線法")}
{draw_candles(rb2, rc2, width=16.0, hl={6: EMA50_RED})}
  <line x1="{rb2.bx(0):.1f}" y1="{rb2.py(95.4):.1f}" x2="{rb2.bx(7):.1f}" y2="{rb2.py(102.2):.1f}" stroke="{EMA50_RED}" stroke-width="2.2" stroke-dasharray="5,4"/>
  <text x="{rb2.bx(5):.1f}" y="{rb2.py(96.2):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">硬湊觸點失去共識</text>
'''
    return svg_shell("TL-01", "4H / 1H", {"judge": "判｜可穿影線禁切實體", "act": "做｜連影線極點貼合多數", "ban": "禁｜禁切實體與硬湊點"}, body, split=True)


# ==============================================================================
# 6. TL-02：前兩點拉開距離・第 3 觸碰才具價值
# ==============================================================================
def gen_tl_02() -> str:
    tl2 = lambda i: 94.0 + 0.6 * i
    closes = [96.0, 98.8, 101.6, 103.4, 101.8, 100.2, 99.4, 102.2, 105.2, 107.6, 106.0, 104.4, 103.4, 106.2, 109.2, 111.8]
    candles = build_continuous_candles(
        closes, open0=94.8,
        overrides={
            0: (94.8, 96.4, 94.0, 96.0),      # P1: 94.0
            6: (100.2, 100.6, 97.6, 99.4),    # P2: 97.6 (拉開 6 根距離，實體下緣 99.4 > 97.6)
            12: (104.4, 104.8, 101.2, 103.4), # P3: 101.2 (第 3 次共識觸碰，實體下緣 103.4 > 101.2)
            13: (103.4, 106.8, 103.0, 106.2), # 反轉確認，實體下緣 103.4 > 101.8
        },
    )
    for i, (o, h, l, c) in enumerate(candles):
        assert min(o, c) > tl2(i) + 0.25, f"TL-02 bar {i} body cut by trendline: min(o,c)={min(o,c)} vs tl={tl2(i)}"
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[92.8, 113.0], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：緊鄰幾根陡峭短線
    rc1 = build_continuous_candles([96.2, 99.6, 103.2, 106.4, 103.0, 99.2, 97.4], open0=95.0)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[94.2, 107.4], pad_x=20)

    # 右下：斜線微破未破水平支撐
    rc2 = build_continuous_candles([96.2, 99.4, 102.0, 100.2, 103.0, 101.0, 99.4, 102.2, 105.0], open0=95.2)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[94.4, 106.0], pad_x=16)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 1、2 點拉開距離決定斜線</tspan> → <tspan fill="{GREEN_TXT}">② 第 3 觸碰才是共識驗證</tspan></text>

{draw_candles(b, candles, width=19.5, hl={0: CYAN_BOS, 6: CYAN_BOS, 12: GREEN_TXT, 13: GREEN_TXT})}
  <line x1="{b.bx(0) - 8:.1f}" y1="{b.py(93.8):.1f}" x2="{b.bx(15) + 12:.1f}" y2="{b.py(94.0 + 0.6 * 15.3):.1f}" stroke="{COLOR_TF}" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="{b.bx(0):.1f}" cy="{b.py(94.0):.1f}" r="5.5" fill="{COLOR_TF}"/>
  <circle cx="{b.bx(6):.1f}" cy="{b.py(97.6):.1f}" r="5.5" fill="{COLOR_TF}"/>
  <circle cx="{b.bx(12):.1f}" cy="{b.py(101.2):.1f}" r="6.5" fill="{GREEN_TXT}"/>
{badge(b.bx(0), b.py(94.0) + 24, "1", "judge")}
  <text x="{b.bx(6):.1f}" y="{b.py(97.6) + 34:.1f}" fill="{COLOR_TF}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">第 2 點（拉開距離）</text>
{badge(b.bx(12), b.py(101.2) + 26, "2", "act")}
  <text x="{b.bx(12) + 24:.1f}" y="{b.py(101.2) + 31:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800">第 3 點回踩進場 ✓</text>
  <line x1="{b.bx(13) + 12:.1f}" y1="{b.py(105.8):.1f}" x2="{b.bx(15) + 16:.1f}" y2="{b.py(111.6):.1f}" stroke="{GREEN_TXT}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#arrG)"/>

{veto_card_shell(30, 282, "× 緊鄰陡峭短線", "缺乏時間跨度易假破")}
{draw_candles(rb1, rc1, width=17.0, hl={4: EMA50_RED})}
  <line x1="{rb1.bx(0):.1f}" y1="{rb1.py(95.0):.1f}" x2="{rb1.bx(3):.1f}" y2="{rb1.py(106.4):.1f}" stroke="{EMA50_RED}" stroke-width="2.2" stroke-dasharray="5,4"/>
  <text x="1152" y="{rb1.py(106.0):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">過陡秒破</text>

{veto_card_shell(330, 282, "× 微破斜線盲反手", "未破水平不算真反轉")}
{h_zone(830, 1160, rb2.py(99.6), rb2.py(98.6), GREEN_OB, 0.16, 0.55)}
{draw_candles(rb2, rc2, width=16.0, hl={6: GREEN_TXT})}
  <line x1="{rb2.bx(0):.1f}" y1="{rb2.py(95.2):.1f}" x2="{rb2.bx(7):.1f}" y2="{rb2.py(104.2):.1f}" stroke="{COLOR_TF}" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="1152" y="{rb2.py(98.6) + 16:.1f}" fill="{GREEN_TXT}" font-size="13.5" font-weight="700" text-anchor="end">水平支撐守住即反攻</text>
'''
    return svg_shell("TL-02", "4H / 1H", {"judge": "判｜兩點畫線三點驗證", "act": "做｜第 3 次觸碰反轉進場", "ban": "禁｜禁陡峭短線與盲反手"}, body, split=True)


# ==============================================================================
# 7. SD-01：有效起漲源頭（窄基地 ＜10 根 ＋ 必破前高 BOS）
# ==============================================================================
def gen_sd_01() -> str:
    closes = [104.6, 102.2, 99.8, 97.6, 98.2, 97.4, 98.0, 101.6, 105.4, 108.8, 107.6, 105.8, 103.6, 101.2, 98.8, 101.8]
    candles = build_continuous_candles(
        closes, open0=105.8,
        overrides={
            4: (97.6, 98.6, 97.0, 98.2),
            5: (98.2, 98.5, 96.8, 97.4),   # 窄基地 3 根
            6: (97.4, 98.4, 97.0, 98.0),
            7: (98.0, 102.0, 97.8, 101.6),  # 強動能起漲
            8: (101.6, 106.0, 101.2, 105.4),  # 打破前高 BOS
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[95.4, 110.2], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：寬大橫盤 > 10 根
    rc1 = build_continuous_candles([99.0, 98.2, 99.2, 98.4, 99.1, 98.3, 99.0, 98.5, 99.2, 98.4, 99.1, 98.6], open0=98.4)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[97.0, 101.0], pad_x=12)

    # 右下：起漲未破前高
    rc2 = build_continuous_candles([104.0, 101.6, 99.2, 99.8, 102.2, 103.0, 100.6, 97.8], open0=105.0)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[96.8, 105.8], pad_x=18)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{AMBER_TXT}">① 窄基地（＜10 根）</tspan> ＋ <tspan fill="{GREEN_TXT}">② 強動能打破前高 BOS</tspan></text>

  <line x1="{b.bx(0):.1f}" y1="{b.py(104.8):.1f}" x2="{b.bx(11):.1f}" y2="{b.py(104.8):.1f}" stroke="{COLOR_TF}" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="{b.bx(4.5):.1f}" y="{b.py(104.8) - 10:.1f}" fill="{COLOR_TF}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">BOS 打破前高 ✓</text>

{h_zone(b.bx(3) - 10, 760, b.py(98.6), b.py(96.8), COLOR_OB, 0.20, 0.75)}
  <text x="752" y="{b.py(96.8) + 20:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">有效需求區（3 根窄基地・大單起漲源頭）</text>

{draw_candles(b, candles, width=19.5, hl={5: AMBER_TXT, 8: CYAN_BOS, 14: GREEN_TXT})}
{badge(b.bx(5), b.py(96.8) + 24, "1", "judge")}
{badge(b.bx(8), b.py(106.0) - 22, "2", "act")}

{veto_card_shell(30, 282, "× 寬大橫盤 ＞ 10 根", "訂單分散缺乏爆發力")}
{h_zone(830, 1160, rb1.py(99.6), rb1.py(97.8), EMA50_RED, 0.14, 0.55)}
{draw_candles(rb1, rc1, width=12.0)}
  <text x="995" y="{rb1.py(100.3):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">12 根冗長震盪（非有效基地）</text>

{veto_card_shell(330, 282, "× 起漲未破前高", "沒有 BOS 不算有效區")}
  <line x1="830" y1="{rb2.py(104.6):.1f}" x2="1160" y2="{rb2.py(104.6):.1f}" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5,4"/>
{draw_candles(rb2, rc2, width=16.0, hl={5: EMA50_RED})}
  <text x="{rb2.bx(5):.1f}" y="{rb2.py(104.6) - 6:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">未過前高即砸穿</text>
'''
    return svg_shell("SD-01", "1H / 15M", {"judge": "判｜窄基地必破前高 BOS", "act": "做｜框選最後反向 K 或窄基地", "ban": "禁｜禁超 10 根寬區與無 BOS"}, body, split=True)


# ==============================================================================
# 8. SD-02：新鮮度鐵律（只做第一次回測）
# ==============================================================================
def gen_sd_02() -> str:
    closes = [96.6, 97.2, 100.6, 104.2, 106.4, 104.2, 101.6, 99.4, 97.8, 100.8, 103.8, 105.0, 102.6, 100.2, 98.0, 99.2, 96.4, 94.4]
    candles = build_continuous_candles(
        closes, open0=96.0,
        overrides={
            0: (96.0, 97.8, 95.8, 96.6),
            8: (99.4, 99.8, 96.6, 97.8),   # 首次回測精準反應
            9: (97.8, 101.4, 97.4, 100.8), # 首次強彈
            14: (100.2, 100.6, 97.0, 98.0),  # 二次耗竭
            16: (99.2, 99.6, 95.8, 96.4),    # 直接砸穿
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.2, 107.8], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：舊區反覆接多
    rc1 = build_continuous_candles([102.0, 98.8, 101.6, 98.6, 100.4, 98.4, 95.6, 93.8], open0=103.0)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[93.0, 103.8], pad_x=18)

    # 右下：急殺瀑布盲掛限價
    rc2 = build_continuous_candles([104.2, 101.8, 99.0, 96.4, 94.0, 92.6], open0=105.2)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[91.8, 106.0], pad_x=24)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{GREEN_TXT}">① 只做首次回測（未成交大單最厚）</tspan> → <tspan fill="{RED_TXT}">② 二次以上即封存</tspan></text>

{h_zone(42, b.bx(11), b.py(98.2), b.py(96.0), COLOR_OB, 0.20, 0.72)}
{h_zone(b.bx(11), 760, b.py(98.2), b.py(96.0), "#64748B", 0.12, 0.45)}
  <text x="{b.bx(4):.1f}" y="{b.py(96.0) + 20:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">新鮮未測區（限做 1 次）</text>
  <text x="{b.bx(13.5):.1f}" y="{b.py(93.6) + 16:.1f}" fill="#94A3B8" font-size="{FONT_L3}" font-weight="700" text-anchor="middle">已測封存（訂單枯竭）</text>

{draw_candles(b, candles, width=18.5, hl={8: GREEN_TXT, 9: GREEN_TXT, 16: EMA50_RED})}
{badge(b.bx(8), b.py(99.8) - 24, "1", "act")}
  <text x="{b.bx(8):.1f}" y="{b.py(106.8):.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">首測減速彈升 ✓</text>
{badge(b.bx(16), b.py(99.6) - 22, "2", "ban")}
  <text x="{b.bx(16):.1f}" y="{b.py(94.4) + 18:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">二測後砸穿</text>

{veto_card_shell(30, 282, "× 舊區反覆接多", "2 次以上訂單早被吃光")}
{h_zone(830, 1160, rb1.py(99.2), rb1.py(97.8), "#64748B", 0.16, 0.5)}
{draw_candles(rb1, rc1, width=16.0, hl={6: EMA50_RED})}
  <text x="{rb1.bx(6) - 18:.1f}" y="{rb1.py(95.2):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">第 3 次直接破底</text>

{veto_card_shell(330, 282, "× 碰邊無腦盲掛", "不等減速直接被穿")}
{h_zone(830, 1160, rb2.py(98.6), rb2.py(97.0), COLOR_OB, 0.16, 0.55)}
{draw_candles(rb2, rc2, width=18.0, hl={3: EMA50_RED})}
  <text x="1152" y="422" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">瀑布穿區秒掃損</text>
'''
    return svg_shell("SD-02", "1H / 5M", {"judge": "判｜大單首測即消耗大半", "act": "做｜只做首測後立即封存", "ban": "禁｜禁重複交易舊區"}, body, split=True)


# ==============================================================================
# 9. WV-01：衝動啟動第 1 浪 vs 修正回調 → 第 3 浪主升
# ==============================================================================
def gen_wv_01() -> str:
    closes = [95.4, 96.4, 95.6, 96.2, 95.8, 99.0, 102.6, 105.0, 104.2, 103.4, 102.8, 102.0, 101.4, 104.8, 108.6, 112.0]
    candles = build_continuous_candles(closes, open0=95.8)
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[94.2, 113.4], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：吸籌箱體內熬單
    rc1 = build_continuous_candles([98.4, 97.2, 98.6, 97.0, 98.5, 97.3, 98.4, 97.1, 98.3], open0=97.4)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[96.0, 99.8], pad_x=16)

    # 右下：小碎步誤數第 1 浪
    rc2 = build_continuous_candles([97.2, 97.8, 97.5, 98.2, 97.9, 98.5, 96.4, 95.0], open0=96.8)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[94.2, 99.6], pad_x=18)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 強動能第 1 浪衝出箱體</tspan> → <tspan fill="{GREEN_TXT}">② 緩慢修正後吃第 3 浪</tspan></text>

{h_zone(42, b.bx(4) + 12, b.py(97.0), b.py(94.8), "#64748B", 0.16, 0.55)}
  <text x="{b.bx(2):.1f}" y="{b.py(94.8) + 20:.1f}" fill="#94A3B8" font-size="{FONT_L3}" font-weight="700" text-anchor="middle">吸籌震盪（觀望）</text>

{draw_candles(b, candles, width=19.5, hl={5: CYAN_BOS, 6: CYAN_BOS, 13: GREEN_TXT, 14: GREEN_TXT})}
  <line x1="{b.bx(7):.1f}" y1="{b.py(105.6):.1f}" x2="{b.bx(12):.1f}" y2="{b.py(102.2):.1f}" stroke="{AMBER_TXT}" stroke-width="2.0" stroke-dasharray="5,4"/>
  <text x="{b.bx(9.5):.1f}" y="{b.py(105.0):.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="700" text-anchor="middle">多根小 K 慢修正</text>

{badge(b.bx(6), b.py(103.6) - 26, "1", "judge")}
  <text x="{b.bx(6) - 18:.1f}" y="{b.py(105.0):.1f}" fill="{COLOR_TF}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">第 1 浪衝動</text>
{badge(b.bx(13), b.py(101.4) + 26, "2", "act")}
  <text x="{b.bx(13) + 22:.1f}" y="{b.py(101.4) + 31:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800">第 3 浪主升 ✓</text>

{veto_card_shell(30, 282, "× 震盪箱體內熬單", "吸籌派發期來回雙殺")}
{h_zone(830, 1160, rb1.py(99.0), rb1.py(96.8), EMA50_RED, 0.12, 0.5)}
{draw_candles(rb1, rc1, width=15.0)}

{veto_card_shell(330, 282, "× 碎步猶豫當第 1 浪", "無爆發力極易跌回")}
{draw_candles(rb2, rc2, width=16.0, hl={6: EMA50_RED})}
  <text x="{rb2.bx(3):.1f}" y="{rb2.py(99.0):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">小碎步缺乏衝動動能</text>
'''
    return svg_shell("WV-01", "4H / 1H", {"judge": "判｜大實體衝動 vs 小K修正", "act": "做｜等修正結束切入第 3 浪", "ban": "禁｜禁箱體熬單與碎步誤判"}, body, split=True)


# ==============================================================================
# 10. WV-02：強動能 ＋ 低波動黃金環境
# ==============================================================================
def gen_wv_02() -> str:
    closes = [95.8, 97.6, 99.8, 101.8, 100.8, 100.2, 102.6, 105.0, 107.2, 106.2, 105.6, 108.2, 110.6, 113.0, 111.8, 114.6]
    warmup = [92.0, 92.6, 93.2, 93.8, 94.4, 95.0] * 4
    ema_vals = calc_ema(closes, 16, warmup_closes=warmup)
    candles = build_continuous_candles(closes, open0=94.6)
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=ema_vals + [93.2, 116.0], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：急殺瀑布接飛刀
    rc1 = build_continuous_candles([106.0, 103.2, 100.0, 96.6, 93.4, 91.0], open0=107.4)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[90.0, 108.2], pad_x=24)

    # 右下：高波動上下長針洗盤
    rc2 = [
        (100.0, 105.4, 96.0, 101.2),
        (101.2, 105.8, 95.4, 98.4),
        (98.4, 104.8, 95.8, 102.0),
        (102.0, 106.0, 96.2, 98.0),
        (98.0, 104.6, 95.2, 101.6),
        (101.6, 105.4, 95.6, 98.6),
    ]
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[94.4, 106.8], pad_x=24)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 強動能實體飽滿＋短影線</tspan> → <tspan fill="{GREEN_TXT}">② 低波動穩踩 EMA50 續攻</tspan></text>

{draw_ema(b, ema_vals, label="EMA50", label_pos="right")}
{draw_candles(b, candles, width=19.5, hl={5: CYAN_BOS, 10: GREEN_TXT, 11: GREEN_TXT})}
{badge(b.bx(5), b.py(100.2) + 26, "1", "judge")}
  <text x="{b.bx(5) + 22:.1f}" y="{b.py(100.2) + 31:.1f}" fill="{COLOR_TF}" font-size="{FONT_L3}" font-weight="700">回調淺・無雜亂插針</text>
{badge(b.bx(10), b.py(105.6) + 26, "2", "act")}
  <text x="{b.bx(10) + 22:.1f}" y="{b.py(105.6) + 31:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L3}" font-weight="800">黃金環境順勢延伸 ✓</text>

{veto_card_shell(30, 282, "× 急殺瀑布逆勢接刀", "無止跌訊號嚴禁抄底")}
{draw_candles(rb1, rc1, width=18.0, hl={3: EMA50_RED})}
  <circle cx="{rb1.bx(3):.1f}" cy="{rb1.py(96.6):.1f}" r="4.5" fill="{EMA50_RED}"/>
  <text x="1152" y="122" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">逆勢接多秒穿</text>

{veto_card_shell(330, 282, "× 高波動洗盤期", "上下長針雙殺即觀望")}
{draw_candles(rb2, rc2, width=17.0)}
  <text x="995" y="{rb2.py(94.8):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">無方向性雜訊・果斷跳過</text>
'''
    return svg_shell("WV-02", "4H / 1H", {"judge": "判｜強動能低波動黃金環境", "act": "做｜實體飽滿低雜訊再做", "ban": "禁｜禁急殺接刀與洗盤熬單"}, body, split=True)


# ==============================================================================
# 11. SYS-01：29 課精簡四分屏 ＋ 唯一紅 EMA50（全寬 2x2 真數據引擎）
# ==============================================================================
def gen_sys_01() -> str:
    def pane(x, y, w, h, tf_code, title, tag, closes, open0, ema_p, extra_fn):
        candles = build_continuous_candles(closes, open0=open0)
        warmup = [open0 - 2.0 + i * 0.1 for i in range(18)]
        ema = calc_ema(closes, ema_p, warmup_closes=warmup)
        b = auto_bounds(x + 14, x + w - 14, y + 48, y + h - 18, candles, extra_prices=ema, pad_x=14, pad_top_ratio=0.14, pad_bot_ratio=0.12)
        extra_svg = extra_fn(b)
        return f'''  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#19202D" fill-opacity="0.52" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="{x + 16}" y="{y + 28}" fill="#E2E8F0" font-size="17" font-weight="800"><tspan fill="{COLOR_TF}">{tf_code}</tspan> {title}</text>
  <text x="{x + w - 16}" y="{y + 27}" fill="#94A3B8" font-size="13.5" font-weight="600" text-anchor="end">{tag}</text>
{extra_svg}
{draw_ema(b, ema, opacity=0.88)}
{draw_candles(b, candles, width=14.0)}'''

    p1 = pane(
        26, 44, 564, 278, "1D", "日線｜大局空間", "上月高低 ＋ 紅 EMA50",
        [96.0, 97.2, 96.8, 98.2, 99.6, 99.0, 100.6, 102.0, 101.6, 103.2, 104.8, 104.2, 106.0, 107.6], 95.2, 14,
        lambda b: (
            f'  <line x1="36" y1="{b.py(108.8):.1f}" x2="580" y2="{b.py(108.8):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.4" stroke-dasharray="6,4"/>\n'
            f'  <text x="574" y="{b.py(108.8) - 6:.1f}" fill="{COLOR_MONTH}" font-size="13.5" font-weight="700" text-anchor="end">上月高 / 月 Pivot</text>'
        ),
    )
    p2 = pane(
        610, 44, 564, 278, "4H", "四小時｜先畫 2+2 地圖", "近場支撐阻力 ＋ 紅 EMA50",
        [97.0, 98.8, 100.6, 102.2, 101.0, 99.6, 98.8, 100.4, 102.4, 101.6, 100.2, 101.8, 103.4, 104.2], 96.2, 14,
        lambda b: (
            h_zone(620, 1164, b.py(104.8), b.py(103.8), EMA50_RED, 0.14, 0.45) + "\n" +
            h_zone(620, 1164, b.py(98.6), b.py(97.6), GREEN_OB, 0.14, 0.45) + "\n" +
            f'  <text x="1158" y="{b.py(104.8) - 6:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">R1 近場阻力</text>'
        ),
    )
    p3 = pane(
        26, 340, 564, 278, "1H", "一小時｜慢回調不碰昨高低", "PDH/PDL ＋ 紅 EMA50",
        [96.8, 99.2, 102.0, 104.2, 103.4, 102.6, 101.8, 101.2, 100.6, 100.0, 99.6, 100.8, 102.4, 103.8], 96.0, 14,
        lambda b: (
            f'  <line x1="36" y1="{b.py(105.4):.1f}" x2="580" y2="{b.py(105.4):.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="6,4"/>\n'
            f'  <text x="574" y="{b.py(105.4) - 6:.1f}" fill="{COLOR_PDH}" font-size="13.5" font-weight="700" text-anchor="end">PDH 昨日高（禁碰）</text>\n'
            f'  <line x1="36" y1="{b.py(95.6):.1f}" x2="580" y2="{b.py(95.6):.1f}" stroke="{COLOR_PDL}" stroke-width="1.3" stroke-dasharray="6,4"/>'
        ),
    )
    p4 = pane(
        610, 340, 564, 278, "5M", "執行圖｜純 P 軸 ＋ Killzones", "關 S/R ＋ 紅 EMA50",
        [97.4, 98.2, 97.8, 98.6, 98.0, 97.6, 98.4, 100.8, 102.4, 101.6, 100.8, 100.2, 102.2, 104.0], 97.0, 14,
        lambda b: (
            f'  <rect x="634" y="388" width="150" height="212" fill="{COLOR_ASIA}" fill-opacity="0.08"/>\n'
            f'  <text x="709" y="406" fill="{COLOR_ASIA}" font-size="13.5" font-weight="700" text-anchor="middle">亞盤 KZ 19-23</text>\n'
            f'  <rect x="836" y="388" width="196" height="212" fill="{COLOR_TP}" fill-opacity="0.08"/>\n'
            f'  <text x="934" y="406" fill="{GREEN_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">倫敦 KZ 01-05</text>\n'
            f'  <line x1="620" y1="{b.py(103.6):.1f}" x2="1164" y2="{b.py(103.6):.1f}" stroke="{GREEN_OB}" stroke-width="1.4" stroke-dasharray="5,4"/>\n'
            f'  <text x="1158" y="406" fill="{GREEN_TXT}" font-size="13.5" font-weight="700" text-anchor="end">Pivot 純 P 軸</text>'
        ),
    )
    body = f'''{p1}
{p2}
{p3}
{p4}
{badge(600, 48, "1", "judge")}
{badge(600, 330, "2", "act")}
'''
    return svg_shell("SYS-01", "1D / 4H / 1H / 5M", {"judge": "判｜四分屏與唯一紅 EMA50", "act": "做｜5M 純 P 軸與 Killzones", "ban": "禁｜禁 EMA20/200 與六分屏"}, body, split=False)


# ==============================================================================
# 12. SYS-02：Gate 1 基礎手冊 ↔ Gate 2 實戰手冊雙層分工（全寬雙框真數據引擎）
# ==============================================================================
def gen_sys_02() -> str:
    # 左框：Gate 1 裸 K 地圖（4H / 1H）
    c1 = build_continuous_candles(
        [96.6, 98.8, 101.4, 103.6, 102.2, 100.6, 99.4, 101.8, 104.2, 105.6, 103.8, 102.2, 103.4, 105.0], open0=95.6
    )
    e1 = calc_ema([c[3] for c in c1], 14, warmup_closes=[94.0 + i * 0.1 for i in range(16)])
    b1 = auto_bounds(46, 566, 98, 586, c1, extra_prices=e1 + [94.4, 107.6], pad_x=18, pad_top_ratio=0.07, pad_bot_ratio=0.07)

    # 右框：Gate 2 實戰手冊（5M 進場＋精算 RR）
    c2 = build_continuous_candles(
        [102.6, 101.2, 99.6, 98.4, 100.4, 102.8, 104.6, 103.8, 102.6, 101.2, 100.0, 100.6], open0=103.4,
        overrides={
            3: (99.6, 100.0, 98.0, 98.4),     # 未測 OB
            10: (101.2, 101.5, 99.4, 100.0),  # 進場棒踩 OB
        },
    )
    e2 = calc_ema([c[3] for c in c2], 14, warmup_closes=[102.0] * 16)
    b2 = auto_bounds(634, 1154, 98, 586, c2, extra_prices=e2 + [97.4, 107.6], n_bars=15, pad_x=18, pad_top_ratio=0.07, pad_bot_ratio=0.07)
    entry_p, sl_p, tp_p = 99.8, 97.8, 106.2
    x_rr0, x_rr1 = b2.bx(10), 1146.0

    body = f'''  <rect x="28" y="46" width="554" height="568" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="48" y="78" fill="#E2E8F0" font-size="18" font-weight="800"><tspan fill="{COLOR_TF}">Gate 1｜基礎手冊</tspan>（4H / 1H 畫戰場地圖）</text>
{h_zone(40, 570, b1.py(106.4), b1.py(105.2), EMA50_RED, 0.14, 0.5)}
  <text x="562" y="{b1.py(106.4) - 6:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">R1 阻力邊界（空間上限）</text>
{h_zone(40, 570, b1.py(99.8), b1.py(98.6), COLOR_OB, 0.16, 0.6)}
  <text x="562" y="{b1.py(98.6) + 18:.1f}" fill="{AMBER_TXT}" font-size="13.5" font-weight="700" text-anchor="end">S1 新鮮需求區（戰場底線）</text>
{draw_ema(b1, e1, label="4H EMA50", label_pos="left")}
{draw_candles(b1, c1, width=17.5, hl={6: AMBER_TXT, 9: RED_TXT})}
  <line x1="{b1.bx(0):.1f}" y1="{b1.py(95.6):.1f}" x2="{b1.bx(13):.1f}" y2="{b1.py(101.6):.1f}" stroke="{COLOR_TF}" stroke-width="2.0" stroke-dasharray="6,4"/>
{badge(562, 72, "1", "judge")}

  <rect x="618" y="46" width="554" height="568" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="638" y="78" fill="#E2E8F0" font-size="18" font-weight="800"><tspan fill="{GREEN_TXT}">Gate 2｜實戰手冊</tspan>（5M 三大招扣扳機）</text>
{h_zone(b2.bx(3) - 10, x_rr0 + 20, b2.py(100.0), b2.py(98.0), COLOR_OB, 0.22, 0.72)}
  <rect x="{x_rr0:.1f}" y="{b2.py(tp_p):.1f}" width="{x_rr1 - x_rr0:.1f}" height="{b2.py(entry_p) - b2.py(tp_p):.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.4"/>
  <rect x="{x_rr0:.1f}" y="{b2.py(entry_p):.1f}" width="{x_rr1 - x_rr0:.1f}" height="{b2.py(sl_p) - b2.py(entry_p):.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.42"/>
  <text x="{x_rr0 + 10:.1f}" y="{b2.py(tp_p) + 22:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP ≥ 3.0R</text>
  <text x="{x_rr1 - 8:.1f}" y="{b2.py(sl_p) - 10:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">SL = 1.0R</text>
{draw_ema(b2, e2, label="")}
  <text x="642" y="596" fill="{EMA50_RED}" font-size="13.5" font-weight="800">5M EMA50</text>
{draw_candles(b2, c2, width=17.5, hl={3: AMBER_TXT, 10: GREEN_TXT})}
  <line x1="{x_rr0 + 8:.1f}" y1="{b2.py(entry_p) - 4:.1f}" x2="{x_rr1 - 14:.1f}" y2="{b2.py(tp_p) + 28:.1f}" stroke="{GREEN_TXT}" stroke-width="2.4" stroke-dasharray="6,4" marker-end="url(#arrG)"/>
{badge(b2.bx(10), b2.py(101.6) - 24, "2", "act")}
'''
    return svg_shell("SYS-02", "4H/1H → 5M", {"judge": "判｜Gate 1 地圖與 Gate 2 扳機", "act": "做｜先畫地圖再切實戰手冊", "ban": "禁｜禁跳過地圖直接進場"}, body, split=False)


# ==============================================================================
# 13. CDL-01：釘型 Pin Bar 與吞噬 Engulfing 雙核心反轉訊號（工具篇 02）
# ==============================================================================
def gen_cdl_01() -> str:
    # 左主圖上下雙景：上「關鍵位釘型 Pin Bar」／下「關鍵位看漲吞噬 Engulfing」
    # 上景：下跌踩支撐緩衝區 → 長下影釘型收盤確認 → 順勢反彈
    c_pin = build_continuous_candles(
        [103.6, 101.8, 100.0, 98.4, 97.6, 99.8, 102.2, 104.2], open0=104.6,
        overrides={
            4: (98.4, 99.0, 94.2, 98.8),    # 經典長下影釘型 Pin Bar（推土機撞水泥牆）
            5: (98.8, 101.4, 98.5, 100.8),
        },
    )
    bp = auto_bounds(46, 760, 104, 336, c_pin, extra_prices=[93.2, 105.4], pad_x=24, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 下景：下跌踩支撐緩衝區 → 右大陽完全吞噬左陰實體 → 4H 吞噬 = 8H 釘型
    c_eng = build_continuous_candles(
        [103.4, 101.6, 99.8, 98.2, 96.4, 100.2, 102.4, 104.4], open0=104.4,
        overrides={
            4: (98.2, 98.5, 96.0, 96.4),    # 左陰棒
            5: (96.2, 100.8, 95.8, 100.2),  # 右大陽實體吃光左陰（看漲吞噬）
        },
    )
    be = auto_bounds(46, 760, 384, 608, c_eng, extra_prices=[94.8, 105.4], pad_x=24, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 右上紅卡：未收盤搶跑（收盤變長陰）
    rc1 = build_continuous_candles([102.4, 100.8, 99.2, 95.2, 93.4, 92.2], open0=103.2,
                                   overrides={3: (99.2, 99.6, 94.6, 95.2)})
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[91.4, 104.2], pad_x=24)

    # 右下紅卡：空中孤立無支撐位
    rc2 = build_continuous_candles([104.2, 102.4, 100.8, 101.0, 98.6, 96.4], open0=105.0,
                                   overrides={3: (100.8, 101.4, 98.2, 101.1)})
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[95.4, 105.8], pad_x=24)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 關鍵位收出釘型／吞噬</tspan> → <tspan fill="{GREEN_TXT}">② 等收盤切小圖破結構進</tspan></text>

  <rect x="34" y="88" width="738" height="256" fill="#19202D" fill-opacity="0.38" stroke="#3B455B" stroke-width="1" stroke-opacity="0.45"/>
  <text x="50" y="112" fill="#E2E8F0" font-size="{FONT_L2}" font-weight="800">釘型 Pin Bar（短實體 ＋ 長下影拒絕）</text>
{h_zone(44, 762, bp.py(96.6), bp.py(94.0), COLOR_OB, 0.16, 0.58)}
  <text x="752" y="{bp.py(94.0) - 6:.1f}" fill="{AMBER_TXT}" font-size="13.5" font-weight="700" text-anchor="end">關鍵支撐位</text>
{draw_candles(bp, c_pin, width=22.0, hl={4: CYAN_BOS, 5: GREEN_TXT})}
{badge(bp.bx(4), bp.py(99.0) - 24, "1", "judge")}
  <text x="{bp.bx(4):.1f}" y="134" fill="{COLOR_TF}" font-size="13.5" font-weight="800" text-anchor="middle">長影線拒絕・必等收盤 ✓</text>

  <rect x="34" y="360" width="738" height="256" fill="#19202D" fill-opacity="0.38" stroke="#3B455B" stroke-width="1" stroke-opacity="0.45"/>
  <text x="50" y="384" fill="#E2E8F0" font-size="{FONT_L2}" font-weight="800">看漲吞噬 Engulfing（<tspan fill="{COLOR_TF}">4H</tspan> 吞噬 ＝ <tspan fill="{COLOR_TF}">8H</tspan> 釘型）</text>
{h_zone(44, 762, be.py(97.2), be.py(95.4), COLOR_OB, 0.16, 0.58)}
{draw_candles(be, c_eng, width=22.0, hl={4: AMBER_TXT, 5: GREEN_TXT})}
{badge(be.bx(5), be.py(100.8) - 22, "2", "act")}
  <text x="{be.bx(5):.1f}" y="408" fill="{GREEN_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">右陽吃光左陰實體 ✓</text>

{veto_card_shell(30, 282, "× K 線未收盤搶跑", "盤中插針收盤變長陰")}
{h_zone(830, 1160, rb1.py(99.4), rb1.py(97.8), COLOR_OB, 0.14, 0.5)}
{draw_candles(rb1, rc1, width=18.0, hl={3: EMA50_RED})}
  <text x="1152" y="{rb1.py(102.6):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">未收盤搶進直接砸穿</text>

{veto_card_shell(330, 282, "× 半空中孤立形態", "左側無支撐阻力位")}
{draw_candles(rb2, rc2, width=18.0, hl={3: EMA50_RED})}
  <text x="1152" y="{rb2.py(104.2):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">無位支撐・假反轉續跌</text>
'''
    return svg_shell("CDL-01", "4H / 1H", {"judge": "判｜關鍵位收出釘型或吞噬", "act": "做｜等收盤切小圖破結構回踩", "ban": "禁｜禁未收盤搶跑與空中孤立"}, body, split=True)


# ==============================================================================
# 14. CDL-02：內含線 Inside Bar 與晨星／夜星動能反轉（工具篇 02）
# ==============================================================================
def gen_cdl_02() -> str:
    # 上景：內含線母子箱（子 K 全包在母 K 內 → 等實體破母線高點順跟）
    c_ib = build_continuous_candles(
        [96.6, 98.4, 100.6, 103.6, 102.0, 102.8, 106.0, 108.4], open0=95.6,
        overrides={
            3: (100.6, 104.2, 100.0, 103.6),  # 母線 Mother Bar
            4: (103.2, 103.5, 101.4, 102.0),  # 子 K 1 完全在母線內
            5: (102.0, 103.4, 101.6, 102.8),  # 子 K 2 壓縮蓄力
            6: (102.8, 106.6, 102.5, 106.0),  # 實體強勢破母線高點
        },
    )
    bi = auto_bounds(46, 760, 104, 336, c_ib, extra_prices=[94.8, 109.6], pad_x=24, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 下景：三 K 晨星 Morning Star（長陰 → 極小星體 → 反向長陽）
    c_ms = build_continuous_candles(
        [104.0, 102.0, 99.6, 96.4, 96.6, 101.0, 103.6, 105.8], open0=105.0,
        overrides={
            3: (99.6, 100.0, 96.0, 96.4),    # 1. 強陰線
            4: (96.2, 97.2, 95.2, 96.6),     # 2. 極小星體（猶豫煞車）
            5: (96.8, 101.4, 96.5, 101.0),   # 3. 反向強陽線（徹底反轉）
        },
    )
    bm = auto_bounds(46, 760, 384, 608, c_ms, extra_prices=[94.4, 106.8], pad_x=24, pad_top_ratio=0.06, pad_bot_ratio=0.08)

    # 右上：母子箱內部猜邊賭方向
    rc1 = build_continuous_candles([100.0, 103.6, 101.6, 102.8, 101.2, 97.6], open0=99.0,
                                   overrides={1: (100.0, 104.0, 99.6, 103.6)})
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[96.8, 104.8], pad_x=24)

    # 右下：無第 3 根確認單憑十字星抄底
    rc2 = build_continuous_candles([104.4, 101.6, 98.4, 98.6, 95.6, 93.4], open0=105.4,
                                   overrides={3: (98.4, 99.4, 97.6, 98.6)})
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[92.6, 106.2], pad_x=24)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{AMBER_TXT}">① 內含線等破母線高低</tspan> ＋ <tspan fill="{GREEN_TXT}">② 晨星／夜星三 K 反轉確認</tspan></text>

  <rect x="34" y="88" width="738" height="256" fill="#19202D" fill-opacity="0.38" stroke="#3B455B" stroke-width="1" stroke-opacity="0.45"/>
  <text x="50" y="112" fill="#E2E8F0" font-size="{FONT_L2}" font-weight="800">內含線 Inside Bar（母子箱蓄力 → 破箱順跟）</text>
{h_zone(bi.bx(3) - 12, bi.bx(5) + 14, bi.py(104.2), bi.py(100.0), COLOR_OB, 0.16, 0.65)}
{draw_candles(bi, c_ib, width=22.0, hl={3: AMBER_TXT, 6: GREEN_TXT})}
{badge(bi.bx(6), bi.py(106.6) - 20, "1", "judge")}
  <text x="{bi.bx(6) - 22:.1f}" y="{bi.py(106.6) - 14:.1f}" fill="{GREEN_TXT}" font-size="13.5" font-weight="800" text-anchor="end">實體破母線高點 ✓</text>

  <rect x="34" y="360" width="738" height="256" fill="#19202D" fill-opacity="0.38" stroke="#3B455B" stroke-width="1" stroke-opacity="0.45"/>
  <text x="50" y="384" fill="#E2E8F0" font-size="{FONT_L2}" font-weight="800">晨星 Morning Star（強陰 → 小星體 → 反向強陽）</text>
{h_zone(44, 762, bm.py(96.8), bm.py(95.0), COLOR_OB, 0.15, 0.55)}
{draw_candles(bm, c_ms, width=22.0, hl={3: RED_TXT, 4: AMBER_TXT, 5: GREEN_TXT})}
{badge(bm.bx(5), bm.py(101.4) - 22, "2", "act")}
  <text x="{bm.bx(5):.1f}" y="408" fill="{GREEN_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">第 3 根強陽完成反轉 ✓</text>

{veto_card_shell(30, 282, "× 母子箱內提前賭邊", "箱內多空未分易反掃")}
{h_zone(rb1.bx(1) - 10, rb1.bx(4) + 12, rb1.py(104.0), rb1.py(99.6), COLOR_OB, 0.15, 0.55)}
{draw_candles(rb1, rc1, width=18.0, hl={5: EMA50_RED})}
  <text x="1152" y="122" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">向下破箱秒掃多單</text>

{veto_card_shell(330, 282, "× 見十字星不等第 3 根", "僅猶豫未反轉續跌")}
{draw_candles(rb2, rc2, width=18.0, hl={3: AMBER_TXT, 4: EMA50_RED})}
  <text x="1152" y="{rb2.py(103.6):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">缺少反向強陽確認</text>
'''
    return svg_shell("CDL-02", "4H / 1H", {"judge": "判｜內含線破母線與三K晨星", "act": "做｜等破箱或第 3 根強K確認", "ban": "禁｜禁箱內賭邊與單星抄底"}, body, split=True)


# ==============================================================================
# 15. STR-01：道氏理論 HH/HL 順逆勢結構與 BOS / CHoCH（清單 05）
# ==============================================================================
def gen_str_01() -> str:
    closes = [95.6, 98.2, 100.8, 99.4, 98.2, 101.2, 104.4, 106.8, 105.0, 103.2, 106.0, 108.8, 107.0, 104.2, 101.4, 99.2]
    candles = build_continuous_candles(
        closes, open0=94.6,
        overrides={
            2: (98.2, 101.4, 97.8, 100.8),   # H1
            4: (99.4, 99.8, 97.6, 98.2),     # HL1
            7: (104.4, 107.4, 104.0, 106.8), # HH1 (BOS)
            9: (105.0, 105.4, 102.6, 103.2), # HL2 (關鍵防線)
            11: (106.0, 109.4, 105.6, 108.8),# HH2
            14: (104.2, 104.6, 100.8, 101.4),# 實體打破 HL2 → CHoCH 結構反轉
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.6, 111.0], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：未破關鍵 HL 誤把小回調當反轉
    rc1 = build_continuous_candles([97.2, 100.4, 103.6, 102.0, 101.2, 104.0, 106.8], open0=96.0)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[95.2, 107.8], pad_x=22)

    # 右下：上升 HH/HL 中途盲目摸頂做空
    rc2 = build_continuous_candles([96.4, 99.2, 101.6, 100.4, 103.2, 106.0, 108.4], open0=95.4)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[94.6, 109.4], pad_x=22)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 創高 HH ＋ 墊高 HL ＝ 多頭順勢</tspan> → <tspan fill="{RED_TXT}">② 實體破前低 HL 才轉勢</tspan></text>

  <line x1="{b.bx(2):.1f}" y1="{b.py(101.4):.1f}" x2="{b.bx(7):.1f}" y2="{b.py(101.4):.1f}" stroke="{COLOR_TF}" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="{b.bx(3.6):.1f}" y="{b.py(101.4) - 22:.1f}" fill="{COLOR_TF}" font-size="13.5" font-weight="800" text-anchor="middle">BOS 破前高</text>

  <line x1="{b.bx(9):.1f}" y1="{b.py(102.6):.1f}" x2="{b.bx(15) + 12:.1f}" y2="{b.py(102.6):.1f}" stroke="{EMA50_RED}" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="{b.bx(14) + 16:.1f}" y="{b.py(102.6) - 8:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="800">CHoCH 結構破壞</text>

{draw_candles(b, candles, width=19.5, hl={7: CYAN_BOS, 9: AMBER_TXT, 14: EMA50_RED})}
  <text x="{b.bx(4):.1f}" y="{b.py(97.6) + 18:.1f}" fill="{GREEN_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">HL1</text>
  <text x="{b.bx(7):.1f}" y="{b.py(107.4) - 8:.1f}" fill="{COLOR_TF}" font-size="13.5" font-weight="800" text-anchor="middle">HH1</text>
  <text x="{b.bx(9):.1f}" y="{b.py(102.6) + 20:.1f}" fill="{AMBER_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">關鍵 HL2</text>
  <text x="{b.bx(11):.1f}" y="{b.py(109.4) - 8:.1f}" fill="{COLOR_TF}" font-size="13.5" font-weight="800" text-anchor="middle">HH2</text>
{badge(b.bx(7), b.py(107.4) - 34, "1", "judge")}
{badge(b.bx(14), b.py(100.8) + 24, "2", "ban")}

{veto_card_shell(30, 282, "× 小回調當結構反轉", "未破關鍵 HL 仍屬多頭")}
  <line x1="830" y1="{rb1.py(96.6):.1f}" x2="1160" y2="{rb1.py(96.6):.1f}" stroke="{GREEN_OB}" stroke-width="1.4" stroke-dasharray="5,4"/>
{draw_candles(rb1, rc1, width=17.0, hl={4: AMBER_TXT})}
  <text x="1152" y="{rb1.py(97.4):.1f}" fill="{GREEN_TXT}" font-size="13.5" font-weight="700" text-anchor="end">關鍵 HL 未破續創高</text>

{veto_card_shell(330, 282, "× HH/HL 順勢盲目摸頂", "未見 CHoCH 嚴禁逆勢")}
{draw_candles(rb2, rc2, width=17.0, hl={2: EMA50_RED})}
  <text x="1152" y="{rb2.py(97.2):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">逆勢摸頂連遭拉爆</text>
'''
    return svg_shell("STR-01", "1D / 4H", {"judge": "判｜HH/HL 順勢與關鍵 HL 防線", "act": "做｜順結構操作破 HL 才轉向", "ban": "禁｜禁小回調亂反手與盲摸頂"}, body, split=True)


# ==============================================================================
# 16. MTF-01：1D → 4H → 1H 多時框由上而下共識對齊（清單 01 + 02・全寬三框）
# ==============================================================================
def gen_mtf_01() -> str:
    def col_pane(x, y, w, h, tf_code, title, tag, closes, open0, ema_p, extra_fn):
        candles = build_continuous_candles(closes, open0=open0)
        ema = calc_ema(closes, ema_p, warmup_closes=[open0 - 1.5 + i * 0.08 for i in range(16)])
        b = auto_bounds(x + 14, x + w - 14, y + 66, y + h - 22, candles, extra_prices=ema, pad_x=14, pad_top_ratio=0.10, pad_bot_ratio=0.10)
        return f'''  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#19202D" fill-opacity="0.48" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="{x + 16}" y="{y + 30}" fill="#E2E8F0" font-size="17.5" font-weight="800"><tspan fill="{COLOR_TF}">{tf_code}</tspan> {title}</text>
  <text x="{x + 16}" y="{y + 52}" fill="#94A3B8" font-size="13.5" font-weight="600">{tag}</text>
{extra_fn(b)}
{draw_ema(b, ema, opacity=0.88)}
{draw_candles(b, candles, width=16.0)}'''

    p1 = col_pane(
        26, 86, 366, 524, "1D", "日線定偏向", "看訊號日與左側空間・不數浪",
        [96.0, 97.6, 99.4, 98.6, 100.8, 103.0, 102.2, 104.8, 107.2, 109.4], 95.2, 12,
        lambda b: (
            f'  <line x1="36" y1="{b.py(110.2):.1f}" x2="382" y2="{b.py(110.2):.1f}" stroke="{COLOR_MONTH}" stroke-width="1.4" stroke-dasharray="6,4"/>\n'
            f'  <text x="376" y="{b.py(110.2) - 6:.1f}" fill="{COLOR_MONTH}" font-size="13.5" font-weight="700" text-anchor="end">上方空間充裕 ✓</text>'
        ),
    )
    p2 = col_pane(
        416, 86, 366, 524, "4H", "結構濾橫盤", "確認非橫盤陷阱・方向與 1D 同向",
        [96.8, 99.0, 101.6, 103.4, 102.2, 101.0, 100.4, 102.8, 105.4, 107.8], 96.0, 12,
        lambda b: (
            h_zone(426, 772, b.py(101.2), b.py(99.8), COLOR_OB, 0.16, 0.58) + "\n" +
            f'  <text x="766" y="{b.py(99.8) + 18:.1f}" fill="{AMBER_TXT}" font-size="13.5" font-weight="700" text-anchor="end">4H 回調踩穩結構 ✓</text>'
        ),
    )
    p3 = col_pane(
        806, 86, 368, 524, "1H / 5M", "小圖找進場", "同向共振 → 輕鬆博 1:3～1:10",
        [100.8, 100.2, 99.6, 99.2, 101.0, 103.2, 102.4, 101.8, 104.6, 108.0], 101.4, 12,
        lambda b: (
            f'  <line x1="{b.bx(4):.1f}" y1="{b.py(101.2):.1f}" x2="{b.bx(9) + 10:.1f}" y2="{b.py(108.4):.1f}" stroke="{GREEN_TXT}" stroke-width="2.2" stroke-dasharray="6,4" marker-end="url(#arrG)"/>\n'
            f'  <text x="822" y="176" fill="{GREEN_TXT}" font-size="13.5" font-weight="800" text-anchor="start">三層共振順勢 ✓</text>'
        ),
    )
    body = f'''  <text x="26" y="66" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 1D 定大局偏向</tspan> → <tspan fill="{AMBER_TXT}">② 4H 過濾橫盤雜訊</tspan> → <tspan fill="{GREEN_TXT}">③ 1H/5M 順勢精準進場</tspan></text>
{p1}
{p2}
{p3}
{badge(404, 348, "1", "judge")}
{badge(794, 348, "2", "act")}
'''
    return svg_shell("MTF-01", "1D → 4H → 1H", {"judge": "判｜1D 偏向與 4H/1H 三層共識", "act": "做｜由上而下對齊濾掉橫盤", "ban": "禁｜禁單週期衝動與逆大勢重倉"}, body, split=False)


# ==============================================================================
# 17. MMX-01：MMXM 趨勢判斷模型（吸籌 → 操縱掃單 → 派發擴張・清單 03）
# ==============================================================================
def gen_mmx_01() -> str:
    # MMBM 買方模型：原盤整 → 賣方曲線下殺掃低 → 底部吸籌反轉 → 買方曲線強拉直指原高流動性
    closes = [104.2, 103.6, 104.4, 103.8, 101.6, 99.4, 97.6, 96.0, 96.6, 95.8, 98.4, 101.0, 103.4, 105.6, 107.2]
    candles = build_continuous_candles(
        closes, open0=103.8,
        overrides={
            9: (96.6, 97.0, 94.6, 95.8),     # 底部掃低操縱（智慧資金吸籌）
            10: (95.8, 99.0, 95.6, 98.4),    # 破結構反轉進入買方曲線
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.6, 108.8], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：賣方曲線急殺途中盲目接多
    rc1 = build_continuous_candles([104.2, 101.8, 99.4, 97.2, 95.0, 93.2], open0=105.0)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[92.4, 105.8], pad_x=24)

    # 右下：買方曲線抵達原高派發尾端才追高
    rc2 = build_continuous_candles([98.4, 101.2, 103.8, 106.2, 104.0, 101.4], open0=97.4)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[96.6, 107.2], pad_x=24)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{AMBER_TXT}">① 賣方曲線急跌掃低吸籌</tspan> → <tspan fill="{GREEN_TXT}">② 轉入買方曲線直攻原高流動性</tspan></text>

{h_zone(42, b.bx(3) + 14, b.py(104.8), b.py(103.2), "#64748B", 0.16, 0.55)}
  <text x="{b.bx(1.5):.1f}" y="{b.py(104.8) - 8:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">原盤整區（流動性目標）</text>
  <line x1="{b.bx(3) + 14:.1f}" y1="{b.py(104.8):.1f}" x2="764" y2="{b.py(104.8):.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4"/>

{h_zone(b.bx(7) - 10, b.bx(10) + 10, b.py(96.8), b.py(94.6), COLOR_OB, 0.18, 0.65)}
  <text x="{b.bx(8.5):.1f}" y="{b.py(94.6) + 20:.1f}" fill="{AMBER_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">底部吸籌掃低（轉折引擎）</text>

{draw_candles(b, candles, width=19.5, hl={9: AMBER_TXT, 10: GREEN_TXT, 13: CYAN_BOS})}
  <path d="M {b.bx(4):.1f} {b.py(102.6):.1f} Q {b.bx(6):.1f} {b.py(99.6):.1f} {b.bx(8):.1f} {b.py(97.2):.1f}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-dasharray="5,4" marker-end="url(#arrR)"/>
  <text x="{b.bx(3.2):.1f}" y="{b.py(97.8):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">賣方曲線</text>

  <path d="M {b.bx(10.5):.1f} {b.py(98.4):.1f} Q {b.bx(12.2):.1f} {b.py(102.0):.1f} {b.bx(14):.1f} {b.py(106.8):.1f}" fill="none" stroke="{GREEN_TXT}" stroke-width="2.2" stroke-dasharray="6,4" marker-end="url(#arrG)"/>
  <text x="{b.bx(12.5) + 18:.1f}" y="{b.py(101.0):.1f}" fill="{GREEN_TXT}" font-size="13.5" font-weight="800">買方曲線 ✓</text>

{badge(b.bx(9), b.py(97.0) - 24, "1", "judge")}
{badge(b.bx(13), b.py(105.6) - 26, "2", "act")}

{veto_card_shell(30, 282, "× 賣方曲線半路接刀", "尚未完成底部吸籌")}
{draw_candles(rb1, rc1, width=18.0, hl={2: EMA50_RED})}
  <text x="1152" y="{rb1.py(103.6):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">左側接多連遭砸穿</text>

{veto_card_shell(330, 282, "× 原高派發尾端追多", "流動性已掃完易反轉")}
  <line x1="830" y1="{rb2.py(105.4):.1f}" x2="1160" y2="{rb2.py(105.4):.1f}" stroke="{COLOR_PDH}" stroke-width="1.4" stroke-dasharray="5,4"/>
{draw_candles(rb2, rc2, width=18.0, hl={3: EMA50_RED})}
  <text x="1152" y="{rb2.py(97.8):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">掃完原高反手砸盤</text>
'''
    return svg_shell("MMX-01", "4H / 1H", {"judge": "判｜MMXM 賣方掃低轉買方曲線", "act": "做｜等底部反轉順買方直攻原高", "ban": "禁｜禁賣方接刀與原高尾端追多"}, body, split=True)


# ==============================================================================
# 18. MMX-02：V 型態極端加速鎖利與起跌原點止盈（清單 04）
# ==============================================================================
def gen_mmx_02() -> str:
    # V 型態：起跌原點急殺 → 底部無橫盤直接強動能 V 反拉回起跌原點
    closes = [107.6, 105.0, 102.2, 99.2, 96.4, 94.8, 97.6, 100.8, 104.0, 107.2, 108.0, 106.2]
    candles = build_continuous_candles(
        closes, open0=108.4,
        overrides={
            0: (108.4, 108.8, 107.0, 107.6),  # 起跌原點
            5: (96.4, 96.8, 94.2, 94.8),      # V 尖底
            6: (94.8, 98.2, 94.6, 97.6),      # 強動能直接 V 反
            9: (104.0, 107.8, 103.6, 107.2),  # 直達起跌原點（止盈鎖利）
        },
    )
    b = auto_bounds(42, 764, 100, 592, candles, extra_prices=[93.2, 109.8], pad_top_ratio=0.06, pad_bot_ratio=0.06)

    # 右上：V 反強動能中途逆勢空單被拉爆
    rc1 = build_continuous_candles([103.0, 99.6, 96.6, 99.8, 103.2, 106.4], open0=104.2)
    rb1 = auto_bounds(832, 1158, 92, 294, rc1, extra_prices=[95.8, 107.4], pad_x=24)

    # 右下：抵達起跌原點不鎖利，利潤全吐回
    rc2 = build_continuous_candles([97.4, 101.0, 104.6, 107.4, 103.6, 99.8], open0=96.4)
    rb2 = auto_bounds(832, 1158, 392, 594, rc2, extra_prices=[95.6, 108.4], pad_x=24)

    body = f'''  <text x="42" y="68" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{AMBER_TXT}">① 識別 V 型強動能釋放</tspan> → <tspan fill="{GREEN_TXT}">② 極端加速鎖利・起跌原點止盈</tspan></text>

{h_zone(42, 764, b.py(108.8), b.py(107.0), COLOR_OB, 0.16, 0.62)}
  <text x="756" y="{b.py(108.8) - 8:.1f}" fill="{AMBER_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">起跌原點（V 型態核心止盈目標 ✓）</text>

{draw_candles(b, candles, width=22.0, hl={5: CYAN_BOS, 6: GREEN_TXT, 9: AMBER_TXT})}
  <path d="M {b.bx(1):.1f} {b.py(105.6):.1f} L {b.bx(5):.1f} {b.py(94.4):.1f} L {b.bx(9):.1f} {b.py(107.0):.1f}" fill="none" stroke="{COLOR_TF}" stroke-width="2.0" stroke-dasharray="6,4"/>
{badge(b.bx(5), b.py(94.2) + 24, "1", "judge")}
  <text x="{b.bx(5) + 22:.1f}" y="{b.py(94.2) + 29:.1f}" fill="{COLOR_TF}" font-size="13.5" font-weight="800">無橫盤直接 V 反急拉</text>
{badge(b.bx(9), b.py(107.8) - 24, "2", "act")}
  <text x="{b.bx(9) - 20:.1f}" y="{b.py(107.8) - 18:.1f}" fill="{GREEN_TXT}" font-size="13.5" font-weight="800" text-anchor="end">極端加速・果斷鎖利</text>

{veto_card_shell(30, 282, "× V 反中途逆勢硬空", "強動能釋放直接碾壓")}
{draw_candles(rb1, rc1, width=18.0, hl={3: EMA50_RED})}
  <text x="1152" y="{rb1.py(97.2):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">擋火車逆空秒掃損</text>

{veto_card_shell(330, 282, "× 到起跌原點不鎖利", "急拉後反殺利潤回吐")}
{h_zone(830, 1160, rb2.py(107.8), rb2.py(106.4), COLOR_OB, 0.15, 0.55)}
{draw_candles(rb2, rc2, width=18.0, hl={4: EMA50_RED})}
  <text x="1152" y="{rb2.py(97.2):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="end">貪心不平全數吐回</text>
'''
    return svg_shell("MMX-02", "4H / 1H", {"judge": "判｜V型強動能釋放與起跌原點", "act": "做｜持倉加速即鎖利原點止盈", "ban": "禁｜禁逆V反硬空與原點不鎖利"}, body, split=True)


# ==============================================================================
# 19. ENV-01：紐約交易日（17:00→17:00 NY）三大 Killzones 與展期紅線（全寬）
# ==============================================================================
def gen_env_01() -> str:
    # 唯一主軸：紐約交易日 24H（offset 0 = 17:00 NY 換日 → offset 24 = 次日 17:00 NY）
    def ox(offset_h: float) -> float:
        return 56.0 + (offset_h / 24.0) * 1088.0

    # 流動性曲線高度限定在 y=185..432（確保與頂部標籤 y=126..152 保持 >= 33px 乾淨留白，零壓線！）
    pts_data = [
        (0.0, 424), (1.0, 430), (2.0, 408),   # 17:00-19:00 NY 展期低量
        (3.0, 355), (4.5, 340), (6.0, 348),   # 19:00-23:00 NY 亞盤 KZ
        (7.0, 352), (8.0, 265), (9.5, 222), (11.0, 208), (12.0, 232),  # 01:00-05:00 NY 倫敦 KZ
        (14.0, 270), (15.5, 225), (16.5, 186), (17.5, 194), (18.0, 212),  # 09:30-11:00 NY 美指 KZ
        (20.0, 290), (22.0, 355), (24.0, 424),
    ]
    pts = " ".join(f"{ox(h):.1f},{v:.1f}" for h, v in pts_data)
    area_pts = f"{ox(0):.1f},440.0 " + pts + f" {ox(24):.1f},440.0"

    # 刻度：(offset_from_17NY, NY_label)
    tick_specs = [
        (0.0, "17:00"), (2.0, "19:00"), (6.0, "23:00"),
        (8.0, "01:00"), (12.0, "05:00"), (16.5, "09:30"),
        (18.0, "11:00"), (24.0, "17:00"),
    ]
    ticks = "\n".join(
        f'  <line x1="{ox(off):.1f}" y1="440" x2="{ox(off):.1f}" y2="448" stroke="#64748B" stroke-width="1.2"/>\n'
        f'  <text x="{ox(off):.1f}" y="466" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">{lbl}</text>'
        for off, lbl in tick_specs
    )

    body = f'''  <text x="26" y="66" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{COLOR_TF}">① 鎖定紐約基準三大 Killzones（NY 時區）</tspan> ｜ <tspan fill="{RED_TXT}">② 避開 17:00–19:00 NY 換日展期</tspan></text>

  <rect x="26" y="88" width="1148" height="398" fill="#19202D" fill-opacity="0.42" stroke="#3B455B" stroke-width="1" stroke-opacity="0.45"/>

  <rect x="{ox(0):.1f}" y="106" width="{ox(2) - ox(0):.1f}" height="334" fill="{EMA50_RED}" fill-opacity="0.14" stroke="{EMA50_RED}" stroke-width="1.1" stroke-opacity="0.45"/>
  <text x="{ox(1):.1f}" y="128" fill="{RED_TXT}" font-size="13.5" font-weight="800" text-anchor="middle">換日展期</text>
  <text x="{ox(1):.1f}" y="148" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">點差暴寬</text>

  <rect x="{ox(2):.1f}" y="106" width="{ox(6) - ox(2):.1f}" height="334" fill="{COLOR_ASIA}" fill-opacity="0.10" stroke="{COLOR_ASIA}" stroke-width="1.0" stroke-opacity="0.38"/>
  <text x="{ox(4):.1f}" y="128" fill="{COLOR_ASIA}" font-size="14.5" font-weight="800" text-anchor="middle">亞洲盤 KZ（19–23）</text>
  <text x="{ox(4):.1f}" y="148" fill="#94A3B8" font-size="13.5" font-weight="600" text-anchor="middle">定 ASH / ASL 區間</text>

  <rect x="{ox(8):.1f}" y="106" width="{ox(12) - ox(8):.1f}" height="334" fill="{GREEN_OB}" fill-opacity="0.13" stroke="{GREEN_OB}" stroke-width="1.1" stroke-opacity="0.45"/>
  <text x="{ox(10):.1f}" y="128" fill="{GREEN_TXT}" font-size="14.5" font-weight="800" text-anchor="middle">倫敦盤 KZ（01–05）</text>
  <text x="{ox(10):.1f}" y="148" fill="#94A3B8" font-size="13.5" font-weight="600" text-anchor="middle">外匯放量・掃亞盤</text>

  <rect x="{ox(16.5):.1f}" y="106" width="{ox(18) - ox(16.5):.1f}" height="334" fill="{PURPLE_PIVOT}" fill-opacity="0.16" stroke="{PURPLE_PIVOT}" stroke-width="1.2" stroke-opacity="0.55"/>
  <text x="{ox(17.25):.1f}" y="128" fill="{PURPLE_PIVOT}" font-size="14.5" font-weight="800" text-anchor="middle">美指 KZ</text>
  <text x="{ox(17.25):.1f}" y="148" fill="{PURPLE_PIVOT}" font-size="13.5" font-weight="700" text-anchor="middle">09:30–11:00</text>

  <polygon points="{area_pts}" fill="{COLOR_TF}" fill-opacity="0.10"/>
  <polyline points="{pts}" fill="none" stroke="{COLOR_TF}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="56" y1="440" x2="1144" y2="440" stroke="#64748B" stroke-width="1.4"/>
{ticks}
  <text x="1158" y="482" fill="{COLOR_TF}" font-size="13.5" font-weight="700" text-anchor="end">▲ 全軸統一：紐約交易日時間（America/New_York・17:00 換日）</text>

  <rect x="26" y="502" width="370" height="106" rx="6" fill="#19202D" fill-opacity="0.55" stroke="{COLOR_ASIA}" stroke-width="1" stroke-opacity="0.42"/>
  <text x="44" y="530" fill="{COLOR_ASIA}" font-size="15.5" font-weight="800">AS 亞洲盤｜19:00–23:00 NY</text>
  <text x="44" y="556" fill="#CBD5E1" font-size="13.5" font-weight="600">台北換算：夏令 07:00–11:00 ／ 冬令 08:00–12:00</text>
  <text x="44" y="582" fill="#94A3B8" font-size="13.5" font-weight="600">標記 ASH / ASL 流動性區間，少追突破</text>

  <rect x="414" y="502" width="372" height="106" rx="6" fill="#19202D" fill-opacity="0.55" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.45"/>
  <text x="432" y="530" fill="{GREEN_TXT}" font-size="15.5" font-weight="800">GB 倫敦盤｜01:00–05:00 NY</text>
  <text x="432" y="556" fill="#CBD5E1" font-size="13.5" font-weight="600">台北換算：夏令 13:00–17:00 ／ 冬令 14:00–18:00</text>
  <text x="432" y="582" fill="#94A3B8" font-size="13.5" font-weight="600">外匯主力放量起點，優先觀察掃亞盤假突破</text>

  <rect x="804" y="502" width="370" height="106" rx="6" fill="#19202D" fill-opacity="0.55" stroke="{PURPLE_PIVOT}" stroke-width="1" stroke-opacity="0.48"/>
  <text x="822" y="530" fill="{PURPLE_PIVOT}" font-size="15.5" font-weight="800">US 美指盤｜09:30–11:00 NY</text>
  <text x="822" y="556" fill="#CBD5E1" font-size="13.5" font-weight="600">台北換算：夏令 21:30–23:00 ／ 冬令 22:30–00:00</text>
  <text x="822" y="582" fill="#94A3B8" font-size="13.5" font-weight="600">US100/US30 必等 09:30 NY 開盤・禁扛 17:00 展期</text>
'''
    return svg_shell("ENV-01", "NY 基準時區", {"judge": "判｜全軸統一 NY 三大 Killzones", "act": "做｜順亞/倫/美 NY 窗口出擊", "ban": "禁｜禁美指搶跑與 17:00 NY 展期"}, body, split=False)


# ==============================================================================
# 20. RSK-01：期望值與 R 倍數爆發數學（新手村 3.1 ＋ v5 Day 4・全寬雙區）
# ==============================================================================
def gen_rsk_01() -> str:
    # 左框：R 倍數階梯對比（常規 -1R 累積 20R vs 1:1 主動砍半 -0.5R 躍升 70R）
    # x: 70..540 (0..100 筆), y: 540..150 (0R..80R)
    def lx(n: float) -> float: return 74.0 + (n / 100.0) * 468.0
    def ly(r: float) -> float: return 536.0 - (r / 80.0) * 370.0

    pts_norm = " ".join(f"{lx(n):.1f},{ly(r):.1f}" for n, r in [(0, 0), (20, 4), (40, 8), (60, 11), (80, 16), (100, 20)])
    pts_half = " ".join(f"{lx(n):.1f},{ly(r):.1f}" for n, r in [(0, 0), (20, 12), (40, 25), (60, 40), (80, 56), (100, 70)])

    # 右框：新手期望落差曲線（線性幻想 vs 現實指數複利：前期慢磨 → 破千圖爆發）
    def rx(t: float) -> float: return 662.0 + (t / 6.0) * 474.0
    def ry(v: float) -> float: return 536.0 - (v / 100.0) * 370.0

    pts_dream = f"{rx(0):.1f},{ry(0):.1f} {rx(6):.1f},{ry(88):.1f}"
    pts_real = " ".join(f"{rx(t):.1f},{ry(v):.1f}" for t, v in [(0, 0), (1, 4), (2, 10), (3, 20), (4, 38), (5, 65), (6, 96)])

    body = f'''  <text x="26" y="66" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{GREEN_TXT}">① 1:3R 正期望值 ＋ 1:1 砍半至 -0.5R（20R → 70R）</tspan> ｜ <tspan fill="{AMBER_TXT}">② 拒絕高估短期・低估長期</tspan></text>

  <rect x="26" y="88" width="562" height="522" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="48" y="120" fill="#E2E8F0" font-size="17.5" font-weight="800">R 倍數爆發引擎（勝率 50%～60% × 目標 ≥ 3R）</text>
  <line x1="74" y1="536" x2="546" y2="536" stroke="#64748B" stroke-width="1.4"/>
  <line x1="74" y1="160" x2="74" y2="536" stroke="#64748B" stroke-width="1.4"/>
  <polyline points="{pts_norm}" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="542" y="{ly(20) - 10:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="end">硬扛滿損 -1R：約 +20R</text>
  <polyline points="{pts_half}" fill="none" stroke="{GREEN_TXT}" stroke-width="3.0" stroke-linecap="round"/>
  <circle cx="{lx(100):.1f}" cy="{ly(70):.1f}" r="5.5" fill="{GREEN_TXT}"/>
  <text x="542" y="{ly(70) - 12:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800" text-anchor="end">主動砍半 -0.5R：躍升 +70R ✓</text>
  <text x="310" y="564" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">大數樣本（100 筆嚴格執行交易）</text>
  <text x="48" y="592" fill="{COLOR_TF}" font-size="13.5" font-weight="700">核心公式：期望值 EV ＝（勝率 × 平均獲利 R）－（敗率 × 平均虧損 R）＞ 0</text>
{badge(562, 114, "1", "act")}

  <rect x="612" y="88" width="562" height="522" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="634" y="120" fill="#E2E8F0" font-size="17.5" font-weight="800">期望落差陷阱（6 年磨礪・1,000 張圖的指數爆發）</text>
  <line x1="662" y1="536" x2="1138" y2="536" stroke="#64748B" stroke-width="1.4"/>
  <line x1="662" y1="160" x2="662" y2="536" stroke="#64748B" stroke-width="1.4"/>
  <polyline points="{pts_dream}" fill="none" stroke="{RED_TXT}" stroke-width="2.0" stroke-dasharray="6,4" stroke-opacity="0.8"/>
  <text x="860" y="{ry(56):.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="700" text-anchor="middle">新手幻想：短期線性暴富</text>
  <polyline points="{pts_real}" fill="none" stroke="{AMBER_TXT}" stroke-width="3.0" stroke-linecap="round"/>
  <circle cx="{rx(6):.1f}" cy="{ry(96):.1f}" r="5.5" fill="{AMBER_TXT}"/>
  <text x="1132" y="{ry(96) + 22:.1f}" fill="{AMBER_TXT}" font-size="14" font-weight="800" text-anchor="end">真實成長：指數爆發 ✓</text>
  <text x="{rx(2):.1f}" y="{ry(10) - 16:.1f}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">失望低谷（多數人在此放棄）</text>
  <text x="900" y="564" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">時間複利與實戰圖庫累積（0 → 1,000+ 張覆盤）</text>
  <text x="634" y="592" fill="{AMBER_TXT}" font-size="13.5" font-weight="700">紀律：不看單筆輸贏，只用百筆 R 倍數與盈利因子 PF 驗收系統</text>
{badge(1148, 114, "2", "judge")}
'''
    return svg_shell("RSK-01", "系統數學", {"judge": "判｜正期望值EV與非線性成長", "act": "做｜拿滿3R並主動砍半至-0.5R", "ban": "禁｜禁看單筆輸贏與過早平倉"}, body, split=False)


# ==============================================================================
# 21. RSK-02：單筆風險鎖死 0.3%–1% 與連虧防守底線（新手村 1.7 ＋ v5 Day 4・全寬雙區）
# ==============================================================================
def gen_rsk_02() -> str:
    # 左框：連虧 10 單資金存活曲線（1% 風控剩 90.4% vs 10% 重倉剩 34.9% 瀕死）
    def lx(k: float) -> float: return 74.0 + (k / 10.0) * 468.0
    def ly(eq: float) -> float: return 536.0 - (eq / 100.0) * 366.0

    eq_1 = [100 * (0.99 ** k) for k in range(11)]
    eq_10 = [100 * (0.90 ** k) for k in range(11)]
    pts_safe = " ".join(f"{lx(k):.1f},{ly(v):.1f}" for k, v in enumerate(eq_1))
    pts_dead = " ".join(f"{lx(k):.1f},{ly(v):.1f}" for k, v in enumerate(eq_10))

    body = f'''  <text x="26" y="66" fill="#E2E8F0" font-size="{FONT_L1}" font-weight="800"><tspan fill="{GREEN_TXT}">① 單筆風險鎖死 0.3%～1%（活著才有複利）</tspan> ｜ <tspan fill="{AMBER_TXT}">② 用利潤墊拉風險・連虧即降倉</tspan></text>

  <rect x="26" y="88" width="562" height="522" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="48" y="120" fill="#E2E8F0" font-size="17.5" font-weight="800">極端連虧 10 單壓力測試（剩餘本金對比）</text>
  <line x1="74" y1="536" x2="546" y2="536" stroke="#64748B" stroke-width="1.4"/>
  <line x1="74" y1="164" x2="74" y2="536" stroke="#64748B" stroke-width="1.4"/>
  <polyline points="{pts_safe}" fill="none" stroke="{GREEN_TXT}" stroke-width="3.0" stroke-linecap="round"/>
  <circle cx="{lx(10):.1f}" cy="{ly(eq_1[-1]):.1f}" r="5.5" fill="{GREEN_TXT}"/>
  <text x="542" y="{ly(eq_1[-1]) - 14:.1f}" fill="{GREEN_TXT}" font-size="14.5" font-weight="800" text-anchor="end">單筆 1%：連虧 10 單仍剩 90.4% ✓</text>

  <polyline points="{pts_dead}" fill="none" stroke="{EMA50_RED}" stroke-width="2.8" stroke-dasharray="6,4"/>
  <circle cx="{lx(10):.1f}" cy="{ly(eq_10[-1]):.1f}" r="5.5" fill="{EMA50_RED}"/>
  <text x="542" y="{ly(eq_10[-1]) - 14:.1f}" fill="{RED_TXT}" font-size="14.5" font-weight="800" text-anchor="end">重倉 10%：剩 34.9%（需翻倍回本）</text>
  <text x="310" y="564" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">連續止損次數（0 → 10 連虧極端測試）</text>
  <text x="48" y="592" fill="{COLOR_TF}" font-size="13.5" font-weight="700">底線：只用虧得起的閒置資金・槓桿 1:30～1:100 足矣（1:500 壓至 0.3%）</text>
{badge(562, 114, "1", "act")}

  <rect x="612" y="88" width="562" height="522" fill="#19202D" fill-opacity="0.45" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="634" y="120" fill="#E2E8F0" font-size="17.5" font-weight="800">倉位攻守三階紀律（安全帽風控引擎）</text>

  <rect x="638" y="148" width="510" height="122" rx="8" fill="#10B981" fill-opacity="0.10" stroke="{GREEN_OB}" stroke-width="1.1" stroke-opacity="0.48"/>
  <text x="658" y="180" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">階段 A｜常態開倉：固定 0.5%～1.0% 風險</text>
  <text x="658" y="210" fill="#CBD5E1" font-size="14" font-weight="600">每筆依止損距離反推手數（嚴禁固定下相同手數）</text>
  <text x="658" y="238" fill="#94A3B8" font-size="13.5" font-weight="600">達不到 1:3 盈虧比空間直接跳過，不為開單而開單</text>

  <rect x="638" y="294" width="510" height="122" rx="8" fill="#F59E0B" fill-opacity="0.10" stroke="{COLOR_OB}" stroke-width="1.1" stroke-opacity="0.48"/>
  <text x="658" y="326" fill="{AMBER_TXT}" font-size="{FONT_L2}" font-weight="800">階段 B｜主動防守：走壞即 -0.5R 砍半／連虧降倉</text>
  <text x="658" y="356" fill="#CBD5E1" font-size="14" font-weight="600">形態失效不等掃滿 -1R，主動減半風險鎖定小虧</text>
  <text x="658" y="384" fill="#94A3B8" font-size="13.5" font-weight="600">連虧達標自動風險減半，絕不報復性加倍攤平</text>

  <rect x="638" y="440" width="510" height="122" rx="8" fill="#38BDF8" fill-opacity="0.10" stroke="{COLOR_TF}" stroke-width="1.1" stroke-opacity="0.48"/>
  <text x="658" y="472" fill="{COLOR_TF}" font-size="{FONT_L2}" font-weight="800">階段 C｜利潤墊進攻：用已賺利潤適度放大倉位</text>
  <text x="658" y="502" fill="#CBD5E1" font-size="14" font-weight="600">本金始終安全隔離，僅在累積充裕利潤墊後適度提檔</text>
  <text x="658" y="530" fill="#94A3B8" font-size="13.5" font-weight="600">回撤觸及保護線立即退回常態 1% 風險</text>
{badge(1148, 114, "2", "judge")}
'''
    return svg_shell("RSK-02", "風控紀律", {"judge": "判｜單筆0.3%–1%與利潤墊攻守", "act": "做｜依止損算手數・連虧即降倉", "ban": "禁｜禁重倉滿槓桿與借錢報復"}, body, split=False)


GENERATORS = [
    ("CDL-01_cdl_pin_engulf.svg", gen_cdl_01),
    ("CDL-02_cdl_ib_star.svg", gen_cdl_02),
    ("TL-01_tl_body.svg", gen_tl_01),
    ("TL-02_tl_3rd.svg", gen_tl_02),
    ("SNR-01_snr_2plus2.svg", gen_snr_01),
    ("SNR-02_snr_second_test.svg", gen_snr_02),
    ("SNR-03_snr_buffer.svg", gen_snr_03),
    ("SNR-04_snr_break.svg", gen_snr_04),
    ("SD-01_sd_origin.svg", gen_sd_01),
    ("SD-02_sd_fresh.svg", gen_sd_02),
    ("WV-01_wv_start.svg", gen_wv_01),
    ("WV-02_wv_env.svg", gen_wv_02),
    ("STR-01_str_dow_bos.svg", gen_str_01),
    ("MTF-01_mtf_align.svg", gen_mtf_01),
    ("MMX-01_mmxm_cycle.svg", gen_mmx_01),
    ("MMX-02_mmx_v_pattern.svg", gen_mmx_02),
    ("ENV-01_env_session_assets.svg", gen_env_01),
    ("SYS-01_sys_ui.svg", gen_sys_01),
    ("RSK-01_rsk_ev_r_multiple.svg", gen_rsk_01),
    ("RSK-02_rsk_position_guard.svg", gen_rsk_02),
    ("SYS-02_sys_bridge.svg", gen_sys_02),
]


def _est_text_w(s: str, fs: float) -> float:
    return sum(fs * 0.96 if ord(ch) > 127 else (fs * 0.35 if ch == " " else fs * 0.58) for ch in s)


def assert_no_text_overlap(svg: str, fname: str) -> None:
    """強制數學碰撞檢核：任何標籤文字不得壓到 K 棒實體或影線（含 2.5px 呼吸邊距）。"""
    root = ET.fromstring(svg)
    obstacles = []
    for el in root.iter():
        tag = el.tag.split("}")[-1]
        if tag == "rect" and (el.attrib.get("fill") or "").upper() in {BULL_FILL.upper(), BEAR_FILL.upper()}:
            x, y = float(el.attrib["x"]), float(el.attrib["y"])
            w, h = float(el.attrib["width"]), float(el.attrib["height"])
            obstacles.append((x, y, x + w, y + h))
        elif tag == "line" and (el.attrib.get("stroke") or "").upper() in {BULL_WICK.upper(), BEAR_WICK.upper()}:
            x1, y1 = float(el.attrib["x1"]), float(el.attrib["y1"])
            x2, y2 = float(el.attrib["x2"]), float(el.attrib["y2"])
            if abs(x1 - x2) < 1.0:
                obstacles.append((min(x1, x2) - 1.0, min(y1, y2), max(x1, x2) + 1.0, max(y1, y2)))

    pad = 2.5
    for el in root.iter():
        if el.tag.split("}")[-1] != "text":
            continue
        txt = "".join(el.itertext()).strip()
        if not txt or txt in {"1", "2", "3", "4"}:
            continue
        x, y = float(el.attrib.get("x", 0)), float(el.attrib.get("y", 0))
        fs = float(el.attrib.get("font-size", "14").replace("px", ""))
        anc = el.attrib.get("text-anchor", "start")
        tw = _est_text_w(txt, fs)
        tx0, tx1 = (x - tw / 2, x + tw / 2) if anc == "middle" else ((x - tw, x) if anc == "end" else (x, x + tw))
        tb = (tx0, y - fs * 0.85, tx1, y + fs * 0.2)
        for ob in obstacles:
            if not (tb[2] + pad < ob[0] or tb[0] - pad > ob[2] or tb[3] + pad < ob[1] or tb[1] - pad > ob[3]):
                raise AssertionError(f"[{fname}] 文字壓圖: '{txt}' at ({x:.1f},{y:.1f},{anc}) hits {ob}")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for fname, fn in GENERATORS:
        svg = fn()
        # 嚴格 XML ＋ 文字防壓圖碰撞檢核
        assert_no_text_overlap(svg, fname)
        (OUT_DIR / fname).write_text(svg, encoding="utf-8")
        print(f"[OK] {fname} ({len(svg)} bytes)")
    print(f"All {len(GENERATORS)} base manual v2 SVGs generated cleanly (0 text overlaps).")


if __name__ == "__main__":
    main()
