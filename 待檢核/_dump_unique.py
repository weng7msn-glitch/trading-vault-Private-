import json

d = json.load(open(r'C:\Trading Vault\待檢核\_audit_backup_result.json', encoding='utf-8'))
seen = {}
for x in d:
    key = (x['title'], x['ts'])
    if key not in seen:
        seen[key] = x

lines = [f'UNIQUE LINKS: {len(seen)} / TOTAL: {len(d)}', '']
for i, ((title, ts), x) in enumerate(seen.items(), 1):
    detail = x['detail'].replace(' / ', ' | ')
    lines.append(f'{i:02d}. [{x["file"]}:{x["line"]}] {title} => {detail[:150]}')

with open(r'C:\Trading Vault\待檢核\_unique_audit_dump.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))

print('Wrote', len(seen), 'unique entries')
