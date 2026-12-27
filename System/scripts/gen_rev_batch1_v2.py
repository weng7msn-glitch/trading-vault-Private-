#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第一軌 REV 第 1 批精校正（REV-01～04｜真數據引擎 v2 ＋ 黃金四階字級憲法 ＋ 方案 B 降噪副標）
============================================================================================
- 真數據引擎：calc_ema / build_continuous_candles 全面取代手填假均線與積木棒
- 字級憲法：FONT_L1=20 / FONT_L2=16 / FONT_L3=14.5 / FONT_L4=13.5（硬下限 13.5px）
- 數色 1:1 同步：圖上僅用 ①（藍＝判）與 ②（綠＝做），底部三欄標題 ≤ 16 字單行防折行
- 文件屬性：固定明度 20（#333333），pageopacity="0.0"
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK,
    COLOR_ASIA, COLOR_MONTH, COLOR_OB, COLOR_PDH, COLOR_WEEK,
    CYAN_BOS, EMA50_RED, FONT_L2, FONT_L3, FONT_L4,
    GREEN_OB, GREEN_TXT, PURPLE_PIVOT, RED_TXT,
    ChartBounds, auto_bounds, build_continuous_candles, calc_ema,
)

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"


def svg_shell(code: str, titles: dict, body: str, right_note: str = "唯一均線：紅 EMA50", split: bool = True) -> str:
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
{div_line}  <text x="20" y="29" fill="#64748B" font-size="{FONT_L4}" font-weight="700" font-family="ui-monospace,monospace" opacity="0.78">{code}</text>
  <text x="{note_x}" y="29" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">{right_note}</text>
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


def draw_candles(b: ChartBounds, candles, width=16.0, wick_w=1.8, hl=None) -> str:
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


def draw_ema(b: ChartBounds, vals, label="EMA50", label_pos="left", dy=20.0) -> str:
    pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))
    lbl = ""
    if label:
        if label_pos == "left":
            lbl = f'\n  <text x="{b.x0 + 4:.1f}" y="{b.py(vals[0]) + dy:.1f}" fill="{EMA50_RED}" font-size="{FONT_L3}" font-weight="800">{label}</text>'
        elif label_pos == "right":
            lbl = f'\n  <text x="{b.bx(len(vals)-1) + 8:.1f}" y="{b.py(vals[-1]) + 5:.1f}" fill="{EMA50_RED}" font-size="{FONT_L3}" font-weight="800">{label}</text>'
    return f'  <polyline points="{pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>{lbl}'


