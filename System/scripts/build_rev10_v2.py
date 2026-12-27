#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 & REV-14 雙全寬終極定版（數據驅動 ＋ 強制幾何斷言 ＋ 明度 20 文件屬性）
================================================================================
1. REV-10_rev_tl_entry.svg（100% 全寬）：
   - 100% 對齊 29 課 13:32–15:52 與主人手繪三區結構：
     (1) 淡藍亞盤箱（ASH / ASL）
     (2) ① 黃圈假突破區：跌破 ASL 下方震盪掃低並築底部完整 OB（上方同步淡線示意鏡像：衝破 ASH 做空）
     (3) 強動能收回 ASL 上方 → 進入「後續圖形加分區（頭肩／旗形／三角／W 底，勝率大增）」
         → 路徑 A（不深回亦可直接破位跟進）
         → 路徑 B（② 最理想：直回底部未測 OB 掛 Limit，精算 ≥ 3.0R）
2. REV-14_rev_tl_pattern.svg（100% 全寬）：
   - v5 Day 2 14:48–16:16 ＋ 29 課 18:04–18:59 同一脈絡二次升級：
     5M 舊形態（頭肩／雙頂底／海龜湯／三角）順 5M EMA50 破頸線後，
     改等回調至「上方完整陽線 OB」或者（OR）「頸線 5M EMA50」再進場（SL 嚴格在右肩 OB 外側）。
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    EMA50_RED, GREEN_OB, GREEN_TXT, PURPLE_PIVOT, RED_TXT,
    ChartBounds,
)

VAULT = Path(r"C:\Trading Vault")
DIAG_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"
OUT_REV10 = DIAG_DIR / "REV-10_rev_tl_entry.svg"
OUT_REV14 = DIAG_DIR / "REV-14_rev_tl_pattern.svg"


