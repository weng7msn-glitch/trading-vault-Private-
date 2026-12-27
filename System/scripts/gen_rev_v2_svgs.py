#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第一軌 REV 動能回流 v2 精品級數據驅動 SVG 生成器（v2.1 雙軌版型・零硬湊）
========================================================================
設計鐵律（對齊 REV-05 黃金水準）：
  1. 雙軌版型：
     - 左右雙區（左 64% 主圖 ＋ 右 36% 具體 K 線/幾何反例）：REV-02, 03, 05, 06, 07, 10
     - 100% 全寬大主圖（絕不沒圖硬畫右側文字紅框）：REV-01, 04, 08, 09, 11, 12, 13
  2. 視覺 DNA：1200x640 (16:9)、透明無框、直角 K 棒、2.0px 紅 EMA50、琥珀金 OB、翡翠綠 TP、1px 細框
  3. 進場模型純當下視角（不畫實心未來 K 棒），每個標籤精算座標確保 0 重疊
"""
import json
import xml.etree.ElementTree as ET
from pathlib import Path

from svg_chart_kit import (
    AMBER_OB, AMBER_TXT, BEAR_FILL, BEAR_STROKE, BEAR_WICK,
    BULL_FILL, BULL_STROKE, BULL_WICK, CYAN_BOS, EMA50_RED,
    GREEN_OB, GREEN_TXT, PURPLE_PIVOT, RED_TXT,
    ChartBounds,
)

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"


def svg_shell(code: str, titles: dict, body: str, right_note: str = "唯一均線：紅 EMA50", split: bool = True) -> str:
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")
    div_line = '  <line x1="796" y1="22" x2="796" y2="618" stroke="#3B455B" stroke-width="1.2" stroke-opacity="0.42"/>\n' if split else ""
    note_x = 768 if split else 1176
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
    <marker id="arrA" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#FBBF24"/>
    </marker>
  </defs>
{div_line}  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">{code}</text>
  <text x="{note_x}" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">{right_note}</text>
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
        f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="13.5" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>\n'
        f'  <text x="{cx:.1f}" y="{cy + 5:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">{txt}</text>'
    )


def right_veto_header(title: str = "兩大否決禁區（觸犯即跳過）") -> str:
    return (
        '  <circle cx="836" cy="40" r="10.5" fill="#F23645"/>\n'
        '  <line x1="831" y1="35" x2="841" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>\n'
        '  <line x1="841" y1="35" x2="831" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>\n'
        f'  <text x="858" y="48" fill="#FDA4AF" font-size="19.5" font-weight="800">{title}</text>'
    )


def veto_divider() -> str:
    return '  <line x1="824" y1="322" x2="1172" y2="322" stroke="#3B455B" stroke-width="1.1" stroke-dasharray="5,5" stroke-opacity="0.55"/>'


def bottom_veto_strip(text: str) -> str:
    # 紅線文字統一由主板與下區 SSOT（按 C 展開）承載，SVG 內絕不重複繪製底部文字條
    return ""


def draw_candles(b: ChartBounds, candles, width=19.0, hl=None) -> str:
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
        sw = "2.2" if idx in hl else "1.35"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="2.0"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{body_h:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def draw_ema(b: ChartBounds, vals, label="EMA50", label_pos="left") -> str:
    pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))
    lbl = ""
    if label:
        if label_pos == "left":
            lbl = f'\n  <text x="{b.x0 + 4:.1f}" y="{b.py(vals[0]) + 18:.1f}" fill="{EMA50_RED}" font-size="13" font-weight="800">{label}</text>'
        elif label_pos == "right":
            lbl = f'\n  <text x="{b.bx(len(vals)-1) + 8:.1f}" y="{b.py(vals[-1]) + 4:.1f}" fill="{EMA50_RED}" font-size="13" font-weight="800">{label}</text>'
    return f'  <polyline points="{pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>{lbl}'


# ==============================================================================
# 全寬版型（無硬湊禁區）：REV-01, 04, 08, 09, 11, 12, 13
# ==============================================================================

def gen_rev_01() -> str:
    # 100% 全寬 2x2 專業四分屏介面
    def pane(x, y, w, h, tf, tag, ema_pts, bars, extra=""):
        parts = [
            f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#19202D" fill-opacity="0.55" stroke="#3B455B" stroke-width="1" stroke-opacity="0.5"/>',
            f'  <text x="{x + 16}" y="{y + 28}" fill="#E2E8F0" font-size="17" font-weight="800">{tf}</text>',
            f'  <text x="{x + w - 16}" y="{y + 27}" fill="#94A3B8" font-size="13" font-weight="600" text-anchor="end">{tag}</text>',
            extra,
            f'  <polyline points="{ema_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round"/>',
        ]
        for bx, by, bh, bull in bars:
            fc = BULL_FILL if bull else BEAR_FILL
            sc = BULL_STROKE if bull else BEAR_STROKE
            parts.append(f'  <line x1="{bx}" y1="{by-10}" x2="{bx}" y2="{by+bh+10}" stroke="{sc}" stroke-width="1.8"/>')
            parts.append(f'  <rect x="{bx-8}" y="{by}" width="16" height="{bh}" fill="{fc}" stroke="{sc}" stroke-width="1.2"/>')
        return "\n".join(parts)

    p1 = pane(
        28, 46, 560, 276, "1D 日線｜大局空間", "上月高低 ＋ 紅 1D EMA50",
        "58,274 170,258 290,238 415,212 548,186",
        [(98,220,40,1),(156,194,42,1),(214,166,44,1),(272,154,26,0),(330,132,42,1),(392,110,40,1),(456,94,30,1)],
        '  <line x1="40" y1="96" x2="576" y2="96" stroke="#C084FC" stroke-width="1.4" stroke-dasharray="6,4" stroke-opacity="0.7"/>\n'
        '  <text x="570" y="90" fill="#C084FC" font-size="11.5" font-weight="700" text-anchor="end">上月高 / 月 Pivot</text>'
    )
    p2 = pane(
        612, 46, 560, 276, "4H 四小時｜秒定新三招", "上週高低 ＋ 紅 4H EMA50",
        "638,272 750,258 870,242 995,224 1128,206",
        [(682,220,34,1),(742,190,40,1),(802,166,36,1),(862,182,28,0),(922,202,28,0),(986,188,38,1),(1050,158,40,1)],
        '  <line x1="624" y1="106" x2="1158" y2="106" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="6,4" stroke-opacity="0.65"/>\n'
        '  <text x="1152" y="100" fill="#38BDF8" font-size="11.5" font-weight="700" text-anchor="end">上週高</text>'
    )
    p3 = pane(
        28, 340, 560, 278, "1H 一小時｜慢回調不碰昨高低", "昨日高低 ＋ 紅 1H EMA50",
        "58,568 170,554 290,534 415,516 548,500",
        [(98,512,40,1),(156,466,48,1),(214,440,38,1),(272,456,28,0),(330,480,30,0),(390,498,24,0),(452,486,32,1)],
        '  <line x1="40" y1="400" x2="576" y2="400" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="6,4" stroke-opacity="0.75"/>\n'
        '  <text x="570" y="394" fill="#FBBF24" font-size="11.5" font-weight="700" text-anchor="end">PDH 昨日高（回調前禁碰）</text>'
    )
    p4 = pane(
        612, 340, 560, 278, "5M 執行圖｜純 P 軸 ＋ Killzones", "日週月純 P 線（關 S/R）＋ 紅 5M EMA50",
        "638,572 750,560 870,542 995,524 1128,508",
        [(678,522,30,1),(732,494,34,1),(786,462,40,1),(840,478,26,0),(894,498,28,0),(948,512,24,0),(1006,488,36,1)],
        '  <rect x="652" y="380" width="136" height="224" fill="#38BDF8" fill-opacity="0.06"/>\n'
        '  <text x="720" y="396" fill="#38BDF8" font-size="11" font-weight="700" text-anchor="middle" opacity="0.85">亞盤 KZ 19-23</text>\n'
        '  <rect x="854" y="380" width="166" height="224" fill="#10B981" fill-opacity="0.06"/>\n'
        '  <text x="937" y="396" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle" opacity="0.85">倫敦 KZ 01-05</text>\n'
        '  <line x1="624" y1="432" x2="1158" y2="432" stroke="#10B981" stroke-width="1.3" stroke-dasharray="5,4" stroke-opacity="0.65"/>\n'
        '  <text x="1152" y="426" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="end">Pivot 純 P 軸（S/R 全關）</text>'
    )
    body = f'''{p1}
{p2}
{p3}
{p4}
{badge(600, 48, "1", "judge")}
{badge(612, 318, "2", "act")}
{bottom_veto_strip("禁區紅線：嚴禁掛 EMA20 / 200 干擾視覺，廢除舊版六分屏與 Pivot S/R 雜訊；四格統一紐約時區（America/New_York）。")}
'''
    return svg_shell("REV-01", {"judge": "判｜四分屏與唯一紅 EMA50", "act": "做｜5M 純 P 軸與 Killzones", "ban": "禁｜否決紅線"}, body, "全域同步：商品＋十字準線＋時間", split=False)


def gen_rev_04() -> str:
    # 100% 全寬雙時框：左 4H 力竭煞車 ＋ 右 1H 同步確認（疊加 OB 更佳）
    b4 = ChartBounds(52, 568, 92, 592, 91, 112, 7, pad_x=34)
    c4 = [
        (109.5, 110.4, 106.0, 106.6),
        (106.6, 107.4, 102.6, 103.2),
        (103.2, 103.8, 99.0, 99.6),
        (99.6, 100.2, 96.4, 97.4),
        (97.4, 99.4, 92.8, 98.6),   # idx 4: 4H 長下影釘形煞車
        (98.6, 103.6, 97.8, 103.0), # idx 5: 4H 吞噬確認
    ]
    e4 = [95.0, 95.2, 95.4, 95.6, 96.0, 96.7]

    b1 = ChartBounds(632, 1148, 92, 592, 91, 112, 8, pad_x=32)
    c1 = [
        (108.5, 109.2, 105.6, 106.0),
        (106.0, 106.6, 102.8, 103.4),
        (103.4, 104.0, 100.4, 101.0),
        (101.0, 101.5, 98.2, 98.8),
        (98.8, 99.2, 96.4, 97.0),
        (97.0, 97.8, 93.2, 97.4),   # idx 5: 1H 踩 OB 長下影煞車
        (97.4, 102.2, 96.8, 101.6), # idx 6: 1H 吞噬確認
    ]
    e1 = [95.0, 95.1, 95.3, 95.4, 95.6, 95.9, 96.5]

    body = f'''  <rect x="32" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="52" y="78" fill="#E2E8F0" font-size="17" font-weight="800">4H 煞車力竭（1～2 根長影線／釘形／吞噬）</text>
  <rect x="172" y="{b4.py(97.2):.1f}" width="394" height="{b4.py(93.6) - b4.py(97.2):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="556" y="{b4.py(94.4):.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="end">4H OB 結構位</text>
{draw_candles(b4, c4, width=26.0, hl={4: CYAN_BOS, 5: GREEN_TXT})}
{draw_ema(b4, e4, label="4H EMA50")}
{badge(b4.bx(4), b4.py(100.4) - 24, "1", "judge")}

  <rect x="612" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="632" y="78" fill="#E2E8F0" font-size="17" font-weight="800">1H 同步見煞車 → 切 5M 等強動能 BOS</text>
  <rect x="752" y="{b1.py(97.2):.1f}" width="392" height="{b1.py(93.6) - b1.py(97.2):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="1134" y="{b1.py(94.4):.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="end">1H OB 共振位</text>
{draw_candles(b1, c1, width=24.0, hl={5: CYAN_BOS, 6: GREEN_TXT})}
{draw_ema(b1, e1, label="1H EMA50", label_pos="right")}
{badge(b1.bx(6), b1.py(102.6) - 24, "2", "act")}
  <text x="{b1.bx(6):.1f}" y="{b1.py(102.6) - 46:.1f}" fill="#34D399" font-size="13" font-weight="800" text-anchor="middle">確認收盤 → 切 5M</text>

{bottom_veto_strip("禁區紅線：未見 4H / 1H 收出煞車力竭前，嚴禁急跌空手接飛刀或提前左側盲目進場。")}
'''
    return svg_shell("REV-04", {"judge": "判｜4H / 1H 同步見煞車力竭", "act": "做｜確認後切 5M 等 BOS", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 4H / 1H EMA50", split=False)


def gen_rev_08() -> str:
    # 100% 全寬左右雙框：新第三招（4H 在反側，保守止盈鎖 4H EMA50）
    b4 = ChartBounds(56, 566, 88, 540, 88, 114, 7, pad_x=34)
    c4 = [
        (106.0, 107.0, 102.0, 102.6),
        (102.6, 103.2, 98.2, 98.8),
        (98.8, 99.4, 94.4, 95.0),
        (95.0, 96.4, 92.4, 95.8),
        (95.8, 99.2, 95.2, 98.6),
        (98.6, 101.4, 98.0, 100.6),
    ]
    e4 = [110.2, 109.6, 109.0, 108.5, 108.2, 107.8]

    b1 = ChartBounds(634, 1144, 88, 540, 88, 114, 8, pad_x=30)
    c1 = [
        (93.0, 95.0, 92.0, 94.4),
        (94.4, 99.4, 94.0, 98.8),
        (98.8, 103.8, 98.2, 103.2),
        (103.2, 105.6, 102.6, 104.8),
        (104.8, 105.2, 102.2, 102.6),
        (102.6, 103.0, 99.4, 100.4),
        (100.4, 102.2, 98.8, 101.6),
    ]
    e1 = [94.8, 95.4, 96.4, 97.4, 98.2, 98.8, 99.3]

    body = f'''  <rect x="32" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="52" y="78" fill="#E2E8F0" font-size="17" font-weight="800">4H 仍在 EMA50 反側（偏逆勢・上方即阻力）</text>
  <rect x="340" y="{b4.py(107.8):.1f}" width="226" height="{b4.py(100.6) - b4.py(107.8):.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <text x="556" y="{b4.py(107.8) + 22:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800" text-anchor="end">▲ 保守止盈天花板：4H EMA50</text>
{draw_candles(b4, c4, width=26.0, hl={5: CYAN_BOS})}
{draw_ema(b4, e4, label="4H EMA50（強阻）")}
{badge(b4.bx(5), b4.py(101.4) - 24, "1", "judge")}

  <rect x="612" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="632" y="78" fill="#E2E8F0" font-size="17" font-weight="800">1H 慢回調 EMA50 → 僅做到 4H EMA50 止盈</text>
  <path d="M {b1.bx(6) + 22:.1f},{b1.py(101.6):.1f} L {b1.bx(6) + 88:.1f},{b1.py(107.8):.1f}" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" marker-end="url(#arrG)"/>
{draw_candles(b1, c1, width=24.0, hl={6: GREEN_TXT})}
{draw_ema(b1, e1, label="1H EMA50", label_pos="right")}
{badge(b1.bx(6), b1.py(102.2) - 24, "2", "act")}

{bottom_veto_strip("禁區紅線：屬偏逆勢反抽結構，嚴禁貪戀無限格局或無視 4H EMA50 / 1D 強阻力硬扛遭反殺。")}
'''
    return svg_shell("REV-08", {"judge": "判｜1H 回調、4H 仍在反側", "act": "做｜保守止盈鎖 4H EMA50", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 4H / 1H EMA50", split=False)


def gen_rev_09() -> str:
    # 100% 全寬左右雙框：原第三招永久淘汰（4H 看似碰 50，但 1H 實體已重重跌破 50）
    b4 = ChartBounds(56, 566, 88, 540, 88, 114, 6, pad_x=38)
    c4 = [
        (109.0, 110.0, 105.6, 106.2),
        (106.2, 106.8, 102.6, 103.2),
        (103.2, 103.8, 100.0, 100.8),
        (100.8, 102.0, 99.0, 101.4),
        (101.4, 102.4, 99.4, 100.4),
    ]
    e4 = [97.8, 98.3, 98.8, 99.3, 99.7]

    b1 = ChartBounds(634, 1144, 88, 540, 88, 114, 6, pad_x=38)
    c1 = [
        (109.0, 109.8, 106.0, 106.4),
        (106.4, 107.0, 103.0, 103.4),
        (103.4, 103.8, 99.6, 100.0),
        (100.0, 100.4, 94.4, 95.0),
        (95.0, 96.0, 91.2, 92.2),
    ]
    e1 = [101.6, 101.3, 100.8, 100.0, 99.1]

    body = f'''  <rect x="32" y="48" width="556" height="568" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.42"/>
  <text x="52" y="78" fill="#E2E8F0" font-size="17" font-weight="800">4H 看似碰觸 EMA50（誘多視覺陷阱）</text>
{draw_candles(b4, c4, width=28.0, hl={4: CYAN_BOS})}
{draw_ema(b4, e4, label="4H EMA50")}
{badge(b4.bx(4), b4.py(102.4) - 24, "1", "judge")}

  <rect x="612" y="48" width="556" height="568" fill="#23161D" fill-opacity="0.45" stroke="#F23645" stroke-width="1.1" stroke-opacity="0.45"/>
  <text x="632" y="78" fill="#FDA4AF" font-size="17" font-weight="800">1H 實體已跌破 EMA50 → 永久淘汰（勝率僅 38%）</text>
  <rect x="{b1.bx(3) - 34:.1f}" y="{b1.py(100.0):.1f}" width="260" height="{b1.py(88.8) - b1.py(100.0):.1f}" fill="#F23645" fill-opacity="0.14" stroke="#F23645" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="{b1.bx(3) + 96:.1f}" y="{b1.py(89.4):.1f}" fill="#FB7185" font-size="14" font-weight="800" text-anchor="middle">10 筆虧 6.5 筆・無條件棄單</text>
{draw_candles(b1, c1, width=28.0, hl={3: EMA50_RED, 4: EMA50_RED})}
{draw_ema(b1, e1, label="1H EMA50", label_pos="right")}
{badge(b1.bx(3), b1.py(101.6) - 24, "✕", "ban")}

{bottom_veto_strip("禁區紅線：見 1H 實體跌破 EMA50 即代表動能已失守，無條件永久淘汰原第三招，嚴禁誤當便宜買點。")}
'''
    return svg_shell("REV-09", {"judge": "判｜4H 碰 50 但 1H 實體破 50", "act": "做｜無條件跳過永久淘汰", "ban": "禁｜否決紅線"}, body, "歷史回測淘汰：勝率僅 38%", split=False)


def gen_rev_11() -> str:
    # 100% 全寬滿版：風險砍半至 -0.5R（拉緊縱向區間 90.5~108.5，消除上方大片空白）
    b = ChartBounds(52, 1148, 66, 598, 90.5, 108.5, 11, pad_x=40)
    candles = [
        (98.0, 99.0, 96.4, 98.5),   # idx 0: 進場點 98.0
        (98.5, 102.0, 98.0, 101.6),
        (101.6, 104.8, 101.2, 104.2), # 達 0.8~1.0R
        (104.2, 105.8, 103.0, 103.6), # 1st 受阻
        (103.6, 105.7, 102.8, 103.4), # 2nd 受阻
        (103.4, 105.6, 102.6, 103.2), # idx 5: 3rd 受阻停滯
    ]
    y_e = b.py(98.0)
    y_sl1 = b.py(92.0)   # -1.0R
    y_sl05 = b.py(95.0)  # -0.5R
    y_1r = b.py(104.0)   # +1.0R
    cx5 = b.bx(5)

    body = f'''  <line x1="56" y1="{y_1r:.1f}" x2="1144" y2="{y_1r:.1f}" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="6,4"/>
  <text x="1140" y="{y_1r - 8:.1f}" fill="#38BDF8" font-size="13.5" font-weight="800" text-anchor="end">浮盈達 0.8~1.0R ／ 連三次受阻 ／ 通道套通道</text>

  <line x1="56" y1="{y_e:.1f}" x2="1144" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="1140" y="{y_e - 8:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="end">進場價 0R（倉位 100% 不變，不出半倉）</text>

  <rect x="56" y="{y_e:.1f}" width="{cx5 - 56:.1f}" height="{y_sl1 - y_e:.1f}" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.34"/>
  <line x1="56" y1="{y_sl1:.1f}" x2="{cx5 + 120:.1f}" y2="{y_sl1:.1f}" stroke="#F23645" stroke-width="1.6" stroke-dasharray="5,4" stroke-opacity="0.6"/>
  <text x="70" y="{y_sl1 - 10:.1f}" fill="#FB7185" font-size="13.5" font-weight="800">初始止損 -1.0R</text>

  <rect x="{cx5:.1f}" y="{y_e:.1f}" width="{1144 - cx5:.1f}" height="{y_sl05 - y_e:.1f}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <line x1="{cx5:.1f}" y1="{y_sl05:.1f}" x2="1144" y2="{y_sl05:.1f}" stroke="#FBBF24" stroke-width="2.2"/>
  <text x="1140" y="{y_sl05 + 22:.1f}" fill="#FBBF24" font-size="15.5" font-weight="800" text-anchor="end">拉近止損砍半至 -0.5R（風險減半・利潤完整保留）</text>

  <path d="M {cx5 + 54:.1f},{y_sl1 - 6:.1f} L {cx5 + 54:.1f},{y_sl05 + 10:.1f}" fill="none" stroke="#FBBF24" stroke-width="2.6" marker-end="url(#arrA)"/>
  <text x="{cx5 + 70:.1f}" y="{(y_sl1 + y_sl05)/2 + 5:.1f}" fill="#FBBF24" font-size="13.5" font-weight="800">上移止損 50%</text>

  <rect x="{b.bx(3) - 24:.1f}" y="{b.py(106.4):.1f}" width="{cx5 - b.bx(3) + 48:.1f}" height="{b.py(102.2) - b.py(106.4):.1f}" fill="#38BDF8" fill-opacity="0.08" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5,4"/>

{draw_candles(b, candles, width=26.0, hl={0: GREEN_TXT, 5: AMBER_OB})}
{badge(b.bx(4), b.py(106.4) - 24, "1", "judge")}
{badge(cx5 + 168, y_sl05 - 26, "2", "act")}
{bottom_veto_strip("禁區紅線：動能回流嚴禁過早部分平倉（出半倉會嚴重稀釋大 R 倍數），更嚴禁逆向拉遠止損。")}
'''
    return svg_shell("REV-11", {"judge": "判｜0.8~1.0R 或連三阻停滯", "act": "做｜拉近止損砍半至 -0.5R", "ban": "禁｜否決紅線"}, body, "在途風控：倉位不變・只移止損", split=False)


def gen_rev_12() -> str:
    # 100% 全寬滿版：平價保護（BE）與 1H EMA50 三階移動止損
    b = ChartBounds(52, 1148, 64, 602, 92, 126, 13, pad_x=34)
    candles = [
        (96.0, 97.2, 94.8, 96.8),
        (96.8, 100.8, 96.4, 100.2),
        (100.2, 104.2, 99.8, 103.6),  # idx 2: 觸首個 Pivot → 推 BE
        (103.6, 104.2, 101.6, 102.2),
        (102.2, 107.6, 101.8, 107.0),
        (107.0, 111.4, 106.4, 110.8),
        (110.8, 111.6, 108.2, 108.8),
        (108.8, 115.2, 108.4, 114.6),
        (114.6, 119.8, 114.0, 119.0),
        (119.0, 120.2, 116.4, 117.2), # idx 9: 大浮盈結構前低 116.4
        (117.2, 124.2, 116.8, 123.4),
    ]
    ema = [94.4, 95.0, 96.0, 97.0, 98.4, 100.4, 102.0, 104.2, 107.0, 109.2, 112.0]
    y_e = b.py(96.0)
    y_piv = b.py(104.0)

    body = f'''  <line x1="56" y1="{y_piv:.1f}" x2="{b.bx(4):.1f}" y2="{y_piv:.1f}" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="6,4"/>
  <text x="64" y="{y_piv - 8:.1f}" fill="#C084FC" font-size="13" font-weight="800">首個 Pivot（觸及推 BE）</text>

  <polyline points="{b.bx(2):.1f},{y_e:.1f} {b.bx(5):.1f},{y_e:.1f} {b.bx(5):.1f},{b.py(100.4):.1f} {b.bx(8):.1f},{b.py(104.2):.1f} {b.bx(8):.1f},{b.py(115.6):.1f} {b.bx(10) + 60:.1f},{b.py(115.6):.1f}"
            fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="{b.bx(3.3):.1f}" y="{y_e + 19:.1f}" fill="#34D399" font-size="13.5" font-weight="800">① 推平價保護 BE (0R)</text>
  <text x="{b.bx(6.3):.1f}" y="{b.py(102.0) + 26:.1f}" fill="#34D399" font-size="13.5" font-weight="800">② 沿 1H EMA50 後方移損</text>
  <text x="{b.bx(9.8):.1f}" y="{b.py(115.6) + 20:.1f}" fill="#34D399" font-size="13.5" font-weight="800" text-anchor="middle">③ 大浮盈緊追 1H 結構前低</text>

{draw_candles(b, candles, width=25.0, hl={2: PURPLE_PIVOT, 9: GREEN_TXT})}
{draw_ema(b, ema, label="1H EMA50")}
{badge(b.bx(2), b.py(104.2) - 26, "1", "judge")}
{badge(b.bx(9), b.py(120.2) - 26, "2", "act")}
{bottom_veto_strip("禁區紅線：嚴禁過早設固定止盈天花板或剛浮盈就手動鎖死，交給三階移動止損直到打破 1H 結構才離場。")}
'''
    return svg_shell("REV-12", {"judge": "判｜觸首個 Pivot 或拉開浮盈", "act": "做｜BE → EMA50 → 結構三階移損", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 1H EMA50", split=False)


def gen_rev_13() -> str:
    # 100% 全寬滿版：8 小時時間止損
    b = ChartBounds(52, 1148, 72, 596, 94.5, 104.5, 12, pad_x=34)
    candles = [
        (96.0, 97.6, 95.2, 97.2),
        (97.2, 100.4, 96.8, 99.8),  # idx 1: 進場點
        (99.8, 101.2, 99.0, 100.4), # 1H
        (100.4, 101.4, 99.2, 99.6), # 2H
        (99.6, 101.0, 98.8, 100.2), # 3H
        (100.2, 101.3, 99.1, 99.5), # 4H
        (99.5, 100.9, 98.9, 100.1), # 5H
        (100.1, 101.2, 99.0, 99.4), # 6H
        (99.4, 100.8, 98.8, 99.9),  # 7H
        (99.9, 101.0, 98.9, 99.6),  # idx 9: 第 8 根 1H 仍無動能
    ]
    x0, x1 = b.bx(2) - 22, b.bx(9) + 22
    yt, yb = b.py(102.2), b.py(98.0)
    ye = b.py(99.8)

    body = f'''  <rect x="{x0:.1f}" y="{yt:.1f}" width="{x1 - x0:.1f}" height="{yb - yt:.1f}" fill="#F59E0B" fill-opacity="0.12" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="6,4"/>
  <text x="{(x0+x1)/2:.1f}" y="{yt - 14:.1f}" fill="#FBBF24" font-size="16" font-weight="800" text-anchor="middle">連續 8 根 1H 橫盤無動能（OB 屢觸無法衝出）</text>

  <line x1="56" y1="{ye:.1f}" x2="1144" y2="{ye:.1f}" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,3" stroke-opacity="0.6"/>
  <text x="1140" y="{ye - 10:.1f}" fill="#94A3B8" font-size="13" font-weight="700" text-anchor="end">保本平倉線</text>

  <path d="M {b.bx(9) + 28:.1f},{b.py(99.6):.1f} L {b.bx(9) + 148:.1f},{b.py(99.6):.1f}" fill="none" stroke="#34D399" stroke-width="2.4" marker-end="url(#arrG)"/>
  <text x="{b.bx(9) + 88:.1f}" y="{b.py(99.6) + 24:.1f}" fill="#34D399" font-size="14.5" font-weight="800" text-anchor="middle">立即主動平倉保本</text>

  {"".join(f'<text x="{b.bx(i+2):.1f}" y="{yb + 22:.1f}" fill="#94A3B8" font-size="12.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">{i+1}H</text>' for i in range(8))}

{draw_candles(b, candles, width=25.0, hl={9: GREEN_TXT})}
{badge((x0+x1)/2, yt - 46, "1", "judge")}
{badge(b.bx(9) + 88, b.py(99.6) - 28, "2", "act")}
{bottom_veto_strip("禁區紅線：久盤先掃損再飛的機率遠高於離場後直飛，達 8H 切勿減半幻想硬扛，果斷抽身保本。")}
'''
    return svg_shell("REV-13", {"judge": "判｜連走 8 根 1H 無動能", "act": "做｜主動手動平倉保本離場", "ban": "禁｜否決紅線"}, body, "時間風控：1H 時框 8 根上限", split=False)


# ==============================================================================
# 左右雙區精品版（皆具真實幾何/K 線反例）：REV-02, 03, 06, 07, 10
# ==============================================================================

def gen_rev_02() -> str:
    b = ChartBounds(46, 756, 76, 560, 90, 122, 10, pad_x=34)
    candles = [
        (96.0, 98.2, 94.5, 97.4),
        (97.4, 99.0, 96.2, 96.8),
        (96.8, 100.2, 96.0, 99.6),
        (99.6, 101.8, 98.5, 101.2),
        (101.2, 103.5, 100.0, 102.6),
        (102.6, 114.6, 102.0, 113.8),
    ]
    ema = [94.2, 95.0, 95.9, 97.0, 98.3, 100.2]
    cx5 = b.bx(5)
    y_top, y_bot = b.py(114.6), b.py(102.0)
    h_tot = y_bot - y_top
    y_t2 = y_top + h_tot * 2.0 / 3.0

    body = f'''  <rect x="{cx5 + 24:.1f}" y="78" width="248" height="{b.py(113.8) - 78:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <text x="{cx5 + 148:.1f}" y="124" fill="#34D399" font-size="15.5" font-weight="800" text-anchor="middle">上方空間開闊</text>
  <text x="{cx5 + 148:.1f}" y="148" fill="#94A3B8" font-size="13" font-weight="600" text-anchor="middle">無 1D EMA50 / 月 Pivot 阻擋</text>
  <path d="M {cx5 + 48:.1f},{b.py(113.8) - 8:.1f} L {cx5 + 148:.1f},176" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

  <rect x="{cx5 - 52:.1f}" y="{y_top:.1f}" width="104" height="{h_tot/3:.1f}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.1" stroke-dasharray="4,3"/>
  <line x1="{cx5 - 52:.1f}" y1="{y_t2:.1f}" x2="{cx5 + 52:.1f}" y2="{y_t2:.1f}" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3" stroke-opacity="0.6"/>
  <text x="{cx5 - 60:.1f}" y="{y_top + h_tot/6 + 4:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="end">極端上 1/3 收盤</text>

{draw_candles(b, candles, width=26.0, hl={5: CYAN_BOS})}
{draw_ema(b, ema, label="1D EMA50")}
{badge(cx5, y_top - 26, "1", "judge")}
{badge(cx5 + 148, 86, "2", "act")}

{right_veto_header()}
  <line x1="830" y1="146" x2="972" y2="146" stroke="#C084FC" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="901" y="138" fill="#C084FC" font-size="12" font-weight="800" text-anchor="middle">月 Pivot</text>
  <rect x="844" y="146" width="114" height="72" fill="#F23645" fill-opacity="0.14"/>
  <line x1="830" y1="218" x2="972" y2="218" stroke="#F23645" stroke-width="2.2"/>
  <text x="901" y="236" fill="#F23645" font-size="12" font-weight="800" text-anchor="middle">1D EMA50</text>
  <text x="901" y="187" fill="#FDA4AF" font-size="13" font-weight="800" text-anchor="middle">夾心卡位區</text>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 夾在雙障礙間</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">尷尬卡位直接觀望</text>
{veto_divider()}
  <line x1="864" y1="378" x2="864" y2="496" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="855" y="454" width="18" height="26" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <line x1="902" y1="398" x2="902" y2="492" stroke="#64748B" stroke-width="2"/>
  <rect x="893" y="414" width="18" height="58" fill="#161A23" stroke="#64748B" stroke-width="1.2"/>
  <line x1="940" y1="406" x2="940" y2="496" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="931" y="422" width="18" height="54" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.2"/>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 釘形／高重疊 K</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">未收極端 1/3 即無效</text>
'''
    return svg_shell("REV-02", {"judge": "判｜前日 K 收極端前 1/3", "act": "做｜確認前方開闊無障礙", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 1D EMA50")


def gen_rev_03() -> str:
    b = ChartBounds(46, 756, 76, 560, 90, 118, 12, pad_x=28)
    candles = [
        (95.0, 96.4, 94.0, 95.8),
        (95.8, 97.6, 95.2, 97.2),
        (97.2, 102.0, 96.8, 101.6),
        (101.6, 107.2, 101.0, 106.6),
        (106.6, 110.2, 105.8, 109.4),
        (109.4, 109.8, 107.4, 107.8),
        (107.8, 108.2, 105.6, 106.0),
        (106.0, 106.5, 103.8, 104.2),
        (104.2, 104.8, 101.4, 102.4),
    ]
    ema = [94.2, 94.8, 95.8, 97.3, 99.0, 100.1, 100.9, 101.4, 101.6]
    y_pdh = b.py(113.0)
    cx4, cx8 = b.bx(4), b.bx(8)

    body = f'''  <line x1="46" y1="{y_pdh:.1f}" x2="756" y2="{y_pdh:.1f}" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="7,5"/>
  <text x="752" y="{y_pdh - 8:.1f}" fill="#C084FC" font-size="13.5" font-weight="800" text-anchor="end">PDH 昨日高點（回調前嚴禁觸碰）</text>

  <line x1="{cx4:.1f}" y1="{y_pdh + 4:.1f}" x2="{cx4:.1f}" y2="{b.py(110.2) - 4:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="3,3"/>
  <text x="{cx4 + 22:.1f}" y="{(y_pdh + b.py(110.2))/2 + 4:.1f}" fill="#34D399" font-size="12.5" font-weight="800">全程留在 PDH 內 ✓</text>

  <path d="M {cx4 + 18:.1f},{b.py(109.2):.1f} L {cx8 - 10:.1f},{b.py(104.6):.1f}" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5,4" stroke-opacity="0.7"/>
  <text x="{(cx4+cx8)/2 + 24:.1f}" y="{(b.py(109.2)+b.py(104.6))/2 - 12:.1f}" fill="#38BDF8" font-size="12.5" font-weight="700">低動能慢回調</text>

  <path d="M {cx8 + 22:.1f},{b.py(102.6):.1f} Q {cx8 + 80:.1f},{b.py(108.0):.1f} {cx8 + 135:.1f},{y_pdh + 14:.1f}" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=20.0, hl={8: GREEN_TXT})}
{draw_ema(b, ema, label="1H EMA50")}
{badge(cx4, b.py(110.2) - 22, "1", "judge")}
{badge(cx8, b.py(104.8) - 22, "2", "act")}

{right_veto_header()}
  <line x1="828" y1="158" x2="976" y2="158" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="974" y="150" fill="#C084FC" font-size="11.5" font-weight="700" text-anchor="end">PDH</text>
  <polyline points="838,244 878,142 918,214 962,256" fill="none" stroke="#F23645" stroke-width="2.4" marker-end="url(#arrR)"/>
  <circle cx="878" cy="142" r="5" fill="#F23645"/>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 先碰/破 PDH</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">易成假突破反轉跳過</text>
{veto_divider()}
  <polyline points="838,488 874,404 904,488 946,472" fill="none" stroke="#94A3B8" stroke-width="2.2"/>
  <line x1="830" y1="482" x2="974" y2="482" stroke="#F23645" stroke-width="1.8"/>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ V型急砸／橫盤</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">動能消耗過度不進</text>
'''
    return svg_shell("REV-03", {"judge": "判｜慢回調全程未碰昨日高低", "act": "做｜確認安全後切 4H/1H 看力竭", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 1H EMA50")


def gen_dual_tf_sub(code, titles, top_label, bot_label, c_top, e_top, hl_top, c_bot, e_bot, hl_bot, b1_pos, b2_pos, v1_svg, v1_t1, v1_t2, v2_svg, v2_t1, v2_t2):
    bt = ChartBounds(46, 756, 84, 304, 88, 116, len(c_top), pad_x=32)
    bb = ChartBounds(46, 756, 366, 588, 88, 116, len(c_bot), pad_x=32)
    body = f'''  <rect x="30" y="50" width="742" height="270" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.4"/>
  <text x="48" y="76" fill="#E2E8F0" font-size="16" font-weight="800">{top_label}</text>
{draw_candles(bt, c_top, width=19.0, hl=hl_top)}
{draw_ema(bt, e_top, label="4H EMA50")}
{badge(bt.bx(b1_pos[0]), bt.py(b1_pos[1]), "1", "judge")}

  <rect x="30" y="334" width="742" height="272" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.4"/>
  <text x="48" y="360" fill="#E2E8F0" font-size="16" font-weight="800">{bot_label}</text>
{draw_candles(bb, c_bot, width=19.0, hl=hl_bot)}
{draw_ema(bb, e_bot, label="1H EMA50")}
{badge(bb.bx(b2_pos[0]), bb.py(b2_pos[1]), "2", "act")}

{right_veto_header()}
{v1_svg}
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">{v1_t1}</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">{v1_t2}</text>
{veto_divider()}
{v2_svg}
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">{v2_t1}</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">{v2_t2}</text>
'''
    return svg_shell(code, titles, body, "唯一均線：紅 4H / 1H EMA50")


def gen_rev_06() -> str:
    c_top = [(94,96,93,95.5),(95.5,100,95,99.4),(99.4,106,99,105.5),(105.5,111,105,110.2),(110.2,111,107,107.6),(107.6,108,104,104.6),(104.6,105.2,100.8,101.8),(101.8,103.5,99.8,102.6)]
    e_top = [93.2,94.0,95.2,96.8,98.0,98.9,99.6,100.2]
    c_bot = [(95,97,94,96.4),(96.4,102,96,101.4),(101.4,107,101,106.5),(106.5,110.5,106,109.6),(109.6,110,106.5,107.0),(107.0,107.5,103.5,104.2),(104.2,104.6,100.4,101.6),(101.6,104.0,100.0,103.0)]
    e_bot = [94.0,94.8,96.0,97.4,98.4,99.2,99.8,100.3]
    v1 = '  <line x1="828" y1="154" x2="972" y2="154" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/><polyline points="838,242 882,140 930,224" fill="none" stroke="#F23645" stroke-width="2.3" marker-end="url(#arrR)"/>'
    v2 = '  <line x1="828" y1="446" x2="972" y2="446" stroke="#F23645" stroke-width="2.0"/><rect x="886" y="446" width="18" height="44" fill="#161A23" stroke="#F23645" stroke-width="1.6"/>'
    return gen_dual_tf_sub(
        "REV-06", {"judge": "判｜4H＋1H 雙時框同步踩 50", "act": "做｜切 5M 等 BOS 確認進場", "ban": "禁｜否決紅線"},
        "4H 同步回調踩穩 EMA50（雙時框共振）", "1H 同步慢回調踩穩 EMA50 → 切 5M 等 BOS",
        c_top, e_top, {7: CYAN_BOS}, c_bot, e_bot, {7: GREEN_TXT}, (7, 108.0), (7, 108.5),
        v1, "❌ 回調前已碰 PDH", "違反 0721 直接跳過", v2, "❌ 1H 實體破 EMA50", "動能結構失效不做"
    )


def gen_rev_07() -> str:
    c_top = [(96,99,95.5,98.5),(98.5,103,98,102.5),(102.5,107,102,106.4),(106.4,111,106,110.4),(110.4,113.5,109.8,112.8),(112.8,113.2,110.2,110.8),(110.8,111.5,109.2,110.0),(110.0,112.0,109.0,111.4)]
    e_top = [92.0,92.8,93.8,95.0,96.4,97.6,98.6,99.5]
    c_bot = [(95,97,94,96.4),(96.4,102,96,101.4),(101.4,107.5,101,106.8),(106.8,110.5,106,109.8),(109.8,110.2,106.8,107.2),(107.2,107.6,103.8,104.4),(104.4,104.8,100.6,101.8),(101.8,104.0,100.2,103.2)]
    e_bot = [94.0,94.8,96.0,97.4,98.4,99.2,99.8,100.4]
    v1 = '  <line x1="828" y1="154" x2="972" y2="154" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/><rect x="844" y="154" width="112" height="58" fill="#F23645" fill-opacity="0.14"/><line x1="828" y1="212" x2="972" y2="212" stroke="#F23645" stroke-width="2.0"/>'
    v2 = '  <rect x="848" y="402" width="104" height="44" fill="#10B981" fill-opacity="0.14"/><rect x="848" y="446" width="104" height="56" fill="#F23645" fill-opacity="0.18"/><text x="900" y="428" fill="#34D399" font-size="13" font-weight="800" text-anchor="middle">空間 0.8R</text>'
    return gen_dual_tf_sub(
        "REV-07", {"judge": "判｜4H 順勢側＋1H 回調 EMA50", "act": "做｜順 1D 趨勢延伸大空間", "ban": "禁｜否決紅線"},
        "4H 維持在 EMA50 順勢側（僅節奏放慢・未碰 50）", "1H 慢回調踩穩 EMA50 → 順 1D 看大空間",
        c_top, e_top, {7: CYAN_BOS}, c_bot, e_bot, {7: GREEN_TXT}, (7, 114.2), (7, 108.5),
        v1, "❌ 1D 卡雙障礙", "夾在 EMA50／月 Pivot", v2, "❌ 空間 &lt; 1:1.2R", "無保本空間直接跳過"
    )


def gen_rev_10() -> str:
    # 直接繼承 REV-05 終極黃金 K 線骨架（100% 同等舒展比例、0 穿字、0 落差）
    # 在 REV-05 基礎上高亮左段「亞盤區間」＋ 第 4 根長下影「★ 亞盤 Sweep（加分）」＋ 1H 影線外 SL 規格
    body = '''  <!-- 亞盤區間（Asia Session）淡紫框：包住前 4 根震盪 K 棒，不壓縮任何比例 -->
  <rect x="38.0" y="318.0" width="162.0" height="118.0" fill="#A78BFA" fill-opacity="0.08" stroke="#A78BFA" stroke-width="1.1" stroke-dasharray="4,3" stroke-opacity="0.65"/>
  <text x="119.0" y="308.0" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="middle">亞盤區間 (Asia)</text>
  <line x1="38.0" y1="436.0" x2="246.0" y2="436.0" stroke="#C084FC" stroke-width="1.3" stroke-dasharray="5,4" stroke-opacity="0.78"/>

  <!-- Fib 100% -> 0% 極淡錨點 -->
  <line x1="219.9" y1="527.2" x2="422.2" y2="134.9" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.32"/>
  <circle cx="219.9" cy="527.2" r="5.5" fill="#C084FC" fill-opacity="0.32" stroke="#C084FC" stroke-width="1.6"/>
  <circle cx="422.2" cy="134.9" r="3" fill="#94A3B8" fill-opacity="0.72"/>
  <text x="422.2" y="125.9" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">Fib 0%</text>
  <text x="219.9" y="568.0" fill="#C084FC" font-size="12.5" font-weight="800" text-anchor="middle">★ Sweep 亞盤低點（加分）</text>

  <!-- TP = 3.0R / SL = 1.0R 柔和 1px 細框盒 -->
  <rect x="584.1" y="102.2" width="181.9" height="333.5" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <rect x="584.1" y="435.7" width="181.9" height="111.2" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.38"/>
  <text x="594.1" y="124.2" fill="#34D399" font-size="15" font-weight="800" text-anchor="start">TP = 3.0R</text>
  <text x="758.0" y="536.8" fill="#FB7185" font-size="13" font-weight="800" text-anchor="end">SL = 1.0R（1H 影線外+點差）</text>

  <!-- 藍色 OTE 60%~79% -->
  <rect x="422.2" y="370.3" width="183.9" height="74.5" fill="#38BDF8" fill-opacity="0.07" stroke="#38BDF8" stroke-width="1.1" stroke-dasharray="5,4" stroke-opacity="0.6"/>
  <text x="428.2" y="386.3" fill="#38BDF8" font-size="12.5" font-weight="700">OTE 60%~79%</text>
  <text x="416.2" y="374.3" fill="#38BDF8" font-size="11" font-weight="700" text-anchor="end" font-family="ui-monospace,monospace">60%</text>
  <text x="416.2" y="448.8" fill="#38BDF8" font-size="11" font-weight="700" text-anchor="end" font-family="ui-monospace,monospace">79%</text>

  <!-- 琥珀金未測 OB（右緣收齊進場棒、文字在紅 EMA50 下方 0 穿字） -->
  <rect x="289.8" y="433.1" width="304.3" height="52.3" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="442.0" y="474.4" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="middle">未測 OB (可切 3M)</text>

  <!-- BOS 線 ＋ Limit 線 ＋ SL 線 -->
  <line x1="126.9" y1="318.0" x2="415.8" y2="318.0" stroke="#E2E8F0" stroke-width="1.8" stroke-dasharray="6,4" stroke-opacity="0.85"/>
  <text x="422.0" y="322.5" fill="#E2E8F0" font-size="14" font-weight="800">BOS</text>
  <line x1="568.1" y1="435.7" x2="766.0" y2="435.7" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="203.9" y1="546.8" x2="766.0" y2="546.8" stroke="#F23645" stroke-width="1.8"/>

  <!-- 14 根黃金比例直角 K 棒（與 REV-05 完全同頻） -->
  <line x1="58.0" y1="350.7" x2="58.0" y2="422.6" stroke="#64748B" stroke-width="2"/>
  <rect x="48.5" y="370.3" width="19.0" height="39.2" fill="#161A23" stroke="#64748B" stroke-width="1.35"/>
  <line x1="98.5" y1="337.6" x2="98.5" y2="416.1" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="89.0" y="357.2" width="19.0" height="52.3" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.35"/>
  <line x1="138.9" y1="318.0" x2="138.9" y2="376.8" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="129.4" y="333.7" width="19.0" height="23.5" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.35"/>
  <line x1="179.4" y1="328.5" x2="179.4" y2="435.7" stroke="#64748B" stroke-width="2"/>
  <rect x="169.9" y="333.7" width="19.0" height="88.9" fill="#161A23" stroke="#64748B" stroke-width="1.35"/>
  <!-- idx 4: 倫敦盤長下影 Sweep 亞盤低點（紫框高亮） -->
  <line x1="219.9" y1="412.2" x2="219.9" y2="527.2" stroke="#C084FC" stroke-width="2.2"/>
  <rect x="210.4" y="422.6" width="19.0" height="58.8" fill="#161A23" stroke="#C084FC" stroke-width="2.0"/>
  <line x1="260.4" y1="425.2" x2="260.4" y2="490.6" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="250.9" y="433.1" width="19.0" height="48.4" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.35"/>
  <line x1="300.8" y1="420.0" x2="300.8" y2="485.4" stroke="#64748B" stroke-width="2"/>
  <rect x="291.3" y="433.1" width="19.0" height="41.8" fill="#161A23" stroke="#64748B" stroke-width="1.35"/>
  <line x1="341.3" y1="337.6" x2="341.3" y2="477.5" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="331.8" y="346.8" width="19.0" height="128.2" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.35"/>
  <line x1="381.8" y1="219.9" x2="381.8" y2="357.2" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="372.3" y="236.9" width="19.0" height="109.8" fill="#8B9BB4" stroke="#38BDF8" stroke-width="2.2"/>
  <line x1="422.2" y1="134.9" x2="422.2" y2="250.0" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="412.7" y="154.5" width="19.0" height="82.4" fill="#8B9BB4" stroke="#CBD5E1" stroke-width="1.35"/>
  <line x1="462.7" y1="148.0" x2="462.7" y2="233.0" stroke="#64748B" stroke-width="2"/>
  <rect x="453.2" y="154.5" width="19.0" height="69.3" fill="#161A23" stroke="#64748B" stroke-width="1.35"/>
  <line x1="503.2" y1="213.4" x2="503.2" y2="304.9" stroke="#64748B" stroke-width="2"/>
  <rect x="493.7" y="223.8" width="19.0" height="70.6" fill="#161A23" stroke="#64748B" stroke-width="1.35"/>
  <line x1="543.6" y1="281.4" x2="543.6" y2="376.8" stroke="#64748B" stroke-width="2"/>
  <rect x="534.1" y="294.5" width="19.0" height="69.3" fill="#161A23" stroke="#64748B" stroke-width="1.35"/>
  <line x1="584.1" y1="354.6" x2="584.1" y2="446.2" stroke="#64748B" stroke-width="2"/>
  <rect x="574.6" y="363.8" width="19.0" height="48.4" fill="#161A23" stroke="#34D399" stroke-width="2.2"/>

  <!-- 進場當下預期方向（純淨無未來 K 棒） -->
  <path d="M 604.0,408.0 Q 658.0,272.0 736.0,116.0" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.78" marker-end="url(#arrG)"/>

  <!-- 紅 5M EMA50（精準托底、0 穿字） -->
  <polyline points="58.0,537.7 98.5,531.2 138.9,524.6 179.4,522.0 219.9,523.3 260.4,520.7 300.8,518.1 341.3,511.5 381.8,502.4 422.2,491.9 462.7,485.4 503.2,481.5 543.6,477.5 584.1,473.6" fill="none" stroke="#F23645" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="36.0" y="555.7" fill="#F23645" font-size="13" font-weight="800">5M EMA50</text>

  <polygon points="584.1,437.7 577.6,448.7 590.6,448.7" fill="#34D399"/>
  <text x="600.0" y="447.7" fill="#34D399" font-size="12" font-weight="800">Limit 進場</text>

  <circle cx="381.8" cy="195.9" r="13.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.6"/>
  <text x="381.8" y="200.9" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">1</text>
  <circle cx="584.1" cy="330.6" r="13.5" fill="#059669" stroke="#D1FAE5" stroke-width="1.6"/>
  <text x="584.1" y="335.6" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">2</text>

  <circle cx="836" cy="40" r="10.5" fill="#F23645"/>
  <line x1="831" y1="35" x2="841" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="841" y1="35" x2="831" y2="45" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <text x="858" y="48" fill="#FDA4AF" font-size="19.5" font-weight="800">兩大否決禁區（觸犯即跳過）</text>

  <!-- 上格：硬縮 SL 湊 1:3R -->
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
  <text x="1086" y="476" fill="#CBD5E1" font-size="15.5" font-weight="600" text-anchor="middle">寧可錯過，絕不追高</text>'''
    return svg_shell("REV-10", {"judge": "判｜BOS ＋ 亞盤 Sweep 加分", "act": "做｜三重共振掛 Limit ＋ 外側 SL", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 5M EMA50")


GENERATORS = {
    "REV-01_rev_tf_4.svg": gen_rev_01,
    "REV-02_rev_d1.svg": gen_rev_02,
    "REV-03_rev_1h.svg": gen_rev_03,
    "REV-04_rev_4h.svg": gen_rev_04,
    "REV-06_rev_sub_1.svg": gen_rev_06,
    "REV-07_rev_sub_2.svg": gen_rev_07,
    "REV-08_rev_sub_3.svg": gen_rev_08,
    "REV-09_rev_sub_ban.svg": gen_rev_09,
    "REV-10_rev_tl_entry.svg": gen_rev_10,
    "REV-11_rev_tl_be.svg": gen_rev_11,
    "REV-12_rev_tl_trail.svg": gen_rev_12,
    "REV-13_rev_tl_time_exit.svg": gen_rev_13,
}


def main():
    for fname, fn in GENERATORS.items():
        svg_txt = fn()
        ET.fromstring(svg_txt)
        (OUT_DIR / fname).write_text(svg_txt, encoding="utf-8")
        print(f"[OK] {fname}")
    print(f"Done! Regenerated {len(GENERATORS)} REV SVGs (v2.1 dual-layout).")


if __name__ == "__main__":
    main()