# ==============================================================================
# REV-01：標準四分屏｜1D / 4H / 1H / 5M 與唯一紅 EMA50（真數據引擎四格全真算）
# ==============================================================================
def gen_rev_01() -> str:
    def make_pane(x, y, w, h, tf_title, tag, closes, open0, warmup, pmin, pmax, extra_fn):
        b = ChartBounds(x + 18, x + w - 18, y + 48, y + h - 18, pmin, pmax, len(closes), pad_x=14)
        c = build_continuous_candles(closes, open0=open0)
        e = calc_ema([bar[3] for bar in c], period=50, warmup_closes=warmup)
        extra = extra_fn(b, c, e)
        return f'''  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#19202D" fill-opacity="0.52" stroke="#3B455B" stroke-width="1" stroke-opacity="0.48"/>
  <text x="{x + 16}" y="{y + 28}" fill="#E2E8F0" font-size="{FONT_L2}" font-weight="800">{tf_title}</text>
  <text x="{x + w - 16}" y="{y + 27}" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="end">{tag}</text>
{extra}
{draw_candles(b, c, width=14.0, wick_w=1.5)}
{draw_ema(b, e, label="", label_pos="none")}'''

    # 1D：上月高 / 月 Pivot 開闊空間
    p1 = make_pane(
        28, 46, 560, 276, "1D 日線｜大局空間", "上月高低 ＋ 紅 1D EMA50",
        [96.2, 97.6, 97.0, 98.8, 100.4, 99.8, 101.6, 103.4, 102.6, 104.8, 106.4, 105.8, 108.2, 110.4],
        95.2, [93.0 + 0.08 * i for i in range(45)], 92.0, 116.0,
        lambda b, c, e: (
            f'  <line x1="40" y1="{b.py(113.8):.1f}" x2="576" y2="{b.py(113.8):.1f}" stroke="#C084FC" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.75"/>\n'
            f'  <text x="570" y="{b.py(113.8) - 7:.1f}" fill="#C084FC" font-size="{FONT_L4}" font-weight="700" text-anchor="end">上月高 / 月 Pivot</text>'
        ),
    )

    # 4H：秒定新三招（上週高嚴格使用週級別翡翠綠 COLOR_WEEK）
    p2 = make_pane(
        612, 46, 560, 276, "4H 四小時｜秒定新三招", "上週高低 ＋ 紅 4H EMA50",
        [97.4, 99.0, 100.8, 102.6, 104.2, 105.4, 104.0, 102.6, 101.4, 100.6, 101.8, 103.6, 105.8, 107.6],
        96.4, [95.0 + 0.09 * i for i in range(45)], 92.0, 116.0,
        lambda b, c, e: (
            f'  <line x1="624" y1="{b.py(112.4):.1f}" x2="1158" y2="{b.py(112.4):.1f}" stroke="{COLOR_WEEK}" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.72"/>\n'
            f'  <text x="1152" y="{b.py(112.4) - 7:.1f}" fill="{COLOR_WEEK}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">上週高</text>'
        ),
    )

    # 1H：慢回調不碰昨日高低（PDH 嚴格使用守則定案淺灰 COLOR_PDH #CCCCCC）
    p3 = make_pane(
        28, 340, 560, 278, "1H 一小時｜慢回調不碰昨高低", "昨日高低 ＋ 紅 1H EMA50",
        [96.8, 98.6, 101.4, 104.8, 107.6, 108.8, 107.8, 106.4, 105.0, 103.6, 102.4, 101.6, 102.6, 104.2],
        95.8, [94.8 + 0.11 * i for i in range(45)], 92.0, 116.0,
        lambda b, c, e: (
            f'  <line x1="40" y1="{b.py(112.2):.1f}" x2="576" y2="{b.py(112.2):.1f}" stroke="{COLOR_PDH}" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.82"/>\n'
            f'  <text x="570" y="{b.py(112.2) - 7:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">PDH 昨日高（回調前禁碰）</text>'
        ),
    )

    # 5M：純 P 軸 ＋ Killzones
    p4 = make_pane(
        612, 340, 560, 278, "5M 執行圖｜純 P 軸 ＋ Killzones", "關 S/R ＋ 紅 5M EMA50",
        [97.2, 98.4, 97.8, 99.2, 98.6, 97.6, 99.6, 102.4, 105.2, 104.2, 102.8, 101.6, 102.8, 105.6],
        96.4, [96.2 + 0.06 * i for i in range(45)], 92.0, 116.0,
        lambda b, c, e: (
            f'  <rect x="{b.bx(0) - 10:.1f}" y="388" width="{b.bx(4) - b.bx(0) + 20:.1f}" height="218" fill="#38BDF8" fill-opacity="0.06"/>\n'
            f'  <text x="{(b.bx(0) + b.bx(4))/2:.1f}" y="406" fill="#38BDF8" font-size="{FONT_L4}" font-weight="700" text-anchor="middle">亞盤 KZ 19-23</text>\n'
            f'  <rect x="{b.bx(6) - 10:.1f}" y="388" width="{b.bx(11) - b.bx(6) + 20:.1f}" height="218" fill="#10B981" fill-opacity="0.06"/>\n'
            f'  <text x="{(b.bx(6) + b.bx(11))/2:.1f}" y="406" fill="#34D399" font-size="{FONT_L4}" font-weight="700" text-anchor="middle">倫敦 KZ 01-05</text>\n'
            f'  <line x1="624" y1="{b.py(109.6):.1f}" x2="1158" y2="{b.py(109.6):.1f}" stroke="#10B981" stroke-width="1.4" stroke-dasharray="5,4" stroke-opacity="0.7"/>\n'
            f'  <text x="1152" y="{b.py(109.6) - 7:.1f}" fill="#34D399" font-size="{FONT_L4}" font-weight="700" text-anchor="end">Pivot 純 P 軸</text>'
        ),
    )

    body = f'''{p1}
{p2}
{p3}
{p4}
{badge(600, 48, "1", "judge")}
{badge(600, 330, "2", "act")}
'''
    return svg_shell(
        "REV-01",
        {"judge": "判｜四分屏與唯一紅 EMA50", "act": "做｜5M 純 P 軸與 Killzones", "ban": "禁｜禁掛雜訊均線與 S/R"},
        body,
        "全域同步：商品 ＋ 十字準線 ＋ 紐約時區",
        split=False,
    )


