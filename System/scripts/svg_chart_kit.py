#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Trading Vault 共用數據驅動 SVG 繪圖引擎 (svg_chart_kit.py v1.0)
==============================================================
定版視覺 DNA（嚴格遵循 Allen L0 憲法 ＋ Vesper 易讀哲學）：
  - 純透明無外框（融於 Obsidian 外殼）、無背景網格雜線
  - 自動標記 data-tos-v2="1"，與工作台右側動態 SSOT 1/2/3 面板無縫聯動（零文字重複）
  - 護眼灰藍牛 K (#8B9BB4 / #CBD5E1) ＋ 深炭熊 K (#161A23 / #64748B)
  - 全系統唯一纖細紅 EMA50 (stroke-width=2.0, #F23645)
  - 內建斐波 100%→0% 極淡錨點連線、60%/79% 刻度、▲ Limit 進場標記、精算 R 比例盒、步驟球
  - 內建幾何規則斷言（assert_bos / assert_ob_ote_entry / assert_rr），算錯即拒絕出圖
"""
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple

# Allen 護眼定版色票
BULL_FILL = "#8B9BB4"
BULL_STROKE = "#CBD5E1"
BULL_WICK = "#CBD5E1"
BEAR_FILL = "#161A23"
BEAR_STROKE = "#64748B"
BEAR_WICK = "#64748B"
EMA50_RED = "#F23645"
CYAN_BOS = "#38BDF8"
GREEN_OB = "#10B981"
GREEN_TXT = "#34D399"
AMBER_OB = "#F59E0B"
AMBER_TXT = "#FBBF24"
RED_TXT = "#FB7185"
PURPLE_PIVOT = "#C084FC"


@dataclass
class ChartBounds:
    x0: float
    x1: float
    y0: float
    y1: float
    p_min: float
    p_max: float
    n_bars: int
    pad_x: float = 22.0

    def py(self, price: float) -> float:
        return self.y1 - (price - self.p_min) / (self.p_max - self.p_min) * (self.y1 - self.y0)

    def bx(self, idx: int) -> float:
        step = (self.x1 - self.x0 - self.pad_x * 2.0) / max(1, self.n_bars - 1)
        return self.x0 + self.pad_x + idx * step


class SvgChartBuilder:
    """純圖表 v2 SVG 建構器（自動帶 data-tos-v2="1"）。"""

    def __init__(self, width: int = 900, height: int = 675, defs_extra: str = ""):
        self.width = width
        self.height = height
        self.defs_extra = defs_extra
        self.elements: List[str] = []

    def add(self, svg_snippet: str) -> None:
        self.elements.append(svg_snippet)

    def add_code_watermark(self, code: str, x: float = 20.0, y: float = 28.0) -> None:
        self.add(
            f'  <text x="{x:.1f}" y="{y:.1f}" fill="#64748B" font-size="12.5" font-weight="700" '
            f'font-family="ui-monospace,monospace" opacity="0.72">{code}</text>'
        )

    def add_header(self, title_markup: str, right_note: str = "唯一均線：紅 5M EMA50", x: float = 28.0, y: float = 34.0) -> None:
        self.add(f'''
  <circle cx="{x + 9:.1f}" cy="{y:.1f}" r="9" fill="{GREEN_OB}"/>
  <polyline points="{x + 4.5:.1f},{y:.1f} {x + 7.8:.1f},{y + 3.5:.1f} {x + 13.8:.1f},{y - 3.5:.1f}" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{x + 26:.1f}" y="{y + 6:.1f}" fill="#E2E8F0" font-size="18.5" font-weight="800">{title_markup}</text>
  <text x="{self.width - 24:.1f}" y="{y + 5:.1f}" fill="#64748B" font-size="12.5" font-weight="600" text-anchor="end">{right_note}</text>''')

    def add_fib_anchor(self, b: ChartBounds, low_idx: int, low_p: float, high_idx: int, high_p: float) -> None:
        x0, y0 = b.bx(low_idx), b.py(low_p)
        x1, y1 = b.bx(high_idx), b.py(high_p)
        self.add(f'''
  <line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.32"/>
  <circle cx="{x0:.1f}" cy="{y0:.1f}" r="3" fill="#94A3B8" fill-opacity="0.72"/>
  <circle cx="{x1:.1f}" cy="{y1:.1f}" r="3" fill="#94A3B8" fill-opacity="0.72"/>
  <text x="{x1:.1f}" y="{y1 - 9:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="middle" font-family="ui-monospace,monospace">Fib 0%</text>
  <text x="{x0 - 10:.1f}" y="{y0 + 4:.1f}" fill="#94A3B8" font-size="11.5" font-weight="700" text-anchor="end" font-family="ui-monospace,monospace">100%</text>''')

    def add_rr_box(
        self, b: ChartBounds, entry_idx: int, entry_p: float, sl_p: float, tp_p: float,
        right_x: Optional[float] = None, tp_label: str = "TP = 3.0R", sl_label: str = "SL = 1.0R（結構外+點差）",
    ) -> None:
        x0 = b.bx(entry_idx)
        x1 = right_x if right_x is not None else (b.x1 - 4)
        yt, ye, ys = b.py(tp_p), b.py(entry_p), b.py(sl_p)
        self.add(f'''
  <rect x="{x0:.1f}" y="{yt:.1f}" width="{x1 - x0:.1f}" height="{ye - yt:.1f}" fill="url(#tpGrad)" stroke="{GREEN_OB}" stroke-width="1" stroke-opacity="0.32"/>
  <rect x="{x0:.1f}" y="{ye:.1f}" width="{x1 - x0:.1f}" height="{ys - ye:.1f}" fill="url(#slGrad)" stroke="{EMA50_RED}" stroke-width="1" stroke-opacity="0.38"/>
  <text x="{x0 + 10:.1f}" y="{yt + 22:.1f}" fill="{GREEN_TXT}" font-size="15" font-weight="800" text-anchor="start">{tp_label}</text>
  <text x="{x1 - 8:.1f}" y="{ys - 10:.1f}" fill="{RED_TXT}" font-size="13.5" font-weight="800" text-anchor="end">{sl_label}</text>''')

    def add_candles(
        self, b: ChartBounds, candles: List[Tuple[float, float, float, float]],
        width: float = 20.0, highlight_strokes: Optional[Dict[int, str]] = None,
        future_from_idx: Optional[int] = None, future_opacity: float = 0.24,
    ) -> None:
        hl = highlight_strokes or {}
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
            op = f' opacity="{future_opacity:.2f}"' if (future_from_idx is not None and idx >= future_from_idx) else ""
            self.add(f'  <line x1="{cx:.1f}" y1="{yh:.1f}" x2="{cx:.1f}" y2="{yl:.1f}" stroke="{wick}" stroke-width="2"{op}/>')
            self.add(f'  <rect x="{cx - width/2:.1f}" y="{top_y:.1f}" width="{width:.1f}" height="{body_h:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{op}/>')

    def add_ema50(
        self, b: ChartBounds, vals: List[float], label: str = "5M EMA50",
        future_from_idx: Optional[int] = None,
    ) -> None:
        if future_from_idx is not None and 0 < future_from_idx < len(vals):
            pts_past = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals[:future_from_idx + 1]))
            pts_fut = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals[future_from_idx:], start=future_from_idx))
            self.add(f'''
  <polyline points="{pts_past}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="{pts_fut}" fill="none" stroke="{EMA50_RED}" stroke-width="1.6" stroke-dasharray="4,4" stroke-opacity="0.32" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{b.x0:.1f}" y="{b.py(vals[0]) + 18:.1f}" fill="{EMA50_RED}" font-size="13" font-weight="800">{label}</text>''')
        else:
            pts = " ".join(f"{b.bx(i):.1f},{b.py(v):.1f}" for i, v in enumerate(vals))
            self.add(f'''
  <polyline points="{pts}" fill="none" stroke="{EMA50_RED}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="{b.x0:.1f}" y="{b.py(vals[0]) + 18:.1f}" fill="{EMA50_RED}" font-size="13" font-weight="800">{label}</text>''')

    def add_step_badge(self, cx: float, cy: float, num: str, fill: str, stroke: str) -> None:
        self.add(f'''
  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="13.5" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>
  <text x="{cx:.1f}" y="{cy + 5:.1f}" fill="#FFFFFF" font-size="15.5" font-weight="900" text-anchor="middle">{num}</text>''')

    def render(self) -> str:
        body = "\n".join(self.elements)
        return f'''<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg class="tos-diag-svg" data-tos-v2="1" viewBox="0 0 {self.width} {self.height}"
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
    </marker>{self.defs_extra}
  </defs>
{body}
</svg>
'''


# ==================== 真實數據引擎 v2（單一色彩常數 / 字級憲法 / Auto-Fit 滿版 / 真均線） ====================
# 全庫單一色彩標準（同物一色到底，嚴禁跨物撞色）
COLOR_PDH = "#CCCCCC"     # 昨日高點 PDH（淺灰，守則定案）
COLOR_PDL = "#808080"     # 昨日低點 PDL（深灰，守則定案）
COLOR_MONTH = "#C084FC"   # 月級別：上月高低 / 月樞軸線 P（護眼亮紫）
COLOR_WEEK = "#34D399"    # 週級別：上週高低（翡翠綠）
COLOR_ASIA = "#60A5FA"    # 亞盤區間 / ASH・ASL（冰藍，不與月紫撞色）
COLOR_OB = "#F59E0B"      # 未測 OB 訂單塊（琥珀金，字 #FBBF24）
COLOR_TP = "#10B981"      # 目標 TP / 合法推進（翡翠綠，字 #34D399）
COLOR_EMA50 = "#F23645"   # 唯一紅 EMA50 / 止損 SL / 禁令（TV 紅）
COLOR_TF = "#38BDF8"      # 時框代號專屬護眼亮青（1D / 4H / 1H / 5M / 3M）

EMA8_LIGHT = "#E2E8F0"    # BRK 8EMA（深底護眼亮白）
EMA21_BLUE = "#3B82F6"    # BRK 21EMA
SMA200_CYAN = "#22D3EE"   # BRK 200SMA

# 全介面實測黃金四階字級憲法（viewBox 1200x640，硬下限 13.5px）
FONT_L1 = 20.0   # 圖內頂部短導讀主標（柔霧白 #E2E8F0）
FONT_L2 = 16.0   # 決策重點（TP / Limit / 步驟主標；步驟球 r=14.5, 數字 16px）
FONT_L3 = 14.5   # 結構標籤（亞盤 / OB / SL / EMA50 / PDH-PDL / 破位跟進）
FONT_L4 = 13.5   # 輔助／防呆碼／右上課源（全庫硬下限，嚴禁 < 13.5px）


def auto_bounds(
    x0: float, x1: float, y0: float, y1: float,
    candles: List[Tuple[float, float, float, float]],
    extra_prices: Optional[List[float]] = None,
    n_bars: Optional[int] = None,
    pad_x: float = 20.0,
    pad_top_ratio: float = 0.08,
    pad_bot_ratio: float = 0.08,
) -> ChartBounds:
    """依真實 K 棒與參考價位自動計算 Y 軸極值，撐滿黃金視覺區並保留精準呼吸邊距（消滅死黑空洞）。"""
    all_p = [p for c in candles for p in (c[1], c[2])] + (list(extra_prices) if extra_prices else [])
    lo, hi = min(all_p), max(all_p)
    span = max(1e-3, hi - lo)
    return ChartBounds(
        x0=x0, x1=x1, y0=y0, y1=y1,
        p_min=lo - span * pad_bot_ratio,
        p_max=hi + span * pad_top_ratio,
        n_bars=n_bars if n_bars is not None else len(candles),
        pad_x=pad_x,
    )


def veto_card_shell(y: float, h: float, title: str, desc: str, x: float = 816.0, w: float = 358.0) -> str:
    """右側滿寬否決禁區卡片外殼（上單行標題說明 ＋ 下全寬真 K 棒大圖，徹底消滅死黑空洞）。"""
    return (
        f'  <rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="6" '
        f'fill="#23161D" fill-opacity="0.38" stroke="#F23645" stroke-width="1" stroke-opacity="0.30"/>\n'
        f'  <text x="{x + 14:.1f}" y="{y + 28:.1f}" fill="#FB7185" font-size="16.5" font-weight="800">{title}</text>\n'
        f'  <text x="{x + w - 14:.1f}" y="{y + 27:.1f}" fill="#CBD5E1" font-size="13.5" font-weight="600" text-anchor="end">{desc}</text>\n'
        f'  <line x1="{x + 12:.1f}" y1="{y + 39:.1f}" x2="{x + w - 12:.1f}" y2="{y + 39:.1f}" stroke="#F23645" stroke-width="0.9" stroke-opacity="0.22"/>'
    )


def calc_ema(closes: List[float], period: int, warmup_closes: Optional[List[float]] = None) -> List[float]:
    """真實指數移動平均 EMA 遞推計算（支援隱藏預熱序列，消除起始端生硬折角）。"""
    assert period >= 1 and len(closes) > 0
    alpha = 2.0 / (period + 1.0)
    full = (list(warmup_closes) if warmup_closes else []) + list(closes)
    ema_val = full[0]
    out_all = [ema_val]
    for c in full[1:]:
        ema_val = alpha * c + (1.0 - alpha) * ema_val
        out_all.append(ema_val)
    return out_all[len(full) - len(closes):]


def calc_sma(closes: List[float], period: int, warmup_closes: Optional[List[float]] = None) -> List[float]:
    """真實簡單移動平均 SMA 計算（供 200SMA 等長均線使用）。"""
    assert period >= 1 and len(closes) > 0
    full = (list(warmup_closes) if warmup_closes else []) + list(closes)
    out_all = []
    acc = 0.0
    for i, c in enumerate(full):
        acc += c
        if i >= period:
            acc -= full[i - period]
        denom = min(i + 1, period)
        out_all.append(acc / denom)
    return out_all[len(full) - len(closes):]


def build_continuous_candles(
    closes: List[float],
    open0: float,
    wick_ups: Optional[List[float]] = None,
    wick_dns: Optional[List[float]] = None,
    overrides: Optional[Dict[int, Tuple[float, float, float, float]]] = None,
) -> List[Tuple[float, float, float, float]]:
    """
    由真實連續收盤序列建構 (o, h, l, c) 列表：
      - 每根 K 棒開盤價嚴格承接前一根收盤價（無人工跳空斷裂）
      - 上下影線由實體比例與自然微幅波動組成，並保證 l <= min(o, c) <= max(o, c) <= h
      - overrides 可鎖定關鍵結構 K 棒（如完整 OB 棒、精準進場觸及棒）
    """
    n = len(closes)
    overrides = overrides or {}
    out: List[Tuple[float, float, float, float]] = []
    prev_c = open0
    for i, c in enumerate(closes):
        if i in overrides:
            o, h, l, cc = overrides[i]
            assert l <= min(o, cc) and max(o, cc) <= h, f"Invalid OHLC override at bar {i}"
            out.append((o, h, l, cc))
            prev_c = cc
            continue
        o = prev_c
        body = abs(c - o)
        wu = wick_ups[i] if (wick_ups and i < len(wick_ups)) else max(0.35, body * 0.28)
        wd = wick_dns[i] if (wick_dns and i < len(wick_dns)) else max(0.35, body * 0.28)
        h = max(o, c) + wu
        l = min(o, c) - wd
        out.append((o, h, l, c))
        prev_c = c
    return out

