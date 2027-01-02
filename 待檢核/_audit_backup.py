import os, re, json, urllib.parse
from pathlib import Path

root = Path(r'C:\Users\eric\Downloads\交易倫_課程影音備份')
targets = [
    r'C:\Trading Vault\01_我的交易憲法與SOP\Trading_OS_策略聖經與實戰手冊(編輯即同步工作台).md',
]

pat = re.compile(r'\[📺\]\(file:///G:/我的雲端硬碟/交易倫_課程影音備份/([^#]+?)\.mp4#t=([0-9:]+)\s+"([^"]+)"\)')

def to_sec(ts):
    parts = [int(p) for p in ts.split(':')]
    return parts[0]*60 + parts[1] if len(parts)==2 else parts[0]*3600 + parts[1]*60 + parts[2]

def find_file(rel):
    for ext in ('.txt', '.srt'):
        p = root / (rel + ext)
        if p.exists():
            return p
    return None

def parse_cues(path):
    text = path.read_text(encoding='utf-8', errors='replace')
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
        body = ' '.join(lines[2:] if '-->' in lines[1] else lines[1:])
        cues.append((s(m.group(1)), s(m.group(2)), body))
    return cues

cache = {}
hits = []
for tf in targets:
    lines = Path(tf).read_text(encoding='utf-8').splitlines()
    for i, line in enumerate(lines, 1):
        for m in pat.finditer(line):
            rel = urllib.parse.unquote(m.group(1)).replace('/', os.sep)
            ts, title = m.group(2), m.group(3)
            fp = find_file(rel)
            if not fp:
                hits.append({'file': os.path.basename(tf), 'line': i, 'ts': ts, 'title': title, 'status': 'MISS', 'detail': rel})
                continue
            if fp not in cache:
                cache[fp] = parse_cues(fp)
            cues = cache[fp]
            sec = to_sec(ts)
            max_sec = cues[-1][1] if cues else 0
            if sec > max_sec:
                hits.append({'file': os.path.basename(tf), 'line': i, 'ts': ts, 'title': title, 'status': 'OVER', 'detail': f'{sec}>{max_sec}'})
                continue
            win = ' / '.join(c[2] for c in cues if (sec-10)<=c[1] and c[0]<=(sec+25))
            hits.append({'file': os.path.basename(tf), 'line': i, 'ts': ts, 'title': title, 'status': 'OK', 'detail': win[:200], 'sec': sec, 'max_sec': max_sec})

out_path = Path(r'C:\Trading Vault\待檢核\_audit_backup_result.json')
out_path.write_text(json.dumps(hits, ensure_ascii=False, indent=2), encoding='utf-8')

print('TOTAL:', len(hits))
print('MISS:', sum(1 for h in hits if h['status']=='MISS'))
print('OVER:', sum(1 for h in hits if h['status']=='OVER'))
print('EMPTY:', sum(1 for h in hits if h['status']=='OK' and not h['detail'].strip()))