# ==============================================================================
# REV-02：1D 純強動能 K 線（視覺三分法｜真數據引擎 ＋ 兩大真實反例）
# ==============================================================================
def gen_rev_02() -> str:
    b = ChartBounds(46, 756, 86, 586, 90.0, 123.0, 16, pad_x=22)
    closes = [95.8, 96.6, 96.0, 97.4, 98.2, 97.6, 99.0, 100.2, 99.6, 101.2, 102.4, 114.2]
    overrides = {
        11: (102.4, 115.2, 101.8, 114.2),  # 壓軸強動能日 K：精準收於極端上 1/3！
    }
    candles = build_continuous_candles(closes, open0=94.8, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[92.2 + 0.08 * i for i in range(45)])

    o11, h11, l11, c11 = candles[11]
    assert (c11 - l11) / (h11 - l11) >= 2.0 / 3.0  # 強制斷言：收盤必落於極端上 1/3！

    cx11 = b.bx(11)
    y_top, y_bot = b.py(h11), b.py(l11)
    h_tot = y_bot - y_top
    y_t2 = y_top + h_tot * 2.0 / 3.0

    body = f'''  <text x="46" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 前日 K 收極端上 1/3</tspan><tspan fill="#475569">  →  </tspan><tspan fill="#34D399">② 確認前方空間開闊無阻</tspan></text>

  <!-- 上方開闊空間盒 -->
  <rect x="{cx11 + 22:.1f}" y="94" width="{756 - (cx11 + 22):.1f}" height="{b.py(c11) - 94:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.34"/>
  <text x="{(cx11 + 22 + 756)/2:.1f}" y="138" fill="#34D399" font-size="{FONT_L2}" font-weight="800" text-anchor="middle">上方空間開闊</text>
  <text x="{(cx11 + 22 + 756)/2:.1f}" y="162" fill="#94A3B8" font-size="{FONT_L4}" font-weight="600" text-anchor="middle">無 1D EMA50 / 月 Pivot 阻擋</text>
  <path d="M {cx11 + 40:.1f},{b.py(c11) - 6:.1f} L {(cx11 + 22 + 756)/2:.1f},186" fill="none" stroke="#34D399" stroke-width="2.1" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

  <!-- 極端上 1/3 視覺三分法標示框 -->
  <rect x="{cx11 - 46:.1f}" y="{y_top:.1f}" width="92" height="{h_tot/3:.1f}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="{cx11 - 46:.1f}" y1="{y_t2:.1f}" x2="{cx11 + 46:.1f}" y2="{y_t2:.1f}" stroke="#64748B" stroke-width="1.1" stroke-dasharray="3,3" stroke-opacity="0.65"/>
  <text x="{cx11 - 54:.1f}" y="{y_top + h_tot/6 + 5:.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="end">極端上 1/3 收盤</text>

{draw_candles(b, candles, width=17.5, wick_w=1.8, hl={11: CYAN_BOS})}
{draw_ema(b, ema, label="1D EMA50", dy=24.0)}
{badge(cx11, y_top - 26, "1", "judge")}
{badge((cx11 + 22 + 756)/2, 98, "2", "act")}

{right_veto_header()}
  <line x1="826" y1="146" x2="968" y2="146" stroke="#C084FC" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="897" y="136" fill="#C084FC" font-size="{FONT_L4}" font-weight="800" text-anchor="middle">月 Pivot</text>
  <rect x="840" y="146" width="114" height="72" fill="#F23645" fill-opacity="0.14"/>
  <line x1="826" y1="218" x2="968" y2="218" stroke="#F23645" stroke-width="2.2"/>
  <text x="897" y="240" fill="#F23645" font-size="{FONT_L4}" font-weight="800" text-anchor="middle">1D EMA50</text>
  <text x="897" y="187" fill="#FDA4AF" font-size="{FONT_L3}" font-weight="800" text-anchor="middle">夾心卡位區</text>
  <text x="1084" y="180" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 夾在雙障礙間</text>
  <text x="1084" y="210" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="600" text-anchor="middle">尷尬卡位直接觀望</text>
{veto_divider()}
  <line x1="860" y1="378" x2="860" y2="496" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="851" y="454" width="18" height="26" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <line x1="898" y1="398" x2="898" y2="492" stroke="#64748B" stroke-width="2"/>
  <rect x="889" y="414" width="18" height="58" fill="#161A23" stroke="#64748B" stroke-width="1.2"/>
  <line x1="936" y1="406" x2="936" y2="496" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="927" y="422" width="18" height="54" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <text x="1084" y="436" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 釘形／高重疊 K</text>
  <text x="1084" y="466" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="600" text-anchor="middle">未收極端 1/3 即無效</text>
'''
    return svg_shell(
        "REV-02",
        {"judge": "判｜前日 K 收極端前 1/3", "act": "做｜確認前方開闊無障礙", "ban": "禁｜夾障礙或釘形觀望"},
        body,
        "唯一均線：紅 1D EMA50",
    )


