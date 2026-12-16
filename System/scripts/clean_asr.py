# -*- coding: utf-8 -*-
"""ASR 逐字稿清洗：去除檔名 H1 雜訊＋CJK 字間去空格＋frontmatter-H1 空行規範
用法: python clean_asr.py <檔案路徑> [--out 輸出路徑]
規則:
  1. 去檔名 H1 雜訊：刪除檔首 echo 檔名的 H1 行（如 "# 1.1 判斷趨勢.mp3.md"、"# 1.1 判斷趨勢.mp3"）
  2. CJK 字間去空格：刪除中文字／全形標點之間的空格（拉丁字母、數字旁保留，如 "J LAW"）
  3. frontmatter 規範：`---` 結束後若有空行再接 H1，刪除空行（如 "# 第一部分：導航視圖 上應無空行"）
"""
import re, os, sys, argparse

CJK_CLS = re.compile(r"[\u4e00-\u9fff\u3400-\u4dbf\u3000-\u303f\uff00-\uffef\u2014\u2026\u2018\u2019\u201c\u201d]")

def norm(name):
    return re.sub(r"\s+", " ", name.replace("_", " ").strip().lower())

def strip_filename_h1(text, basename):
    """刪除檔首 echo 檔名的 H1 行（含各種副檔名組合），回傳 (新文字, 刪除行數)"""
    variants = set()
    b = basename
    while True:
        variants.add(norm(b))
        stem, ext = os.path.splitext(b)
        if not ext:
            break
        b = stem
    lines = text.split("\n")
    removed = 0
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        m = re.match(r"^#\s+(.+)$", line)
        if m and norm(m.group(1)) in variants:
            removed += 1
            i += 1
            continue
        break
    return "\n".join(lines[i:]), removed

def remove_cjk_spaces(text):
    """刪除中文字／全形標點之間的空格；拉丁字母與數字旁的空格保留"""
    out = []
    prev = None
    for i, ch in enumerate(text):
        if ch == " " and prev is not None and i + 1 < len(text):
            nxt = text[i + 1]
            if CJK_CLS.match(prev) and CJK_CLS.match(nxt):
                prev = nxt
                continue
        out.append(ch)
        prev = ch
    return re.sub(r"[ \t]+", " ", "".join(out))

def fix_frontmatter_h1(text):
    """frontmatter 結束的 `---` 之後若有空行再接 H1，刪除空行"""
    m = re.match(r"^---\n(?:.*?\n)?---\n(?:[ \t]*\n)*(?=# )", text, re.S)
    if m:
        prefix = m.group(0)
        idx = prefix.rfind("\n---\n")
        return prefix[:idx + len("\n---\n")] + text[m.end():]
    return text

def clean(path):
    with open(path, encoding="utf-8", errors="replace", newline=None) as f:
        text = f.read()
    text = text.replace("\ufeff", "")
    removed = 0
    if text.startswith("---"):
        text = fix_frontmatter_h1(text)
    else:
        text, removed = strip_filename_h1(text, os.path.basename(path))
        text = remove_cjk_spaces(text)
    return text, removed

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--out", default=None)
    args = ap.parse_args()
    result, removed = clean(args.path)
    out = args.out or os.path.splitext(args.path)[0] + ".clean.md"
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(result)
    print(f"cleaned {args.path} -> {out} (chars: {len(open(args.path, encoding='utf-8', errors='replace').read())} -> {len(result)}, h1 removed: {removed})")

if __name__ == "__main__":
    main()