#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 終極零穿幫精雕版（9 項嚴格幾何斷言）
==========================================
根治所有穿幫：
  1. 亞盤 Sweep 棒影線刺穿 Asia Low，且精準踩在 5M EMA50 獲得支撐收回 Asia Low 之上（絕不亂穿破 EMA50）
  2. 未測 OB 精準包覆爆發前最後一根陰線完整高低（ob_top == h[5], ob_bot == l[5]）
  3. 5M EMA50 全程在未測 OB 下方托底（ema50[-1] < ob_bot），絕對 0 穿字
  4. OTE 60%~79% 與 OB 標籤完全分離，0 重疊、0 擦邊
  5. 嚴格 3.00R、純進場當下視角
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


def build_rev10() -> str:
    b = ChartBounds(x0=36.0, x1=766.0, y0=52.0, y1=592.0, p_min=95.4, p_max=119.4, n_bars=16, pad_x=22.0)

    asia_low = 100.4
    asia_high = 105.0

    # (open, high, low, close)
    candles = [
        (103.2, 104.3, 101.2, 101.8),  # 0: 亞盤陰線
        (101.8, 104.6, 101.0, 104.0),  # 1: 亞盤陽線
        (104.0, 105.0, 102.4, 102.8),  # 2: 亞盤高點 (Asia High = 105.0)
        (102.8, 103.4, 100.4, 101.2),  # 3: 亞盤低點 (Asia Low = 100.4)
        (101.2, 102.8, 98.0, 102.4),   # 4: ★ 影線精準 Sweep 亞盤低點並踩在 5M EMA50 (98.0) 反彈，實體收回 102.4 (> 100.4)！
        (102.4, 102.6, 100.2, 100.8),  # 5: 爆發前最後一根陰線 -> 未測 OB 精準包覆 [100.2, 102.6]！
        (100.8, 109.8, 100.4, 109.0),  # 6: ① 強動能實體收破 BOS (> 105.0)
        (109.0, 113.2, 108.4, 112.4),  # 7: 波段高點 Fib 0% = 113.2
        (112.4, 112.8, 109.4, 109.8),  # 8: 慢回調 1
        (109.8, 110.2, 106.6, 107.0),  # 9: 慢回調 2
        (107.0, 107.4, 104.0, 104.4),  # 10: 慢回調 3
        (104.4, 104.8, 101.2, 102.4),  # 11: ② 慢回調精準踩進 OB ∩ OTE 觸發 Limit！
    ]
    # 紅 5M EMA50：第 4 根精準在 98.0 接住 Sweep 影線，隨後平緩托底在 OB 下緣 (100.2) 之下（絕不穿 OB 也不穿字！）
    ema50 = [97.4, 97.7, 97.9, 98.0, 98.0, 98.2, 98.6, 99.0, 99.3, 99.5, 99.7, 99.8]

    fib_low = candles[4][2]   # 98.0
    fib_high = candles[7][1]  # 113.2
    fib_rng = fib_high - fib_low  # 15.2
    ote_60 = fib_high - 0.60 * fib_rng  # 104.08
    ote_79 = fib_high - 0.79 * fib_rng  # 101.19

    ob_top = candles[5][1]    # 102.6（100% 精準對齊第 6 根陰線最高點）
    ob_bot = candles[5][2]    # 100.2（100% 精準對齊第 6 根陰線最低點）
    entry_p = 101.8
    sl_p = 97.0               # Sweep 極低 98.0 外側留點差 1.0 -> 1.0R = 4.8
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 101.8 + 14.4 = 116.2 (精確 3.00R)

    # ===== 9 項強制零穿幫斷言 =====
    assert candles[4][2] < asia_low, "Sweep 影線未刺穿亞盤低點！"
    assert min(candles[4][0], candles[4][3]) > asia_low, "Sweep 實體跌破亞盤低點！"
    assert abs(candles[4][2] - ema50[4]) < 0.05, "Sweep 影線未精準踩在 EMA50 上！"
    assert candles[6][3] > asia_high, "BOS 棒未實體收破前高！"
    assert ob_bot <= entry_p <= ob_top, "進場價未落在未測 OB 內！"
    assert ote_79 <= entry_p <= ote_60, "進場價未落在 OTE 60%~79% 內！"
    assert max(ema50[5:]) < ob_bot, "5M EMA50 穿進了未測 OB 區間！"
    assert sl_p < fib_low, "SL 未放在 Sweep 極低外側！"
    assert abs((tp_p - entry_p) / (entry_p - sl_p) - 3.0) < 1e-6, "盈虧比非精確 3.0R！"

    cx0, cx3, cx4, cx5, cx6, cx7, cx11 = b.bx(0), b.bx(3), b.bx(4), b.bx(5), b.bx(6), b.bx(7), b.bx(11)
    y_ah, y_al = b.py(asia_high), b.py(asia_low)
    yt, ye, ys = b.py(tp_p), b.py(entry_p), b.py(sl_p)
    y_o60, y_o79 = b.py(ote_60), b.py(ote_79)
    y_ob_top, y_ob_bot = b.py(ob_top), b.py(ob_bot)

    hl = {4: PURPLE_PIVOT, 6: CYAN_BOS, 11: GREEN_TXT}
    candle_lines = []
    for i, (o, h, l, c) in enumerate(candles):
        cx = b.bx(i)
        yh, yl, yo, yc = b.py(h), b.py(l), b.py(o), b.py(c)
        top_y = min(yo, yc)
        bh = max(2.0, abs(yc - yo))
        is_bull = c >= o
        fill = BULL_FILL if is_bull else BEAR_FILL
        stroke = hl.get(i, BULL_STROKE if is_bull else BEAR_STROKE)
        wick = PURPLE_PIVOT if i == 4 else (BULL_WICK if is_bull else BEAR_WICK)
        sw = "2.2" if i in hl else "1.35"
        candle_lines.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="2.0"/>')
        candle_lines.append(f'  <rect x="{cx - 9.5:.1f}" y="{top_y:.1f}" width="19.0" height="{bh:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))
    titles = {"judge": "判｜亞盤 Sweep 加分 ＋ BOS", "act": "做｜算手數掛 Limit（限 2K）", "ban": "禁｜撤單紅線"}
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")

    svg = f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" data-v2-titles='{t_attr}' viewBox="0 0 1200 640"
     font-family="'Microsoft JhengHei','PingFang TC','Noto Sans TC',sans-serif"
     xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="obGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="tpGrad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="slGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F23645" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#F23645" stop-opacity="0.05"/>
    </linearGradient>
    <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#F23645"/>
    </marker>
    <marker id="arrG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#34D399"/>
    </marker>
  </defs>

  <line x1="796" y1="22" x2="796" y2="618" stroke="#3B455B" stroke-width="1.2" stroke-opacity="0.42"/>
  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-10</text>
  <text x="768" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">唯一均線：紅 5M EMA50</text>

  <!-- 亞盤區間箱（Asia Session） -->
  <rect x="{cx0 - 15:.1f}" y="{y_ah:.1f}" width="{cx3 - cx0 + 30:.1f}" height="{y_al - y_ah:.1f}"
        fill="#A78BFA" fill-opacity="0.08" stroke="#A78BFA" stroke-width="1.1" stroke-dasharray="4,3" stroke-opacity="0.68"/>
  <text x="{(cx0 + cx3)/2:.1f}" y="{y_ah - 10:.1f}" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="middle">亞盤區間 (Asia)</text>
  <line x1="{cx0 - 15:.1f}" y1="{y_al:.1f}" x2="{cx4 + 26:.1f}" y2="{y_al:.1f}" stroke="#C084FC" stroke-width="1.4" stroke-dasharray="5,4" stroke-opacity="0.82"/>

  <!-- Fib 100% -> 0% 極淡錨點 -->
  <line x1="{cx4:.1f}" y1="{b.py(fib_low):.1f}" x2="{cx7:.1f}" y2="{b.py(fib_high):.1f}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.32"/>
  <circle cx="{cx4:.1f}" cy="{b.py(fib_low):.1f}" r="5.5" fill="#C084FC" fill-opacity="0.32" stroke="#C084FC" stroke-width="1.6"/>
  <circle cx="{cx7:.1f}" cy="{b.py(fib_high):.1f}" r="3" fill="#94A3B8" fill-opacity="0.72"/>
  <text x="{cx7:.1f}" y="{b.py(fib_high) - 10:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">Fib 0%</text>
  <text x="{cx4 + 4:.1f}" y="{ys + 22:.1f}" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="middle">★ Sweep 亞盤低點踩 EMA50 收回（加分）</text>

  <!-- TP = 3.0R / SL = 1.0R 柔和 1px 細框盒 -->
  <rect x="{cx11:.1f}" y="{yt:.1f}" width="{766.0 - cx11:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <rect x="{cx11:.1f}" y="{ye:.1f}" width="{766.0 - cx11:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.38"/>
  <text x="{cx11 + 10:.1f}" y="{yt + 22:.1f}" fill="#34D399" font-size="15" font-weight="800">TP = 3.0R</text>
  <text x="758.0" y="{ys - 10:.1f}" fill="#FB7185" font-size="13" font-weight="800" text-anchor="end">SL = 1.0R（1H 影線外+點差）</text>

  <!-- 藍色 OTE 60%~79% -->
  <rect x="{cx7:.1f}" y="{y_o60:.1f}" width="{cx11 + 12 - cx7:.1f}" height="{y_o79 - y_o60:.1f}"
        fill="#38BDF8" fill-opacity="0.07" stroke="#38BDF8" stroke-width="1.1" stroke-dasharray="5,4" stroke-opacity="0.6"/>
  <text x="{cx7 + 8:.1f}" y="{y_o60 + 17:.1f}" fill="#38BDF8" font-size="12.5" font-weight="700">OTE 60%~79%</text>

  <!-- 琥珀金未測 OB（100% 精準包覆第 6 根陰線完整高低，文字清淨置底不碰任何線） -->
  <rect x="{cx5 - 10:.1f}" y="{y_ob_top:.1f}" width="{cx11 + 10 - (cx5 - 10):.1f}" height="{y_ob_bot - y_ob_top:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="{(cx7 + cx11)/2:.1f}" y="{y_ob_bot - 6:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="middle">未測 OB (可切 3M)</text>

  <!-- BOS 水平虛線 ＋ Limit 進場線 ＋ 外側 SL 紅線 -->
  <line x1="{b.bx(2):.1f}" y1="{y_ah:.1f}" x2="{cx6 + 34:.1f}" y2="{y_ah:.1f}" stroke="#E2E8F0" stroke-width="1.8" stroke-dasharray="6,4" stroke-opacity="0.85"/>
  <text x="{cx6 + 40:.1f}" y="{y_ah + 5:.1f}" fill="#E2E8F0" font-size="14" font-weight="800">BOS</text>
  <line x1="{cx11 - 14:.1f}" y1="{ye:.1f}" x2="766.0" y2="{ye:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="{cx4 - 16:.1f}" y1="{ys:.1f}" x2="766.0" y2="{ys:.1f}" stroke="#F23645" stroke-width="1.8"/>

  <!-- 進場當下預期方向虛線箭頭 -->
  <path d="M {cx11 + 22:.1f},{ye - 26:.1f} Q {cx11 + 88:.1f},{(ye + yt)/2:.1f} 736.0,{yt + 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.78" marker-end="url(#arrG)"/>

  <!-- 12 根直角 K 棒 -->
{chr(10).join(candle_lines)}

  <!-- 紅 5M EMA50（全程在 OB 下方托底，0 穿 OB、0 穿字） -->
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="36.0" y="{b.py(ema50[0]) + 18:.1f}" fill="#F23645" font-size="13" font-weight="800">5M EMA50</text>

  <!-- Limit 進場標記（乾淨放在綠虛線右側外部，標註限 2K ＋ Position Sizer） -->
  <polygon points="{cx11:.1f},{ye + 2:.1f} {cx11 - 6.0:.1f},{ye + 12:.1f} {cx11 + 6.0:.1f},{ye + 12:.1f}" fill="#34D399"/>
  <text x="{cx11 + 16:.1f}" y="{ye + 12:.1f}" fill="#34D399" font-size="12" font-weight="800">Limit 掛單（限 2K）</text>
  <text x="{cx11 + 16:.1f}" y="{ye + 29:.1f}" fill="#94A3B8" font-size="11" font-weight="700">Position Sizer 算手數</text>

  <!-- 藍 1 (判) / 綠 2 (做) 步驟球 -->
  <circle cx="{cx6:.1f}" cy="{b.py(candles[6][1]) - 24:.1f}" r="13.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{cx6:.1f}" y="{b.py(candles[6][1]) - 19:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">1</text>

  <circle cx="{cx11:.1f}" cy="{b.py(candles[11][1]) - 24:.1f}" r="13.5" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{cx11:.1f}" y="{b.py(candles[11][1]) - 19:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">2</text>

  <!-- 右側 36%：兩大掛單撤單紅線（與 REV-05 徹底去重！） -->
  <circle cx="836" cy="40" r="10.5" fill="#F23645"/>
  <line x1="831" y1="35" x2="841" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="841" y1="35" x2="831" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <text x="858" y="48" fill="#FDA4AF" font-size="19.5" font-weight="800">兩大撤單紅線（觸犯即撤）</text>

  <!-- 上格：Limit 逾 2 根 K 線未成交立即撤單 -->
  <line x1="824" y1="226" x2="982" y2="226" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="826" y="244" fill="#34D399" font-size="11.5" font-weight="700">Limit 掛單線（未觸及）</text>
  <line x1="854" y1="158" x2="854" y2="206" stroke="#64748B" stroke-width="1.8"/>
  <rect x="846" y="168" width="16" height="26" fill="#161A23" stroke="#64748B" stroke-width="1.2"/>
  <text x="854" y="148" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">1K</text>
  <line x1="896" y1="162" x2="896" y2="208" stroke="#CBD5E1" stroke-width="1.8"/>
  <rect x="888" y="172" width="16" height="24" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <text x="896" y="148" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">2K</text>
  <line x1="938" y1="156" x2="938" y2="204" stroke="#F23645" stroke-width="1.8"/>
  <rect x="930" y="166" width="16" height="26" fill="#161A23" stroke="#F23645" stroke-width="1.6"/>
  <text x="938" y="148" fill="#FB7185" font-size="11.5" font-weight="800" text-anchor="middle" font-family="ui-monospace,monospace">3K ✕</text>
  <text x="1086" y="182" fill="#FB7185" font-size="19" font-weight="800" text-anchor="middle">❌ 逾 2K 未成交</text>
  <text x="1086" y="214" fill="#CBD5E1" font-size="15.5" font-weight="600" text-anchor="middle">動能遞減立即撤單</text>

  <line x1="824" y1="322" x2="1172" y2="322" stroke="#3B455B" stroke-width="1.1" stroke-dasharray="5,5" stroke-opacity="0.55"/>

  <!-- 下格：未成交前已先觸及 1:1.2R 目標立即撤單 -->
  <line x1="824" y1="398" x2="982" y2="398" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="980" y="388" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="end">先觸 1:1.2R 目標</text>
  <line x1="824" y1="504" x2="982" y2="504" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="826" y="522" fill="#34D399" font-size="11.5" font-weight="700">Limit 仍未成交</text>
  <polyline points="842,482 874,442 908,396 942,458 966,518" fill="none" stroke="#F23645" stroke-width="2.4" marker-end="url(#arrR)"/>
  <circle cx="908" cy="396" r="5" fill="#C084FC"/>
  <text x="1086" y="444" fill="#FB7185" font-size="19" font-weight="800" text-anchor="middle">❌ 先抵 1:1.2R 目標</text>
  <text x="1086" y="476" fill="#CBD5E1" font-size="15.5" font-weight="600" text-anchor="middle">未成先走即刻撤單</text>
  <text x="1086" y="504" fill="#94A3B8" font-size="13" font-weight="600" text-anchor="middle">（再回踩易成反轉接刀）</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


if __name__ == "__main__":
    svg_txt = build_rev10()
    OUT_SVG.write_text(svg_txt, encoding="utf-8")
    print(f"[PASS 9/9 assertions] Built {OUT_SVG.name} ({len(svg_txt)} B)")
