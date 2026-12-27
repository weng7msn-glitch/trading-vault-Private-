#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 & REV-14 全介面黃金標準定版（真數據引擎 v2 ＋ 四階字級憲法 20/16/14.5/13.5px ＋ 數色 1:1 同步）
========================================================================================================
- 嚴格遵守《策略圖說_SVG製圖守則》第五節：
  1. 字級憲法：L1=20px / L2=16px / L3=14.5px / L4=13.5px（硬下限 13.5px）
  2. 圖文數色 1:1 同步：圖上僅用 ①（藍＝判）與 ②（綠＝做），過渡／加分用 ★（紫星）
  3. 底部三欄標題 ≤ 16 字，杜絕單字孤行折行
  4. 所有均線均由 calc_ema 真實遞推算出，明度 20 (#333333) 文件屬性
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    EMA50_RED, FONT_L1, FONT_L2, FONT_L3, FONT_L4,
    GREEN_OB, GREEN_TXT, PURPLE_PIVOT, RED_TXT,
    ChartBounds, build_continuous_candles, calc_ema,
)

VAULT = Path(r"C:\Trading Vault")
DIAG_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"
OUT_REV10 = DIAG_DIR / "REV-10_rev_tl_entry.svg"
OUT_REV14 = DIAG_DIR / "REV-14_rev_tl_pattern.svg"


