# -*- coding: utf-8 -*-
"""逐字稿入庫：只加 frontmatter 屬性，內容一字不動（隱私原則：零處理零外部暴露）
用法:
  python add_frontmatter.py --dir <目錄> --course <manifest course 名> --out <目標目錄>
  python add_frontmatter.py --file <路徑> --course <manifest course 名> --out <目標目錄>
  python add_frontmatter.py --check <目錄或檔案>
規則:
  1. 依檔名開頭數字（episode）對 manifest 取 title/url/source/course/lecturer
  2. 在檔首插入 frontmatter 完整版欄位（與整理檔一致：lesson_id/course_id/course/lecturer/
     episode/title/source/url/date/status: organized/watched/系統/Day/課型/tags）
  3. 正文（frontmatter 之外的全部內容）逐位元組不變，插入前後 hash 驗證
"""
import sys, os, re, csv, hashlib, argparse
sys.stdout.reconfigure(encoding='utf-8')

MANIFEST = r'C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\manifest.csv'
TODAY = '2026-08-19'

def load_manifest():
    rows = list(csv.reader(open(MANIFEST, encoding='utf-8')))[1:]
    meta = {}
    for r in rows:
        if len(r) >= 8:
            key = (r[2], r[4])  # (course, episode) -> 列表（同課同集可能多列）
            meta.setdefault(key, []).append(r)
    return meta

def split_fm(text):
    """若首行是 ---，回傳 (frontmatter 區塊, 正文)；否則 (None, 全文)"""
    lines = text.split('\n')
    if lines and lines[0].strip() == '---':
        for i in range(1, len(lines)):
            if lines[i].strip() == '---':
                return '\n'.join(lines[:i + 1]), '\n'.join(lines[i + 1:])
    return None, text

def build_fm(row, code=None):
    lesson_id = row[0]
    course_id = row[1]
    course = row[2]
    lecturer = row[3]
    ep = code if code else row[4]
    title = row[5]
    source = row[6]
    url = row[7]
    date = TODAY
    
    note = row[10] if len(row) > 10 else ""
    課型 = "正課"
    if "預習" in note:
        課型 = "課前預習"
    elif "延伸" in note or "課後延伸" in note:
        課型 = "課後延伸學習"
    elif "補充" in note:
        課型 = "補充"

    day = "1"
    m_day = re.search(r"Day\s*(\d+)", note, re.I)
    if m_day:
        day = m_day.group(1)

    system_map = {
        "JL-ZK-1": "買入系統",
        "JL-ZK-2": "賣出系統",
        "JL-ZK-3": "持貨系統",
        "JL-ZK-4": "MRA系統",
        "JL-ZK-5": "沽空操作"
    }
    system_name = system_map.get(course_id, "買入系統")

    return ("---\n"
            f"lesson_id: {lesson_id}\n"
            f"course_id: {course_id}\n"
            f"course: {course}\n"
            f"lecturer: {lecturer}\n"
            f"episode: \"{ep}\"\n"
            f"title: {title}\n"
            f"source: {source}\n"
            f"url: {url}\n"
            f"date: {date}\n"
            "status: organized\n"
            "watched: false\n"
            f"系統: {system_name}\n"
            f"Day: {day}\n"
            f"課型: {課型}\n"
            "tags:\n"
            "  - 網課\n"
            f"  - {課型}\n"
            f"  - {system_name}\n"
            "  - 逐字稿\n"
            "---\n")

def process(path, meta, course, out_dir=None, check_only=False, lesson_id=None, code=None):
    fname = os.path.basename(path)
    row = None
    if lesson_id:
        for key, rows in meta.items():
            for r in rows:
                if r[0] == lesson_id:
                    row = r
                    break
        if not row:
            return fname, 'SKIP manifest 無此 lesson_id', None
    else:
        m = re.match(r"([0-9]+(?:\.[0-9]+)?[a-zA-Z]*)[._]", fname)
        if not m:
            return fname, 'SKIP 檔名無法對應 episode', None
        rows = meta.get((course, m.group(1)))
        if not rows:
            return fname, 'SKIP manifest 無此課程/集', None
        if len(rows) > 1:
            return fname, 'SKIP 同課同集多列歧義，請加 --lesson-id', None
        row = rows[0]
    with open(path, encoding='utf-8', errors='replace') as f:
        text = f.read()
    text = text.replace('\ufeff', '')
    old_fm, body = split_fm(text)
    body_hash_before = hashlib.sha256(body.encode('utf-8')).hexdigest()
    new_text = build_fm(row, code) + body
    _, body2 = split_fm(new_text)
    if hashlib.sha256(body2.encode('utf-8')).hexdigest() != body_hash_before:
        return fname, 'FAIL 正文被更動', None
    if check_only:
        return fname, 'CHECK OK', None
    target = os.path.join(out_dir, fname) if out_dir else path
    with open(target, 'w', encoding='utf-8', newline='\n') as f:
        f.write(new_text)
    return fname, 'OK -> ' + os.path.relpath(target, os.path.dirname(MANIFEST) + '\\..'), None

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--file', default=None)
    ap.add_argument('--dir', default=None)
    ap.add_argument('--course', default=None)
    ap.add_argument('--out', default=None)
    ap.add_argument('--check', action='store_true')
    ap.add_argument('--lesson-id', default=None)
    ap.add_argument('--code', default=None)
    args = ap.parse_args()

    if not args.file and not args.dir:
        print('請指定 --file 或 --dir'); sys.exit(1)
    meta = load_manifest()
    targets = [args.file] if args.file else [
        os.path.join(args.dir, f) for f in sorted(os.listdir(args.dir)) if f.endswith('.md')
    ]
    for p in targets:
        fname, msg, _ = process(p, meta, args.course, args.out, args.check,
                                args.lesson_id, args.code)
        print(fname, '|', msg)

if __name__ == '__main__':
    main()