# -*- coding: utf-8 -*-
"""SRT/VTT → 純文字逐字稿
用法: python clean_srt.py <檔案路徑> [--out 輸出路徑]
去除時間軸、索引行、HTML 標籤與重複行。
"""
import re, os, sys, argparse

def clean(path):
    with open(path, encoding="utf-8", errors="replace") as f:
        text = f.read()
    text = re.sub(r"<[^>]+>", "", text)              # HTML 標籤
    text = re.sub(r"\{\\[^}]+\}", "", text)          # 卡拉OK 標籤
    text = text.replace("\ufeff", "")
    lines = []
    for ln in text.splitlines():
        ln = ln.strip()
        if not ln or re.fullmatch(r"\d+", ln):        # 索引行
            continue
        if re.search(r"-->\s*\d{1,2}:\d{2}:\d{2}", ln):  # 時間軸
            continue
        lines.append(ln)
    # 合併連續重複行（YouTube auto 字幕常見）
    out = []
    for ln in lines:
        if out and out[-1] == ln:
            continue
        out.append(ln)
    return "\n".join(out)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--out", default=None)
    args = ap.parse_args()
    result = clean(args.path)
    out = args.out or os.path.splitext(args.path)[0] + ".txt"
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(result)
    print(f"cleaned {args.path} -> {out} ({len(result)} chars)")

if __name__ == "__main__":
    main()