# -*- coding: utf-8 -*-
"""NotebookLM 匯出檔清理腳本（方案 1.5 第一步）

用法：
    python notebooklm_clean.py --file <路徑>      # 清理單檔
    python notebooklm_clean.py --inbox             # 掃描 _inbox\ 下所有 NotebookLM 檔

清理項目：
    1. 前置區塊（exported/source/type/title header、Thoughts、* * *、# Thoughts... 標題）
    2. frontmatter 外圍 code fence（```yaml / ```），讓 --- 成為檔案第一行
    3. 正文所有 [n] 引用標記（含標題內）
    4. 「## 引用来源」至檔尾

輸出：_inbox\clean\<原名>.md（保留原檔）＋ 檢查報告 _inbox\clean\檢查報告.md
"""
import argparse
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

VAULT = r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault"
INBOX = os.path.join(VAULT, "_inbox")
OUT = os.path.join(INBOX, "clean")

# 已知錯字 pattern（抽查自動檢查）
TYPO_PATTERNS = [
    (r"8 波動", "已知錯字：應為『8 成』"),
    (r"下跌.{0,4}波動", "疑似錯字：『下跌 8 波動』應為『下跌 8 成』"),
    (r"美元", "單位疑誤（港股情境應為『元/港元』）"),
    (r"（張紙）", "疑似錯字（應為『一張紙』）"),
]

# 匹配 [1]、[1,2]、\[1\]、\[1, 2\]（NotebookLM 匯出的 markdown 跳脫形式）
CLEAN_RE = re.compile(r"\\?\[\d+(?:\s*[,，]\s*\d+)*\\?\]")


def read_utf8(path):
    with io.open(path, "r", encoding="utf-8-sig") as f:
        return f.read()


def write_utf8(path, text):
    with io.open(path, "w", encoding="utf-8") as f:
        f.write(text)


def _fm_by_key(lines, key):
    """定位 key 鍵行，向上/向下找最近 --- 包住 frontmatter 區塊。
    回傳 (start, end, fm_text, body_lines) 或 None"""
    ki = None
    for i, ln in enumerate(lines):
        if re.match(r"^" + key + r"\s*:", ln):
            ki = i
            break
    if ki is None:
        return None
    start = ki - 1
    while start >= 0 and lines[start].strip() != "---":
        start -= 1
    if start < 0:
        return None
    end = ki + 1
    while end < len(lines) and lines[end].strip() != "---":
        end += 1
    if end >= len(lines):
        return None
    return start, end, "\n".join(lines[start : end + 1]), lines[end + 1 :]


def find_frontmatter(text):
    """找真正的筆記 frontmatter：先依 course_id 鍵定位（NotebookLM 匯出 header 無此鍵），
    再退回 lesson_id 鍵，最後退回第一個 --- 區塊。回傳 (start_idx, end_idx, fm_text, body_lines) 或 None"""
    lines = text.split("\n")
    for key in ("course_id", "lesson_id"):
        r = _fm_by_key(lines, key)
        if r is not None:
            return r
    # fallback：第一個 --- 區塊
    i = 0
    while i < len(lines):
        if lines[i].strip() == "---":
            start = i
            j = i + 1
            while j < len(lines) and lines[j].strip() != "---":
                j += 1
            if j < len(lines):
                return start, j, "\n".join(lines[start : j + 1]), lines[j + 1 :]
            return None
        i += 1
    return None


def strip_lead_in(text):
    """移除 frontmatter 前的一切（fence、Thoughts、* * *、header 等）"""
    fm = find_frontmatter(text)
    if fm is None:
        return text, True
    fm_start = fm[0]
    lead = text.split("\n")[:fm_start]
    # 只保留 lead 中可能屬於 fence 的殘留？不需要——直接丟掉 lead
    body_from = fm_start
    lines = text.split("\n")
    # 移除 frontmatter 後緊接的 code fence 結尾（``` 行）
    rest = lines[fm[2] + 1 :]
    if rest and rest[0].strip() == "```":
        rest = rest[1:]
    lines = lines[:fm_start] + lines[fm[0] : fm[2] + 1] + rest
    # 但 frontmatter 開頭可能還有 ```yaml 在 lead 內——lead 已被丟棄，重組：
    # 前面 lines[:fm_start] 已截斷，直接回組
    out = lines
    # 若 frontmatter 前殘留 ```yaml（因為 find_frontmatter 抓的是第二個 ---？）：
    # 重新驗證第一個非空行是否為 ---
    rebuilt = "\n".join(out)
    return rebuilt, False


