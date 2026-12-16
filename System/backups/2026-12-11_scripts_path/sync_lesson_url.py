# -*- coding: utf-8 -*-
"""sync_lesson_url.py：逐字稿 url 自動抓取整理稿 url（＋同步 manifest.csv）

用法：python sync_lesson_url.py
流程：掃描 vault 內全部 *（整理）.md 的 url → 依 lesson_id 配對 *（逐字稿）.md
      url 自動覆寫為整理稿值（整理稿 url 為空時不動）；manifest.csv 同 lesson_id 行 url 一併更新。
"""
import glob, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

VAULT = r'C:\Users\eric\OneDrive\obsidian_note\Trading Vault'
MANIFEST = os.path.join(VAULT, 'System', 'manifest.csv')
FM_URL = re.compile(r'^url: (.+)$', re.M)
FM_LESSON = re.compile(r'^lesson_id: (.+)$', re.M)

def read_fm(f):
    t = open(f, encoding='utf-8').read()
    fm = t.split('---')[1] if t.startswith('---') else ''
    return t, fm

def set_fm_field(t, field, value):
    return re.sub(r'^' + field + r': ?.*$', field + ': ' + value, t, count=1, flags=re.M)

def main():
    notes = {}
    for f in glob.glob(VAULT + r'\**\*.md', recursive=True):
        if '\\.trash' in f or '\\.obsidian' in f or f.endswith('README.md'):
            continue
        t, fm = read_fm(f)
        m = FM_LESSON.search(fm)
        if m:
            notes.setdefault(m.group(1), []).append((f, t))

    changed_t = changed_m = 0
    manifest = None
    if os.path.exists(MANIFEST):
        try:
            manifest = open(MANIFEST, encoding='utf-8-sig').read().splitlines()
            mrow = {ln.split(',')[0]: i for i, ln in enumerate(manifest[1:], 1)}
        except OSError as e:
            print('警告：manifest.csv 讀取失敗（OneDrive 鎖檔？），跳過 manifest 更新：', e)

    for lesson, lst in sorted(notes.items()):
        org = [x for x in lst if '（整理）' in x[0]]
        sub = [x for x in lst if '（逐字稿）' in x[0]]
        if not org or not sub:
            continue
        _, ofm = read_fm(org[0][0])
        u = FM_URL.search(ofm)
        if not u or not u.group(1).strip():
            continue
        url = u.group(1)
        for sf, st in sub:
            _, sfm = read_fm(sf)
            su = FM_URL.search(sfm)
            if not su or su.group(1) != url:
                st2 = set_fm_field(st, 'url', url)
                open(sf, 'w', encoding='utf-8', newline='').write(st2)
                print('逐字稿 ←', lesson, os.path.relpath(sf, VAULT), '->', url)
                changed_t += 1
        if manifest is not None and lesson in mrow:
            i = mrow[lesson]
            cols = manifest[i].split(',')
            if cols[7] != url:
                cols[7] = url
                manifest[i] = ','.join(cols)
                print('manifest ←', lesson, '->', url)
                changed_m += 1

    if manifest is not None and changed_m:
        open(MANIFEST, 'w', encoding='utf-8-sig', newline='').write('\n'.join(manifest) + '\n')
    print(f'--- 逐字稿同步 {changed_t} 支；manifest 更新 {changed_m} 行 ---')

if __name__ == '__main__':
    main()