# ==============================================================================
# REV-03：0721 新規｜1H 回調不碰昨日高低位（滿版 Auto-Fit ＋ 真實陰陽回調 ＋ 右側真 K 棒反例）
# ==============================================================================
def gen_rev_03() -> str:
    # 18 根真實連續 1H K 棒：推升停於 PDH 下方 → 陰陽交替、實體漸縮的真實低動能慢回調踩穩 1H EMA50
    closes = [
        95.4, 96.4, 95.8, 97.6, 100.4, 103.2, 106.2, 108.4, 109.6,        # 0-8: 強勢推升但嚴守 PDH 下方
        108.3, 109.0, 107.4, 108.0, 106.2, 106.7, 104.8, 103.4, 102.4,    # 9-17: 真實陰陽交替慢回調（絕非小黑樓梯）
    ]
    overrides = {
        8: (108.4, 110.2, 107.9, 109.6),
        17: (103.4, 103.8, 101.2, 102.4),  # 精準回踩真算 1H EMA50 並收下影護盤
    }
    candles = build_continuous_candles(closes, open0=94.6, overrides=overrides)
    ema = calc_ema([c[3] for c in candles], period=50, warmup_closes=[94.2 + 0.14 * i for i in range(45)])

    pdh = 113.0
    assert max(c[1] for c in candles) < pdh - 2.0  # 強制斷言：全程未觸碰 PDH！

    # Auto-Fit 滿版平衡：依 K 棒、EMA 與 PDH 極值撐滿 y=104..602（消滅上下死黑空洞）
    b = auto_bounds(
        46, 760, 104, 602, candles,
        extra_prices=[pdh + 0.8, min(ema) - 0.6],
        n_bars=22, pad_x=20, pad_top_ratio=0.04, pad_bot_ratio=0.05,
    )
    y_pdh = b.py(pdh)
    cx8, cx17 = b.bx(8), b.bx(17)

    # 右側上反例（真 K 棒微縮：刺穿淺灰 PDH 留長上影假突破反殺）
    c_v1 = build_continuous_candles(
        [98.0, 101.4, 105.2, 108.8, 107.2, 102.6, 98.4, 95.8],
        open0=96.0,
        overrides={3: (105.2, 112.4, 104.8, 107.2), 4: (107.2, 107.6, 102.2, 102.6)},
    )
    bv1 = auto_bounds(814, 976, 114, 286, c_v1, extra_prices=[109.4], pad_x=10, pad_top_ratio=0.10, pad_bot_ratio=0.08)
    y_v1_pdh = bv1.py(109.4)

    # 右側下反例（真 K 棒微縮：衝高後連續大陰 V 型急砸實體穿破紅 1H EMA50）
    c_v2 = build_continuous_candles(
        [99.6, 103.6, 108.2, 106.4, 101.2, 95.6, 96.4, 94.8],
        open0=98.0,
        overrides={4: (106.4, 106.8, 100.8, 101.2), 5: (101.2, 101.6, 95.0, 95.6)},
    )
    e_v2 = calc_ema([c[3] for c in c_v2], period=20, warmup_closes=[98.8] * 25)
    bv2 = auto_bounds(814, 976, 366, 548, c_v2, extra_prices=e_v2, pad_x=10, pad_top_ratio=0.08, pad_bot_ratio=0.08)
    e_v2_pts = " ".join(f"{bv2.bx(i):.1f},{bv2.py(v):.1f}" for i, v in enumerate(e_v2))

    body = f'''  <text x="46" y="72" font-size="17" font-weight="800"><tspan fill="#93C5FD">① 1H 慢回調全程未碰 PDH</tspan><tspan fill="#475569">  →  </tspan><tspan fill="#34D399">② 踩穩 1H EMA50 續攻</tspan></text>

  <!-- PDH 昨日高點（嚴格遵守守則淺灰 #CCCCCC） -->
  <line x1="46" y1="{y_pdh:.1f}" x2="760" y2="{y_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.8" stroke-dasharray="7,5" stroke-opacity="0.88"/>
  <text x="756" y="{y_pdh - 10:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L3}" font-weight="800" text-anchor="end">PDH 昨日高點（回調前嚴禁觸碰）</text>

  <!-- 未碰 PDH 安全間距標註 -->
  <line x1="{cx8:.1f}" y1="{y_pdh + 4:.1f}" x2="{cx8:.1f}" y2="{b.py(110.2) - 4:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="3,3"/>
  <text x="{cx8 + 20:.1f}" y="{(y_pdh + b.py(110.2))/2 + 5:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800">全程留在 PDH 內 ✓</text>

  <!-- 低動能慢回調斜線與預期起飛箭頭 -->
  <path d="M {cx8 + 20:.1f},{b.py(109.6):.1f} L {cx17 - 8:.1f},{b.py(105.0):.1f}" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5,4" stroke-opacity="0.72"/>
  <text x="{(cx8 + cx17)/2 + 36:.1f}" y="{(b.py(109.6) + b.py(105.0))/2 - 14:.1f}" fill="#38BDF8" font-size="{FONT_L3}" font-weight="700">低動能慢回調（陰陽漸縮）</text>
  <path d="M {cx17 + 16:.1f},{b.py(102.6):.1f} Q {cx17 + 68:.1f},{b.py(107.6):.1f} {cx17 + 112:.1f},{y_pdh + 18:.1f}" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=15.5, wick_w=1.7, hl={17: GREEN_TXT})}
{draw_ema(b, ema, label="1H EMA50", label_pos="right")}
{badge(cx8, b.py(110.2) - 24, "1", "judge")}
{badge(cx17, b.py(103.8) - 26, "2", "act")}

{right_veto_header()}
  <!-- 右上真 K 棒反例 1：先碰/破 PDH 假突破反殺 -->
  <line x1="812" y1="{y_v1_pdh:.1f}" x2="978" y2="{y_v1_pdh:.1f}" stroke="{COLOR_PDH}" stroke-width="1.6" stroke-dasharray="5,4" stroke-opacity="0.88"/>
  <text x="976" y="{y_v1_pdh - 7:.1f}" fill="{COLOR_PDH}" font-size="{FONT_L4}" font-weight="700" text-anchor="end">PDH</text>
{draw_candles(bv1, c_v1, width=11.0, wick_w=1.5, hl={3: EMA50_RED, 4: EMA50_RED})}
  <circle cx="{bv1.bx(3):.1f}" cy="{bv1.py(112.4):.1f}" r="4.5" fill="#F23645"/>
  <text x="1088" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 先碰/破 PDH</text>
  <text x="1088" y="212" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="600" text-anchor="middle">易成假突破反轉跳過</text>
{veto_divider()}
  <!-- 右下真 K 棒反例 2：V 型急砸實體穿破 1H EMA50 -->
{draw_candles(bv2, c_v2, width=11.0, wick_w=1.5, hl={4: EMA50_RED, 5: EMA50_RED})}
  <polyline points="{e_v2_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="1.8" stroke-linecap="round"/>
  <text x="1088" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ V型急砸穿均線</text>
  <text x="1088" y="468" fill="#CBD5E1" font-size="{FONT_L3}" font-weight="600" text-anchor="middle">動能消耗過度直接棄單</text>
'''
    return svg_shell(
        "REV-03",
        {"judge": "判｜慢回調全程未碰昨高低", "act": "做｜確認安全切 4H/1H 看力竭", "ban": "禁｜先碰 PDH 或急砸跳過"},
        body,
        "唯一均線：紅 1H EMA50",
    )


