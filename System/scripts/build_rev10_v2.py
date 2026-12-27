#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
REV-10 終極精雕版（100% 還原 Allen 原課實盤紅筆案例）
=====================================================
Allen 實盤原意（對亞盤低位 AL 假突破 → 跌回底部 OB 最理想模型）：
  1. 左段淡藍箱：亞盤區間（Asia），底緣拉出水平紫虛線「AL 亞盤低位」
  2. 中段淡綠箱（倫敦盤）：價格先跌破 AL 至下方築底反轉，形成底部未測 OB（位於 AL 下方！）
  3. 強動能向上拉升：實體收破底部 5M BOS（藍 1），並向上穿過 AL 亞盤低位形成「對 AL 的假突破」
  4. 最理想狀況：假突破 AL 後直接跌回 AL 下方的底部未測 OB（綠 2 Limit 進場），SL 放底部極低外側＋點差
  5. 純進場當下視角（不畫實心未來 K 棒）＋ 右側兩大撤單紅線（逾 2K / 先抵 1:1.2R，與 REV-05 0 重疊）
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
    # 14 根已發生 K 棒（idx 0..13）＋ 右側留給 TP=3.0R / SL=1.0R 規劃盒（總欄寬 18）
    b = ChartBounds(x0=34.0, x1=768.0, y0=54.0, y1=592.0, p_min=86.5, p_max=119.5, n_bars=18, pad_x=20.0)

    asia_low = 104.0
    asia_high = 113.5

    # (open, high, low, close)
    candles = [
        (107.0, 110.2, 105.0, 109.4),  # 0: 亞盤區間
        (109.4, 112.0, 108.0, 108.4),  # 1: 亞盤區間
        (108.4, 113.5, 107.8, 112.4),  # 2: 亞盤高點 (113.5)
        (112.4, 112.8, 104.0, 105.2),  # 3: 亞盤低點 (AL = 104.0)
        # 進入倫敦盤：跌破 AL 至下方築底
        (105.2, 105.8, 97.6, 98.4),    # 4: 下砸跌破 AL
        (98.4, 99.6, 94.8, 96.4),      # 5: 築底前波小高 99.6（後續 5M BOS 基準線！）
        (96.4, 97.0, 91.6, 92.6),      # 6: 底部反轉極低 91.6（爆發前最後陰線 -> 未測 OB [91.6, 96.4] 在 AL 下方！）
        (92.6, 101.4, 92.2, 100.8),    # 7: ① 強動能實體收破底部 5M BOS (> 99.6)！
        (100.8, 106.8, 100.2, 105.8),  # 8: 強勢上衝突破 AL (104.0) 形成假突破高點 106.8！
        (105.8, 106.2, 102.4, 103.0),  # 9: ★ 假突破 AL 後受阻跌回 AL 下方！
        (103.0, 103.6, 99.2, 99.8),    # 10: 繼續回落指向底部 OB
        (99.8, 100.4, 96.6, 97.2),     # 11: 逼近底部 OB
        (97.2, 97.6, 94.2, 95.6),      # 12: ② 最理想狀況！直接跌回 AL 下方未測 OB 觸發 Limit 進場！
    ]
    # 5M EMA50：跟隨下砸後在低位彎平，於進場棒處平緩貼近（貼合實盤截圖紅線走勢）
    ema50 = [108.8, 109.4, 110.0, 109.2, 106.4, 103.2, 100.4, 99.4, 99.6, 99.8, 99.6, 99.2, 98.9]

    bos_lvl = candles[5][1]   # 99.6（底部反轉結構前高）
    ob_top = 96.2
    ob_bot = 93.0
    entry_p = 95.2
    sl_p = 89.2               # 底部極低 91.6 外側留點差 2.4 -> 1.0R = 6.0
    tp_p = entry_p + 3.0 * (entry_p - sl_p)  # 95.2 + 18.0 = 113.2 (精確 3.00R，剛好瞄準亞盤高點！)

    # ===== 8 項強制 Allen 原意幾何斷言 =====
    assert candles[6][2] < asia_low, "底部結構必須在 AL 亞盤低位下方！"
    assert ob_top < asia_low, "未測 OB 必須嚴格位於 AL 下方！"
    assert candles[7][3] > bos_lvl, "BOS 棒未實體收破底部前高！"
    assert candles[8][1] > asia_low, "拉升段未向上突破 AL（無假突破動作）！"
    assert candles[9][3] < asia_low, "假突破後未跌回 AL 下方！"
    assert ob_bot <= entry_p <= ob_top, "進場價未落在底部未測 OB 內！"
    assert sl_p < candles[6][2], "SL 未放在底部極低外側！"
    assert abs((tp_p - entry_p) / (entry_p - sl_p) - 3.0) < 1e-6, "盈虧比非精確 3.0R！"

    cx0, cx3, cx4, cx5, cx6, cx7, cx8, cx9, cx12 = (
        b.bx(0), b.bx(3), b.bx(4), b.bx(5), b.bx(6), b.bx(7), b.bx(8), b.bx(9), b.bx(12)
    )
    y_ah, y_al = b.py(asia_high), b.py(asia_low)
    y_bos = b.py(bos_lvl)
    yt, ye, ys = b.py(tp_p), b.py(entry_p), b.py(sl_p)
    y_ob_top, y_ob_bot = b.py(ob_top), b.py(ob_bot)

    hl = {7: CYAN_BOS, 8: PURPLE_PIVOT, 12: GREEN_TXT}
    candle_lines = []
    for i, (o, h, l, c) in enumerate(candles):
        cx = b.bx(i)
        yh, yl, yo, yc = b.py(h), b.py(l), b.py(o), b.py(c)
        top_y = min(yo, yc)
        bh = max(2.0, abs(yc - yo))
        is_bull = c >= o
        fill = BULL_FILL if is_bull else BEAR_FILL
        stroke = hl.get(i, BULL_STROKE if is_bull else BEAR_STROKE)
        wick = PURPLE_PIVOT if i == 8 else (BULL_WICK if is_bull else BEAR_WICK)
        sw = "2.2" if i in hl else "1.3"
        candle_lines.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="1.9"/>')
        candle_lines.append(f'  <rect x="{cx - 8.5:.1f}" y="{top_y:.1f}" width="17.0" height="{bh:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

    ema_pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(ema50))
    titles = {"judge": "判｜假破 ASH/ASL 跌回 OB", "act": "做｜回調 OB/EMA50 掛 Limit（易快推 BE）", "ban": "禁｜2K / 1:1.2R 撤單紅線"}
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
    <marker id="arrP" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#C084FC"/>
    </marker>
  </defs>

  <line x1="796" y1="22" x2="796" y2="618" stroke="#3B455B" stroke-width="1.2" stroke-opacity="0.42"/>
  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">REV-10</text>
  <text x="768" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">唯一均線：紅 5M EMA50</text>

  <!-- 亞盤區間箱（淡藍，呼應 Allen 實盤截圖） -->
  <rect x="{cx0 - 14:.1f}" y="{y_ah:.1f}" width="{cx3 - cx0 + 28:.1f}" height="{y_al - y_ah:.1f}"
        fill="#3B82F6" fill-opacity="0.09" stroke="#60A5FA" stroke-width="1.0" stroke-dasharray="4,3" stroke-opacity="0.55"/>
  <text x="{(cx0 + cx3)/2:.1f}" y="{y_ah - 10:.1f}" fill="#93C5FD" font-size="12.5" font-weight="800" text-anchor="middle">亞盤區間 (Asia)</text>

  <!-- 倫敦盤淡綠背景區（呼應 Allen 實盤截圖） -->
  <rect x="{cx4 - 12:.1f}" y="{y_al - 48:.1f}" width="{cx12 - cx4 + 26:.1f}" height="{b.py(90.6) - (y_al - 48):.1f}"
        fill="#10B981" fill-opacity="0.045" stroke="#10B981" stroke-width="0.9" stroke-opacity="0.22"/>
  <text x="{cx4 + 2:.1f}" y="{y_al - 56:.1f}" fill="#34D399" font-size="11.5" font-weight="700" opacity="0.85">倫敦盤 (London)</text>

  <!-- ASH / ASL 亞盤高低位基準線（貫穿至假突破處） -->
  <line x1="{cx0 - 14:.1f}" y1="{y_al:.1f}" x2="{cx9 + 34:.1f}" y2="{y_al:.1f}" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="6,4" stroke-opacity="0.88"/>
  <text x="{cx0 - 10:.1f}" y="{y_al + 16:.1f}" fill="#C084FC" font-size="12" font-weight="800">ASH / ASL 亞盤高低位</text>

  <!-- ★ 假突破 ASH/ASL 後直接跌回底部 OB 示意弧線 -->
  <circle cx="{cx8:.1f}" cy="{b.py(106.8):.1f}" r="5.5" fill="#C084FC" fill-opacity="0.32" stroke="#C084FC" stroke-width="1.6"/>
  <text x="{cx8:.1f}" y="{b.py(106.8) - 14:.1f}" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="middle">★ 假突破 ASH/ASL（不追）</text>
  <path d="M {cx9 + 12:.1f},{b.py(103.2):.1f} Q {cx12 - 20:.1f},{b.py(101.0):.1f} {cx12 - 14:.1f},{b.py(98.4):.1f}"
        fill="none" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="4,3" stroke-opacity="0.85" marker-end="url(#arrP)"/>

  <!-- TP = 3.0R / SL = 1.0R 柔和 1px 細框盒 -->
  <rect x="{cx12:.1f}" y="{yt:.1f}" width="{768.0 - cx12:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <rect x="{cx12:.1f}" y="{ye:.1f}" width="{768.0 - cx12:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.38"/>
  <text x="{cx12 + 10:.1f}" y="{yt + 22:.1f}" fill="#34D399" font-size="15" font-weight="800">TP = 3.0R</text>
  <text x="760.0" y="{ys - 10:.1f}" fill="#FB7185" font-size="12.5" font-weight="800" text-anchor="end">SL = 1.0R（結構外+點差）</text>

  <!-- 底部琥珀金未測 OB（嚴格位於 AL 下方！） -->
  <rect x="{cx6 - 10:.1f}" y="{y_ob_top:.1f}" width="{cx12 + 10 - (cx6 - 10):.1f}" height="{y_ob_bot - y_ob_top:.1f}"
        fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.75"/>
  <text x="{(cx6 + cx12)/2:.1f}" y="{y_ob_bot - 8:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="middle">底部未測 OB (可切 3M)</text>

  <!-- 5M BOS 水平線 ＋ Limit 掛單線 ＋ 外側 SL 紅線 -->
  <line x1="{cx5 - 10:.1f}" y1="{y_bos:.1f}" x2="{cx7 + 30:.1f}" y2="{y_bos:.1f}" stroke="#E2E8F0" stroke-width="1.6" stroke-dasharray="5,4" stroke-opacity="0.85"/>
  <text x="{(cx5 + cx6)/2:.1f}" y="{y_bos - 7:.1f}" fill="#E2E8F0" font-size="12" font-weight="800" text-anchor="middle">5M BOS</text>
  <line x1="{cx12 - 14:.1f}" y1="{ye:.1f}" x2="768.0" y2="{ye:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="{cx6 - 16:.1f}" y1="{ys:.1f}" x2="768.0" y2="{ys:.1f}" stroke="#F23645" stroke-width="1.8"/>

  <!-- 進場當下預期起飛虛線箭頭（不畫實心未來 K 棒） -->
  <path d="M {cx12 + 20:.1f},{ye - 20:.1f} Q {cx12 + 78:.1f},{(ye + yt)/2:.1f} 738.0,{yt + 18:.1f}"
        fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.78" marker-end="url(#arrG)"/>

  <!-- 13 根直角 K 棒 -->
{chr(10).join(candle_lines)}

  <!-- 紅 5M EMA50 -->
  <polyline points="{ema_pts}" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{cx0 - 12:.1f}" y="{y_al + 34:.1f}" fill="#F23645" font-size="12" font-weight="800">5M EMA50</text>

  <!-- Limit 進場標記（乾淨放在綠線右外側，0 壓線） -->
  <polygon points="{cx12:.1f},{ye + 2:.1f} {cx12 - 6.0:.1f},{ye + 12:.1f} {cx12 + 6.0:.1f},{ye + 12:.1f}" fill="#34D399"/>
  <text x="{cx12 + 16:.1f}" y="{ye + 12:.1f}" fill="#34D399" font-size="12" font-weight="800">Limit 掛單（最理想加分）</text>
  <text x="{cx12 + 16:.1f}" y="{ye + 29:.1f}" fill="#94A3B8" font-size="11" font-weight="700">Position Sizer 算手數 · 限 2K</text>

  <!-- 藍 1 (判) / 綠 2 (做) 步驟球 -->
  <circle cx="{cx7:.1f}" cy="{b.py(candles[7][1]) - 26:.1f}" r="13.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="{cx7:.1f}" y="{b.py(candles[7][1]) - 21:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">1</text>

  <circle cx="{cx12:.1f}" cy="{b.py(candles[12][1]) - 30:.1f}" r="13.5" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="{cx12:.1f}" y="{b.py(candles[12][1]) - 25:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">2</text>

  <!-- 右側 36%：兩大撤單紅線（與 REV-05 0 重疊） -->
  <circle cx="836" cy="40" r="10.5" fill="#F23645"/>
  <line x1="831" y1="35" x2="841" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="841" y1="35" x2="831" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <text x="858" y="48" fill="#FDA4AF" font-size="19.5" font-weight="800">兩大撤單紅線（觸犯即撤）</text>

  <!-- 上格：Limit 逾 2K 未成交立即撤單 -->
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

  <!-- 下格：先觸及 1:1.2R 目標立即撤單 -->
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
    print(f"[PASS 8/8 Allen-real-case assertions] Built {OUT_SVG.name} ({len(svg_txt)} B)")
