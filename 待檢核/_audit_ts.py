import re, os, urllib.parse, json

txt_root = r'C:\Users\eric\Downloads\交易倫_課程影音備份_TXT'
targets = [
    r'C:\Trading Vault\待檢核\交易策略聖經.md',
    r'C:\Trading Vault\待檢核\盤中實戰手冊.md',
]

pat = re.compile(r'\[📺\]\(file:///G:/我的雲端硬碟/交易倫_課程影音備份/([^#]+?)\.mp4#t=([0-9:]+)\s+"([^"]+)"\)')

def to_sec(ts):
    parts = [int(p) for p in ts.split(':')]
    if len(parts) == 2:
        return parts[0]*60 + parts[1]
    elif len(parts) == 3:
        return parts[0]*3600 + parts[1]*60 + parts[2]
    return 0

def parse_srt(path):
    with open(path, 'r', encoding='utf-8', errors='replace') as f:
        text = f.read()
    blocks = re.split(r'\r?\n\s*\r?\n', text.strip())
    cues = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 2:
            continue
        ts_line = lines[1] if '-->' in lines[1] else (lines[0] if '-->' in lines[0] else None)
        if not ts_line:
            continue
        m = re.match(r'(\d+:\d+:\d+[,\.]\d+)\s*-->\s*(\d+:\d+:\d+[,\.]\d+)', ts_line)
        if not m:
            continue
        def s(x):
            h, mi, rest = x.replace(',', '.').split(':')
            return int(h)*3600 + int(mi)*60 + float(rest)
        st, en = s(m.group(1)), s(m.group(2))
        body = ' '.join(lines[2:] if '-->' in lines[1] else lines[1:])
        cues.append((st, en, body))
    return cues

srt_cache = {}
results = []

for tf in targets:
    with open(tf, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    fname = os.path.basename(tf)
    for ln_no, line in enumerate(lines, 1):
        for m in pat.finditer(line):
            rel_enc, ts_str, title = m.group(1), m.group(2), m.group(3)
            rel = urllib.parse.unquote(rel_enc).replace('/', os.sep) + '.txt'
            txt_path = os.path.join(txt_root, rel)
            if not os.path.exists(txt_path):
                results.append({'file': fname, 'line': ln_no, 'ts': ts_str, 'title': title, 'status': 'MISSING_FILE', 'detail': rel})
                continue
            if txt_path not in srt_cache:
                srt_cache[txt_path] = parse_srt(txt_path)
            cues = srt_cache[txt_path]
            sec = to_sec(ts_str)
            window = [c[2] for c in cues if (sec - 10) <= c[1] and c[0] <= (sec + 25)]
            snippet = ' / '.join(window)
            results.append({'file': fname, 'line': ln_no, 'ts': ts_str, 'title': title, 'status': 'OK', 'detail': snippet[:200], 'max_sec': cues[-1][1] if cues else 0, 'sec': sec})

out_path = r'C:\Trading Vault\待檢核\_ts_audit_result.json'
with open(out_path, 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print('TOTAL_LINKS:', len(results))
missing = [r for r in results if r['status'] == 'MISSING_FILE']
print('MISSING_FILES:', len(missing))
for m in missing:
    print('MISS:', m['file'], 'L', m['line'], m['title'], '->', m['detail'])
over = [r for r in results if r['status'] == 'OK' and r['sec'] > r['max_sec']]
print('OUT_OF_RANGE:', len(over))
for o in over:
    print('OVER:', o['file'], 'L', o['line'], o['title'], o['sec'], '>', o['max_sec'])
empty = [r for r in results if r['status'] == 'OK' and not r['detail'].strip()]
print('EMPTY_SNIPPET:', len(empty))
for e in empty:
    print('EMPTY:', e['file'], 'L', e['line'], e['title'])
