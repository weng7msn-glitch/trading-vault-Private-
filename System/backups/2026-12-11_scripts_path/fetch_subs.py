# -*- coding: utf-8 -*-
"""批次抓取 YouTube 字幕（依 manifest.csv）
用法: python fetch_subs.py [--lang zh-Hant,zh-TW,zh-HK,zh,en] [--status pending]
輸出: Vault/_inbox/<lesson_id>.<ext>  並更新 manifest status=ingested
"""
import csv, os, subprocess, sys, argparse

VAULT = r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault"
MANIFEST = os.path.join(VAULT, "System", "manifest.csv")
INBOX = os.path.join(VAULT, "_inbox")

def load_manifest():
    with open(MANIFEST, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))

def save_manifest(rows):
    with open(MANIFEST, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

def fetch(row, langs):
    lesson_id = row["lesson_id"]
    url = row["url"]
    out = os.path.join(INBOX, lesson_id)
    cmd = ["yt-dlp", "--skip-download", "--write-subs", "--write-auto-subs",
           "--sub-langs", langs, "--sub-format", "vtt/srt", "-o", out, url]
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    files = [f for f in os.listdir(INBOX) if f.startswith(lesson_id + ".")]
    return r.returncode == 0 and files, r.stderr.strip()[-300:] if r.stderr else ""

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", default="zh-Hant,zh-TW,zh-HK,zh,en")
    ap.add_argument("--status", default="pending")
    args = ap.parse_args()
    rows = load_manifest()
    done = 0
    for row in rows:
        if row["status"] != args.status:
            continue
        if not row.get("url"):
            row["status"] = "error"
            row["note"] = "缺 url"
            continue
        print(f"[{row['lesson_id']}] fetching {row['url']}")
        ok, err = fetch(row, args.lang)
        if ok:
            row["status"] = "ingested"
            row["note"] = ""
            done += 1
        else:
            row["status"] = "error"
            row["note"] = err or "抓字幕失敗"
    save_manifest(rows)
    print(f"done, {done} ingested")

if __name__ == "__main__":
    main()