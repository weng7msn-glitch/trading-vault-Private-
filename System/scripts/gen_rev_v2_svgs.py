#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
第一軌 REV 動能回流 v2 數據驅動 SVG 批次生成器
==============================================
嚴格繼承 REV-05 終極黃金標準：
  - 1200x640 (16:9) 透明無框、無背景網格
  - 左上等寬防呆碼 REV-XX、左 64% 主圖 ＋ 淡分隔線 (0.42) ＋ 右 36% 兩大否決禁區
  - 銳利直角 K 棒（灰藍牛 K #8B9BB4 / 深炭熊 K #161A23）、纖細 2.0px 紅 EMA50
  - 琥珀金 OB (#F59E0B) vs 翡翠綠 TP (#10B981) 清晰區分、柔和 1px 細框
  - 方案 A 語意對齊：藍 1 (判) / 綠 2 (做) / 紅 ✕ (禁)
  - 進場圖採純當下視角（不畫實心未來 K 棒）
"""
import json
import shutil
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
BAK_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/_策略圖解_備份"


def svg_shell(code: str, titles: dict, body: str, right_note: str = "唯一均線：紅 EMA50") -> str:
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")
    return f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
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
    <marker id="arrA" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <polygon points="0,1 7,4 0,7" fill="#FBBF24"/>
    </marker>
  </defs>
  <line x1="796" y1="22" x2="796" y2="618" stroke="#3B455B" stroke-width="1.2" stroke-opacity="0.42"/>
  <text x="20" y="28" fill="#64748B" font-size="12.5" font-weight="700" font-family="ui-monospace,monospace" opacity="0.72">{code}</text>
  <text x="768" y="28" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">{right_note}</text>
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


def draw_candles(b: ChartBounds, candles, width=18.0, hl=None) -> str:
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
        sw = "2.2" if idx in hl else "1.3"
        out.append(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="1.9"/>')
        out.append(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{body_h:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    return "\n".join(out)


def draw_ema(b: ChartBounds, vals, label="EMA50", label_pos="left") -> str:
    pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))
    lbl = ""
    if label:
        if label_pos == "left":
            lbl = f'\n  <text x="{b.x0 + 2:.1f}" y="{b.py(vals[0]) + 17:.1f}" fill="{EMA50_RED}" font-size="12.5" font-weight="800">{label}</text>'
        elif label_pos == "right":
            lbl = f'\n  <text x="{b.bx(len(vals)-1) - 2:.1f}" y="{b.py(vals[-1]) - 8:.1f}" fill="{EMA50_RED}" font-size="12.5" font-weight="800" text-anchor="end">{label}</text>'
    return f'  <polyline points="{pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>{lbl}'


# ==============================================================================
# 12 張 REV 策略圖定義
# ==============================================================================

def gen_rev_01() -> str:
    # 標準四分屏｜1D / 4H / 1H / 5M 與唯一紅 EMA50
    def mini_pane(x, y, w, h, tf, tag, ema_pts, bars, extra=""):
        parts = [
            f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#19202D" fill-opacity="0.55" stroke="#3B455B" stroke-width="1" stroke-opacity="0.5"/>',
            f'  <text x="{x + 12}" y="{y + 24}" fill="#E2E8F0" font-size="15.5" font-weight="800">{tf}</text>',
            f'  <text x="{x + w - 12}" y="{y + 23}" fill="#94A3B8" font-size="11.5" font-weight="600" text-anchor="end">{tag}</text>',
            extra,
            f'  <polyline points="{ema_pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round"/>',
        ]
        for bx, by, bh, bull in bars:
            f_c = BULL_FILL if bull else BEAR_FILL
            s_c = BULL_STROKE if bull else BEAR_STROKE
            parts.append(f'  <line x1="{bx}" y1="{by-8}" x2="{bx}" y2="{by+bh+8}" stroke="{s_c}" stroke-width="1.5"/>')
            parts.append(f'  <rect x="{bx-6}" y="{by}" width="12" height="{bh}" fill="{f_c}" stroke="{s_c}" stroke-width="1.1"/>')
        return "\n".join(parts)

    p1 = mini_pane(
        28, 56, 356, 250, "1D 日線", "上月高低 ＋ 空間",
        "44,265 110,252 180,235 260,210 356,182",
        [(70,220,32,1),(110,195,35,1),(150,170,38,1),(190,152,26,0),(230,132,36,1),(275,112,34,1),(320,96,28,1)],
        '  <line x1="36" y1="84" x2="372" y2="84" stroke="#C084FC" stroke-width="1.2" stroke-dasharray="5,4" stroke-opacity="0.65"/>\n'
        '  <text x="368" y="79" fill="#C084FC" font-size="10.5" font-weight="700" text-anchor="end">上月高 / 月 Pivot</text>'
    )
    p2 = mini_pane(
        404, 56, 366, 250, "4H 四小時", "上週高低 ＋ 定新三招",
        "420,258 490,246 565,232 645,214 745,198",
        [(450,212,28,1),(490,185,34,1),(530,164,28,1),(570,174,26,0),(610,192,24,0),(655,182,30,1),(700,156,34,1)],
        '  <line x1="414" y1="108" x2="758" y2="108" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="5,4" stroke-opacity="0.6"/>\n'
        '  <text x="754" y="102" fill="#38BDF8" font-size="10.5" font-weight="700" text-anchor="end">上週高</text>'
    )
    p3 = mini_pane(
        28, 326, 356, 272, "1H 一小時", "昨日高低 ＋ 慢回調 EMA50",
        "44,548 115,536 190,518 270,498 356,482",
        [(70,496,34,1),(110,456,42,1),(150,428,32,1),(190,440,26,0),(230,462,28,0),(270,478,22,0),(315,468,26,1)],
        '  <line x1="36" y1="384" x2="372" y2="384" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="5,4" stroke-opacity="0.7"/>\n'
        '  <text x="368" y="378" fill="#FBBF24" font-size="10.5" font-weight="700" text-anchor="end">PDH 昨日高（禁碰）</text>'
    )
    p4 = mini_pane(
        404, 326, 366, 272, "5M 執行圖", "純 P 軸 ＋ Killzones",
        "420,552 495,542 575,526 655,508 745,492",
        [(448,506,24,1),(484,482,28,1),(520,452,34,1),(556,464,22,0),(592,482,24,0),(628,494,20,0),(666,472,30,1)],
        '  <rect x="430" y="362" width="90" height="224" fill="#38BDF8" fill-opacity="0.06"/>\n'
        '  <text x="475" y="376" fill="#38BDF8" font-size="10" font-weight="700" text-anchor="middle" opacity="0.8">亞盤 KZ</text>\n'
        '  <rect x="572" y="362" width="110" height="224" fill="#10B981" fill-opacity="0.06"/>\n'
        '  <text x="627" y="376" fill="#34D399" font-size="10" font-weight="700" text-anchor="middle" opacity="0.8">倫敦 KZ</text>\n'
        '  <line x1="414" y1="414" x2="758" y2="414" stroke="#10B981" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.6"/>\n'
        '  <text x="754" y="408" fill="#34D399" font-size="10.5" font-weight="700" text-anchor="end">Pivot 純 P 線（關 S/R）</text>'
    )
    body = f'''{p1}
{p2}
{p3}
{p4}
{badge(386, 56, "1", "judge")}
{badge(404, 326, "2", "act")}
  <text x="400" y="622" fill="#94A3B8" font-size="12.5" font-weight="700" text-anchor="middle">全域同步：商品 ＋ 十字準線 ＋ 時間 ｜ 統一 America/New_York 紐約時區</text>

{right_veto_header()}
  <!-- 上禁區：均線蜘蛛網 -->
  <polyline points="834,218 900,192 965,176" fill="none" stroke="#F23645" stroke-width="2.0"/>
  <polyline points="834,196 900,174 965,152" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="4,3"/>
  <polyline points="834,242 900,226 965,214" fill="none" stroke="#FBBF24" stroke-width="1.8" stroke-dasharray="4,3"/>
  <polyline points="834,170 900,162 965,140" fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="2,3"/>
  <text x="900" y="266" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle">EMA20 / 200 蜘蛛網</text>
  <text x="1084" y="188" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 嚴禁掛 EMA20/200</text>
  <text x="1084" y="218" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">主版面唯一紅 EMA50</text>
{veto_divider()}
  <!-- 下禁區：六分屏與 S/R 雜訊 -->
  <rect x="836" y="388" width="128" height="96" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <line x1="879" y1="388" x2="879" y2="484" stroke="#64748B" stroke-width="1"/>
  <line x1="922" y1="388" x2="922" y2="484" stroke="#64748B" stroke-width="1"/>
  <line x1="836" y1="436" x2="964" y2="436" stroke="#64748B" stroke-width="1"/>
  <text x="900" y="506" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle">6 分屏 ＋ 滿屏 S1~R3</text>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 廢除六分屏與 S/R</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">介面過度擁擠失焦</text>
'''
    return svg_shell("REV-01", {"judge": "判｜四分屏與唯一紅 EMA50", "act": "做｜5M 純 P 軸與 Killzones", "ban": "禁｜否決紅線"}, body)


def gen_rev_02() -> str:
    # 1D 純強動能 K 線（視覺三分法）
    b = ChartBounds(46, 756, 76, 560, 90, 122, 10, pad_x=34)
    candles = [
        (96.0, 98.2, 94.5, 97.4),
        (97.4, 99.0, 96.2, 96.8),
        (96.8, 100.2, 96.0, 99.6),
        (99.6, 101.8, 98.5, 101.2),
        (101.2, 103.5, 100.0, 102.6),
        (102.6, 114.6, 102.0, 113.8),  # idx 5: 純強動能日 K（收上 1/3）
    ]
    ema = [94.2, 95.0, 95.9, 97.0, 98.3, 100.2]
    cx5 = b.bx(5)
    y_top, y_bot = b.py(114.6), b.py(102.0)
    h_tot = y_bot - y_top
    y_t1 = y_top + h_tot / 3.0
    y_t2 = y_top + h_tot * 2.0 / 3.0

    body = f'''  <!-- 開闊上方空間 -->
  <rect x="{cx5 + 24:.1f}" y="78" width="248" height="{b.py(113.8) - 78:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <text x="{cx5 + 148:.1f}" y="124" fill="#34D399" font-size="15.5" font-weight="800" text-anchor="middle">上方空間開闊</text>
  <text x="{cx5 + 148:.1f}" y="148" fill="#94A3B8" font-size="13" font-weight="600" text-anchor="middle">無 1D EMA50 / 月 Pivot 阻擋</text>
  <path d="M {cx5 + 48:.1f},{b.py(113.8) - 8:.1f} L {cx5 + 148:.1f},176" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

  <!-- 視覺三分法極端上 1/3 高亮 -->
  <rect x="{cx5 - 52:.1f}" y="{y_top:.1f}" width="104" height="{h_tot/3:.1f}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.1" stroke-dasharray="4,3"/>
  <line x1="{cx5 - 52:.1f}" y1="{y_t2:.1f}" x2="{cx5 + 52:.1f}" y2="{y_t2:.1f}" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3" stroke-opacity="0.6"/>
  <text x="{cx5 - 60:.1f}" y="{y_top + h_tot/6 + 4:.1f}" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="end">極端上 1/3 收盤</text>

{draw_candles(b, candles, width=26.0, hl={5: CYAN_BOS})}
{draw_ema(b, ema, label="1D EMA50")}
{badge(cx5, y_top - 26, "1", "judge")}
{badge(cx5 + 148, 86, "2", "act")}

{right_veto_header()}
  <!-- 上禁區：尷尬卡位 -->
  <line x1="830" y1="146" x2="972" y2="146" stroke="#C084FC" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="901" y="138" fill="#C084FC" font-size="12" font-weight="800" text-anchor="middle">月 Pivot</text>
  <rect x="844" y="146" width="114" height="72" fill="#F23645" fill-opacity="0.14"/>
  <line x1="830" y1="218" x2="972" y2="218" stroke="#F23645" stroke-width="2.2"/>
  <text x="901" y="236" fill="#F23645" font-size="12" font-weight="800" text-anchor="middle">1D EMA50</text>
  <text x="901" y="187" fill="#FDA4AF" font-size="13" font-weight="800" text-anchor="middle">夾心卡位區</text>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 夾在雙障礙間</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">尷尬卡位直接觀望</text>
{veto_divider()}
  <!-- 下禁區：長影釘形／高重疊 -->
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
    # 0721 新規｜1H 回調不碰昨日高低位
    b = ChartBounds(46, 756, 76, 560, 90, 118, 12, pad_x=28)
    candles = [
        (95.0, 96.4, 94.0, 95.8),
        (95.8, 97.6, 95.2, 97.2),
        (97.2, 102.0, 96.8, 101.6),
        (101.6, 107.2, 101.0, 106.6),
        (106.6, 110.2, 105.8, 109.4),  # 停在 PDH 113.0 下方！
        (109.4, 109.8, 107.4, 107.8),
        (107.8, 108.2, 105.6, 106.0),
        (106.0, 106.5, 103.8, 104.2),
        (104.2, 104.8, 101.4, 102.4),  # idx 8: 慢回調踩 1H EMA50
    ]
    ema = [94.2, 94.8, 95.8, 97.3, 99.0, 100.1, 100.9, 101.4, 101.6]
    y_pdh = b.py(113.0)
    cx4, cx8 = b.bx(4), b.bx(8)

    body = f'''  <!-- 昨日高點 PDH 界線 -->
  <line x1="46" y1="{y_pdh:.1f}" x2="756" y2="{y_pdh:.1f}" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="7,5"/>
  <text x="752" y="{y_pdh - 8:.1f}" fill="#C084FC" font-size="13.5" font-weight="800" text-anchor="end">PDH 昨日高點（回調前嚴禁觸碰）</text>

  <!-- 安全留白空間標記 -->
  <line x1="{cx4:.1f}" y1="{y_pdh + 4:.1f}" x2="{cx4:.1f}" y2="{b.py(110.2) - 4:.1f}" stroke="#34D399" stroke-width="1.6" stroke-dasharray="3,3"/>
  <text x="{cx4 + 10:.1f}" y="{(y_pdh + b.py(110.2))/2 + 4:.1f}" fill="#34D399" font-size="12.5" font-weight="800">全程留在 PDH 內 ✓</text>

  <!-- 慢回調通道提示 -->
  <path d="M {cx4 + 14:.1f},{b.py(109.6):.1f} L {cx8 - 10:.1f},{b.py(104.0):.1f}" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5,4" stroke-opacity="0.7"/>
  <text x="{(cx4+cx8)/2 + 18:.1f}" y="{(b.py(109.6)+b.py(104.0))/2 - 10:.1f}" fill="#38BDF8" font-size="12.5" font-weight="700">低動能慢回調</text>

  <!-- 預期上攻箭頭 -->
  <path d="M {cx8 + 22:.1f},{b.py(102.6):.1f} Q {cx8 + 80:.1f},{b.py(108.0):.1f} {cx8 + 135:.1f},{y_pdh + 14:.1f}" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=20.0, hl={8: GREEN_TXT})}
{draw_ema(b, ema, label="1H EMA50")}
{badge(cx4, b.py(110.2) - 22, "1", "judge")}
{badge(cx8, b.py(104.8) - 22, "2", "act")}

{right_veto_header()}
  <!-- 上禁區：先碰/破 PDH 再回調 -->
  <line x1="828" y1="158" x2="976" y2="158" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="974" y="150" fill="#C084FC" font-size="11.5" font-weight="700" text-anchor="end">PDH</text>
  <polyline points="838,244 878,142 918,214 962,256" fill="none" stroke="#F23645" stroke-width="2.4" marker-end="url(#arrR)"/>
  <circle cx="878" cy="142" r="5" fill="#F23645"/>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 先碰/破 PDH</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">易成假突破反轉跳過</text>
{veto_divider()}
  <!-- 下禁區：V型猛抽／橫盤消耗 -->
  <polyline points="838,488 874,404 904,488 946,472" fill="none" stroke="#94A3B8" stroke-width="2.2"/>
  <line x1="830" y1="482" x2="974" y2="482" stroke="#F23645" stroke-width="1.8"/>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ V型急砸／橫盤</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">動能消耗過度不進</text>
'''
    return svg_shell("REV-03", {"judge": "判｜慢回調全程未碰昨日高低", "act": "做｜確認安全後切 4H/1H 看力竭", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 1H EMA50")


def gen_rev_04() -> str:
    # 4H / 1H 煞車力竭（疊加 OB 更佳）
    b4 = ChartBounds(46, 376, 86, 550, 90, 114, 6, pad_x=26)
    c4 = [
        (108.0, 109.2, 104.2, 104.8),
        (104.8, 105.6, 100.8, 101.4),
        (101.4, 102.0, 96.4, 97.6),
        (97.6, 99.6, 93.2, 98.8),  # idx 3: 4H 長下影釘形煞車！
        (98.8, 103.4, 98.0, 102.8),  # idx 4: 4H 吞噬確認
    ]
    e4 = [95.0, 95.3, 95.6, 96.0, 96.6]

    b1 = ChartBounds(416, 756, 86, 550, 90, 114, 7, pad_x=24)
    c1 = [
        (107.0, 107.6, 104.0, 104.4),
        (104.4, 105.0, 101.0, 101.6),
        (101.6, 102.2, 98.4, 99.0),
        (99.0, 99.4, 96.2, 96.8),
        (96.8, 97.6, 93.4, 97.2),  # idx 4: 1H 踩 OB 長下影煞車
        (97.2, 101.8, 96.8, 101.2),  # idx 5: 1H 吞噬
    ]
    e1 = [95.0, 95.2, 95.4, 95.6, 95.9, 96.4]

    body = f'''  <!-- 左欄 4H -->
  <rect x="34" y="54" width="356" height="544" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.4"/>
  <text x="50" y="80" fill="#E2E8F0" font-size="16" font-weight="800">4H 力竭煞車（1～2 根）</text>
  <rect x="148" y="{b4.py(97.2):.1f}" width="222" height="{b4.py(93.8) - b4.py(97.2):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="360" y="{b4.py(94.6):.1f}" fill="#FBBF24" font-size="11.5" font-weight="800" text-anchor="end">4H OB 結構位</text>
{draw_candles(b4, c4, width=22.0, hl={3: CYAN_BOS, 4: GREEN_TXT})}
{draw_ema(b4, e4, label="4H EMA50")}
{badge(b4.bx(3), b4.py(100.8) - 24, "1", "judge")}

  <!-- 右欄 1H -->
  <rect x="404" y="54" width="366" height="544" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.4"/>
  <text x="420" y="80" fill="#E2E8F0" font-size="16" font-weight="800">1H 同步確認（疊加 OB 更佳）</text>
  <rect x="518" y="{b1.py(97.2):.1f}" width="234" height="{b1.py(93.8) - b1.py(97.2):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="742" y="{b1.py(94.6):.1f}" fill="#FBBF24" font-size="11.5" font-weight="800" text-anchor="end">1H OB 共振</text>
{draw_candles(b1, c1, width=20.0, hl={4: CYAN_BOS, 5: GREEN_TXT})}
{draw_ema(b1, e1, label="1H EMA50")}
{badge(b1.bx(5), b1.py(102.6) - 24, "2", "act")}
  <text x="{b1.bx(5):.1f}" y="{b1.py(102.6) - 44:.1f}" fill="#34D399" font-size="12.5" font-weight="800" text-anchor="middle">切 5M 等 BOS</text>

{right_veto_header()}
  <!-- 上禁區：急跌接飛刀 -->
  <line x1="864" y1="126" x2="864" y2="196" stroke="#64748B" stroke-width="2"/>
  <rect x="855" y="132" width="18" height="56" fill="#161A23" stroke="#64748B" stroke-width="1.2"/>
  <line x1="896" y1="180" x2="896" y2="256" stroke="#64748B" stroke-width="2"/>
  <rect x="887" y="186" width="18" height="62" fill="#161A23" stroke="#F23645" stroke-width="1.5"/>
  <path d="M 920,210 L 948,256" fill="none" stroke="#F23645" stroke-width="2.4" marker-end="url(#arrR)"/>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 急跌空手接飛刀</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">無影線減速絕不進</text>
{veto_divider()}
  <!-- 下禁區：未收盤盲猜 -->
  <rect x="854" y="408" width="90" height="58" fill="#F23645" fill-opacity="0.14" stroke="#F23645" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="899" y="442" fill="#FDA4AF" font-size="13.5" font-weight="800" text-anchor="middle">K 線未收盤</text>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 未見力竭盲進</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">必等 4H/1H 收出煞車</text>
'''
    return svg_shell("REV-04", {"judge": "判｜4H / 1H 同步見煞車力竭", "act": "做｜確認後切 5M 等 BOS", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 4H / 1H EMA50")


def gen_dual_tf_sub(code: str, titles: dict, top_label: str, bot_label: str,
                    c_top, e_top, hl_top, c_bot, e_bot, hl_bot,
                    b1_pos, b2_pos, extra_top="", extra_bot="",
                    v1_svg="", v1_t1="", v1_t2="", v2_svg="", v2_t1="", v2_t2="", is_ban_pattern=False) -> str:
    bt = ChartBounds(46, 756, 84, 304, 88, 116, len(c_top), pad_x=32)
    bb = ChartBounds(46, 756, 366, 588, 88, 116, len(c_bot), pad_x=32)

    b2_kind = "ban" if is_ban_pattern else "act"
    b2_txt = "✕" if is_ban_pattern else "2"

    body = f'''  <!-- 上格 4H -->
  <rect x="30" y="50" width="742" height="270" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.4"/>
  <text x="48" y="76" fill="#E2E8F0" font-size="16" font-weight="800">{top_label}</text>
{extra_top}
{draw_candles(bt, c_top, width=19.0, hl=hl_top)}
{draw_ema(bt, e_top, label="4H EMA50")}
{badge(bt.bx(b1_pos[0]), bt.py(b1_pos[1]), "1", "judge")}

  <!-- 下格 1H -->
  <rect x="30" y="334" width="742" height="272" fill="#19202D" fill-opacity="0.4" stroke="#3B455B" stroke-width="1" stroke-opacity="0.4"/>
  <text x="48" y="360" fill="#E2E8F0" font-size="16" font-weight="800">{bot_label}</text>
{extra_bot}
{draw_candles(bb, c_bot, width=19.0, hl=hl_bot)}
{draw_ema(bb, e_bot, label="1H EMA50")}
{badge(bb.bx(b2_pos[0]), bb.py(b2_pos[1]), b2_txt, b2_kind)}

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
    # 新第一招｜1H＋4H 同時回調 EMA50
    c_top = [(94,96,93,95.5),(95.5,100,95,99.4),(99.4,106,99,105.5),(105.5,111,105,110.2),(110.2,111,107,107.6),(107.6,108,104,104.6),(104.6,105.2,100.8,101.8),(101.8,103.5,99.8,102.6)]
    e_top = [93.2,94.0,95.2,96.8,98.0,98.9,99.6,100.2]
    c_bot = [(95,97,94,96.4),(96.4,102,96,101.4),(101.4,107,101,106.5),(106.5,110.5,106,109.6),(109.6,110,106.5,107.0),(107.0,107.5,103.5,104.2),(104.2,104.6,100.4,101.6),(101.6,104.0,100.0,103.0)]
    e_bot = [94.0,94.8,96.0,97.4,98.4,99.2,99.8,100.3]
    v1 = '  <line x1="828" y1="154" x2="972" y2="154" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/><polyline points="838,242 882,140 930,224" fill="none" stroke="#F23645" stroke-width="2.3" marker-end="url(#arrR)"/>'
    v2 = '  <line x1="828" y1="446" x2="972" y2="446" stroke="#F23645" stroke-width="2.0"/><rect x="886" y="446" width="18" height="44" fill="#161A23" stroke="#F23645" stroke-width="1.6"/>'
    return gen_dual_tf_sub(
        "REV-06", {"judge": "判｜4H＋1H 雙時框同步踩 50", "act": "做｜切 5M 等 BOS 確認進場", "ban": "禁｜否決紅線"},
        "4H 同步回調踩穩 EMA50（雙時框共振）", "1H 同步慢回調踩穩 EMA50 → 切 5M 等 BOS",
        c_top, e_top, {7: CYAN_BOS}, c_bot, e_bot, {7: GREEN_TXT},
        (7, 108.0), (7, 108.5),
        v1_svg=v1, v1_t1="❌ 回調前已碰 PDH", v1_t2="違反 0721 直接跳過",
        v2_svg=v2, v2_t1="❌ 1H 實體破 EMA50", v2_t2="動能結構失效不做"
    )


def gen_rev_07() -> str:
    # 新第二招｜1H 回調 EMA50、4H 在順勢側
    c_top = [(96,99,95.5,98.5),(98.5,103,98,102.5),(102.5,107,102,106.4),(106.4,111,106,110.4),(110.4,113.5,109.8,112.8),(112.8,113.2,110.2,110.8),(110.8,111.5,109.2,110.0),(110.0,112.0,109.0,111.4)]
    e_top = [92.0,92.8,93.8,95.0,96.4,97.6,98.6,99.5]  # 遠離在下方順勢側
    c_bot = [(95,97,94,96.4),(96.4,102,96,101.4),(101.4,107.5,101,106.8),(106.8,110.5,106,109.8),(109.8,110.2,106.8,107.2),(107.2,107.6,103.8,104.4),(104.4,104.8,100.6,101.8),(101.8,104.0,100.2,103.2)]
    e_bot = [94.0,94.8,96.0,97.4,98.4,99.2,99.8,100.4]
    v1 = '  <line x1="828" y1="154" x2="972" y2="154" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="6,4"/><rect x="844" y="154" width="112" height="58" fill="#F23645" fill-opacity="0.14"/><line x1="828" y1="212" x2="972" y2="212" stroke="#F23645" stroke-width="2.0"/>'
    v2 = '  <rect x="848" y="402" width="104" height="44" fill="#10B981" fill-opacity="0.14"/><rect x="848" y="446" width="104" height="56" fill="#F23645" fill-opacity="0.18"/><text x="900" y="428" fill="#34D399" font-size="13" font-weight="800" text-anchor="middle">空間 0.8R</text>'
    return gen_dual_tf_sub(
        "REV-07", {"judge": "判｜4H 順勢側＋1H 回調 EMA50", "act": "做｜順 1D 趨勢延伸大空間", "ban": "禁｜否決紅線"},
        "4H 維持在 EMA50 順勢側（僅節奏放慢・未碰 50）", "1H 慢回調踩穩 EMA50 → 順 1D 看大空間",
        c_top, e_top, {7: CYAN_BOS}, c_bot, e_bot, {7: GREEN_TXT},
        (7, 114.2), (7, 108.5),
        v1_svg=v1, v1_t1="❌ 1D 卡雙障礙", v1_t2="夾在 EMA50／月 Pivot",
        v2_svg=v2, v2_t1="❌ 空間 &lt; 1:1.2R", v2_t2="無保本空間直接跳過"
    )


def gen_rev_08() -> str:
    # 新第三招｜1H 回調 EMA50、4H 在反側（偏逆勢）
    c_top = [(104,105,100,100.6),(100.6,101.2,96.5,97.2),(97.2,98.0,93.2,94.0),(94.0,95.4,91.8,94.8),(94.8,98.2,94.2,97.6),(97.6,101.0,97.0,100.2),(100.2,102.4,99.6,101.8)]
    e_top = [110.2,109.6,109.0,108.5,108.2,108.0,107.8]  # 4H EMA50 壓在上方＝保守止盈天花板！
    c_bot = [(93,95,92,94.4),(94.4,99.5,94,99.0),(99.0,104.5,98.5,104.0),(104.0,107.5,103.5,106.8),(106.8,107.2,103.6,104.2),(104.2,104.6,100.6,101.4),(101.4,103.4,99.8,102.6)]
    e_bot = [94.8,95.5,96.6,97.8,98.6,99.3,99.9]
    extra_top = '  <text x="748" y="136" fill="#FBBF24" font-size="12.5" font-weight="800" text-anchor="end">▲ 保守止盈目標鎖 4H EMA50 / 1D 結構</text>'
    v1 = '  <line x1="828" y1="156" x2="972" y2="156" stroke="#F23645" stroke-width="2.0"/><polyline points="846,238 900,158 954,234" fill="none" stroke="#F23645" stroke-width="2.2" marker-end="url(#arrR)"/>'
    v2 = '  <rect x="844" y="410" width="112" height="58" fill="#F23645" fill-opacity="0.16" stroke="#F23645" stroke-width="1.2"/><text x="900" y="444" fill="#FDA4AF" font-size="13.5" font-weight="800" text-anchor="middle">偏逆勢反抽</text>'
    return gen_dual_tf_sub(
        "REV-08", {"judge": "判｜1H 回調、4H 仍在反側", "act": "做｜保守止盈鎖 4H EMA50", "ban": "禁｜否決紅線"},
        "4H 仍在 EMA50 反側（上方 4H EMA50 即強阻力）", "1H 慢回調踩 EMA50 → 僅做至 4H EMA50 保守止盈",
        c_top, e_top, {6: CYAN_BOS}, c_bot, e_bot, {6: GREEN_TXT},
        (6, 105.6), (6, 107.2), extra_top=extra_top,
        v1_svg=v1, v1_t1="❌ 無視 4H EMA50", v1_t2="抵強阻力硬扛遭反殺",
        v2_svg=v2, v2_t1="❌ 貪戀無限格局", v2_t2="偏逆勢必保守收割"
    )


def gen_rev_09() -> str:
    # 原第三招｜永久淘汰（勝率 38%）
    c_top = [(108,109,105,105.6),(105.6,106.2,102.4,103.0),(103.0,103.6,100.2,100.8),(100.8,102.2,99.0,101.4),(101.4,102.6,99.4,100.6)]
    e_top = [98.2,98.6,99.0,99.4,99.8]  # 4H 看似碰 50
    c_bot = [(108,109,105.5,106.0),(106.0,106.4,102.6,103.0),(103.0,103.4,99.2,99.8),(99.8,100.2,94.6,95.2),(95.2,96.2,91.8,92.6)]
    e_bot = [101.4,101.2,100.8,100.0,99.2]  # 1H 實體重重跌破 EMA50！
    extra_bot = '  <rect x="440" y="472" width="310" height="114" fill="#F23645" fill-opacity="0.13" stroke="#F23645" stroke-width="1.2" stroke-dasharray="5,4"/>\n  <text x="595" y="572" fill="#FB7185" font-size="14" font-weight="800" text-anchor="middle">1H 實體已跌破 EMA50（勝率僅 38%）</text>'
    v1 = '  <text x="900" y="206" fill="#FB7185" font-size="34" font-weight="900" text-anchor="middle">38%</text><text x="900" y="234" fill="#94A3B8" font-size="12" font-weight="700" text-anchor="middle">10 筆虧 6.5 筆</text>'
    v2 = '  <line x1="840" y1="420" x2="960" y2="480" stroke="#F23645" stroke-width="4" stroke-linecap="round"/><line x1="960" y1="420" x2="840" y2="480" stroke="#F23645" stroke-width="4" stroke-linecap="round"/>'
    return gen_dual_tf_sub(
        "REV-09", {"judge": "判｜4H 碰 50 但 1H 實體破 50", "act": "做｜無條件跳過永久淘汰", "ban": "禁｜否決紅線"},
        "4H 看似碰觸 EMA50（視覺陷阱）", "1H 實體已跌破 EMA50 → 永久刪除舊第三招",
        c_top, e_top, {4: CYAN_BOS}, c_bot, e_bot, {3: EMA50_RED, 4: EMA50_RED},
        (4, 106.2), (3, 104.2), extra_bot=extra_bot, is_ban_pattern=True,
        v1_svg=v1, v1_t1="❌ 回測勝率僅 38%", v1_t2="負期望值徹底刪除",
        v2_svg=v2, v2_t1="❌ 1H 破 50 無條件棄", v2_t2="嚴禁誤當便宜買點"
    )


def gen_rev_10() -> str:
    # 下單執行｜OB/OTE 掛單規格與亞盤假突破加分（純進場視角，不畫未來實心 K 棒）
    b = ChartBounds(46, 760, 74, 566, 90, 126, 15, pad_x=24)
    candles = [
        (98.5, 99.6, 96.4, 97.2),
        (97.2, 98.4, 96.2, 97.8),
        (97.8, 98.8, 96.3, 96.8),  # 亞盤低點 96.2
        (96.8, 97.2, 93.4, 97.0),  # idx 3: 倫敦盤長影線 Sweep 亞盤低點！
        (97.0, 100.8, 96.6, 100.2),
        (100.2, 104.8, 99.8, 104.2),  # idx 5: 強動能 BOS
        (104.2, 107.6, 103.6, 106.8),  # idx 6: 波段高
        (106.8, 107.0, 104.0, 104.4),
        (104.4, 104.8, 101.6, 102.0),
        (102.0, 102.4, 97.8, 99.2),  # idx 9: 回踩 OB/OTE 觸發 Limit！
    ]
    ema = [95.0, 95.1, 95.0, 94.9, 95.2, 95.9, 96.8, 97.2, 97.5, 97.7]
    entry_p, sl_p, tp_p = 98.2, 92.6, 115.0  # 3.0R!
    cx3, cx5, cx9 = b.bx(3), b.bx(5), b.bx(9)
    y_asia = b.py(96.2)
    y_bos = b.py(99.6)
    yt, ye, ys = b.py(tp_p), b.py(entry_p), b.py(sl_p)

    body = f'''  <!-- 亞盤低點 Sweep 核彈加分 -->
  <line x1="46" y1="{y_asia:.1f}" x2="{cx3 + 44:.1f}" y2="{y_asia:.1f}" stroke="#C084FC" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="50" y="{y_asia - 7:.1f}" fill="#C084FC" font-size="11.5" font-weight="800">亞盤低點 (Sweep 加分)</text>
  <circle cx="{cx3:.1f}" cy="{b.py(93.4):.1f}" r="5" fill="#C084FC" fill-opacity="0.35" stroke="#C084FC" stroke-width="1.5"/>

  <!-- TP / SL 細框盒 -->
  <rect x="{cx9:.1f}" y="{yt:.1f}" width="{760 - cx9:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="#10B981" stroke-width="1" stroke-opacity="0.32"/>
  <rect x="{cx9:.1f}" y="{ye:.1f}" width="{760 - cx9:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.38"/>
  <text x="{cx9 + 10:.1f}" y="{yt + 22:.1f}" fill="#34D399" font-size="15" font-weight="800">TP = 3.0R</text>
  <text x="752" y="{ys - 8:.1f}" fill="#FB7185" font-size="13" font-weight="800" text-anchor="end">SL = 1.0R（1H 影線外+點差）</text>

  <!-- 琥珀金 OB ＋ 藍 OTE -->
  <rect x="{b.bx(4) - 10:.1f}" y="{b.py(98.5):.1f}" width="{cx9 + 10 - (b.bx(4) - 10):.1f}" height="{b.py(96.4) - b.py(98.5):.1f}" fill="url(#obGrad)" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <text x="{(b.bx(4)+cx9)/2:.1f}" y="{b.py(96.8):.1f}" fill="#FBBF24" font-size="12" font-weight="800" text-anchor="middle">未測 OB (3M)</text>
  <rect x="{b.bx(6):.1f}" y="{b.py(101.6):.1f}" width="{cx9 + 14 - b.bx(6):.1f}" height="{b.py(97.8) - b.py(101.6):.1f}" fill="#38BDF8" fill-opacity="0.07" stroke="#38BDF8" stroke-width="1.1" stroke-dasharray="5,4" stroke-opacity="0.6"/>
  <text x="{b.bx(6) + 6:.1f}" y="{b.py(101.6) + 15:.1f}" fill="#38BDF8" font-size="11.5" font-weight="700">OTE 60%~79%</text>

  <!-- BOS ＋ 掛單線 ＋ SL 線 -->
  <line x1="88" y1="{y_bos:.1f}" x2="{cx5 + 24:.1f}" y2="{y_bos:.1f}" stroke="#E2E8F0" stroke-width="1.7" stroke-dasharray="6,4"/>
  <text x="82" y="{y_bos + 4:.1f}" fill="#E2E8F0" font-size="13.5" font-weight="800" text-anchor="end">BOS</text>
  <line x1="{cx9 - 14:.1f}" y1="{ye:.1f}" x2="760" y2="{ye:.1f}" stroke="#34D399" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="{cx3 - 14:.1f}" y1="{ys:.1f}" x2="760" y2="{ys:.1f}" stroke="#F23645" stroke-width="1.8"/>

  <!-- 預期方向虛線箭頭（不畫未來 K 棒） -->
  <path d="M {cx9 + 20:.1f},{ye - 20:.1f} Q {cx9 + 82:.1f},{(ye+yt)/2:.1f} 734,{yt + 16:.1f}" fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,5" stroke-opacity="0.78" marker-end="url(#arrG)"/>

{draw_candles(b, candles, width=19.0, hl={3: PURPLE_PIVOT, 5: CYAN_BOS, 9: GREEN_TXT})}
{draw_ema(b, ema, label="5M EMA50")}
  <polygon points="{cx9:.1f},{ye + 2:.1f} {cx9 - 6.5:.1f},{ye + 13:.1f} {cx9 + 6.5:.1f},{ye + 13:.1f}" fill="#34D399"/>
  <text x="{cx9 + 16:.1f}" y="{ye + 12:.1f}" fill="#34D399" font-size="12" font-weight="800">Limit 掛單</text>
{badge(cx5, b.py(104.8) - 24, "1", "judge")}
{badge(cx9, b.py(102.4) - 24, "2", "act")}

{right_veto_header()}
  <rect x="844" y="156" width="112" height="44" fill="#10B981" fill-opacity="0.14"/>
  <rect x="844" y="200" width="112" height="24" fill="#F23645" fill-opacity="0.24" stroke="#F23645" stroke-width="1.2"/>
  <text x="900" y="216" fill="#FDA4AF" font-size="11.5" font-weight="800" text-anchor="middle">硬縮極窄 SL</text>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 嚴禁硬縮止損</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">湊 1:3R 必遭點差掃</text>
{veto_divider()}
  <rect x="836" y="476" width="126" height="24" fill="#F59E0B" fill-opacity="0.22" stroke="#F59E0B" stroke-width="1.1"/>
  <polyline points="866,466 896,430 926,396 960,378" fill="none" stroke="#F23645" stroke-width="2.4" stroke-dasharray="5,4" marker-end="url(#arrR)"/>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 不回調直接起飛</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">寧可錯過絕不追高</text>
'''
    return svg_shell("REV-10", {"judge": "判｜BOS ＋ 亞盤 Sweep 加分", "act": "做｜三重共振掛 Limit ＋ 外側 SL", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 5M EMA50")


def gen_rev_11() -> str:
    # 風險砍半至 -0.5R（倉位不變・拉近止損）
    b = ChartBounds(46, 756, 76, 560, 90, 118, 12, pad_x=28)
    candles = [
        (98.0, 99.0, 96.4, 98.4),  # idx 0: 進場點 98.0
        (98.4, 102.0, 98.0, 101.6),
        (101.6, 104.8, 101.2, 104.2),  # 達 ~0.8~1.0R
        (104.2, 105.6, 103.0, 103.6),  # 1st 受阻
        (103.6, 105.5, 102.8, 103.4),  # 2nd 受阻
        (103.4, 105.4, 102.6, 103.2),  # idx 5: 3rd 受阻停滯
    ]
    y_e = b.py(98.0)
    y_sl1 = b.py(92.0)   # -1.0R
    y_sl05 = b.py(95.0)  # -0.5R
    y_1r = b.py(104.0)   # +1.0R

    body = f'''  <!-- 參考水平線 -->
  <line x1="46" y1="{y_1r:.1f}" x2="756" y2="{y_1r:.1f}" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="752" y="{y_1r - 7:.1f}" fill="#38BDF8" font-size="12.5" font-weight="800" text-anchor="end">浮盈 0.8~1.0R / 連三次受阻</text>

  <line x1="46" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#34D399" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="752" y="{y_e - 7:.1f}" fill="#34D399" font-size="12.5" font-weight="800" text-anchor="end">進場價 0R（倉位不變）</text>

  <!-- 原 -1.0R 風險盒 vs 新 -0.5R 減半盒 -->
  <rect x="46" y="{y_e:.1f}" width="{b.bx(5) - 46:.1f}" height="{y_sl1 - y_e:.1f}" fill="url(#slGrad)" stroke="#F23645" stroke-width="1" stroke-opacity="0.32"/>
  <line x1="46" y1="{y_sl1:.1f}" x2="480" y2="{y_sl1:.1f}" stroke="#F23645" stroke-width="1.6" stroke-dasharray="5,4" stroke-opacity="0.6"/>
  <text x="58" y="{y_sl1 - 8:.1f}" fill="#FB7185" font-size="12.5" font-weight="700">原止損 -1.0R</text>

  <rect x="{b.bx(5):.1f}" y="{y_e:.1f}" width="{756 - b.bx(5):.1f}" height="{y_sl05 - y_e:.1f}" fill="#F59E0B" fill-opacity="0.16" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.72"/>
  <line x1="{b.bx(5):.1f}" y1="{y_sl05:.1f}" x2="756" y2="{y_sl05:.1f}" stroke="#FBBF24" stroke-width="2.2"/>
  <text x="752" y="{y_sl05 + 18:.1f}" fill="#FBBF24" font-size="14" font-weight="800" text-anchor="end">新止損 -0.5R（風險砍半）</text>

  <!-- 上移止損箭頭 -->
  <path d="M {b.bx(5) + 40:.1f},{y_sl1 - 4:.1f} L {b.bx(5) + 40:.1f},{y_sl05 + 8:.1f}" fill="none" stroke="#FBBF24" stroke-width="2.4" marker-end="url(#arrA)"/>

  <!-- 連三受阻標記 -->
  <rect x="{b.bx(3) - 18:.1f}" y="{b.py(106.0):.1f}" width="{b.bx(5) - b.bx(3) + 36:.1f}" height="{b.py(102.4) - b.py(106.0):.1f}" fill="#38BDF8" fill-opacity="0.08" stroke="#38BDF8" stroke-width="1.1" stroke-dasharray="4,3"/>

{draw_candles(b, candles, width=22.0, hl={0: GREEN_TXT, 5: AMBER_OB})}
{badge(b.bx(4), b.py(106.0) - 24, "1", "judge")}
{badge(b.bx(5) + 92, y_sl05 - 24, "2", "act")}

{right_veto_header()}
  <rect x="844" y="160" width="112" height="58" fill="#F23645" fill-opacity="0.14" stroke="#F23645" stroke-width="1.2"/>
  <text x="900" y="194" fill="#FDA4AF" font-size="14" font-weight="800" text-anchor="middle">平半倉 -50%</text>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 嚴禁過早出半倉</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">嚴重稀釋大 R 倍數</text>
{veto_divider()}
  <line x1="840" y1="422" x2="960" y2="422" stroke="#F23645" stroke-width="1.6" stroke-dasharray="4,3"/>
  <path d="M 900,426 L 900,478" fill="none" stroke="#F23645" stroke-width="2.6" marker-end="url(#arrR)"/>
  <line x1="840" y1="486" x2="960" y2="486" stroke="#F23645" stroke-width="2.2"/>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 絕不拉遠止損</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">止損只能往獲利方向移</text>
'''
    return svg_shell("REV-11", {"judge": "判｜0.8~1.0R 或連三阻停滯", "act": "做｜拉近止損砍半至 -0.5R", "ban": "禁｜否決紅線"}, body, "在途風控：倉位不變・只移止損")


def gen_rev_12() -> str:
    # 平價保護（BE）與 1H EMA50 三階移動止損
    b = ChartBounds(46, 756, 76, 560, 90, 128, 13, pad_x=24)
    candles = [
        (96.0, 97.2, 94.8, 96.8),
        (96.8, 100.8, 96.4, 100.2),
        (100.2, 104.2, 99.8, 103.6),  # idx 2: 觸首個 Pivot → 推 BE
        (103.6, 104.2, 101.6, 102.2),
        (102.2, 107.6, 101.8, 107.0),
        (107.0, 111.4, 106.4, 110.8),
        (110.8, 111.6, 108.2, 108.8),  # idx 6: 回踩結構低 108.2
        (108.8, 115.2, 108.4, 114.6),
        (114.6, 119.8, 114.0, 119.0),
        (119.0, 120.2, 116.4, 117.2),  # idx 9: 大浮盈結構前低 116.4
        (117.2, 124.2, 116.8, 123.4),
    ]
    ema = [94.4, 95.0, 96.0, 97.0, 98.4, 100.4, 102.0, 104.2, 107.0, 109.2, 112.0]
    y_e = b.py(96.0)
    y_piv = b.py(104.0)

    body = f'''  <!-- 首個 Pivot 觸發 BE -->
  <line x1="46" y1="{y_piv:.1f}" x2="{b.bx(4):.1f}" y2="{y_piv:.1f}" stroke="#C084FC" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="52" y="{y_piv - 7:.1f}" fill="#C084FC" font-size="12" font-weight="800">首個 Pivot 樞軸線</text>

  <!-- 三階移損階梯線 -->
  <polyline points="{b.bx(2):.1f},{y_e:.1f} {b.bx(5):.1f},{y_e:.1f} {b.bx(5):.1f},{b.py(100.4):.1f} {b.bx(8):.1f},{b.py(104.2):.1f} {b.bx(8):.1f},{b.py(115.6):.1f} {b.bx(10) + 34:.1f},{b.py(115.6):.1f}"
            fill="none" stroke="#34D399" stroke-width="2.0" stroke-dasharray="6,4"/>
  <text x="{b.bx(3.2):.1f}" y="{y_e + 16:.1f}" fill="#34D399" font-size="12" font-weight="800">① 推平價 BE (0R)</text>
  <text x="{b.bx(6.4):.1f}" y="{b.py(102.0) + 22:.1f}" fill="#34D399" font-size="12" font-weight="800">② 沿 1H EMA50 移損</text>
  <text x="{b.bx(9.6):.1f}" y="{b.py(115.6) + 18:.1f}" fill="#34D399" font-size="12" font-weight="800" text-anchor="middle">③ 緊追 1H 結構前低</text>

{draw_candles(b, candles, width=19.0, hl={2: PURPLE_PIVOT, 9: GREEN_TXT})}
{draw_ema(b, ema, label="1H EMA50")}
{badge(b.bx(2), b.py(104.2) - 24, "1", "judge")}
{badge(b.bx(9), b.py(120.2) - 24, "2", "act")}

{right_veto_header()}
  <line x1="830" y1="176" x2="972" y2="176" stroke="#F23645" stroke-width="2.0" stroke-dasharray="5,4"/>
  <polyline points="846,240 896,176 952,118" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="4,3"/>
  <text x="900" y="168" fill="#FB7185" font-size="11.5" font-weight="800" text-anchor="middle">死板固定 TP 天花板</text>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 禁設固定止盈頂</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">會截斷大波段利潤</text>
{veto_divider()}
  <rect x="844" y="410" width="112" height="58" fill="#F23645" fill-opacity="0.14" stroke="#F23645" stroke-width="1.2"/>
  <text x="900" y="444" fill="#FDA4AF" font-size="13.5" font-weight="800" text-anchor="middle">浮盈緊張早平</text>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 禁提前手動鎖死</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">交給結構破位才離場</text>
'''
    return svg_shell("REV-12", {"judge": "判｜觸首個 Pivot 或拉開浮盈", "act": "做｜BE → EMA50 → 結構三階移損", "ban": "禁｜否決紅線"}, body, "唯一均線：紅 1H EMA50")


def gen_rev_13() -> str:
    # 8 小時時間止損｜橫盤無動能主動離場
    b = ChartBounds(46, 756, 76, 560, 90, 114, 12, pad_x=24)
    candles = [
        (96.0, 97.6, 95.2, 97.2),
        (97.2, 100.4, 96.8, 99.8),  # idx 1: 進場點
        (99.8, 101.2, 99.0, 100.4),  # 1
        (100.4, 101.4, 99.2, 99.6),  # 2
        (99.6, 101.0, 98.8, 100.2),  # 3
        (100.2, 101.3, 99.1, 99.5),  # 4
        (99.5, 100.9, 98.9, 100.1),  # 5
        (100.1, 101.2, 99.0, 99.4),  # 6
        (99.4, 100.8, 98.8, 99.9),   # 7
        (99.9, 101.0, 98.9, 99.6),   # idx 9: 第 8 根 1H 仍無動能！
    ]
    x_box0, x_box1 = b.bx(2) - 16, b.bx(9) + 16
    y_btop, y_bbot = b.py(102.0), b.py(98.2)
    y_e = b.py(99.8)

    body = f'''  <!-- 8 根 1H 橫盤無動能盒 -->
  <rect x="{x_box0:.1f}" y="{y_btop:.1f}" width="{x_box1 - x_box0:.1f}" height="{y_bbot - y_btop:.1f}" fill="#F59E0B" fill-opacity="0.12" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="6,4"/>
  <text x="{(x_box0+x_box1)/2:.1f}" y="{y_btop - 12:.1f}" fill="#FBBF24" font-size="14.5" font-weight="800" text-anchor="middle">連續 8 根 1H 橫盤停滯（OB 屢觸衝不出去）</text>

  <!-- 進場保本線 -->
  <line x1="46" y1="{y_e:.1f}" x2="756" y2="{y_e:.1f}" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4,3" stroke-opacity="0.6"/>
  <text x="752" y="{y_e - 8:.1f}" fill="#94A3B8" font-size="12" font-weight="700" text-anchor="end">保本離場區</text>

  <!-- 主動離場提示 -->
  <path d="M {b.bx(9) + 22:.1f},{b.py(99.6):.1f} L {b.bx(9) + 92:.1f},{b.py(99.6):.1f}" fill="none" stroke="#34D399" stroke-width="2.2" marker-end="url(#arrG)"/>
  <text x="{b.bx(9) + 56:.1f}" y="{b.py(99.6) + 22:.1f}" fill="#34D399" font-size="13" font-weight="800" text-anchor="middle">主動平倉保本</text>

  <!-- 1~8 根計數刻度 -->
  {"".join(f'<text x="{b.bx(i+2):.1f}" y="{y_bbot + 18:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">{i+1}H</text>' for i in range(8))}

{draw_candles(b, candles, width=19.0, hl={9: GREEN_TXT})}
{badge((x_box0+x_box1)/2, y_btop - 42, "1", "judge")}
{badge(b.bx(9) + 56, b.py(99.6) - 26, "2", "act")}

{right_veto_header()}
  <polyline points="834,196 882,194 912,248 962,148" fill="none" stroke="#F23645" stroke-width="2.3" marker-end="url(#arrR)"/>
  <line x1="830" y1="238" x2="972" y2="238" stroke="#F23645" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="900" y="260" fill="#FB7185" font-size="11.5" font-weight="800" text-anchor="middle">先掃止損再起飛</text>
  <text x="1084" y="182" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 久盤極易遭掃損</text>
  <text x="1084" y="212" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">先掃再飛機率遠高於直飛</text>
{veto_divider()}
  <rect x="844" y="410" width="112" height="58" fill="#F23645" fill-opacity="0.14" stroke="#F23645" stroke-width="1.2"/>
  <text x="900" y="444" fill="#FDA4AF" font-size="13.5" font-weight="800" text-anchor="middle">硬扛超過 8H</text>
  <text x="1084" y="438" fill="#FB7185" font-size="18.5" font-weight="800" text-anchor="middle">❌ 勿減半幻想硬扛</text>
  <text x="1084" y="468" fill="#CBD5E1" font-size="15" font-weight="600" text-anchor="middle">時間到即果斷抽身</text>
'''
    return svg_shell("REV-13", {"judge": "判｜連走 8 根 1H 無動能", "act": "做｜主動手動平倉保本離場", "ban": "禁｜否決紅線"}, body, "時間風控：1H 時框 8 根上限")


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
    BAK_DIR.mkdir(parents=True, exist_ok=True)
    for fname, fn in GENERATORS.items():
        target = OUT_DIR / fname
        bak = BAK_DIR / fname.replace(".svg", "_pre_v2.svg")
        if target.exists() and not bak.exists():
            shutil.copy2(target, bak)
        svg_txt = fn()
        ET.fromstring(svg_txt)  # 嚴格 XML 斷言
        target.write_text(svg_txt, encoding="utf-8")
        print(f"[OK] {fname} ({len(svg_txt)} bytes)")
    print(f"Done! Upgraded {len(GENERATORS)} REV v2 SVGs.")


if __name__ == "__main__":
    main()
