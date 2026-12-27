"""自動化審計 43 張實體 SVG 與 trading-os-config.json / 第一手 .srt 一致性。"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

VAULT = r"c:\Trading Vault"
CFG_PATH = os.path.join(VAULT, "System", "trading-os-config.json")
SVG_DIR = os.path.join(VAULT, "02_實戰練功與交易帳本", "4_A+圖庫_PB", "策略圖解")
REF_DIR = os.path.join(VAULT, "System", "backups", "svg_ref_frames")

# 需特別注意是否為舊版殘留之詞彙規則：(正則, 說明, 允許例外條件函式)
STALE_RULES = [
    (re.compile(r"\bD1\b"), "舊寫法 D1（應統一為 1D）", lambda txt: False),
    (re.compile(r"M15\s*EMA21", re.I), "寫死 M15 EMA21（應為第一時框 EMA21）", lambda txt: False),
    (re.compile(r"1\.25"), "舊 Fib 刻度 1.25（TV 設定圖為 1）", lambda txt: False),
    (re.compile(r"5\s*點|5\s*pips", re.I), "無第一手出處的 5 點止損", lambda txt: False),
    (re.compile(r"40%\s*[～~-]\s*50%"), "舊寫法 40%~50%（原課為波動太快移損 40%）", lambda txt: False),
    (re.compile(r"EMA\s*20|20\s*EMA", re.I), "疑含 EMA20（若非『刪 EMA20』或 v7 『10/20 EMA』應確認）",
     lambda txt: ("刪" in txt and "EMA20" in txt) or ("10" in txt and "20" in txt)),
]


def extract_svg_text(svg_path: str) -> str:
    try:
        tree = ET.parse(svg_path)
        root = tree.getroot()
        texts = []
        for el in root.iter():
            tag = el.tag.split("}")[-1]
            if tag in ("text", "tspan"):
                if el.text and el.text.strip():
                    texts.append(el.text.strip())
                if el.tail and el.tail.strip():
                    texts.append(el.tail.strip())
        return " | ".join(texts)
    except Exception as e:
        return f"[PARSE_ERROR: {e}]"


def main() -> int:
    with open(CFG_PATH, "r", encoding="utf-8") as f:
        cfg = json.load(f)

    diagrams = cfg.get("diagrams", {})
    ref_files = os.listdir(REF_DIR) if os.path.isdir(REF_DIR) else []

    pass_cnt = 0
    warn_items = []
    for k, meta in diagrams.items():
        code = meta.get("imgCode", "")
        svg_name = f"{code}_{k}.svg"
        svg_path = os.path.join(SVG_DIR, svg_name)
        svg_txt = extract_svg_text(svg_path) if os.path.exists(svg_path) else "[MISSING_SVG]"
        has_ref = any(fn.startswith(f"{code}_{k}_") for fn in ref_files)

        combined = " ".join([
            svg_txt,
            str(meta.get("title") or ""),
            str(meta.get("caption") or ""),
            str(meta.get("guardrail") or ""),
        ])

        issues = []
        if svg_txt.startswith("["):
            issues.append(svg_txt)
        if not has_ref:
            issues.append("缺少原課參考截圖")
        for rx, desc, allow_fn in STALE_RULES:
            for m in rx.finditer(combined):
                # 取命中前後 20 字判讀例外
                s0 = max(0, m.start() - 16)
                s1 = min(len(combined), m.end() + 16)
                ctx = combined[s0:s1]
                if not allow_fn(ctx):
                    issues.append(f"{desc}（命中：「{ctx.strip()}」）")

        if issues:
            warn_items.append((code, k, svg_name, issues))
        else:
            pass_cnt += 1

    print(f"=== 43 張 SVG 自動化交叉審計結果 ===")
    print(f"通過（文本＋參考影格齊全＋無過時詞）：{pass_cnt}/{len(diagrams)}")
    print(f"待檢查項目：{len(warn_items)} 張")
    for code, k, fn, iss in warn_items:
        print(f"  [WARN] {code} ({k} / {fn}):")
        for i in iss:
            print(f"    - {i}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
