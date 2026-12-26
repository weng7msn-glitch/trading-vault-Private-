#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
無損視覺基因升級器 (upgrade_svg_lossless_v2.py)
==============================================
100% 保留原版 Inkscape 精緻構圖、引線、文字與教學細節，僅執行無損升級：
  1. 根 <svg> 注入 data-tos-v2="1" 與精準 data-v2-titles（接入純圖最大化 ＋ C 鍵展開 1/2/✕ 外殼）
  2. 精準識別 K 棒實體（窄 <rect>）與垂直影線（x1≈x2 <line>）：
     - 綠牛 K (#089981) -> 護眼灰藍 (#8B9BB4 / 框線與影線 #CBD5E1)，去圓角 rx/ry
     - 紅熊 K (#f23645) -> 深炭 (#161A23 / 框線與影線 #64748B)，去圓角 rx/ry
     - 絕不誤傷紅 EMA50、箭頭、紅叉、文字、水平線或背景框
  3. 含 "ob" 的綠色漸層 -> 升級為琥珀金 (#F59E0B)，與 TP 綠盒清晰區別
"""
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"
BAK_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/_策略圖解_備份"

REV_TITLES = {
    "REV-01_rev_tf_4.svg": {"judge": "判｜四分屏與唯一紅 EMA50", "act": "做｜5M 純 P 軸與 Killzones", "ban": "禁｜否決紅線"},
    "REV-02_rev_d1.svg": {"judge": "判｜前日 K 收極端前 1/3", "act": "做｜確認前方開闊無障礙", "ban": "禁｜否決紅線"},
    "REV-03_rev_1h.svg": {"judge": "判｜慢回調全程未碰昨日高低", "act": "做｜確認安全後切 4H/1H 看力竭", "ban": "禁｜否決紅線"},
    "REV-04_rev_4h.svg": {"judge": "判｜4H / 1H 同步見煞車力竭", "act": "做｜確認後切 5M 等 BOS", "ban": "禁｜否決紅線"},
    "REV-06_rev_sub_1.svg": {"judge": "判｜4H＋1H 雙時框同步踩 50", "act": "做｜切 5M 等 BOS 確認進場", "ban": "禁｜否決紅線"},
    "REV-07_rev_sub_2.svg": {"judge": "判｜4H 順勢側＋1H 回調 EMA50", "act": "做｜順 1D 趨勢延伸大空間", "ban": "禁｜否決紅線"},
    "REV-08_rev_sub_3.svg": {"judge": "判｜1H 回調、4H 仍在反側", "act": "做｜保守止盈鎖 4H EMA50", "ban": "禁｜否決紅線"},
    "REV-09_rev_sub_ban.svg": {"judge": "判｜4H 碰 50 但 1H 實體破 50", "act": "做｜無條件跳過永久淘汰", "ban": "禁｜否決紅線"},
    "REV-10_rev_tl_entry.svg": {"judge": "判｜BOS ＋ 亞盤 Sweep 加分", "act": "做｜三重共振掛 Limit ＋ 外側 SL", "ban": "禁｜否決紅線"},
    "REV-11_rev_tl_be.svg": {"judge": "判｜0.8~1.0R 或連三阻停滯", "act": "做｜拉近止損砍半至 -0.5R", "ban": "禁｜否決紅線"},
    "REV-12_rev_tl_trail.svg": {"judge": "判｜觸首個 Pivot 或拉開浮盈", "act": "做｜BE → EMA50 → 結構三階移損", "ban": "禁｜否決紅線"},
    "REV-13_rev_tl_time_exit.svg": {"judge": "判｜連走 8 根 1H 無動能", "act": "做｜主動手動平倉保本離場", "ban": "禁｜否決紅線"},
}


def get_attr(tag_str: str, name: str):
    m = re.search(rf'\b{name}="([^"]*)"', tag_str)
    return m.group(1) if m else None


def get_style_prop(tag_str: str, prop: str):
    st = get_attr(tag_str, "style") or ""
    m = re.search(rf'(?:^|;)\s*{prop}\s*:\s*([^;]+)', st, re.I)
    return m.group(1).strip() if m else None


def parse_float(val):
    if val is None:
        return None
    try:
        return float(re.sub(r'[a-zA-Z%]+$', '', val.strip()))
    except ValueError:
        return None


def upgrade_rect(m: re.Match) -> str:
    tag = m.group(0)
    w = parse_float(get_attr(tag, "width"))
    h = parse_float(get_attr(tag, "height"))
    if w is None or h is None:
        return tag
    # 嚴格判定：K 棒實體（窄矩形 5 <= w <= 34, 3 <= h <= 280，且非半透明大背景框）
    if not (5.0 <= w <= 34.0 and 3.0 <= h <= 280.0):
        return tag
    fill_op = parse_float(get_attr(tag, "fill-opacity") or get_style_prop(tag, "fill-opacity"))
    op = parse_float(get_attr(tag, "opacity") or get_style_prop(tag, "opacity"))
    if (fill_op is not None and fill_op < 0.6) or (op is not None and op < 0.6):
        return tag

    fill = (get_style_prop(tag, "fill") or get_attr(tag, "fill") or "").lower()
    if fill in ("#089981", "#10b981", "#26a69a"):
        new_fill, new_stroke = "#8B9BB4", "#CBD5E1"
    elif fill in ("#f23645", "#ef4444", "#ef5350"):
        new_fill, new_stroke = "#161A23", "#64748B"
    else:
        return tag

    # 移除圓角 rx / ry
    tag = re.sub(r'\s+\br[xy]="[^"]*"', '', tag)
    # 同時更新屬性與 style 內的 fill / stroke（避免 Inkscape style 覆寫）
    if re.search(r'\bfill="[^"]*"', tag):
        tag = re.sub(r'\bfill="[^"]*"', f'fill="{new_fill}"', tag, count=1)
    tag = re.sub(r'(\bfill\s*:\s*)#[0-9a-fA-F]{3,6}', rf'\1{new_fill}', tag, flags=re.I)
    if re.search(r'\bstroke="[^"]*"', tag):
        tag = re.sub(r'\bstroke="[^"]*"', f'stroke="{new_stroke}"', tag, count=1)
    elif not get_style_prop(tag, "stroke"):
        tag = re.sub(r'\s*/?>$', lambda mm: f' stroke="{new_stroke}" stroke-width="1.3"{mm.group(0)}', tag)
    tag = re.sub(r'(\bstroke\s*:\s*)#[0-9a-fA-F]{3,6}', rf'\1{new_stroke}', tag, flags=re.I)
    return tag


def upgrade_line(m: re.Match) -> str:
    tag = m.group(0)
    x1 = parse_float(get_attr(tag, "x1"))
    x2 = parse_float(get_attr(tag, "x2"))
    y1 = parse_float(get_attr(tag, "y1"))
    y2 = parse_float(get_attr(tag, "y2"))
    if None in (x1, x2, y1, y2):
        return tag
    # 嚴格判定：純垂直 K 棒影線（|x1 - x2| < 0.8 且非虛線）
    if abs(x1 - x2) >= 0.8 or "stroke-dasharray" in tag or "marker-" in tag:
        return tag
    if not (8.0 <= abs(y2 - y1) <= 300.0):
        return tag

    stroke = (get_style_prop(tag, "stroke") or get_attr(tag, "stroke") or "").lower()
    if stroke in ("#089981", "#10b981", "#26a69a"):
        new_stroke = "#CBD5E1"
    elif stroke in ("#f23645", "#ef4444", "#ef5350"):
        new_stroke = "#64748B"
    else:
        return tag

    if re.search(r'\bstroke="[^"]*"', tag):
        tag = re.sub(r'\bstroke="[^"]*"', f'stroke="{new_stroke}"', tag, count=1)
    tag = re.sub(r'(\bstroke\s*:\s*)#[0-9a-fA-F]{3,6}', rf'\1{new_stroke}', tag, flags=re.I)
    return tag


def upgrade_ob_gradients(svg_txt: str) -> str:
    # 只將 id 含 "ob" 的綠色漸層改為琥珀金 #F59E0B（與 TP 綠區分）
    def repl_grad(m: re.Match) -> str:
        blk = m.group(0)
        blk = re.sub(r'#089981|#10b981', '#F59E0B', blk, flags=re.I)
        return blk
    return re.sub(r'<linearGradient\b[^>]*\bid="[^"]*ob[^"]*"[^>]*>.*?</linearGradient>', repl_grad, svg_txt, flags=re.S | re.I)


def inject_v2_attrs(svg_txt: str, titles: dict) -> str:
    t_attr = json.dumps(titles, ensure_ascii=False).replace("'", "&apos;")
    # 先移除既有 data-tos-v2 / data-v2-titles 避免重複
    svg_txt = re.sub(r'\s+data-tos-v2="[^"]*"', '', svg_txt)
    svg_txt = re.sub(r"\s+data-v2-titles='[^']*'", '', svg_txt)
    svg_txt = re.sub(r'\s+data-v2-titles="[^"]*"', '', svg_txt)
    return re.sub(
        r'(<svg\b)',
        lambda mm: f'{mm.group(1)} data-tos-v2="1" data-v2-titles=\'{t_attr}\'',
        svg_txt,
        count=1,
    )


def upgrade_one(src_path: Path, dst_path: Path, titles: dict) -> dict:
    raw = src_path.read_text(encoding="utf-8")
    out = inject_v2_attrs(raw, titles)
    out = upgrade_ob_gradients(out)
    out = re.sub(r'<rect\b[^>]*/>', upgrade_rect, out, flags=re.S)
    out = re.sub(r'<line\b[^>]*/>', upgrade_line, out, flags=re.S)
    ET.fromstring(out)  # 嚴格 XML 驗證
    dst_path.write_text(out, encoding="utf-8")
    return {"file": dst_path.name, "bytes": len(out)}


def main():
    for fname, titles in REV_TITLES.items():
        bak = BAK_DIR / fname.replace(".svg", "_pre_v2.svg")
        if not bak.exists():
            print(f"[SKIP] Missing backup: {bak.name}")
            continue
        res = upgrade_one(bak, OUT_DIR / fname, titles)
        print(f"[OK] {res['file']} ({res['bytes']} B) - lossless upgraded")


if __name__ == "__main__":
    main()