def draw_candles_list(b: ChartBounds, candles, width=14.0, wick_w=1.6, hl=None, wick_hl=None) -> str:
    hl = hl or {}
    wick_hl = wick_hl or {}
    out = []
    for i, (o, h, l, c) in enumerate(candles):
        cx = b.bx(i)
        yh, yl, yo, yc = b.py(h), b.py(l), b.py(o), b.py(c)
        top_y = min(yo, yc)
        bh = max(2.0, abs(yc - yo))
        is_bull = c >= o
        fill = BULL_FILL if is_bull else BEAR_FILL
        stroke = hl.get(i, BULL_STROKE if is_bull else BEAR_STROKE)
        wick = wick_hl.get(i, BULL_WICK if is_bull else BEAR_WICK)
        sw = "2.1" if i in hl else "1.2"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="{wick_w}"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{bh:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def build_rev10() -> str:
    """REV-10 全寬：31 根連續 5M K 棒 ＋ 真實遞推 5M EMA50 ＋ 黃金四階字級 ＋ ①→★→② 數色同步。"""
    b = ChartBounds(x0=46.0, x1=1148.0, y0=94.0, y1=592.0, p_min=86.8, p_max=117.6, n_bars=40, pad_x=20.0)

    closes = [
        # 0-8: 亞盤區間 (Asia) [ASL=104.2]
        108.4, 109.6, 107.6, 110.2, 111.4, 109.8, 111.8, 108.8, 105.4,
        # 9-16: 倫敦盤跌破 ASL 掃低築底（Bar 16 完整陰線 OB）
        102.2, 100.4, 98.8, 99.8, 97.6, 98.4, 96.6, 93.4,
        # 17-21: 強動能連續推升收回 ASL 上方
        96.4, 99.6, 103.2, 106.4, 108.0,
        # 22-25: 收回 ASL 上方整理（質量大幅加分）
        106.8, 107.8, 106.4, 107.4,
        # 26-30: 最理想慢回調至底部未測 OB
        104.6, 102.2, 100.0, 97.8, 95.6,
    ]
    overrides = {
        6: (109.8, 112.4, 109.2, 111.8),
        8: (108.8, 109.2, 104.2, 105.4),
        16: (96.6, 96.8, 92.2, 93.4),
        30: (97.8, 98.2, 94.6, 95.6),
    }
    candles = build_continuous_candles(closes, open0=107.0, overrides=overrides)
    warmup = [106.4 + 0.05 * i for i in range(50)]
    ema50 = calc_ema([c[3] for c in candles], period=50, warmup_closes=warmup)

    asia_high = max(c[1] for c in candles[0:9])
    asia_low = min(c[2] for c in candles[0:9])
    ob_top, ob_bot = candles[16][1], candles[16][2]
    entry_p = 95.2
    sl_p = 90.2
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 110.2 (3.0R)

    assert asia_high > asia_low + 6.0 and abs(asia_low - 104.2) < 1e-6
    assert candles[9][3] < asia_low and candles[16][2] < asia_low
    assert candles[20][3] > asia_low and candles[21][3] > asia_low
    assert all(candles[i][2] > asia_low for i in range(22, 26))
    assert ob_top == candles[16][1] and ob_bot == candles[16][2]
    assert ob_bot <= entry_p <= ob_top and sl_p < candles[16][2]
    assert (tp_p - entry_p) / (entry_p - sl_p) >= 3.0

    x0, x8, x16, x23, x25, x30 = b.bx(0), b.bx(8), b.bx(16), b.bx(23), b.bx(25), b.bx(30)
    y_ah, y_al = b.py(asia_high), b.py(asia_low)
    y_ob_t, y_ob_b = b.py(ob_top), b.py(ob_bot)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))

    titles = {
        "judge": "判｜破亞盤假突破收回（加分）",
        "act": "做｜最理想直回未測 OB 掛單",
        "ban": "禁｜加分勿硬等・未破結構不追",
    }
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")

    svg = f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" data-v2-titles='{t_attr}' viewBox="0 0 1200 640"
     font-family="'Microsoft JhengHei','PingFang TC','Noto Sans TC',sans-serif"
     xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
     xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
     xmlns="http://www.w3.org/2000/svg">
  <sodipodi:namedview pagecolor="#333333" inkscape:deskcolor="#333333" inkscape:pageopacity="0.0" bordercolor="#000000" borderopacity="0.25" inkscape:pagecheckerboard="0" />
  <defs>
    <linearGradient id="obGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.28"/>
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
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
    <marker id="arrC" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <polygon points="0,1 6,3.5 0,6" fill="#38BDF8"/>
    </marker>
    <marker id="arrP" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#C084FC"/>
    </marker>
  </defs>

  <text x="20" y="29" font-size="{FONT_L4}" font-weight="700" font-family="ui-monospace,monospace"><tspan fill="#64748B" opacity="0.82">REV-10</tspan><tspan fill="#475569"> · </tspan><tspan fill="#38BDF8" font-weight="800">5M</tspan></text>
  <text x="1176" y="29" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">29 課 13:32–15:52｜做空＝衝破 ASH 鏡像同理</text>

  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="79" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 跌破 ASL 掃低</tspan><tspan fill="#475569">  →  </tspan><tspan fill="#C4B5FD">★ 強勢收回</tspan><tspan fill="#475569">  →  </tspan><tspan fill="#34D399">② 直回未測 OB</tspan></text>

  <!-- 區塊 1：淡藍亞盤箱 -->
  <rect x="{x0 - 12:.1f}" y="{y_ah:.1f}" width="{x8 - x0 + 24:.1f}" height="{y_al - y_ah:.1f}"
        fill="#3B82F6" fill-opacity="0.09" stroke="#60A5FA" stroke-width="1.1" stroke-dasharray="5,3" stroke-opacity="0.58"/>
  <text x="{x0 - 8:.1f}" y="{y_ah - 10:.1f}" fill="#93C5FD" font-size="{FONT_L3}" font-weight="800">亞盤區間 (Asia)</text>
  <text x="{x8 + 8:.1f}" y="{y_ah - 10:.1f}" fill="#93C5FD" font-size="{FONT_L3}" font-weight="800" text-anchor="end">ASH</text>
  <text x="{x8 + 8:.1f}" y="{y_al + 20:.1f}" fill="#60A5FA" font-size="{FONT_L3}" font-weight="800" text-anchor="end">ASL</text>

  <!-- ASL 亞盤低點冰藍虛線（對齊單一色彩標準 COLOR_ASIA #60A5FA，不與月 Pivot 紫撞色） -->
  <line x1="{x0 - 12:.1f}" y1="{y_al:.1f}" x2="{x25 + 42:.1f}" y2="{y_al:.1f}" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.88"/>

  <!-- 區塊 2：底部琥珀金未測 OB -->
  <rect x="{x16 - 9:.1f}" y="{y_ob_t:.1f}" width="{x30 + 12 - (x16 - 9):.1f}" height="{y_ob_b - y_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.82"/>
  <text x="{(x16 + x30)/2:.1f}" y="{y_ob_b - 8:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">底部未測 OB（可切 3M）</text>

  <!-- 區塊 3：右側 1:3R 精算盒 -->
  <rect x="{x30:.1f}" y="{y_tp:.1f}" width="{1148 - x30:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x30:.1f}" y="{y_e:.1f}" width="{1148 - x30:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x30 + 14:.1f}" y="{y_tp + 26:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>
  <line x1="{x30 - 12:.1f}" y1="{y_e:.1f}" x2="1148" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{x16 - 14:.1f}" y1="{y_sl:.1f}" x2="1148" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1138" y="{y_sl - 10:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">SL = 1.0R（結構外 + 點差）</text>

  <!-- 分流路徑：次佳破位跟進 / 最理想回調 OB -->
  <path d="M {x25 + 14:.1f},{b.py(108.0):.1f} Q {x25 + 48:.1f},{b.py(111.0):.1f} {x30 - 16:.1f},{b.py(113.0):.1f}"
        fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4,3" stroke-opacity="0.82" marker-end="url(#arrC)"/>
  <text x="{x25 + 34:.1f}" y="{b.py(113.9):.1f}" fill="#7DD3FC" font-size="{FONT_L3}" font-weight="700">次佳（不深回）：破位跟進</text>

  <path d="M {x25 + 14:.1f},{b.py(105.6):.1f} Q {x30 - 30:.1f},{b.py(102.6):.1f} {x30 - 12:.1f},{b.py(98.8):.1f}"
        fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="5,3" stroke-opacity="0.82" marker-end="url(#arrP)"/>

  <!-- 預期起飛虛線箭頭 -->
  <path d="M {x30 + 16:.1f},{y_e - 18:.1f} Q {x30 + 96:.1f},{b.py(103.6):.1f} 1112,{y_tp + 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" stroke-opacity="0.86" marker-end="url(#arrG)"/>

{draw_candles_list(b, candles, width=13.5, wick_w=1.6, hl={20: PURPLE_PIVOT, 30: GREEN_TXT}, wick_hl={20: PURPLE_PIVOT})}
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{x0 - 10:.1f}" y="{y_al + 22:.1f}" font-size="{FONT_L3}" font-weight="800"><tspan fill="#38BDF8">5M</tspan><tspan fill="#F23645"> EMA50</tspan></text>

  <!-- 進場三角與標籤 -->
  <polygon points="{x30:.1f},{y_e + 2:.1f} {x30 - 6:.1f},{y_e + 12:.1f} {x30 + 6:.1f},{y_e + 12:.1f}" fill="#34D399"/>
  <text x="{x30 + 14:.1f}" y="{y_e + 18:.1f}" fill="#34D399" font-size="{FONT_L2}" font-weight="800">Limit 加分進場</text>

  <!-- ① 藍球（對應底部 1 判）：跌破 ASL 掃低假突破 -->
  <circle cx="{x16 - 58:.1f}" cy="{b.py(91.5):.1f}" r="14.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{x16 - 58:.1f}" y="{b.py(91.5) + 5.5:.1f}" fill="#FFFFFF" font-size="{FONT_L2}" font-weight="900" text-anchor="middle">1</text>
  <text x="{x16 - 58:.1f}" y="{b.py(88.7):.1f}" fill="#93C5FD" font-size="{FONT_L2}" font-weight="800" text-anchor="middle">跌破 ASL 假突破掃低</text>

  <!-- ★ 紫星焦點（收回加分過渡，不搶 ② 編號） -->
  <text x="{x23 - 10:.1f}" y="{b.py(112.0):.1f}" fill="#C4B5FD" font-size="{FONT_L2}" font-weight="800" text-anchor="middle">★ 收回 ASL・質量大幅加分</text>
  <text x="{x23 - 10:.1f}" y="{b.py(110.3):.1f}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="middle">後續形態勝率拉高（非必要條件）</text>

  <!-- ② 綠球（對應底部 2 做）：最理想直回底部未測 OB 掛 Limit -->
  <circle cx="{x30:.1f}" cy="{b.py(98.2) - 26:.1f}" r="14.5" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{x30:.1f}" y="{b.py(98.2) - 20.5:.1f}" fill="#FFFFFF" font-size="{FONT_L2}" font-weight="900" text-anchor="middle">2</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


def build_rev14() -> str:
    """REV-14 全寬：25 根細膩真實 5M 頭肩頂多浪波段 ＋ 真算 5M EMA50 ＋ 右肩完整陽線 OB 或頸線 EMA50。"""
    neck = 104.2
    closes = [
        102.2, 104.8, 108.0, 110.4, 108.6, 105.2,        # 0-5: 左肩多浪至頸線 (104.2)
        107.6, 111.2, 114.6, 112.0, 108.4, 105.4,        # 6-11: 頭部真實反轉回頸線
        107.4, 109.8,                                     # 12-13: 右肩，Bar 13 為砸破前最後一根完整陽線 OB [107.2, 110.6]
        104.8, 100.6, 98.4, 97.6,                         # 14-17: ① 強動能連陰砸破頸線 (< 104.2)
        99.2, 98.4, 100.4, 101.6, 101.0, 102.8, 102.2,   # 18-24: 細膩陰陽反抽，Bar 24 精準踩頸線 ＋ 5M EMA50 受阻做空！
    ]
    overrides = {
        3: (108.0, 111.2, 107.6, 110.4),   # 左肩頂
        8: (111.2, 116.2, 110.8, 114.6),   # 頭部高點
        13: (107.4, 110.6, 107.2, 109.8),  # 右肩最後一根完整陽線 OB [107.2, 110.6]
        15: (104.8, 105.2, 100.0, 100.6),  # ① 強動能砸破頸線
        24: (102.8, 104.6, 101.6, 102.2),  # ② 精準淺回調踩頸線 ＋ 5M EMA50 入場
    }
    candles = build_continuous_candles(closes, open0=101.2, overrides=overrides)
    warmup = [102.2 + 0.04 * i for i in range(50)]
    ema50 = calc_ema([c[3] for c in candles], period=50, warmup_closes=warmup)

    ob_top, ob_bot = candles[13][1], candles[13][2]
    entry_p = 104.0
    sl_p = 111.4
    tp_p = entry_p - 3.0 * (sl_p - entry_p)  # 81.8 (3.0R)

    assert candles[8][1] > candles[3][1] and candles[8][1] > candles[13][1]
    assert candles[13][3] > candles[13][0]
    assert ob_top == candles[13][1] and ob_bot == candles[13][2]
    assert sl_p > ob_top
    assert candles[15][3] < neck and ob_bot > neck + 2.8
    assert (entry_p - tp_p) / (sl_p - entry_p) >= 3.0

    b = ChartBounds(x0=48.0, x1=1148.0, y0=94.0, y1=592.0, p_min=81.0, p_max=119.0, n_bars=32, pad_x=20.0)
    x3, x5, x8, x13, x15, x24 = b.bx(3), b.bx(5), b.bx(8), b.bx(13), b.bx(15), b.bx(24)
    y_neck = b.py(neck)
    y_ob_t, y_ob_b = b.py(ob_top), b.py(ob_bot)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))

    titles = {
        "judge": "判｜5M 舊形態順均線破頸線",
        "act": "做｜等回調 OB 或 EMA50 進場",
        "ban": "禁｜破頸線不追・勿拉窄止損",
    }
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")

    svg = f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" data-v2-titles='{t_attr}' viewBox="0 0 1200 640"
     font-family="'Microsoft JhengHei','PingFang TC','Noto Sans TC',sans-serif"
     xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
     xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
     xmlns="http://www.w3.org/2000/svg">
  <sodipodi:namedview pagecolor="#333333" inkscape:deskcolor="#333333" inkscape:pageopacity="0.0" bordercolor="#000000" borderopacity="0.25" inkscape:pagecheckerboard="0" />
  <defs>
    <linearGradient id="obGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="tpGradDown" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="slGradUp" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#F23645" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#F23645" stop-opacity="0.05"/>
    </linearGradient>
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
    <marker id="arrA" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#FBBF24"/>
    </marker>
  </defs>

  <text x="20" y="29" font-size="{FONT_L4}" font-weight="700" font-family="ui-monospace,monospace"><tspan fill="#64748B" opacity="0.82">REV-14</tspan><tspan fill="#475569" dx="4">·</tspan><tspan fill="#38BDF8" font-weight="800" dx="4">5M</tspan></text>
  <text x="1176" y="29" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">v5 Day 2 15:40 ＋ 29 課 18:20｜5M 舊形態二次升級</text>

  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="79" font-size="17" font-weight="800"><tspan fill="#93C5FD">①</tspan><tspan fill="#38BDF8" dx="4">5M</tspan><tspan fill="#93C5FD" dx="4">舊形態破頸線</tspan><tspan fill="#475569" dx="6">→</tspan><tspan fill="#34D399" dx="6">② 回調上方 OB 或頸線 EMA50</tspan></text>

  <text x="{x3:.1f}" y="{b.py(111.2) - 12:.1f}" fill="#94A3B8" font-size="{FONT_L3}" font-weight="700" text-anchor="middle">左肩</text>
  <text x="{x8:.1f}" y="{b.py(116.2) - 12:.1f}" fill="#E2E8F0" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">頭</text>
  <text x="{x13:.1f}" y="{b.py(110.6) - 12:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">右肩</text>

  <rect x="{x24:.1f}" y="{y_sl:.1f}" width="{1148 - x24:.1f}" height="{y_e - y_sl:.1f}" fill="url(#slGradUp)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.38"/>
  <rect x="{x24:.1f}" y="{y_e:.1f}" width="{1148 - x24:.1f}" height="{y_tp - y_e:.1f}" fill="url(#tpGradDown)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <line x1="{x13 - 12:.1f}" y1="{y_sl:.1f}" x2="1148" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1138" y="{y_sl - 10:.1f}" fill="{RED_TXT}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">SL = 1.0R（右肩形態外側・勿拉窄）</text>
  <text x="{x24 + 14:.1f}" y="{y_tp - 12:.1f}" fill="{GREEN_TXT}" font-size="{FONT_L2}" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>

  <rect x="{x13 - 10:.1f}" y="{y_ob_t:.1f}" width="{1148 - (x13 - 10):.1f}" height="{y_ob_b - y_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.82"/>
  <text x="1138" y="{(y_ob_t + y_ob_b)/2 + 5:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">選項 A：深回調上方完整 OB（可切 3M）</text>

  <line x1="{x5 - 22:.1f}" y1="{y_neck:.1f}" x2="1148" y2="{y_neck:.1f}" stroke="#E2E8F0" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.78"/>
  <text x="{x5 - 28:.1f}" y="{y_neck + 5:.1f}" fill="#94A3B8" font-size="{FONT_L3}" font-weight="700" text-anchor="end">頸線</text>

  <path d="M {b.bx(20):.1f},{b.py(101.6) - 8:.1f} Q {b.bx(20) + 28:.1f},{b.py(105.8):.1f} {b.bx(22) + 14:.1f},{y_ob_b + 4:.1f}"
        fill="none" stroke="#FBBF24" stroke-width="1.6" stroke-dasharray="4,3" stroke-opacity="0.78" marker-end="url(#arrA)"/>
  <text x="{b.bx(20) + 14:.1f}" y="{b.py(106.2):.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">或（OR）</text>

  <path d="M {x24 + 16:.1f},{y_e + 22:.1f} Q {x24 + 92:.1f},{b.py(95.0):.1f} 1110,{y_tp - 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" stroke-opacity="0.86" marker-end="url(#arrG)"/>

