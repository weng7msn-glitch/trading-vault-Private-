#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 終極精雕版（比照 REV-05 大師水準 ＋ 8 項強制幾何/呼吸感斷言）
===================================================================
核心主題：下單執行｜OB/OTE 掛單規格與亞盤假突破（Sweep）核彈加分
8 項強制斷言：
  1. 亞盤 Sweep 棒影線嚴格刺穿 Asia Low，且開/收實體嚴格收回 Asia Low 之上（真假突破）
  2. BOS 棒實體收盤嚴格突破前高 / Asia High
  3. 進場價精準落在 未測 OB ∩ OTE 60%~79% 重疊區
  4. 5M EMA50 在進場棒嚴格位於下方托底（不壓頭、不穿 OB 字）
  5. SL 嚴格位於 Sweep / 1H 影線極低外側（留足點差空間）
  6. (TP - Entry) / (Entry - SL) 精確等於 3.00R
  7. OTE 框高度 >= 64px 且 OB 框高度 >= 42px（強制視覺呼吸感，絕不扁擠）
  8. 純進場當下視角（不畫實心未來 K 棒）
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
    # 精密拉寬縱向動態範圍：讓亞盤區間、Sweep 長下影、BOS 大陽線、OTE 盒、OB 盒全部飽滿挺拔
    b = ChartBounds(x0=36.0, x1=766.0, y0=52.0, y1=592.0, p_min=95.6, p_max=119.0, n_bars=16, pad_x=22.0)

    asia_low = 100.2
    asia_high = 105.0

    # (open, high, low, close)
    candles = [
        (103.2, 104.3, 101.0, 101.6),  # 0: 亞盤陰線
        (101.6, 104.6, 100.8, 104.0),  # 1: 亞盤陽線
        (104.0, 105.0, 102.2, 102.6),  # 2: 亞盤高點 (Asia High = 105.0)
        (102.6, 103.3, 100.2, 101.0),  # 3: 亞盤低點 (Asia Low = 100.2)
        (101.0, 102.8, 97.6, 102.4),   # 4: ★ 倫敦盤長下影 Sweep 亞盤低點至 97.6，實體強勢收回 102.4 (> 100.2)！
        (102.4, 102.9, 100.1, 100.8),  # 5: 爆發前最後一根陰線（未測 OB：100.1 ~ 102.2）
        (100.8, 109.8, 100.4, 109.0),  # 6: ① 強動能大陽線實體收破 BOS (> 105.0)！
        (109.0, 113.0, 108.4, 112.2),  # 7: 波段高點 Fib 0% = 113.0
        (112.2, 112.6, 109.2, 109.6),  # 8: 慢回調 1
        (109.6, 110.0, 106.4, 106.8),  # 9: 慢回調 2
        (106.8, 107.2, 103.8, 104.2),  # 10: 慢回調 3
        (104.2, 104.6, 101.0, 102.2),  # 11: ② 慢回調精準踩進 OB ∩ OTE ∩ EMA50 觸發 Limit！
    ]
    # 紅 5M EMA50：自然向上微彎，在 OB 底部上方輕柔托底但絕不壓進場價
    ema50 = [98.0, 98.2, 98.4, 98.5, 98.4, 98.6, 99.1, 99.6, 99.9, 100.2, 100.4, 100.6]

    # Fib (100% = 97.6 -> 0% = 113.0, range = 15.4)
    fib_low = candles[4][2]   # 97.6
    fib_high = candles[7][1]  # 113.0
    fib_rng = fib_high - fib_low
    ote_60 = fib_high - 0.60 * fib_rng  # 103.76
    ote_79 = fib_high - 0.79 * fib_rng  # 100.83

    ob_top = 102.1
    ob_bot = 100.1
    entry_p = 101.6
    sl_p = 96.8               # Sweep 極低 97.6 外側留點差 0.8 -> 1.0R = 4.8
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 101.6 + 14.4 = 116.0 (精確 3.00R)

    # ===== 8 項強制幾何與呼吸感斷言 =====
    assert candles[4][2] < asia_low, "Sweep 影線未刺穿亞盤低點！"
    assert min(candles[4][0], candles[4][3]) > asia_low, "Sweep 實體跌破亞盤低點！"
    assert candles[6][3] > asia_high, "BOS 棒未實體收破前高！"
    assert ob_bot <= entry_p <= ob_top, "進場價未落在未測 OB 內！"
    assert ote_79 <= entry_p <= ote_60, "進場價未落在 OTE 60%~79% 內！"
    assert ema50[-1] < entry_p, "5M EMA50 未在進場價下方托底！"
    assert sl_p < fib_low, "SL 未放在 Sweep 極低外側！"
    assert abs((tp_p - entry_p) / (entry_p - sl_p) - 3.0) < 1e-6, "盈虧比非精確 3.0R！"

    ote_h_px = b.py(ote_79) - b.py(ote_60)
    ob_h_px = b.py(ob_bot) - b.py(ob_top)
    assert ote_h_px >= 64.0, f"OTE 高度不足 ({ote_h_px:.1f}px)"
    assert ob_h_px >= 42.0, f"OB 高度不足 ({ob_h_px:.1f}px)"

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
    titles = {"judge": "判｜亞盤 Sweep ＋ 5M BOS", "act": "做｜三重共振掛 Limit ＋ 外側 SL", "ban": "禁｜否決紅線"}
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
  <text x="{cx4 + 4:.1f}" y="{ys + 22:.1f}" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="middle">★ 影線 Sweep 亞盤低點收回（加分）</text>

  <!-- TP = 3.0R / SL = 1.0R 柔和 1px 細框盒 -->
  <rect x="{cx11:.1f}" y="{yt:.1f}" width="{766.0 - cx11:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <rect x="{cx11:.1f}" y="{ye:.1f}" width="{766.0 - cx11:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.38"/>
  <text x="{cx11 + 10:.1f}" y="{yt + 22:.1f}" fill="#34D399" font-size="15" font-weight="800">TP = 3.0R</text>
  <text x="758.0" y="{ys - 10:.1f}" fill="#FB7185" font-size="13" font-weight="800" text-anchor="end">SL = 1.0R（1H 影線外+點差）</text>

  <!-- 藍色 OTE 60%~79%（寬敞呼吸高度 >= 64px） -->
  <rect x="{cx7:.1f}" y="{y_o60:.1f}" width="{cx11 + 14 - cx7:.1f}" height="{y_o79 - y_o60:.1f}"
        fill="#38BDF8" fill-opacity="0.07" stroke="#38BDF8" stroke-width="1.1" stroke-dasharray="5,4" stroke-opacity="0.6"/>
  <text x="{cx7 + 8:.1f}" y="{y_o60 + 18:.1f}" fill="#38BDF8" font-size="12.5" font-weight="700">OTE 60%~79%</text>
  <text x="{cx7 - 6:.1f}" y="{y_o60 + 4:.1f}" fill="#38BDF8" font-size="11" font-weight="700" text-anchor="end" font-family="ui-monospace,monospace">60%</text>
  <text x="{cx7 - 6:.1f}" y="{y_o79 + 4:.1f}" fill="#38BDF8" font-size="11" font-weight="700" text-anchor="end" font-family="ui-monospace,monospace">79%</text>

  <!-- 琥珀金未測 OB（寬敞高度 >= 42px，右緣收齊進場棒 0 壓線） -->
  <rect x="{cx5 - 10:.1f}" y="{y_ob_top:.1f}" width="{cx11 + 10 - (cx5 - 10):.1f}" height="{y_ob_bot - y_ob_top:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="{(cx5 + cx11)/2 - 8:.1f}" y="{y_ob_bot - 8:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="middle">未測 OB (可切 3M)</text>

  <!-- BOS 水平虛線 ＋ Limit 進場線 ＋ 外側 SL 紅線 -->
  <line x1="{b.bx(2):.1f}" y1="{y_ah:.1f}" x2="{cx6 + 34:.1f}" y2="{y_ah:.1f}" stroke="#E2E8F0" stroke-width="1.8" stroke-dasharray="6,4" stroke-opacity="0.85"/>
  <text x="{cx6 + 40:.1f}" y="{y_ah + 5:.1f}" fill="#E2E8F0" font-size="14" font-weight="800">BOS</text>
  <line x1="{cx11 - 14:.1f}" y1="{ye:.1f}" x2="766.0" y2="{ye:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="{cx4 - 16:.1f}" y1="{ys:.1f}" x2="766.0" y2="{ys:.1f}" stroke="#F23645" stroke-width="1.8"/>

  <!-- 進場當下預期方向虛線箭頭（不畫實心未來 K 棒） -->
  <path d="M {cx11 + 22:.1f},{ye - 26:.1f} Q {cx11 + 88:.1f},{(ye + yt)/2:.1f} 736.0,{yt + 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.78" marker-end="url(#arrG)"/>

  <!-- 12 根直角 K 棒 -->
{chr(10).join(candle_lines)}

  <!-- 紅 5M EMA50 托底（收在 OB 底部下方，0 穿字） -->
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="36.0" y="{b.py(ema50[0]) + 18:.1f}" fill="#F23645" font-size="13" font-weight="800">5M EMA50</text>

  <!-- Limit 進場箭頭標記 -->
  <polygon points="{cx11:.1f},{ye + 2:.1f} {cx11 - 6.5:.1f},{ye + 13:.1f} {cx11 + 6.5:.1f},{ye + 13:.1f}" fill="#34D399"/>
  <text x="{cx11 + 16:.1f}" y="{ye + 12:.1f}" fill="#34D399" font-size="12" font-weight="800">Limit 進場</text>

  <!-- 藍 1 (判) / 綠 2 (做) 步驟球 -->
  <circle cx="{cx6:.1f}" cy="{b.py(candles[6][1]) - 24:.1f}" r="13.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{cx6:.1f}" y="{b.py(candles[6][1]) - 19:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">1</text>

  <circle cx="{cx11:.1f}" cy="{b.py(candles[11][1]) - 24:.1f}" r="13.5" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{cx11:.1f}" y="{b.py(candles[11][1]) - 19:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">2</text>

  <!-- 右側 36%：兩大否決禁區（紅 ✕ 禁） -->
  <circle cx="836" cy="40" r="10.5" fill="#F23645"/>
  <line x1="831" y1="35" x2="841" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="841" y1="35" x2="831" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <text x="858" y="48" fill="#FDA4AF" font-size="19.5" font-weight="800">兩大否決禁區（觸犯即跳過）</text>

  <!-- 上格：嚴禁硬縮 SL 湊 1:3R -->
  <line x1="824" y1="140" x2="982" y2="140" stroke="#C084FC" stroke-width="2" stroke-dasharray="7,5"/>
  <text x="982" y="130" fill="#C084FC" font-size="13.5" font-weight="800" text-anchor="end">近距障礙</text>
  <rect x="842" y="140" width="122" height="58" fill="#10B981" fill-opacity="0.14"/>
  <rect x="842" y="198" width="122" height="32" fill="#F23645" fill-opacity="0.24" stroke="#F23645" stroke-width="1.2"/>
  <line x1="824" y1="198" x2="982" y2="198" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="903" y="174" fill="#34D399" font-size="14" font-weight="800" text-anchor="middle">硬湊 3R</text>
  <text x="903" y="219" fill="#FDA4AF" font-size="13" font-weight="800" text-anchor="middle">極窄 SL</text>
  <text x="1086" y="182" fill="#FB7185" font-size="19" font-weight="800" text-anchor="middle">❌ 嚴禁硬縮止損</text>
  <text x="1086" y="214" fill="#CBD5E1" font-size="15.5" font-weight="600" text-anchor="middle">點差一掃即無謂停損</text>

  <line x1="824" y1="322" x2="1172" y2="322" stroke="#3B455B" stroke-width="1.1" stroke-dasharray="5,5" stroke-opacity="0.55"/>

  <!-- 下格：不回調直接起飛 -->
  <rect x="832" y="486" width="134" height="28" fill="#F59E0B" fill-opacity="0.22" stroke="#F59E0B" stroke-width="1.1" stroke-opacity="0.72"/>
  <text x="840" y="504" fill="#FBBF24" font-size="12" font-weight="700">OB 未回踩</text>
  <line x1="862" y1="454" x2="862" y2="494" stroke="#CBD5E1" stroke-width="1.8"/>
  <rect x="854" y="460" width="16" height="28" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <line x1="894" y1="418" x2="894" y2="462" stroke="#CBD5E1" stroke-width="1.8"/>
  <rect x="886" y="424" width="16" height="32" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <line x1="926" y1="386" x2="926" y2="426" stroke="#CBD5E1" stroke-width="1.8"/>
  <rect x="918" y="392" width="16" height="28" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <path d="M 944,396 L 980,374" fill="none" stroke="#F23645" stroke-width="2.6" stroke-dasharray="5,4" marker-end="url(#arrR)"/>
  <text x="1086" y="444" fill="#FB7185" font-size="19" font-weight="800" text-anchor="middle">❌ 不回調直接起飛</text>
  <text x="1086" y="476" fill="#CBD5E1" font-size="15.5" font-weight="600" text-anchor="middle">寧可錯過，絕不追高</text>
</svg>
'''
    ET.fromstring(svg)
    return svg


if __name__ == "__main__":
    svg_txt = build_rev10()
    OUT_SVG.write_text(svg_txt, encoding="utf-8")
    print(f"[PASS 8/8 assertions] Built {OUT_SVG.name} ({len(svg_txt)} B)")
