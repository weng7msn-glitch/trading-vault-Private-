#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 終極精雕版（100% 忠於 29 課第 6 節 12:59~16:59，與 REV-05 0% 重疊）
==========================================================================
100% 全寬左右雙實盤案例（徹底拿掉與 REV-05 重複的右側禁區）：
  - 左半（29 課 13:46｜亞盤高低點假突破加分）：
    淡藍亞盤區間拉出 AL 亞盤低位 → 淡綠倫敦盤先跌破 AL 築底 OB → 強動能向上假突破 AL → 最理想直接跌回底部 OB 掛 Limit 做多（屬加分共識非硬門檻）
  - 右半（29 課 16:59｜舊形態二次優化・快速推 BE）：
    海龜湯／頭肩／雙頂底頂部反轉（呼應 Allen 紅筆做空實盤）→ 強動能砸破頸線 → 告別太早進場，耐心多等一次回調到 OB 或紅 5M EMA50 再進場做空 → 極速脫離成本推平價保護（BE）
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    CYAN_BOS, EMA50_RED, GREEN_TXT, PURPLE_PIVOT,
    ChartBounds,
)

VAULT = Path(r"C:\Trading Vault")
OUT_SVG = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解/REV-10_rev_tl_entry.svg"


def draw_candles_list(b: ChartBounds, candles, width=15.0, hl=None, wick_hl=None) -> str:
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
        sw = "2.1" if i in hl else "1.25"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="1.8"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{bh:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def build_rev10() -> str:
    # ===== 左半面板（x: 28..588）：29 課 13:46 亞盤低位 AL 假突破跌回底部 OB 做多 =====
    bl = ChartBounds(x0=42.0, x1=574.0, y0=92.0, y1=596.0, p_min=88.0, p_max=117.5, n_bars=15, pad_x=18.0)
    asia_low = 104.0
    asia_high = 113.0
    c_left = [
        (107.0, 110.0, 105.0, 109.2),  # 0: 亞盤
        (109.2, 111.8, 107.8, 108.2),  # 1: 亞盤
        (108.2, 113.0, 107.6, 112.0),  # 2: 亞盤高 113.0
        (112.0, 112.4, 104.0, 105.2),  # 3: 亞盤低 AL = 104.0
        (105.2, 105.6, 97.6, 98.4),    # 4: 倫敦盤跌破 AL
        (98.4, 99.6, 94.8, 96.4),      # 5: 築底前高 99.6
        (96.4, 97.0, 91.6, 92.6),      # 6: 底部極低 91.6（未測 OB）
        (92.6, 101.4, 92.2, 100.8),    # 7: 強動能破結構
        (100.8, 106.8, 100.2, 105.8),  # 8: ★ 向上假突破 AL (106.8 > 104.0)
        (105.8, 106.2, 102.2, 102.8),  # 9: 假突破受阻跌回 AL 下方
        (102.8, 103.2, 99.0, 99.6),    # 10: 回落指底部 OB
        (99.6, 100.2, 96.6, 97.2),     # 11: 逼近 OB
        (97.2, 97.6, 94.2, 95.6),      # 12: ★ 最理想！直接跌回底部 OB 掛 Limit 進場
    ]
    e_left = [108.4, 109.0, 109.6, 108.8, 106.0, 103.0, 100.2, 99.2, 99.4, 99.6, 99.4, 99.0, 98.7]

    ob_l_top, ob_l_bot = 96.2, 93.0
    entry_l, sl_l = 95.2, 89.8
    assert c_left[6][2] < asia_low and ob_l_top < asia_low
    assert c_left[8][1] > asia_low and c_left[9][3] < asia_low
    assert ob_l_bot <= entry_l <= ob_l_top and sl_l < c_left[6][2]

    # ===== 右半面板（x: 612..1172）：29 課 16:59 頭肩/雙頂底/海龜湯破位回調 OB / EMA50 做空 =====
    br = ChartBounds(x0=626.0, x1=1158.0, y0=92.0, y1=596.0, p_min=88.0, p_max=117.5, n_bars=15, pad_x=18.0)
    neck = 103.5
    c_right = [
        (101.0, 106.4, 100.6, 105.8),  # 0: 左肩上漲
        (105.8, 111.4, 105.2, 110.6),  # 1: 左頂 / 左肩 (111.4)
        (110.6, 111.0, 104.2, 104.8),  # 2: 回落頸線附近
        (104.8, 110.2, 104.4, 109.6),  # 3: 再上衝
        (109.6, 114.6, 109.0, 110.4),  # 4: ★ 頭部 / 雙頂海龜湯長上影假突破 (114.6 > 111.4)！
        (110.4, 110.8, 104.6, 105.2),  # 5: 強勢轉空
        (105.2, 105.8, 103.4, 104.2),  # 6: 頸線最後反抽陽線/陰線（空方 OB 基準）
        (104.2, 104.8, 97.6, 98.4),    # 7: 強動能大陰線砸破頸線 (< 103.5)！
        (98.4, 99.4, 95.8, 97.0),      # 8: 延伸低點
        (97.0, 100.8, 96.6, 100.2),    # 9: 回調 1
        (100.2, 103.4, 99.8, 102.6),   # 10: 回調 2
        (102.6, 105.4, 101.8, 102.4),  # 11: ★ 精準回調踩進空方 OB ＋ 紅 5M EMA50 雙共振進場做空！
    ]
    e_right = [102.8, 104.6, 105.2, 106.0, 106.8, 106.6, 106.2, 105.6, 105.0, 104.6, 104.4, 104.2]

    ob_r_top, ob_r_bot = 105.8, 103.4
    entry_r, sl_r = 104.2, 108.4
    assert c_right[4][1] > c_right[1][1]  # 頭部/海龜湯刺穿左頂
    assert c_right[7][3] < neck           # 強動能砸破頸線
    assert ob_r_bot <= entry_r <= ob_r_top
    assert abs(e_right[11] - entry_r) < 0.5  # 紅 EMA50 與空方 OB 精準共振！

    # 左半關鍵座標
    lx0, lx3, lx4, lx6, lx8, lx9, lx12 = bl.bx(0), bl.bx(3), bl.bx(4), bl.bx(6), bl.bx(8), bl.bx(9), bl.bx(12)
    ly_ah, ly_al = bl.py(asia_high), bl.py(asia_low)
    ly_ob_t, ly_ob_b = bl.py(ob_l_top), bl.py(ob_l_bot)
    ly_e, ly_sl = bl.py(entry_l), bl.py(sl_l)
    ema_l_pts = " ".join(f"{bl.bx(i):.1f},{bl.py(v):.1f}" for i, v in enumerate(e_left))

    # 右半關鍵座標
    rx1, rx4, rx6, rx7, rx11 = br.bx(1), br.bx(4), br.bx(6), br.bx(7), br.bx(11)
    ry_neck = br.py(neck)
    ry_ob_t, ry_ob_b = br.py(ob_r_top), br.py(ob_r_bot)
    ry_e, ry_sl = br.py(entry_r), br.py(sl_r)
    ry_be = br.py(98.2)
    ema_r_pts = " ".join(f"{br.bx(i):.1f},{br.py(v):.1f}" for i, v in enumerate(e_right))

    titles = {
        "judge": "判｜亞盤高低假突破 / 頭肩海龜湯",
        "act": "做｜等回調 OB 或 EMA50 入場（極速推 BE）",
        "ban": "禁｜告別太早進場與不回調硬追",
    }
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")

    svg = f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" data-v2-titles='{t_attr}' viewBox="0 0 1200 640"
     font-family="'Microsoft JhengHei','PingFang TC','Noto Sans TC',sans-serif"
     xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="obGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.08"/>
    </linearGradient>
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
    <marker id="arrP" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#C084FC"/>
    </marker>
    <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#F23645"/>
    </marker>
  </defs>

  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-10</text>
  <text x="1176" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">29 課 12:59–16:59｜核彈加分 ＋ 舊形態升級</text>

  <!-- ==================== 左半：亞盤低位 AL 假突破跌回底部 OB ==================== -->
  <rect x="28" y="46" width="560" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="76" fill="#E2E8F0" font-size="16.5" font-weight="800">① 亞盤高低點假突破 → 跌回底部 OB（核彈加分）</text>

  <!-- 淡藍亞盤箱 ＋ 淡綠倫敦盤 -->
  <rect x="{lx0 - 12:.1f}" y="{ly_ah:.1f}" width="{lx3 - lx0 + 24:.1f}" height="{ly_al - ly_ah:.1f}"
        fill="#3B82F6" fill-opacity="0.09" stroke="#60A5FA" stroke-width="1.0" stroke-dasharray="4,3" stroke-opacity="0.55"/>
  <text x="{(lx0 + lx3)/2:.1f}" y="{ly_ah - 8:.1f}" fill="#93C5FD" font-size="11.5" font-weight="800" text-anchor="middle">亞盤區間 (Asia)</text>

  <rect x="{lx4 - 10:.1f}" y="{ly_al - 44:.1f}" width="{lx12 - lx4 + 22:.1f}" height="{bl.py(90.6) - (ly_al - 44):.1f}"
        fill="#10B981" fill-opacity="0.045" stroke="#10B981" stroke-width="0.9" stroke-opacity="0.22"/>
  <text x="{lx4 + 2:.1f}" y="{ly_al - 50:.1f}" fill="#34D399" font-size="11" font-weight="700" opacity="0.85">倫敦盤 (London)</text>

  <!-- AL 亞盤低位紫虛線 -->
  <line x1="{lx0 - 12:.1f}" y1="{ly_al:.1f}" x2="{lx9 + 26:.1f}" y2="{ly_al:.1f}" stroke="#C084FC" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.88"/>
  <text x="{lx0 - 8:.1f}" y="{ly_al + 16:.1f}" fill="#C084FC" font-size="11.5" font-weight="800">AL / ASH 亞盤極值</text>

  <!-- 假突破 AL 後跌回底部 OB -->
  <circle cx="{lx8:.1f}" cy="{bl.py(106.8):.1f}" r="5" fill="#C084FC" fill-opacity="0.32" stroke="#C084FC" stroke-width="1.5"/>
  <text x="{lx8 + 4:.1f}" y="{bl.py(106.8) - 13:.1f}" fill="#C084FC" font-size="12" font-weight="800" text-anchor="middle">★ 假突破 AL 跌回 OB</text>
  <path d="M {lx9 + 10:.1f},{bl.py(103.0):.1f} Q {lx12 - 18:.1f},{bl.py(100.8):.1f} {lx12 - 12:.1f},{bl.py(98.2):.1f}"
        fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="4,3" stroke-opacity="0.85" marker-end="url(#arrP)"/>

  <!-- 底部琥珀金未測 OB -->
  <rect x="{lx6 - 9:.1f}" y="{ly_ob_t:.1f}" width="{lx12 + 9 - (lx6 - 9):.1f}" height="{ly_ob_b - ly_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.75"/>
  <text x="{(lx6 + lx12)/2:.1f}" y="{ly_ob_b - 6:.1f}" fill="#FBBF24" font-size="11.5" font-weight="800" text-anchor="middle">底部未測 OB (可切 3M)</text>

  <!-- 進場線 / SL 紅線 / 預期起飛箭頭 -->
  <line x1="{lx12 - 10:.1f}" y1="{ly_e:.1f}" x2="574" y2="{ly_e:.1f}" stroke="#34D399" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="{lx6 - 14:.1f}" y1="{ly_sl:.1f}" x2="574" y2="{ly_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="568" y="{ly_sl - 7:.1f}" fill="#FB7185" font-size="11.5" font-weight="800" text-anchor="end">SL 結構外+點差</text>
  <path d="M {lx12 + 14:.1f},{ly_e - 18:.1f} Q {lx12 + 44:.1f},{bl.py(104.5):.1f} 556,{bl.py(113.0):.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.82" marker-end="url(#arrG)"/>

{draw_candles_list(bl, c_left, width=15.0, hl={7: CYAN_BOS, 8: PURPLE_PIVOT, 12: GREEN_TXT}, wick_hl={8: PURPLE_PIVOT})}
  <polyline points="{ema_l_pts}" fill="none" stroke="#F23645" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{lx0 - 8:.1f}" y="{ly_al + 32:.1f}" fill="#F23645" font-size="11.5" font-weight="800">5M EMA50</text>
  <polygon points="{lx12:.1f},{ly_e + 2:.1f} {lx12 - 5.5:.1f},{ly_e + 11:.1f} {lx12 + 5.5:.1f},{ly_e + 11:.1f}" fill="#34D399"/>
  <text x="{lx12 + 12:.1f}" y="{ly_e + 11:.1f}" fill="#34D399" font-size="11.5" font-weight="800">Limit 加分進場</text>
  <circle cx="{lx8:.1f}" cy="{bl.py(106.8) - 42:.1f}" r="13" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.5"/>
  <text x="{lx8:.1f}" y="{bl.py(106.8) - 37:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">1</text>

  <!-- ==================== 右半：頭肩/雙頂底/海龜湯破位回調 OB / EMA50 ==================== -->
  <rect x="612" y="46" width="560" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="632" y="76" fill="#E2E8F0" font-size="16.5" font-weight="800">② 頭肩／雙頂底／海龜湯 → 回調 OB／EMA50（快推 BE）</text>

  <!-- 頂部假突破 / 海龜湯高點標記 -->
  <line x1="{rx1 - 10:.1f}" y1="{br.py(111.4):.1f}" x2="{rx4 + 26:.1f}" y2="{br.py(111.4):.1f}" stroke="#C084FC" stroke-width="1.4" stroke-dasharray="5,4" stroke-opacity="0.8"/>
  <circle cx="{rx4:.1f}" cy="{br.py(114.6):.1f}" r="5" fill="#C084FC" fill-opacity="0.32" stroke="#C084FC" stroke-width="1.5"/>
  <text x="{rx4 + 14:.1f}" y="{br.py(114.6) + 4:.1f}" fill="#C084FC" font-size="12" font-weight="800">海龜湯 / 頭肩頂假破</text>

  <!-- 頸線破位 -->
  <line x1="{br.bx(2) - 10:.1f}" y1="{ry_neck:.1f}" x2="{rx7 + 26:.1f}" y2="{ry_neck:.1f}" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="5,4" stroke-opacity="0.75"/>
  <text x="{br.bx(2) - 14:.1f}" y="{ry_neck + 4:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="end">頸線</text>

  <!-- 空方琥珀金 OB 與紅 EMA50 共振區 -->
  <rect x="{rx6 - 9:.1f}" y="{ry_ob_t:.1f}" width="{rx11 + 10 - (rx6 - 9):.1f}" height="{ry_ob_b - ry_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.75"/>
  <text x="{(rx6 + rx11)/2:.1f}" y="{ry_ob_t - 7:.1f}" fill="#FBBF24" font-size="11.5" font-weight="800" text-anchor="middle">回調 OB ＋ 5M EMA50 共振</text>

  <!-- 空單 SL / 進場線 / 快速推 BE 目標線 -->
  <line x1="{rx11 - 12:.1f}" y1="{ry_sl:.1f}" x2="1158" y2="{ry_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="1152" y="{ry_sl - 7:.1f}" fill="#FB7185" font-size="11.5" font-weight="800" text-anchor="end">SL 結構外</text>
  <line x1="{rx11 - 10:.1f}" y1="{ry_e:.1f}" x2="1158" y2="{ry_e:.1f}" stroke="#34D399" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="{rx11:.1f}" y1="{ry_be:.1f}" x2="1158" y2="{ry_be:.1f}" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="1152" y="{ry_be - 7:.1f}" fill="#38BDF8" font-size="11.5" font-weight="800" text-anchor="end">啟動快 → 迅速推 BE</text>

  <!-- 空單預期下殺虛線箭頭（不畫未來實心 K 棒） -->
  <path d="M {rx11 + 14:.1f},{ry_e + 18:.1f} Q {rx11 + 48:.1f},{br.py(98.5):.1f} 1138,{br.py(90.5):.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.82" marker-end="url(#arrG)"/>

{draw_candles_list(br, c_right, width=15.0, hl={4: PURPLE_PIVOT, 7: CYAN_BOS, 11: GREEN_TXT}, wick_hl={4: PURPLE_PIVOT})}
  <polyline points="{ema_r_pts}" fill="none" stroke="#F23645" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{br.bx(0) - 6:.1f}" y="{br.py(e_right[0]) + 18:.1f}" fill="#F23645" font-size="11.5" font-weight="800">5M EMA50</text>
  <polygon points="{rx11:.1f},{ry_e - 2:.1f} {rx11 - 5.5:.1f},{ry_e - 11:.1f} {rx11 + 5.5:.1f},{ry_e - 11:.1f}" fill="#34D399"/>
  <text x="{rx11 + 12:.1f}" y="{ry_e - 5:.1f}" fill="#34D399" font-size="11.5" font-weight="800">回調入場</text>
  <circle cx="{rx11:.1f}" cy="{br.py(105.4) - 42:.1f}" r="13" fill="#059669" stroke="#D1FAE5" stroke-width="1.5"/>
  <text x="{rx11:.1f}" y="{br.py(105.4) - 37:.1f}" fill="#FFFFFF" font-size="15" font-weight="900" text-anchor="middle">2</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


if __name__ == "__main__":
    svg_txt = build_rev10()
    OUT_SVG.write_text(svg_txt, encoding="utf-8")
    print(f"[PASS 29-lesson-sec6 assertions] Built {OUT_SVG.name} ({len(svg_txt)} B)")
