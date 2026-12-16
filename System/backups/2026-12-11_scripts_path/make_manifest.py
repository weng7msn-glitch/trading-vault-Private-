# -*- coding: utf-8 -*-
"""產生 manifest.csv
用法: python make_manifest.py --course "課程名稱" --lecturer J Law --course-id JL-P1
     --videos "標題1|url1,標題2|url2" --status pending
或:  python make_manifest.py --inbox  # 掃描 _inbox 內的字幕檔產生列
"""
import csv, os, sys, argparse, glob

VAULT = r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault"
MANIFEST = os.path.join(VAULT, "System", "manifest.csv")
FIELDS = ["lesson_id", "course_id", "course", "lecturer", "episode",
          "title", "source", "url", "lang", "status", "note"]

def load():
    if os.path.exists(MANIFEST):
        with open(MANIFEST, encoding="utf-8-sig", newline="") as f:
            return list(csv.DictReader(f))
    return []

def save(rows):
    with open(MANIFEST, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--course", required=True)
    ap.add_argument("--lecturer", default="")
    ap.add_argument("--course-id", required=True)
    ap.add_argument("--videos", default="", help="標題|url,標題|url")
    ap.add_argument("--inbox", action="store_true", help="掃描 _inbox 字幕檔")
    args = ap.parse_args()

    rows = load()
    existing = {r["lesson_id"] for r in rows}
    n = 0
    if args.inbox:
        for f in sorted(glob.glob(os.path.join(VAULT, "_inbox", "*.[sS][rR][tT]")) + 
                        glob.glob(os.path.join(VAULT, "_inbox", "*.[vV][tT][tT]"))):
            base = os.path.splitext(os.path.basename(f))[0]
            if base in existing:
                continue
            n += 1
            rows.append({"lesson_id": f"{args.course_id}-{n:02d}", "course_id": args.course_id,
                         "course": args.course, "lecturer": args.lecturer, "episode": f"{n:02d}",
                         "title": base, "source": os.path.splitext(f)[1][1:].upper(),
                         "url": "", "lang": "", "status": "pending", "note": ""})
    else:
        for item in args.videos.split(","):
            if "|" not in item:
                continue
            title, url = item.split("|", 1)
            n += 1
            lid = f"{args.course_id}-{n:02d}"
            if lid in existing:
                continue
            rows.append({"lesson_id": lid, "course_id": args.course_id,
                         "course": args.course, "lecturer": args.lecturer, "episode": f"{n:02d}",
                         "title": title.strip(), "source": "YouTube", "url": url.strip(),
                         "lang": "zh-Hant", "status": "pending", "note": ""})
    save(rows)
    print(f"manifest: {len(rows)} rows total, +{n} added")

if __name__ == "__main__":
    main()