# ==============================================================================
# REV-04：4H / 1H 煞車力竭（疊加 OB 更佳｜雙時框真數據引擎全寬版）
# ==============================================================================
def gen_rev_04() -> str:
    b4 = ChartBounds(50, 566, 98, 590, 90.0, 113.0, 12, pad_x=20)
    c4_closes = [109.6, 108.0, 106.4, 104.8, 103.2, 101.6, 100.0, 98.4, 97.0, 98.8, 103.2]
    c4 = build_continuous_candles(
        c4_closes, open0=110.6,
        overrides={
            9: (97.0, 99.6, 92.4, 98.8),   # 4H 踩 OB 長下影釘形煞車
            10: (98.8, 103.8, 98.2, 103.2), # 4H 吞噬確認
        },
    )
    e4 = calc_ema([c[3] for c in c4], period=50, warmup_closes=[94.6 + 0.04 * i for i in range(45)])

    b1 = ChartBounds(630, 1146, 98, 590, 90.0, 113.0, 14, pad_x=20)
    c1_closes = [109.0, 107.6, 106.2, 104.8, 103.6, 102.2, 101.0, 99.8, 98.6, 97.6, 96.8, 97.8, 102.2]
    c1 = build_continuous_candles(
        c1_closes, open0=110.0,
        overrides={
            11: (96.8, 98.4, 92.8, 97.8),   # 1H 踩 OB 長下影煞車
            12: (97.8, 102.8, 97.2, 102.2), # 1H 吞噬確認收盤
        },
    )
    e1 = calc_ema([c[3] for c in c1], period=50, warmup_closes=[94.6 + 0.04 * i for i in range(45)])

    body = f'''  <rect x="32" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="50" y="78" font-size="16.5" font-weight="800" opacity="0.92"><tspan fill="#93C5FD">4H 煞車力竭</tspan><tspan fill="#475569"> ｜ </tspan><tspan fill="#E2E8F0">1～2 根長影線／釘形／吞噬</tspan></text>
  <rect x="200" y="{b4.py(97.2):.1f}" width="366" height="{b4.py(93.4) - b4.py(97.2):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.78"/>
  <text x="214" y="{b4.py(94.3):.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="start">4H OB 結構位</text>
{draw_candles(b4, c4, width=18.0, wick_w=1.8, hl={9: CYAN_BOS, 10: GREEN_TXT})}
{draw_ema(b4, e4, label="4H EMA50", dy=24.0)}
{badge(b4.bx(9), b4.py(99.6) - 26, "1", "judge")}

  <rect x="612" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="630" y="78" font-size="16.5" font-weight="800" opacity="0.92"><tspan fill="#34D399">1H 同步見煞車</tspan><tspan fill="#475569"> ｜ </tspan><tspan fill="#E2E8F0">確認收盤 → 切 5M 等 BOS</tspan></text>
  <rect x="780" y="{b1.py(97.2):.1f}" width="366" height="{b1.py(93.4) - b1.py(97.2):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.3" stroke-opacity="0.78"/>
  <text x="794" y="{b1.py(94.3):.1f}" fill="#FBBF24" font-size="{FONT_L3}" font-weight="800" text-anchor="start">1H OB 共振位</text>
{draw_candles(b1, c1, width=16.0, wick_w=1.7, hl={11: CYAN_BOS, 12: GREEN_TXT})}
{draw_ema(b1, e1, label="1H EMA50", dy=24.0)}
{badge(b1.bx(12), b1.py(102.8) - 26, "2", "act")}
  <text x="{b1.bx(12) - 8:.1f}" y="{b1.py(102.8) - 52:.1f}" fill="#34D399" font-size="{FONT_L3}" font-weight="800" text-anchor="end">確認收盤 → 切 5M</text>
'''
    return svg_shell(
        "REV-04",
        {"judge": "判｜4H / 1H 同步見煞車力竭", "act": "做｜確認收盤切 5M 等 BOS", "ban": "禁｜未煞車前禁空手接飛刀"},
        body,
        "唯一均線：紅 4H / 1H EMA50",
        split=False,
    )


TARGETS = {
    "REV-01_rev_tf_4.svg": gen_rev_01,
    "REV-02_rev_d1.svg": gen_rev_02,
    "REV-03_rev_1h.svg": gen_rev_03,
    "REV-04_rev_4h.svg": gen_rev_04,
}


if __name__ == "__main__":
    for fname, fn in TARGETS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        out = OUT_DIR / fname
        out.write_text(svg_txt, encoding="utf-8")
        print(f"[PASS batch1 true-engine] Built {fname} ({len(svg_txt)} B)")
