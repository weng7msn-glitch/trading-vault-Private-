import glob
import json
import os
import re
import subprocess
import sys

VAULT = r"c:\Trading Vault"
CONFIG_PATH = os.path.join(VAULT, "System", "trading-os-config.json")
STEPPER_PATH = os.path.join(VAULT, "System", "stepper-config.json")
MAIN_JS_PATH = os.path.join(VAULT, ".obsidian", "plugins", "trading-os-workbench", "main.js")
SVG_DIR = os.path.join(VAULT, "02_實戰練功與交易帳本", "4_A+圖庫_PB", "策略圖解")
BASE_SVG_DIR = os.path.join(VAULT, "02_實戰練功與交易帳本", "4_A+圖庫_PB", "基礎圖解")
BASE_CODE_PREFIXES = ("CDL-", "SNR-", "TL-", "SD-", "WV-", "STR-", "MTF-", "MMX-", "ENV-", "RSK-", "SYS-")

TS_RE = re.compile(r"\b\d{1,2}:\d{2}(?::\d{2})?\b")


def main():
    errors = []

    # 1. JSON & diagrams <-> SVG 1:1 check (策略圖解 vs 基礎圖解分離驗證)
    with open(CONFIG_PATH, "r", encoding="utf-8") as f:
        cfg = json.load(f)

    diagrams = cfg.get("diagrams", {})
    if not isinstance(diagrams, dict) or len(diagrams) == 0:
        errors.append("trading-os-config.json 缺少 diagrams 區塊")
    else:
        svg_files = sorted(os.listdir(SVG_DIR)) if os.path.isdir(SVG_DIR) else []
        base_svg_files = sorted(os.listdir(BASE_SVG_DIR)) if os.path.isdir(BASE_SVG_DIR) else []
        svg_set = set(svg_files)
        base_svg_set = set(base_svg_files)
        expected_svgs = set()
        expected_base_svgs = set()
        for k, meta in diagrams.items():
            code = str(meta.get("imgCode") or "").strip()
            if not code:
                errors.append(f"diagrams.{k} 缺少 imgCode")
                continue
            expected_name = f"{code}_{k}.svg"
            if code.startswith(BASE_CODE_PREFIXES):
                if expected_name not in base_svg_set:
                    errors.append(f"基礎圖解缺少對應實體 SVG: {expected_name}")
                else:
                    expected_base_svgs.add(expected_name)
            else:
                if expected_name not in svg_set:
                    errors.append(f"策略圖解缺少對應實體 SVG: {expected_name}")
                else:
                    expected_svgs.add(expected_name)

            # 2. Timestamp format check in source.label
            src_label = str((meta.get("source") or {}).get("label") or "").strip()
            if not src_label:
                errors.append(f"diagrams.{k} ({code}) source.label 為空")
            elif not TS_RE.search(src_label):
                errors.append(f"diagrams.{k} ({code}) source.label 缺少時間戳: {src_label}")


            # 2c. Every diagram must have complete 判 / 做 / 禁 (guardrail)
            cap = str(meta.get("caption") or "").strip()
            segs = [p.strip() for p in cap.split("；") if p.strip()]
            for seg in segs:
                if not (seg.startswith("判：") or seg.startswith("做：") or seg.startswith("禁：")):
                    errors.append(f"diagrams.{k} ({code}) caption 分段缺少 判/做/禁 前綴: {seg}")
            if not any(s.startswith("判：") for s in segs):
                errors.append(f"diagrams.{k} ({code}) 缺少「判：」欄")
            if not any(s.startswith("做：") for s in segs):
                errors.append(f"diagrams.{k} ({code}) 缺少「做：」欄")
            if not str(meta.get("guardrail") or "").strip():
                errors.append(f"diagrams.{k} ({code}) 缺少「禁」(guardrail) 欄")

            # 2e. Ensure no stale 'D1' wording in diagram metadata (must be '1D')
            for fld in ("title", "caption", "guardrail"):
                if re.search(r"\bD1\b", str(meta.get(fld) or "")):
                    errors.append(f"diagrams.{k} ({code}) {fld} 含舊寫法 D1（應統一為 1D）")
            if re.search(r"\bD1\b", src_label):
                errors.append(f"diagrams.{k} ({code}) source.label 含舊寫法 D1（應統一為 1D）")
            # 2d. Each ' / ' segment must contain a valid timestamp (prevent accidental split on 8/21 etc.)
            for seg in [s.strip() for s in src_label.split(" / ") if s.strip()]:
                if not TS_RE.search(seg):
                    errors.append(f"diagrams.{k} ({code}) 跳轉分段缺少時間戳: {seg}")
        orphans = sorted(f for f in svg_files if f.endswith(".svg") and f not in expected_svgs)
        if orphans:
            errors.append(f"策略圖解發現未被引用的孤兒 SVG: {orphans}")
        base_orphans = sorted(f for f in base_svg_files if f.endswith(".svg") and f not in expected_base_svgs)
        if base_orphans:
            errors.append(f"基礎圖解發現未被引用的孤兒 SVG: {base_orphans}")

    # 2b. Check checks[].videoSource timestamps
    for s in cfg.get("strategies", []):
        sid = s.get("id")
        for ck in s.get("checks", []):
            vs = str(ck.get("videoSource") or "").strip()
            if vs and not TS_RE.search(vs):
                errors.append(f"{sid}.checks[{ck.get('key')}] videoSource 缺少時間戳: {vs}")

    # 3. Ensure stepper-config.json has no residual diagMeta:: keys
    if os.path.exists(STEPPER_PATH):
        with open(STEPPER_PATH, "r", encoding="utf-8") as f:
            stp = json.load(f)
        residual = [k for k in stp.keys() if k.startswith("diagMeta::")]
        if residual:
            errors.append(f"stepper-config.json 仍有未遷移的 diagMeta 覆寫: {residual}")
        stale_stepper = [k for k in stp.keys() if k == "pbTab::rev_main" or k.startswith("rev_main::")]
        if stale_stepper:
            errors.append(f"stepper-config.json 仍有舊版孤兒覆寫: {stale_stepper}")

    # 3b. Ensure System/srt-glossary.json is valid
    glossary_path = os.path.join(VAULT, "System", "srt-glossary.json")
    if os.path.exists(glossary_path):
        with open(glossary_path, "r", encoding="utf-8") as gf:
            gl = json.load(gf)
        for sec in ("safe", "context", "synonyms"):
            if not isinstance(gl.get(sec), list):
                errors.append(f"srt-glossary.json 缺少或格式錯誤: {sec}")
        safe_wrongs = {str(r.get("wrong", "")).strip() for r in gl.get("safe", []) if isinstance(r, dict)}
        ctx_wrongs = {str(r.get("wrong", "")).strip() for r in gl.get("context", []) if isinstance(r, dict)}
        overlap = {w for w in (safe_wrongs & ctx_wrongs) if w}
        if overlap:
            errors.append(f"srt-glossary.json safe 與 context 重疊衝突: {sorted(overlap)}")
    else:
        errors.append("缺少 System/srt-glossary.json 自進化字幕字庫")

    # 3c. Verify official SRT count in System/media-lib (exclude '_' dirs)
    media_lib_dir = os.path.join(VAULT, "System", "media-lib")
    official_srts = []
    for root, dirs, files in os.walk(media_lib_dir):
        dirs[:] = [d for d in dirs if not d.startswith("_")]
        for fn in files:
            if fn.lower().endswith(".srt"):
                official_srts.append(os.path.join(root, fn))
    if len(official_srts) < 200:
        errors.append(f"System/media-lib 正式版 .srt 數量異常 ({len(official_srts)} < 200)")

    # 4. Syntax check main.js
    res = subprocess.run(["node", "--check", MAIN_JS_PATH], check=False, capture_output=True, text=True)
    if res.returncode != 0:
        errors.append(f"node --check main.js 失敗: {res.stderr.strip()}")

    if errors:
        print(f"[FAIL] SSOT 防呆檢查發現 {len(errors)} 項問題：")
        for e in errors:
            print("  -", e)
        return 1

    print(f"[PASS] SSOT 單一事實來源防呆檢查全數通過！(diagrams={len(diagrams)}, SVG 1:1 對應無孤兒, stepper 無殘留, main.js 語法 OK)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