def clean_text(text):
    """核心清理，回傳 (乾淨文字, issues 清單)"""
    issues = []
    # 1. 前置區塊：找含 lesson_id 的真正 frontmatter
    fm = find_frontmatter(text)
    if fm is None:
        return text, ["找不到 frontmatter（--- 區塊）"]
    fm_start, fm_end, fm_text, body_lines = fm

    # 檢查 frontmatter 前是否有 fence 或雜訊（NotebookLM header、Thoughts、導出時間等）
    head = text.split("\n")[:fm_start]
    head_clean = [ln for ln in head if ln.strip() != ""]
    if head_clean:
        issues.append("移除前置區塊（header/Thoughts/fence）")

    # 2. 移除 frontmatter 外圍 fence：frontmatter 結束後若緊接 ``` 移除
    body = list(body_lines)
    if body and body[0].strip() == "```":
        body = body[1:]

    # 3. 移除正文 [n] 引用標記
    body_text = "\n".join(body)
    refs = CLEAN_RE.findall(body_text)
    if refs:
        issues.append(f"移除引用標記 {len(refs)} 處")
    body_text = CLEAN_RE.sub("", body_text)

    # 4. 刪「## 引用来源」至檔尾
    for key in ["## 引用来源", "## 引用來源", "引用来源", "引用來源"]:
        idx = body_text.find(key)
        if idx != -1:
            body_text = body_text[:idx].rstrip()
            issues.append("移除『引用来源』區塊")
            break

    rebuilt = fm_text + "\n" + body_text + "\n"
    # frontmatter 前必須無內容
    return rebuilt, issues


def check_clean(text, path):
    """驗證清理結果，回傳問題清單"""
    probs = []
    first_line = text.strip().split("\n")[0]
    if first_line != "---":
        probs.append("frontmatter 非第一行")
    if not re.search(r"^lesson_id:\s*\S+", text, re.M):
        probs.append("缺少 lesson_id")
    leftover = CLEAN_RE.findall(text)
    if leftover:
        probs.append(f"殘留引用標記 {len(leftover)} 處")
    if text.lstrip().startswith("```"):
        probs.append("殘留 code fence")
    for pat, desc in TYPO_PATTERNS:
        if re.search(pat, text):
            probs.append(f"疑似錯字：{desc}")
    return probs


def process_file(src):
    name = os.path.basename(src)
    try:
        raw = read_utf8(src)
    except Exception as e:
        return (name, ["讀取失敗：{0}".format(e)], [], None)
    cleaned, issues = clean_text(raw)
    probs = check_clean(cleaned, src)
    out_path = os.path.join(OUT, name)
    write_utf8(out_path, cleaned)
    return (name, issues, probs, out_path)


def main():
    ap = argparse.ArgumentParser(description="NotebookLM 匯出檔清理")
    ap.add_argument("--file", help="單檔路徑")
    ap.add_argument("--inbox", action="store_true", help="掃描 _inbox\\ 全部 NotebookLM 檔")
    args = ap.parse_args()

    os.makedirs(OUT, exist_ok=True)
    targets = []
    if args.file:
        if not os.path.exists(args.file):
            print(f"找不到檔案：{args.file}")
            sys.exit(1)
        targets = [args.file]
    elif args.inbox:
        for f in os.listdir(INBOX):
            p = os.path.join(INBOX, f)
            if not os.path.isfile(p) or f.lower() == "readme.md":
                continue
            if "notebooklm" in f.lower():
                targets.append(p)
                continue
            try:
                head = read_utf8(p)[:2000]
                if "source: NotebookLM" in head or "source: NotebookLM" in head.replace(" ", ""):
                    targets.append(p)
            except Exception:
                continue
        if not targets:
            print("inbox 中沒有 NotebookLM 檔")
            sys.exit(0)
    else:
        ap.print_help()
        sys.exit(1)

    report = ["# 檢查報告", "", f"檢查時間：{len(targets)} 個檔案", ""]
    all_ok = True
    for t in targets:
        name, issues, probs, out_path = process_file(t)
        if probs:
            all_ok = False
            report.append(f"## ⚠️ {name}")
            for p in probs:
                report.append(f"- **{p}**")
            report.append("")
            print(f"⚠️ {name} → 有問題（見報告）")
        else:
            report.append(f"## ✓ {name}")
            if issues:
                report.append(f"- 已處理：{'；'.join(issues)}")
            report.append("")
            print(f"✓ {name} → {os.path.relpath(out_path, VAULT)}")

    report.insert(2, f"總結：{'全部通過 ✓' if all_ok else '有問題待修 ⚠️'}")
    report_path = os.path.join(OUT, "檢查報告.md")
    write_utf8(report_path, "\n".join(report))
    print(f"\n檢查報告：{os.path.relpath(report_path, VAULT)}")


if __name__ == "__main__":
    main()