{draw_candles_list(b, candles, width=13.5, wick_w=1.6, hl={15: "#38BDF8", 24: GREEN_TXT})}
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{b.bx(0) - 10:.1f}" y="{b.py(ema50[0]) + 42:.1f}" font-size="{FONT_L3}" font-weight="800"><tspan fill="#38BDF8">5M</tspan><tspan fill="#F23645" dx="4">EMA50</tspan></text>

  <polygon points="{x24:.1f},{y_e - 2:.1f} {x24 - 6:.1f},{y_e - 12:.1f} {x24 + 6:.1f},{y_e - 12:.1f}" fill="#34D399"/>
  <text x="{x24 + 14:.1f}" y="{y_e + 22:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">選項 B：淺回調頸線 ＋ 5M EMA50</text>

  <circle cx="{x15:.1f}" cy="{b.py(97.6) + 28:.1f}" r="14.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{x15:.1f}" y="{b.py(97.6) + 33.5:.1f}" fill="#FFFFFF" font-size="{FONT_L2}" font-weight="900" text-anchor="middle">1</text>
  <text x="{x15:.1f}" y="{b.py(97.6) + 56:.1f}" font-size="{FONT_L3}" font-weight="700" text-anchor="middle"><tspan fill="#93C5FD">順</tspan><tspan fill="#38BDF8" dx="3">5M</tspan><tspan fill="#F23645" dx="3">EMA50</tspan><tspan fill="#93C5FD" dx="3">破頸線</tspan></text>

  <circle cx="{x24:.1f}" cy="{b.py(104.6) - 30:.1f}" r="14.5" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{x24:.1f}" y="{b.py(104.6) - 24.5:.1f}" fill="#FFFFFF" font-size="{FONT_L2}" font-weight="900" text-anchor="middle">2</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


if __name__ == "__main__":
    s10 = build_rev10()
    OUT_REV10.write_text(s10, encoding="utf-8")
    print(f"[PASS golden-scale assertions] Built {OUT_REV10.name} ({len(s10)} B)")

    s14 = build_rev14()
    OUT_REV14.write_text(s14, encoding="utf-8")
    print(f"[PASS golden-scale assertions] Built {OUT_REV14.name} ({len(s14)} B)")
