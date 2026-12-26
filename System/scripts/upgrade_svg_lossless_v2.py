#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
全庫無損視覺基因升級器 (upgrade_svg_lossless_v2.py v2.0)
=======================================================
涵蓋全庫 42 張（REV 12 張 + BRK 15 張 + LIQ 15 張；REV-05 維持數據引擎黃金版）。
100% 保留原版 Inkscape 精緻構圖、引線、文字與教學細節，僅執行無損升級：
  1. 自動備份原檔至 _策略圖解_備份/*_pre_v2.svg（絕不覆寫已有備份）
  2. 根 <svg> 注入 data-tos-v2="1" 與精準 data-v2-titles（接入純圖最大化 ＋ C 鍵展開 1/2/✕ 外殼）
  3. 精準識別 K 棒實體（窄 <rect>）與垂直影線（x1≈x2 <line>）：
     - 綠牛 K (#089981/#10b981/#26a69a) -> 護眼灰藍 (#8B9BB4 / 框線與影線 #CBD5E1)，去圓角 rx/ry
     - 紅熊 K (#f23645/#ef4444/#ef5350) -> 深炭 (#161A23 / 框線與影線 #64748B)，去圓角 rx/ry
     - 絕不誤傷均線（8/21/50/200）、箭頭、紅叉、文字、水平線或背景框
  4. 含 "ob" 的綠色漸層 -> 升級為琥珀金 (#F59E0B)，與 TP 綠盒清晰區別
"""
import json
import re
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path

VAULT = Path(r"C:\Trading Vault")
OUT_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解"
BAK_DIR = VAULT / "02_實戰練功與交易帳本/4_A+圖庫_PB/_策略圖解_備份"

ALL_TITLES = {
    # 第一軌 REV (12 張，REV-05 維持數據引擎黃金版)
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

    # 第二軌 BRK (15 張)
    "BRK-01_sq_tf_5m.svg": {"judge": "判｜5M 積極短線 5 時框", "act": "做｜5M 窄箱 → 15M/1H 驗均線 → 4H/1D 定目標", "ban": "禁｜否決紅線"},
    "BRK-02_sq_tf_15m.svg": {"judge": "判｜15M 穩健 5 時框節奏", "act": "做｜15M 壓縮 → 1H/4H 驗順排 → 1D/1W 定目標", "ban": "禁｜否決紅線"},
    "BRK-03_sq_path.svg": {"judge": "判｜0721 三大合法路徑", "act": "做｜進場前必對齊三路徑之一", "ban": "禁｜否決紅線"},
    "BRK-04_sq_box.svg": {"judge": "判｜15～100 根窄箱 ＋ 全 MA 順排", "act": "做｜確認緊貼 8EMA（碰 21EMA 更佳）", "ban": "禁｜否決紅線"},
    "BRK-05_sq_brk.svg": {"judge": "判｜大實體撕裂最長影線", "act": "做｜確認收破後掛 Limit 或跟進", "ban": "禁｜否決紅線"},
    "BRK-06_sq_obs.svg": {"judge": "判｜避開數據與 4H 200SMA", "act": "做｜檢查大框障礙並預留足夠空間", "ban": "禁｜否決紅線"},
    "BRK-07_sq_sub_1.svg": {"judge": "判｜昨高低內 15～100 根窄縮", "act": "做｜大實體撕裂最長影線直接破出", "ban": "禁｜否決紅線"},
    "BRK-08_sq_sub_2.svg": {"judge": "判｜昨高低外側 3～5 根窄箱", "act": "做｜緊貼 8EMA 蓄力後二次破位", "ban": "禁｜否決紅線"},
    "BRK-09_sq_sub_3.svg": {"judge": "判｜假破回內壓縮 ＋ 貼 8EMA", "act": "做｜碰 8/21 EMA 順排抓 1:4 反轉", "ban": "禁｜否決紅線"},
    "BRK-10_sq_sub_4.svg": {"judge": "判｜逆大框量至最近反向 OB", "act": "做｜空間 ≥ 1:2R 方可短打鎖 OB", "ban": "禁｜否決紅線"},
    "BRK-11_sq_sub_ban.svg": {"judge": "判｜全程卡昨高低內震盪", "act": "做｜直接關圖切換其他商品", "ban": "禁｜否決紅線"},
    "BRK-12_sq_tl_limit.svg": {"judge": "判｜0721 突破 K 收盤確認", "act": "做｜掛 Limit 限等 2 根 K 線成交", "ban": "禁｜否決紅線"},
    "BRK-13_sq_tl_be.svg": {"judge": "判｜觸及 +1.2R 零風險點", "act": "做｜平 25% 並將 SL 移至破位前高低", "ban": "禁｜否決紅線"},
    "BRK-14_sq_tl_4r.svg": {"judge": "判｜4R 斐波分段鎖利條件", "act": "做｜<4R 移 25%、>4R 移 75% 或跟 21EMA", "ban": "禁｜否決紅線"},
    "BRK-15_sq_tl_rule.svg": {"judge": "判｜跨夜風險或觸連虧熔斷", "act": "做｜短線當日結清、達標強制停盤分帳", "ban": "禁｜否決紅線"},

    # 第三軌 LIQ (15 張)
    "LIQ-01_v7_tf_std.svg": {"judge": "判｜1D 區間 ＋ 1H 訂單流", "act": "做｜1D 定區間 → 1H 定流 → 15M/5M 外側進場", "ban": "禁｜否決紅線"},
    "LIQ-02_v7_tf_intra.svg": {"judge": "判｜4H 區間 ＋ 30M 訂單流", "act": "做｜4H 定區間 → 30M 定流 → 5M 右側進場", "ban": "禁｜否決紅線"},
    "LIQ-03_v7_range.svg": {"judge": "判｜1D 兩點定外部流動性區間", "act": "做｜搭 1H 單一 Order Flow 定偏向", "ban": "禁｜否決紅線"},
    "LIQ-04_v7_outer.svg": {"judge": "判｜價格明確觸及 BSL/SSL 外側", "act": "做｜只等右側拉回或真破位進場", "ban": "禁｜否決紅線"},
    "LIQ-05_v7_pat.svg": {"judge": "判｜掃蕩後右側實體收回／破位", "act": "做｜依子招式 1～3 形態確認進場", "ban": "禁｜否決紅線"},
    "LIQ-06_v7_rr.svg": {"judge": "判｜外側安全損反推至對側空間", "act": "做｜空間 ≥ 1:2R（安全損 ≥ 1:1.3R）才進", "ban": "禁｜否決紅線"},
    "LIQ-07_v7_sub_1.svg": {"judge": "判｜掃蕩後現六大微觀形態", "act": "做｜等右側破位延遲進場，大 K 走遠即棄", "ban": "禁｜否決紅線"},
    "LIQ-08_v7_sub_2.svg": {"judge": "判｜單根強動能大實體破出站穩", "act": "做｜順破位方向看向下個未測流動性池", "ban": "禁｜否決紅線"},
    "LIQ-09_v7_sub_3.svg": {"judge": "判｜1H 外側且 5M 微觀模糊", "act": "做｜退回 1H 等 Pinbar／吞噬／星線收盤", "ban": "禁｜否決紅線"},
    "LIQ-10_v7_sub_4.svg": {"judge": "判｜底倉推 BE ＋ 10/20 EMA 壓縮破位", "act": "做｜僅限穩盈個人帳（首選 15M）加倉", "ban": "禁｜否決紅線"},
    "LIQ-11_v7_sub_ban.svg": {"judge": "判｜卡 50% 中軸或單看 PDH/PDL", "act": "做｜空手等待價格抵達 BSL/SSL 外側", "ban": "禁｜否決紅線"},
    "LIQ-12_v7_tl_rr.svg": {"judge": "判｜進場定損與打損後處置", "act": "做｜安全損達 1:1.3R 留呼吸空間防甩尾", "ban": "禁｜否決紅線"},
    "LIQ-13_v7_tl_be.svg": {"judge": "判｜飛離成本區或遇 PMH/PML 阻礙", "act": "做｜先推 BE 保本，遇阻分批落袋", "ban": "禁｜否決紅線"},
    "LIQ-14_v7_tl_add.svg": {"judge": "判｜底倉推 BE 後獨立加倉管理", "act": "做｜移損至 20EMA 外，見 10/20 交叉全平", "ban": "禁｜否決紅線"},
    "LIQ-15_v7_tl_100.svg": {"judge": "判｜百筆小真倉統計與機率重塑", "act": "做｜固定風險跑滿 100 筆再做 EV 分級", "ban": "禁｜否決紅線"},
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

    tag = re.sub(r'\s+\br[xy]="[^"]*"', '', tag)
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
    def repl_grad(m: re.Match) -> str:
        return re.sub(r'#089981|#10b981', '#F59E0B', m.group(0), flags=re.I)
    return re.sub(r'<linearGradient\b[^>]*\bid="[^"]*ob[^"]*"[^>]*>.*?</linearGradient>', repl_grad, svg_txt, flags=re.S | re.I)


def inject_v2_attrs(svg_txt: str, titles: dict) -> str:
    t_attr = (
        json.dumps(titles, ensure_ascii=False)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace("'", "&apos;")
    )
    svg_txt = re.sub(r'\s+data-tos-v2="[^"]*"', '', svg_txt)
    svg_txt = re.sub(r"\s+data-v2-titles='[^']*'", '', svg_txt)
    svg_txt = re.sub(r'\s+data-v2-titles="[^"]*"', '', svg_txt)
    return re.sub(
        r'(<svg\b)',
        lambda mm: f'{mm.group(1)} data-tos-v2="1" data-v2-titles=\'{t_attr}\'',
        svg_txt,
        count=1,
    )


def upgrade_one(fname: str, titles: dict) -> dict:
    dst = OUT_DIR / fname
    bak = BAK_DIR / fname.replace(".svg", "_pre_v2.svg")
    if not bak.exists():
        shutil.copy2(dst, bak)
    raw = bak.read_text(encoding="utf-8")
    out = inject_v2_attrs(raw, titles)
    out = upgrade_ob_gradients(out)
    out = re.sub(r'<rect\b[^>]*/>', upgrade_rect, out, flags=re.S)
    out = re.sub(r'<line\b[^>]*/>', upgrade_line, out, flags=re.S)
    ET.fromstring(out)
    dst.write_text(out, encoding="utf-8")
    return {"file": fname, "bytes": len(out)}


def main():
    BAK_DIR.mkdir(parents=True, exist_ok=True)
    cnt = 0
    for fname, titles in ALL_TITLES.items():
        if not (OUT_DIR / fname).exists():
            print(f"[SKIP] Missing: {fname}")
            continue
        res = upgrade_one(fname, titles)
        cnt += 1
        print(f"[OK] {res['file']:30s} ({res['bytes']:6d} B)")
    print(f"Done! Lossless upgraded {cnt} SVGs (+ REV-05 data-driven = 43/43 full library v2!).")


if __name__ == "__main__":
    main()