def draw_candles_list(b: ChartBounds, candles, width=20.0, hl=None, wick_hl=None) -> str:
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
        sw = "2.2" if i in hl else "1.35"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="2.0"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{bh:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def build_rev10() -> str:
    """REV-10 全寬：亞盤箱 → ① 外側假突破區（ASL 下方＋ASH 上方鏡像）→ 收回進入「後續圖形加分區」→ 破位跟進或 ② 最理想直回底部 OB。"""
    b = ChartBounds(x0=48.0, x1=1148.0, y0=90.0, y1=596.0, p_min=86.0, p_max=121.0, n_bars=19, pad_x=22.0)
    asia_high = 113.0
    asia_low = 104.2
    # 14 根實盤節奏 K 棒（精準呈現：亞盤 → 下破 ASL 震盪掃低＋底部 OB → 強動能收回 ASL 上方 → 後續圖形盤整區 → 回調底部 OB 進場）
    candles = [
        (107.2, 110.4, 105.6, 109.6),  # 0: 亞盤
        (109.6, 111.8, 108.0, 108.6),  # 1: 亞盤
        (108.6, 113.0, 107.8, 112.0),  # 2: ASH = 113.0
        (112.0, 112.4, 104.2, 105.4),  # 3: ASL = 104.2
        (105.4, 105.8, 97.6, 98.4),    # 4: 倫敦盤跌破 ASL（進入 ① 外側假突破區）
        (98.4, 100.4, 95.6, 99.6),     # 5: 下方震盪反彈（BOS 前高 = 100.4）
        (99.6, 100.0, 94.8, 95.6),     # 6: 再測低點
        (95.6, 96.4, 91.6, 92.8),      # 7: 底部極低完整陰線 [91.6, 96.4] -> 未測 OB 100% 完整包覆
        (92.8, 107.6, 92.4, 106.8),    # 8: 強動能大陽線破結構並一口氣收回 ASL 上方！
        (106.8, 108.4, 105.4, 106.0),  # 9: 後續圖形區（ASL 上方盤整 1）
        (106.0, 108.0, 105.2, 107.4),  # 10: 後續圖形區（ASL 上方盤整 2：旗形/三角/W底）
        (107.4, 107.8, 101.8, 102.4),  # 11: 若走最理想路徑：開始回調跌回 ASL 下方
        (102.4, 102.8, 97.4, 98.2),    # 12: 回調逼近底部未測 OB
        (98.2, 98.6, 94.4, 95.6),      # 13: ② Limit 精準回踩底部未測 OB 進場（綠框高亮）
    ]
    ema50 = [108.0, 108.6, 109.0, 108.2, 104.8, 101.8, 99.8, 98.2, 98.8, 99.4, 99.8, 99.4, 98.2, 96.8]

    ob_top, ob_bot = candles[7][1], candles[7][2]  # [91.6, 96.4] 100% 完整包覆 Bar 7
    entry_p = 95.2
    sl_p = 89.8
    tp_p = entry_p + 3.0 * (entry_p - sl_p)        # 111.4 (精算 3.0R)

    # 強制幾何數學斷言
    assert candles[4][3] < asia_low and candles[7][2] < asia_low   # 確有跌破 ASL 進入外側假突破區
    assert candles[8][3] > asia_low                                 # 強動能確有收回 ASL 上方
    assert candles[9][2] > asia_low and candles[10][2] > asia_low   # 後續圖形確實發生於 ASL 上方
    assert ob_top == candles[7][1] and ob_bot == candles[7][2]
    assert ob_bot <= entry_p <= ob_top
    assert sl_p < candles[7][2]
    assert (tp_p - entry_p) / (entry_p - sl_p) >= 3.0

    x0, x3, x4, x7, x8, x9, x10, x13 = (
        b.bx(0), b.bx(3), b.bx(4), b.bx(7), b.bx(8), b.bx(9), b.bx(10), b.bx(13)
    )
    y_ah, y_al = b.py(asia_high), b.py(asia_low)
    y_ob_t, y_ob_b = b.py(ob_top), b.py(ob_bot)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))

    titles = {
        "judge": "判｜亞盤外側假突破收回 → 後續圖形勝率加分",
        "act": "做｜後續圖形可破位跟進・最理想直回底部 OB",
        "ban": "禁｜僅為勝率加分項勿硬等・未破結構不盲追",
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
    <marker id="arrP" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#C084FC"/>
    </marker>
    <marker id="arrPk" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <polygon points="0,1 6,3.5 0,6" fill="#F472B6"/>
    </marker>
  </defs>

  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-10</text>
  <text x="1176" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">29 課 13:32–15:52｜亞盤假突破（對後續圖形勝率加分）</text>

  <!-- 主圖極簡外框 -->
  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="76" fill="#E2E8F0" font-size="17.5" font-weight="800">亞盤外側假突破收回（①）→ 亞盤內側「後續圖形」勝率大增・最理想直回底部 OB（②）</text>

  <!-- 淡藍亞盤箱 -->
  <rect x="{x0 - 14:.1f}" y="{y_ah:.1f}" width="{x3 - x0 + 28:.1f}" height="{y_al - y_ah:.1f}"
        fill="#3B82F6" fill-opacity="0.09" stroke="#60A5FA" stroke-width="1.1" stroke-dasharray="5,3" stroke-opacity="0.58"/>
  <text x="{x0 - 10:.1f}" y="{y_ah - 10:.1f}" fill="#93C5FD" font-size="12.5" font-weight="800">亞盤區間 (Asia)</text>
  <text x="{x3 + 10:.1f}" y="{y_ah - 10:.1f}" fill="#F472B6" font-size="12" font-weight="800" text-anchor="end">ASH</text>
  <text x="{x3 + 10:.1f}" y="{y_al + 18:.1f}" fill="#C084FC" font-size="12" font-weight="800" text-anchor="end">ASL</text>

  <!-- ASH 上方鏡像示意（100% 忠於 29 課 13:53 Allen 紅筆：貼 ASH 築形 → 尖頂衝破 ASH 假突破圈 → 直接砸破頸線） -->
  <line x1="{x0 - 14:.1f}" y1="{y_ah:.1f}" x2="{x7 + 18:.1f}" y2="{y_ah:.1f}" stroke="#F472B6" stroke-width="1.2" stroke-dasharray="5,4" stroke-opacity="0.58"/>
  <rect x="{x4 - 16:.1f}" y="{b.py(118.8):.1f}" width="{x7 - x4 + 34:.1f}" height="{y_ah - b.py(118.8):.1f}" rx="10"
        fill="#F472B6" fill-opacity="0.045" stroke="#F472B6" stroke-width="1.1" stroke-dasharray="5,4" stroke-opacity="0.48"/>
  <polyline points="{x4 - 6:.1f},{b.py(110.2):.1f} {x4 + 24:.1f},{b.py(112.8):.1f} {x4 + 48:.1f},{b.py(111.0):.1f} {x4 + 74:.1f},{b.py(112.9):.1f} {x4 + 94:.1f},{b.py(111.6):.1f} {x4 + 124:.1f},{b.py(117.6):.1f} {x8 - 10:.1f},{b.py(108.8):.1f}"
            fill="none" stroke="#F472B6" stroke-width="1.7" stroke-dasharray="4,3" stroke-opacity="0.78" marker-end="url(#arrPk)"/>
  <circle cx="{x4 + 124:.1f}" cy="{b.py(117.6):.1f}" r="9" fill="#F472B6" fill-opacity="0.16" stroke="#F472B6" stroke-width="1.4"/>
  <line x1="{x4 + 16:.1f}" y1="{b.py(110.8):.1f}" x2="{x8 + 4:.1f}" y2="{b.py(110.8):.1f}" stroke="#F472B6" stroke-width="1.0" stroke-dasharray="3,3" stroke-opacity="0.45"/>
  <text x="{(x4 + x7)/2:.1f}" y="{b.py(119.3):.1f}" fill="#F472B6" font-size="11.5" font-weight="700" text-anchor="middle" opacity="0.9">鏡像做空：貼 ASH 築形 → 衝破 ASH 假突破（圈）→ 砸破頸線</text>

  <!-- ① 下方亞盤外側假突破區（對應主人黃圈：趨勢向下跌破 ASL 掃低築底） -->
  <rect x="{x4 - 18:.1f}" y="{y_al + 6:.1f}" width="{x7 - x4 + 36:.1f}" height="{b.py(90.6) - (y_al + 6):.1f}" rx="12"
        fill="#F59E0B" fill-opacity="0.04" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.72"/>
  <text x="{x4 - 14:.1f}" y="{b.py(88.6):.1f}" fill="#FBBF24" font-size="12.5" font-weight="800">★ ① 亞盤外側假突破區（跌破 ASL 掃低築底）</text>

  <!-- ASL 亞盤低位紫虛線 -->
  <line x1="{x0 - 14:.1f}" y1="{y_al:.1f}" x2="{x10 + 46:.1f}" y2="{y_al:.1f}" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.88"/>

  <!-- ★ 後續圖形加分區（對應主人黑圈：收回 ASL 後在亞盤內側發生的後續圖形） -->
  <rect x="{x9 - 22:.1f}" y="{b.py(110.2):.1f}" width="{x10 - x9 + 46:.1f}" height="{b.py(104.6) - b.py(110.2):.1f}" rx="10"
        fill="#38BDF8" fill-opacity="0.08" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5,3" stroke-opacity="0.78"/>
  <text x="{(x9 + x10)/2:.1f}" y="{b.py(110.8):.1f}" fill="#7DD3FC" font-size="12.5" font-weight="800" text-anchor="middle">後續發生圖形（勝率大增）</text>
  <text x="{(x9 + x10)/2:.1f}" y="{b.py(112.4):.1f}" fill="#94A3B8" font-size="11" font-weight="600" text-anchor="middle">頭肩 / 雙底 / W 底 / 三角 / 旗形</text>

  <!-- 路徑 A：不深回時於後續圖形直接破位跟進 -->
  <path d="M {x10 + 18:.1f},{b.py(107.8):.1f} Q {x10 + 54:.1f},{b.py(111.0):.1f} {x13 - 26:.1f},{b.py(113.8):.1f}"
        fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4,3" stroke-opacity="0.75" marker-end="url(#arrG)"/>
  <text x="{x10 + 42:.1f}" y="{b.py(114.6):.1f}" fill="#7DD3FC" font-size="11.5" font-weight="700">不深回：可破位跟進</text>

  <!-- 路徑 B：最理想直回底部未測 OB 的紫虛線弧 -->
  <path d="M {x10 + 16:.1f},{b.py(105.0):.1f} Q {x13 - 28:.1f},{b.py(102.0):.1f} {x13 - 14:.1f},{b.py(98.8):.1f}"
        fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="5,3" stroke-opacity="0.82" marker-end="url(#arrP)"/>

  <!-- 底部琥珀金未測 OB（100% 完整包覆 Bar 7 高低） -->
  <rect x="{x7 - 12:.1f}" y="{y_ob_t:.1f}" width="{x13 + 16 - (x7 - 12):.1f}" height="{y_ob_b - y_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.82"/>
  <text x="{(x7 + x13)/2 + 12:.1f}" y="{y_ob_b - 7:.1f}" fill="#FBBF24" font-size="12" font-weight="800" text-anchor="middle">最理想：直回底部未測 OB（可切 3M）</text>

  <!-- 1:3R TP / SL 精算盒 -->
  <rect x="{x13:.1f}" y="{y_tp:.1f}" width="{1148 - x13:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x13:.1f}" y="{y_e:.1f}" width="{1148 - x13:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x13 + 12:.1f}" y="{y_tp + 22:.1f}" fill="{GREEN_TXT}" font-size="14.5" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>
  <line x1="{x13 - 14:.1f}" y1="{y_e:.1f}" x2="1148" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{x7 - 16:.1f}" y1="{y_sl:.1f}" x2="1148" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1138" y="{y_sl - 9:.1f}" fill="{RED_TXT}" font-size="12.5" font-weight="800" text-anchor="end">SL = 1.0R（結構外 + 點差）</text>

  <!-- 預期起飛虛線箭頭 -->
  <path d="M {x13 + 16:.1f},{y_e - 18:.1f} Q {x13 + 96:.1f},{b.py(104.2):.1f} 1110,{y_tp + 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" stroke-opacity="0.86" marker-end="url(#arrG)"/>

{draw_candles_list(b, candles, width=18.5, hl={8: PURPLE_PIVOT, 13: GREEN_TXT}, wick_hl={8: PURPLE_PIVOT})}
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{x0 - 14:.1f}" y="{y_al + 20:.1f}" fill="#F23645" font-size="12" font-weight="800">5M EMA50</text>

  <!-- 進場三角與標籤 -->
  <polygon points="{x13:.1f},{y_e + 2:.1f} {x13 - 6:.1f},{y_e + 12:.1f} {x13 + 6:.1f},{y_e + 12:.1f}" fill="#34D399"/>
  <text x="{x13 + 12:.1f}" y="{y_e + 16:.1f}" fill="#34D399" font-size="12.5" font-weight="800">Limit 加分進場</text>

  <!-- 步驟球 1（放於假突破區左上明確指向黃圈區） / 2（放於 OB 進場棒上方） -->
  <circle cx="{x4 - 18:.1f}" cy="{y_al + 6:.1f}" r="13" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{x4 - 18:.1f}" y="{y_al + 11:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">1</text>

  <circle cx="{x13:.1f}" cy="{b.py(98.6) - 24:.1f}" r="13" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{x13:.1f}" y="{b.py(98.6) - 19:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">2</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


def build_rev14() -> str:
    """REV-14 全寬：5M 圖表形態二次升級（v5 Day2 15:40 ＋ 29 課 18:20 → 破頸線後回調 OB 或 EMA50；SL 嚴格在右肩 OB 外側）。"""
    b = ChartBounds(x0=48.0, x1=1148.0, y0=88.0, y1=598.0, p_min=81.0, p_max=119.5, n_bars=17, pad_x=24.0)
    neck = 104.2
    candles = [
        (101.6, 106.8, 101.2, 106.2),  # 0: 左肩起漲
        (106.2, 111.2, 105.8, 110.2),  # 1: 左肩頂
        (110.2, 110.6, 104.4, 105.2),  # 2: 回落頸線
        (105.2, 113.6, 104.8, 112.8),  # 3: 衝高入頭
        (112.8, 116.2, 110.8, 111.4),  # 4: 頭部（自然上影反轉陰線，絕非避雷針）
        (111.4, 111.8, 104.6, 107.6),  # 5: 砸回頸線後反彈
        (107.6, 110.6, 107.2, 109.8),  # 6: 右肩最後一根完整陽線 [107.2, 110.6] -> 看跌 OB 100% 精準包覆！
        (109.8, 110.2, 98.4, 99.2),    # 7: ① 強動能大陰線一口氣吞噬右肩並砸破頸線 (< 104.2)
        (99.2, 100.2, 96.8, 98.0),     # 8: 延伸低點
        (98.0, 101.6, 97.6, 101.0),    # 9: 反抽 1
        (101.0, 103.6, 100.6, 102.8),  # 10: 反抽 2
        (102.8, 104.6, 101.6, 102.0),  # 11: ② 精準淺回調踩頸線 ＋ 紅 5M EMA50 受阻做空（綠框高亮）
    ]
    ema50 = [100.4, 102.2, 103.2, 103.9, 104.4, 104.6, 104.8, 104.6, 104.4, 104.2, 104.1, 104.0]

    ob_top, ob_bot = candles[6][1], candles[6][2]  # [107.2, 110.6] 100% 完整包覆右肩陽線
    entry_p = 104.0
    sl_p = 111.4       # 嚴格置於右肩 OB 頂部外側（111.4 > 110.6，絕不切入 OB！）
    tp_p = entry_p - 3.0 * (sl_p - entry_p)        # 81.8 (精算 3.0R 空單)

    # 強制幾何數學斷言
    assert candles[4][1] > candles[1][1] and candles[4][1] > candles[6][1]
    assert candles[6][3] > candles[6][0]           # 右肩 OB 必為完整陽線
    assert ob_top == candles[6][1] and ob_bot == candles[6][2]
    assert sl_p > ob_top                           # SL 必在右肩 OB 外側（絕不切穿 OB）
    assert candles[7][3] < neck
    assert ob_bot > neck + 2.8
    assert abs(ema50[11] - entry_p) < 0.25
    assert (entry_p - tp_p) / (sl_p - entry_p) >= 3.0

    x1, x2, x4, x6, x7, x11 = b.bx(1), b.bx(2), b.bx(4), b.bx(6), b.bx(7), b.bx(11)
    y_neck = b.py(neck)
    y_ob_t, y_ob_b = b.py(ob_top), b.py(ob_bot)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))

    titles = {
        "judge": "判｜5M 舊形態順 EMA50 破頸線",
        "act": "做｜改等回調 OB「或」5M EMA50 再入場",
        "ban": "禁｜破頸線不盲追・勿硬拉窄止損湊 1:3R",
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

  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-14</text>
  <text x="1176" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">v5 Day 2 15:40 ＋ 29 課 18:20｜5M 舊形態二次升級</text>

  <!-- 主圖極簡外框 -->
  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="76" fill="#E2E8F0" font-size="17.5" font-weight="800">5M 頭肩／雙頂底／海龜湯破頸線 → 改等回調「上方完整 OB」或「頸線 5M EMA50」</text>

  <!-- 左肩 / 頭 / 右肩 -->
  <text x="{x1:.1f}" y="{b.py(111.2) - 12:.1f}" fill="#94A3B8" font-size="12.5" font-weight="700" text-anchor="middle">左肩</text>
  <text x="{x4:.1f}" y="{b.py(116.2) - 12:.1f}" fill="#E2E8F0" font-size="13" font-weight="800" text-anchor="middle">頭</text>
  <text x="{x6:.1f}" y="{b.py(110.6) - 12:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="middle">右肩</text>

  <!-- 空單 1:3R TP / SL 精算盒（先畫盒再疊 OB，視覺乾淨） -->
  <rect x="{x11:.1f}" y="{y_sl:.1f}" width="{1148 - x11:.1f}" height="{y_e - y_sl:.1f}" fill="url(#slGradUp)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.38"/>
  <rect x="{x11:.1f}" y="{y_e:.1f}" width="{1148 - x11:.1f}" height="{y_tp - y_e:.1f}" fill="url(#tpGradDown)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <line x1="{x6 - 14:.1f}" y1="{y_sl:.1f}" x2="1148" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1138" y="{y_sl - 9:.1f}" fill="{RED_TXT}" font-size="12.5" font-weight="800" text-anchor="end">SL = 1.0R（右肩形態外側・勿硬拉窄）</text>
  <text x="{x11 + 14:.1f}" y="{y_tp - 10:.1f}" fill="{GREEN_TXT}" font-size="14.5" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>

  <!-- 上方右肩完整陽線 OB（選項 A，嚴格位於 SL 下方） -->
  <rect x="{x6 - 12:.1f}" y="{y_ob_t:.1f}" width="{1148 - (x6 - 12):.1f}" height="{y_ob_b - y_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.82"/>
  <text x="1138" y="{(y_ob_t + y_ob_b)/2 + 5:.1f}" fill="#FBBF24" font-size="13" font-weight="800" text-anchor="end">選項 A：深回調上方完整 OB（可切 3M）</text>

  <!-- 頸線水平虛線 -->
  <line x1="{x2 - 22:.1f}" y1="{y_neck:.1f}" x2="1148" y2="{y_neck:.1f}" stroke="#E2E8F0" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.78"/>
  <text x="{x2 - 28:.1f}" y="{y_neck + 4:.1f}" fill="#94A3B8" font-size="12.5" font-weight="700" text-anchor="end">頸線</text>

  <!-- 選項 A 深回調 OR 虛線示意 -->
  <path d="M {b.bx(9):.1f},{b.py(101.6) - 8:.1f} Q {b.bx(9) + 28:.1f},{b.py(105.8):.1f} {b.bx(10) + 18:.1f},{y_ob_b + 4:.1f}"
        fill="none" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="4,3" stroke-opacity="0.78" marker-end="url(#arrA)"/>
  <text x="{b.bx(9) + 16:.1f}" y="{b.py(106.2):.1f}" fill="#FBBF24" font-size="12" font-weight="800" text-anchor="end">或（OR）</text>

  <!-- 空單預期下殺虛線箭頭（不畫實心未來 K 棒、不畫假 BE 線） -->
  <path d="M {x11 + 18:.1f},{y_e + 22:.1f} Q {x11 + 108:.1f},{b.py(95.0):.1f} 1106,{y_tp - 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" stroke-opacity="0.86" marker-end="url(#arrG)"/>

{draw_candles_list(b, candles, width=20.0, hl={11: GREEN_TXT})}
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{b.bx(0) - 12:.1f}" y="{b.py(ema50[0]) + 22:.1f}" fill="#F23645" font-size="12.5" font-weight="800">5M EMA50</text>

  <!-- 選項 B 標籤與進場倒三角 -->
  <polygon points="{x11:.1f},{y_e - 2:.1f} {x11 - 6:.1f},{y_e - 12:.1f} {x11 + 6:.1f},{y_e - 12:.1f}" fill="#34D399"/>
  <text x="{x11 + 14:.1f}" y="{y_e + 18:.1f}" fill="#34D399" font-size="13" font-weight="800">選項 B：淺回調頸線 ＋ 5M EMA50 入場</text>

  <!-- 步驟球 1 / 2 -->
  <circle cx="{x7:.1f}" cy="{b.py(98.4) + 26:.1f}" r="13" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{x7:.1f}" y="{b.py(98.4) + 31:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">1</text>
  <text x="{x7:.1f}" y="{b.py(98.4) + 52:.1f}" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">順 5M EMA50 破頸線</text>

  <circle cx="{x11:.1f}" cy="{b.py(104.6) - 28:.1f}" r="13" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{x11:.1f}" y="{b.py(104.6) - 23:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">2</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


if __name__ == "__main__":
    s10 = build_rev10()
    OUT_REV10.write_text(s10, encoding="utf-8")
    print(f"[PASS assertions] Built {OUT_REV10.name} ({len(s10)} B)")

    s14 = build_rev14()
    OUT_REV14.write_text(s14, encoding="utf-8")
    print(f"[PASS assertions] Built {OUT_REV14.name} ({len(s14)} B)")
