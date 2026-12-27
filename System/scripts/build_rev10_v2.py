#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 終極定版（融合主人親手 Inkscape 精修美學 ＋ 數據驅動幾何斷言）
===================================================================
100% 忠於 29 課第 6 節（12:59–16:59）與主人精修構圖：
  - 左半 ①（亞盤高低點假突破 → 跌回底部 OB）：
    清晰標示 ASH / ASL、亞盤區間、倫敦盤、底部結構虛線、紫色假突破棒與虛線回落弧、底部未測 OB (可切 3M)、Limit 加分進場與 SL 結構外+點差
  - 右半 ②（頭肩／雙頂底／海龜湯 → 回調 OB「或」EMA50）：
    極簡留白構圖：左肩 → 頭（假突破）→ 右肩（上方 OB）、頸線、紅 5M EMA50 與綠圈 2 淺回調入場、空單預期虛線箭頭
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    EMA50_RED, GREEN_TXT, PURPLE_PIVOT,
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
    # ===== 左半面板：亞盤 ASH/ASL 假突破 → 跌回底部 OB =====
    bl = ChartBounds(x0=42.0, x1=574.0, y0=92.0, y1=596.0, p_min=88.0, p_max=117.5, n_bars=15, pad_x=18.0)
    asia_low = 104.0
    asia_high = 113.0
    c_left = [
        (107.0, 110.0, 105.0, 109.2),  # 0: 亞盤
        (109.2, 111.8, 107.8, 108.2),  # 1: 亞盤
        (108.2, 113.0, 107.6, 112.0),  # 2: ASH = 113.0
        (112.0, 112.4, 104.0, 105.2),  # 3: ASL = 104.0
        (105.2, 105.6, 97.6, 98.4),    # 4: 倫敦盤跌破 ASL
        (98.4, 99.6, 94.8, 96.4),      # 5: 築底小結構前高 99.6
        (96.4, 97.0, 91.6, 92.6),      # 6: 底部極低 91.6（未測 OB）
        (92.6, 101.4, 92.2, 100.8),    # 7: 強動能破結構
        (100.8, 106.8, 100.2, 105.8),  # 8: ★ 假突破 ASL/ASH（紫框高亮）
        (105.8, 106.2, 102.2, 102.8),  # 9: 回落跌回 ASL 下方
        (102.8, 103.2, 99.0, 99.6),    # 10: 回調向底部 OB
        (99.6, 100.2, 96.6, 97.2),     # 11: 逼近底部 OB
        (97.2, 97.6, 94.2, 95.6),      # 12: Limit 加分進場（綠框高亮）
    ]
    # 平滑自然的 5M EMA50 曲線（在進場棒處平緩托靠）
    e_left = [108.2, 108.9, 109.4, 108.6, 105.6, 102.2, 99.6, 98.4, 98.5, 98.6, 98.3, 97.8, 97.2]

    bos_l = c_left[5][1]       # 99.6
    ob_l_top, ob_l_bot = 96.2, 93.0
    entry_l, sl_l = 95.2, 89.8
    assert c_left[6][2] < asia_low and ob_l_top < asia_low
    assert c_left[7][3] > bos_l
    assert c_left[8][1] > asia_low and c_left[9][3] < asia_low
    assert ob_l_bot <= entry_l <= ob_l_top and sl_l < c_left[6][2]

    # ===== 右半面板：頭肩／雙頂底／海龜湯 → 回調 OB「或」EMA50（100% 真實 K 線與完整 OB 數據） =====
    br = ChartBounds(x0=626.0, x1=1158.0, y0=92.0, y1=596.0, p_min=88.0, p_max=117.5, n_bars=15, pad_x=18.0)
    neck = 102.8
    c_right = [
        (100.0, 105.6, 99.6, 105.0),   # 0: 左肩起漲
        (105.0, 110.2, 104.6, 109.2),  # 1: 左肩頂
        (109.2, 109.6, 103.0, 103.8),  # 2: 回落頸線
        (103.8, 112.4, 103.4, 111.6),  # 3: 衝高入頭
        (111.6, 114.6, 109.8, 110.2),  # 4: 真實頭部反轉陰線（高 114.6 > 左肩 110.2，自然上影非避雷針）
        (110.2, 110.6, 103.2, 106.4),  # 5: 砸回頸線後微彈至 106.4
        (106.4, 109.4, 106.0, 108.8),  # 6: 右肩最後一根完整陽線 -> 看跌 OB 100% 精準包覆 [106.0, 109.4]！
        (108.8, 109.2, 97.4, 98.2),    # 7: 強動能大陰線一口氣吞噬右肩並砸破頸線 (< 102.8)！
        (98.2, 99.2, 95.6, 96.8),      # 8: 延伸低點
        (96.8, 100.4, 96.4, 99.8),     # 9: 反抽 1
        (99.8, 102.4, 99.4, 101.6),    # 10: 反抽 2
        (101.6, 103.2, 100.4, 100.8),  # 11: ② 精準淺回調踩頸線 ＋ 紅 5M EMA50 受阻入場做空
    ]
    e_right = [99.2, 101.0, 102.0, 102.6, 103.1, 103.2, 103.4, 103.3, 103.0, 102.8, 102.7, 102.6]

    ob_r_top, ob_r_bot = c_right[6][1], c_right[6][2]  # 100% 精準鎖死右肩最後一根完整陽線 [106.0, 109.4]！
    entry_r = 102.6
    assert c_right[4][1] > c_right[1][1] and c_right[4][1] > c_right[6][1]
    assert c_right[6][3] > c_right[6][0]               # 右肩 OB 必為完整陽線
    assert ob_r_top == c_right[6][1] and ob_r_bot == c_right[6][2]
    assert c_right[7][3] < neck
    assert ob_r_bot > neck + 3.0
    assert abs(e_right[11] - entry_r) < 0.3

    # 左半座標
    lx0, lx3, lx4, lx5, lx6, lx7, lx8, lx9, lx12 = (
        bl.bx(0), bl.bx(3), bl.bx(4), bl.bx(5), bl.bx(6), bl.bx(7), bl.bx(8), bl.bx(9), bl.bx(12)
    )
    ly_ah, ly_al = bl.py(asia_high), bl.py(asia_low)
    ly_bos = bl.py(bos_l)
    ly_ob_t, ly_ob_b = bl.py(ob_l_top), bl.py(ob_l_bot)
    ly_e, ly_sl = bl.py(entry_l), bl.py(sl_l)
    ema_l_pts = " ".join(f"{bl.bx(i):.1f},{bl.py(v):.1f}" for i, v in enumerate(e_left))

    # 右半座標
    rx1, rx4, rx6, rx11 = br.bx(1), br.bx(4), br.bx(6), br.bx(11)
    ry_neck = br.py(neck)
    ry_ob_t, ry_ob_b = br.py(ob_r_top), br.py(ob_r_bot)
    ry_e = br.py(entry_r)
    ema_r_pts = " ".join(f"{br.bx(i):.1f},{br.py(v):.1f}" for i, v in enumerate(e_right))

    titles = {
        "judge": "判｜亞盤高低假突破 / 頭肩海龜湯",
        "act": "做｜等回調 OB 或 EMA50 入場（加分）",
        "ban": "禁｜告別太早進場與不回調硬追",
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
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
    <marker id="arrP" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#C084FC"/>
    </marker>
  </defs>

  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-10</text>
  <text x="1176" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">29 課 12:59–16:59｜核彈加分 ＋ 舊形態升級</text>

  <!-- ==================== 左半：① 亞盤高低點假突破 → 跌回底部 OB ==================== -->
  <rect x="28" y="46" width="560" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="48" y="76" fill="#E2E8F0" font-size="16.5" font-weight="800">① 亞盤高低點假突破 → 跌回底部 OB（核彈加分）</text>

  <!-- 淡藍亞盤箱（清晰標註 ASH / ASL） -->
  <rect x="{lx0 - 12:.1f}" y="{ly_ah:.1f}" width="{lx3 - lx0 + 24:.1f}" height="{ly_al - ly_ah:.1f}"
        fill="#3B82F6" fill-opacity="0.09" stroke="#60A5FA" stroke-width="1.0" stroke-dasharray="4,3" stroke-opacity="0.55"/>
  <text x="{lx0 - 10:.1f}" y="{ly_ah - 8:.1f}" fill="#93C5FD" font-size="11.5" font-weight="800">亞盤 (Asia)</text>
  <text x="{lx3 + 10:.1f}" y="{ly_ah - 8:.1f}" fill="#C084FC" font-size="11.5" font-weight="800" text-anchor="end">ASH</text>
  <text x="{lx3 + 10:.1f}" y="{ly_al + 16:.1f}" fill="#C084FC" font-size="11.5" font-weight="800" text-anchor="end">ASL</text>

  <!-- 淡綠倫敦盤（標籤置於右上清淨處） -->
  <rect x="{lx4 - 10:.1f}" y="{ly_al - 44:.1f}" width="{lx12 - lx4 + 22:.1f}" height="{bl.py(90.6) - (ly_al - 44):.1f}"
        fill="#10B981" fill-opacity="0.045" stroke="#10B981" stroke-width="0.9" stroke-opacity="0.22"/>
  <text x="{lx12 + 8:.1f}" y="{ly_al - 28:.1f}" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="end" opacity="0.88">倫敦盤 (London)</text>

  <!-- ASL 亞盤低位紫虛線 ＋ 底部小結構白虛線 -->
  <line x1="{lx0 - 12:.1f}" y1="{ly_al:.1f}" x2="{lx9 + 26:.1f}" y2="{ly_al:.1f}" stroke="#C084FC" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.88"/>
  <line x1="{lx5 - 8:.1f}" y1="{ly_bos:.1f}" x2="{lx7 + 28:.1f}" y2="{ly_bos:.1f}" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.7"/>

  <!-- 假突破 ASH/ASL 回調弧線 -->
  <circle cx="{lx8:.1f}" cy="{bl.py(106.8):.1f}" r="5" fill="#C084FC" fill-opacity="0.32" stroke="#C084FC" stroke-width="1.5"/>
  <text x="{lx8:.1f}" y="{bl.py(106.8) - 13:.1f}" fill="#C084FC" font-size="12" font-weight="800" text-anchor="middle">★ 假突破 ASH/ASL 回調</text>
  <path d="M {lx9 + 10:.1f},{bl.py(103.0):.1f} Q {lx12 - 18:.1f},{bl.py(100.8):.1f} {lx12 - 12:.1f},{bl.py(98.2):.1f}"
        fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="4,3" stroke-opacity="0.85" marker-end="url(#arrP)"/>

  <!-- 底部琥珀金未測 OB -->
  <rect x="{lx6 - 9:.1f}" y="{ly_ob_t:.1f}" width="{lx12 + 9 - (lx6 - 9):.1f}" height="{ly_ob_b - ly_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.75"/>
  <text x="{(lx6 + lx12)/2 + 12:.1f}" y="{ly_ob_b - 6:.1f}" fill="#FBBF24" font-size="11.5" font-weight="800" text-anchor="middle">底部未測 OB (可切 3M)</text>

  <!-- 進場線 / SL 紅線 / 預期起飛箭頭 -->
  <line x1="{lx12 - 10:.1f}" y1="{ly_e:.1f}" x2="574" y2="{ly_e:.1f}" stroke="#34D399" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="{lx6 - 14:.1f}" y1="{ly_sl:.1f}" x2="574" y2="{ly_sl:.1f}" stroke="#F23645" stroke-width="1.6"/>
  <text x="568" y="{ly_sl - 7:.1f}" fill="#FB7185" font-size="11.5" font-weight="800" text-anchor="end">SL 結構外+點差</text>
  <path d="M {lx12 + 14:.1f},{ly_e - 18:.1f} Q {lx12 + 44:.1f},{bl.py(104.5):.1f} 556,{bl.py(113.0):.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.82" marker-end="url(#arrG)"/>

{draw_candles_list(bl, c_left, width=15.0, hl={8: PURPLE_PIVOT, 12: GREEN_TXT}, wick_hl={8: PURPLE_PIVOT})}
  <polyline points="{ema_l_pts}" fill="none" stroke="#F23645" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{lx0 - 8:.1f}" y="{ly_al + 32:.1f}" fill="#F23645" font-size="11.5" font-weight="800">5M EMA50</text>
  <polygon points="{lx12:.1f},{ly_e + 2:.1f} {lx12 - 5.5:.1f},{ly_e + 11:.1f} {lx12 + 5.5:.1f},{ly_e + 11:.1f}" fill="#34D399"/>
  <text x="{lx12 + 12:.1f}" y="{ly_e + 11:.1f}" fill="#34D399" font-size="11.5" font-weight="800">Limit 加分進場</text>
  <circle cx="{lx8:.1f}" cy="{bl.py(106.8) - 42:.1f}" r="12" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.5"/>
  <text x="{lx8:.1f}" y="{bl.py(106.8) - 37.5:.1f}" fill="#FFFFFF" font-size="14" font-weight="900" text-anchor="middle">1</text>
  <circle cx="{lx12:.1f}" cy="{bl.py(97.6) - 22:.1f}" r="12" fill="#059669" stroke="#D1FAE5" stroke-width="1.5"/>
  <text x="{lx12:.1f}" y="{bl.py(97.6) - 17.5:.1f}" fill="#FFFFFF" font-size="14" font-weight="900" text-anchor="middle">2</text>

  <!-- ==================== 右半：② 頭肩／雙頂底／海龜湯 → 回調 OB「或」EMA50（極簡美學） ==================== -->
  <rect x="612" y="46" width="560" height="572" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="632" y="76" fill="#E2E8F0" font-size="16.5" font-weight="800">② 頭肩／雙頂底／海龜湯 → 回調 OB「或」EMA50（加分）</text>

  <text x="{rx1:.1f}" y="{br.py(110.2) - 10:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle">左肩</text>
  <text x="{rx4:.1f}" y="{br.py(114.6) - 10:.1f}" fill="#E2E8F0" font-size="12" font-weight="800" text-anchor="middle">頭</text>
  <text x="{rx6:.1f}" y="{br.py(109.4) - 10:.1f}" fill="#FBBF24" font-size="11.5" font-weight="800" text-anchor="middle">右肩</text>

  <!-- 上方右肩 OB（極簡標示 OB，留白乾淨） -->
  <rect x="{rx6 - 9:.1f}" y="{ry_ob_t:.1f}" width="{1156 - (rx6 - 9):.1f}" height="{ry_ob_b - ry_ob_t:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.75"/>
  <text x="1146" y="{(ry_ob_t + ry_ob_b)/2 + 4:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="end">OB</text>

  <!-- 頸線水平虛線 -->
  <line x1="{br.bx(2) - 14:.1f}" y1="{ry_neck:.1f}" x2="1156" y2="{ry_neck:.1f}" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.78"/>
  <text x="{br.bx(2) - 18:.1f}" y="{ry_neck + 4:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="end">頸線</text>

  <!-- 空單預期下殺虛線箭頭 -->
  <path d="M {rx11 + 12:.1f},{ry_e + 22:.1f} Q {rx11 + 44:.1f},{br.py(97.0):.1f} 1136,{br.py(90.2):.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.82" marker-end="url(#arrG)"/>

{draw_candles_list(br, c_right, width=15.0, hl={11: GREEN_TXT})}
  <polyline points="{ema_r_pts}" fill="none" stroke="#F23645" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{br.bx(0) - 8:.1f}" y="{br.py(99.6) + 22:.1f}" fill="#F23645" font-size="11.5" font-weight="800">5M EMA50</text>
  <circle cx="{br.bx(7):.1f}" cy="{br.py(97.4) + 22:.1f}" r="12" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.5"/>
  <text x="{br.bx(7):.1f}" y="{br.py(97.4) + 26.5:.1f}" fill="#FFFFFF" font-size="14" font-weight="900" text-anchor="middle">1</text>
  <circle cx="{rx11:.1f}" cy="{br.py(103.2) - 26:.1f}" r="12" fill="#059669" stroke="#D1FAE5" stroke-width="1.5"/>
  <text x="{rx11:.1f}" y="{br.py(103.2) - 21.5:.1f}" fill="#FFFFFF" font-size="14" font-weight="900" text-anchor="middle">2</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


if __name__ == "__main__":
    svg_txt = build_rev10()
    OUT_SVG.write_text(svg_txt, encoding="utf-8")
    print(f"[PASS user-perfected assertions] Built {OUT_SVG.name} ({len(svg_txt)} B)")
