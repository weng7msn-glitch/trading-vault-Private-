#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 & REV-14 雙全寬終極定版（數據驅動 ＋ 強制幾何斷言 ＋ 明度 20 文件屬性）
================================================================================
1. REV-10_rev_tl_entry.svg（100% 全寬）：
   - 100% 對齊 29 課 13:32–15:52 與 Allen 紅筆實盤截圖：
     倫敦盤先「向下跌破」亞盤低點（ASL）築底，再強動能「向上收回 ASL 上方」完成對 ASL 的假突破；
     此舉對後續所有圖形勝率大幅加分（若不深回亦可於 ASL 上方破位跟進），
     而「最理想狀態」為假突破收回後直接回調至底部未測 OB（可切 3M）掛 Limit 進場。
2. REV-14_rev_tl_pattern.svg（100% 全寬）：
   - v5 Day 2 14:48–16:16 ＋ 29 課 18:04–18:59 同一脈絡二次升級：
     5M 舊形態（頭肩／雙頂底／海龜湯／三角）順 5M EMA50 破頸線後，
     改等回調至「上方完整陽線 OB」或者（OR）「頸線 5M EMA50」再進場（SL 嚴格在形態外側 > 右肩 OB 頂）。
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
    """REV-10 全寬：完全忠於 Allen 實盤截圖（向下跌破 ASL → 強動能向上收回 ASL 完成假突破 → 最理想直回底部 OB）。"""
    b = ChartBounds(x0=48.0, x1=1148.0, y0=88.0, y1=598.0, p_min=86.0, p_max=119.5, n_bars=18, pad_x=24.0)
    asia_high = 113.4
    asia_low = 104.2
    # 13 根實盤節奏 K 棒（精準對應 Allen 紅筆實盤：跌破 ASL → 底部築底 OB → 強動能向上收回 ASL 上方完成假突破 → 最理想直回底部 OB）
    candles = [
        (107.4, 110.6, 105.6, 109.8),  # 0: 亞盤
        (109.8, 112.2, 108.2, 108.8),  # 1: 亞盤
        (108.8, 113.4, 108.0, 112.4),  # 2: ASH = 113.4
        (112.4, 112.8, 104.2, 105.6),  # 3: ASL = 104.2
        (105.6, 106.0, 98.0, 98.8),    # 4: 倫敦盤向下跌破 ASL（開始掃低）
        (98.8, 100.2, 95.4, 96.8),     # 5: 底部結構前高 = 100.2
        (96.8, 97.0, 91.6, 92.8),      # 6: 底部極低完整陰線 [91.6, 97.0] -> 未測 OB 100% 完整包覆
        (92.8, 101.8, 92.4, 101.2),    # 7: 強動能陽線破底部結構 BOS (> 100.2)
        (101.2, 107.6, 100.8, 106.8),  # 8: ★ 強動能向上收回 ASL 上方（完成對 ASL 假突破確認！紫框高亮）
        (106.8, 107.2, 102.4, 103.0),  # 9: 回調啟動
        (103.0, 103.4, 99.4, 100.0),   # 10: 慢回調向底部 OB
        (100.0, 100.4, 96.8, 97.4),    # 11: 逼近底部未測 OB
        (97.4, 97.8, 94.4, 95.8),      # 12: ② Limit 精準回踩底部未測 OB 進場（綠框高亮）
    ]
    ema50 = [108.2, 108.8, 109.2, 108.4, 105.2, 101.8, 99.4, 98.4, 98.6, 98.7, 98.2, 97.5, 96.6]

    bos_p = candles[5][1]                        # 100.2
    ob_top, ob_bot = candles[6][1], candles[6][2]  # [91.6, 97.0] 100% 完整包覆 Bar 6
    entry_p = 95.4
    sl_p = 89.8
    tp_p = entry_p + 3.0 * (entry_p - sl_p)      # 112.2 (精算 3.0R)

    # 強制幾何數學斷言
    assert candles[4][3] < asia_low and candles[6][2] < asia_low   # 倫敦盤確有向下跌破 ASL
    assert candles[8][3] > asia_low                                 # 強動能確有向上收回 ASL 上方完成假突破
    assert ob_top == candles[6][1] and ob_bot == candles[6][2]
    assert candles[7][3] > bos_p
    assert ob_bot <= entry_p <= ob_top
    assert sl_p < candles[6][2]
    assert (tp_p - entry_p) / (entry_p - sl_p) >= 3.0

    x0, x3, x4, x5, x6, x7, x8, x9, x12 = (
        b.bx(0), b.bx(3), b.bx(4), b.bx(5), b.bx(6), b.bx(7), b.bx(8), b.bx(9), b.bx(12)
    )
    y_ah, y_al = b.py(asia_high), b.py(asia_low)
    y_bos = b.py(bos_p)
    y_ob_t, y_ob_b = b.py(ob_top), b.py(ob_bot)
    y_e, y_sl, y_tp = b.py(entry_p), b.py(sl_p), b.py(tp_p)
    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))

    titles = {
        "judge": "判｜形態回調對亞盤做假突破收回（加分）",
        "act": "做｜最理想直回未測 OB 掛 Limit（可切 3M）",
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
  </defs>

  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-10</text>
  <text x="1176" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">29 課 13:32–15:52｜亞盤假突破（對後續圖形勝率加分）</text>

  <!-- 主圖極簡外框 -->
  <rect x="28" y="46" width="1144" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="76" fill="#E2E8F0" font-size="17.5" font-weight="800">形態回調跌破亞盤低點（ASL）再強勢收回 → 後續圖形勝率大增・最理想直回底部 OB</text>

  <!-- 淡藍亞盤箱 -->
  <rect x="{x0 - 16:.1f}" y="{y_ah:.1f}" width="{x3 - x0 + 32:.1f}" height="{y_al - y_ah:.1f}"
        fill="#3B82F6" fill-opacity="0.09" stroke="#60A5FA" stroke-width="1.1" stroke-dasharray="5,3" stroke-opacity="0.58"/>
  <text x="{x0 - 12:.1f}" y="{y_ah - 10:.1f}" fill="#93C5FD" font-size="12.5" font-weight="800">亞盤區間 (Asia)</text>
  <text x="{x3 + 12:.1f}" y="{y_ah - 10:.1f}" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="end">ASH</text>
  <text x="{x3 + 12:.1f}" y="{y_al + 18:.1f}" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="end">ASL</text>

  <!-- 淡綠倫敦盤背景 -->
  <rect x="{x4 - 16:.1f}" y="{y_al - 56:.1f}" width="{x12 - x4 + 34:.1f}" height="{b.py(89.0) - (y_al - 56):.1f}"
        fill="#10B981" fill-opacity="0.045" stroke="#10B981" stroke-width="0.9" stroke-opacity="0.22"/>
  <text x="{x4 - 6:.1f}" y="{y_al - 38:.1f}" fill="#34D399" font-size="12" font-weight="700" opacity="0.88">倫敦／紐約盤 (London / NY)</text>

  <!-- ASL 亞盤低位紫虛線 ＋ 底部小結構 BOS 白虛線 -->
  <line x1="{x0 - 16:.1f}" y1="{y_al:.1f}" x2="{x9 + 46:.1f}" y2="{y_al:.1f}" stroke="#C084FC" stroke-width="1.7" stroke-dasharray="6,4" stroke-opacity="0.9"/>
  <line x1="{x5 - 12:.1f}" y1="{y_bos:.1f}" x2="{x7 + 20:.1f}" y2="{y_bos:.1f}" stroke="#CBD5E1" stroke-width="1.3" stroke-dasharray="4,4" stroke-opacity="0.72"/>
  <text x="{x5 - 16:.1f}" y="{y_bos + 4:.1f}" fill="#CBD5E1" font-size="11.5" font-weight="700" text-anchor="end">BOS</text>

  <!-- ★ 向下假突破 ASL 後向上收回（V 轉收回焦點標註） -->
  <path d="M {x6 + 10:.1f},{b.py(92.0):.1f} Q {x7 + 16:.1f},{b.py(98.5):.1f} {x8 - 10:.1f},{b.py(106.8):.1f}"
        fill="none" stroke="#C084FC" stroke-width="2.0" stroke-opacity="0.72" marker-end="url(#arrP)"/>
  <text x="{x8:.1f}" y="{b.py(107.6) - 16:.1f}" fill="#C084FC" font-size="13.5" font-weight="800" text-anchor="middle">★ 跌破 ASL 後強動能收回（對亞盤假突破＝勝率加分）</text>
  <text x="{x8:.1f}" y="{b.py(107.6) - 34:.1f}" fill="#94A3B8" font-size="11.5" font-weight="600" text-anchor="middle">適用頭肩 / 雙頂底 / W 底 / 三角 / 旗形（加分項・非硬門檻；不深回亦可破位跟進）</text>
  <path d="M {x9 + 16:.1f},{b.py(103.2):.1f} Q {x12 - 22:.1f},{b.py(101.2):.1f} {x12 - 14:.1f},{b.py(98.4):.1f}"
        fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="5,3" stroke-opacity="0.82" marker-end="url(#arrP)"/>

  <!-- 底部琥珀金未測 OB（100% 完整包覆 Bar 6 高低） -->
  <rect x="{x6 - 12:.1f}" y="{y_ob_t:.1f}" width="{x12 + 16 - (x6 - 12):.1f}" height="{y_ob_b - y_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.8"/>
  <text x="{(x6 + x12)/2 + 10:.1f}" y="{y_ob_b - 8:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="middle">最理想：直回底部未測 OB（可切 3M）</text>

  <!-- 1:3R TP / SL 精算盒（自進場棒向右延伸） -->
  <rect x="{x12:.1f}" y="{y_tp:.1f}" width="{1148 - x12:.1f}" height="{y_e - y_tp:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.34"/>
  <rect x="{x12:.1f}" y="{y_e:.1f}" width="{1148 - x12:.1f}" height="{y_sl - y_e:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.4"/>
  <text x="{x12 + 12:.1f}" y="{y_tp + 22:.1f}" fill="{GREEN_TXT}" font-size="14.5" font-weight="800">TP <tspan font-family="Arial,sans-serif">&#8805;</tspan> 3.0R</text>
  <line x1="{x12 - 14:.1f}" y1="{y_e:.1f}" x2="1148" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="{x6 - 16:.1f}" y1="{y_sl:.1f}" x2="1148" y2="{y_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1138" y="{y_sl - 9:.1f}" fill="{RED_TXT}" font-size="13" font-weight="800" text-anchor="end">SL = 1.0R（結構外 + 點差）</text>

  <!-- 預期起飛虛線箭頭（不畫實心未來 K 棒） -->
  <path d="M {x12 + 18:.1f},{y_e - 18:.1f} Q {x12 + 110:.1f},{b.py(104.5):.1f} 1108,{y_tp + 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" stroke-opacity="0.86" marker-end="url(#arrG)"/>

{draw_candles_list(b, candles, width=20.0, hl={8: PURPLE_PIVOT, 12: GREEN_TXT}, wick_hl={8: PURPLE_PIVOT})}
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{x0 - 14:.1f}" y="{y_al + 20:.1f}" fill="#F23645" font-size="12.5" font-weight="800">5M EMA50</text>

  <!-- 進場三角與標籤 -->
  <polygon points="{x12:.1f},{y_e + 2:.1f} {x12 - 6:.1f},{y_e + 12:.1f} {x12 + 6:.1f},{y_e + 12:.1f}" fill="#34D399"/>
  <text x="{x12 + 14:.1f}" y="{y_e + 16:.1f}" fill="#34D399" font-size="13" font-weight="800">Limit 加分進場</text>

  <!-- 步驟球 1 / 2 -->
  <circle cx="{x8:.1f}" cy="{b.py(107.6) - 62:.1f}" r="13" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{x8:.1f}" y="{b.py(107.6) - 57:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">1</text>
  <circle cx="{x12:.1f}" cy="{b.py(97.8) - 24:.1f}" r="13" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{x12:.1f}" y="{b.py(97.8) - 19:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">2</text>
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
