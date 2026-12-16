import sys, glob, re, os
sys.stdout.reconfigure(encoding='utf-8')

STOP = {'a','an','the','of','to','in','on','at','is','are','was','were','be','been','and','or','for','with','it','as','by','from','that','this','do','does','did','not','so','ok','go','up','down','you','your','we','our','they','them','he','she','its','if','but','what','when','where','how','who','then','there','here','can','will','would','should','could','may','might','all','one','two','new','more','most','very','just','also','than','into','out','over','under','about','after','before','during','between','through','because','which','while','why','me','my','us','no','yes','get','got','see','look','make','made','take','want','need','know','think','say','said','tell','like','have','has','had','am','been','being','some','any','each','every','other','another','only','own','same','such','too','well','good','bad','big','small','long','short','high','low','day','days','week','weeks','month','months','year','years','time','times','now','today','tomorrow','these','those','two','three','four','five','six','seven','eight','nine','ten','first','second','third','fourth','fifth','per','vs','via','etc','percent','okay','yeah','oh','um','uh','hmm'}

def tokens(text):
    en = set(w for w in re.findall(r'[A-Za-z]{2,}', text) if w.lower() not in STOP)
    yrs = set(re.findall(r'\b(1[89]\d\d|20\d\d)\b', text))
    paren_caps = set(re.findall(r'[（(]([A-Z]{2,6})[)）]', text))
    paren_num = set(re.findall(r'[（(](\d{4,5})[)）]', text))
    return en, yrs, paren_caps, paren_num

IGNORE = {'jl','zk','lesson','episode','section','id','organized','overview','english','course','lecturer','status','title','date','url','source','tags','system','model','day','week','month','year'}

def check(trans, note):
    te, ty, tp, tn = tokens(trans)
    ne, ny, np, nn = tokens(note)
    issues = []
    te_l = {w.lower() for w in te}
    extra_en = sorted({w for w in ne if w.lower() not in te_l and w.lower() not in IGNORE})
    extra_yr = sorted(ny - ty)
    extra_pc = sorted(np - tp)
    extra_pn = sorted(nn - tn)
    if extra_en: issues.append('英文詞新增: ' + ', '.join(extra_en))
    if extra_yr: issues.append('年份新增: ' + ', '.join(extra_yr))
    if extra_pc: issues.append('括號大寫縮寫新增: ' + ', '.join(extra_pc))
    if extra_pn: issues.append('括號股票代號新增: ' + ', '.join(extra_pn))
    return issues

def main():
    vault = r'C:\Users\eric\OneDrive\obsidian_note\Trading Vault'
    root = vault
    notes = [f for f in glob.glob(root + r'\**\*（整理）.md', recursive=True)
             if '\\_inbox\\' not in f and '\\.trash\\' not in f and '\\.obsidian\\' not in f]
    found = 0
    for n in notes:
        base = os.path.basename(n).replace('（整理）', '').replace('.md', '')
        d = os.path.dirname(n)
        tpath = os.path.join(d, '逐字稿', base + '（逐字稿）.md')
        if not os.path.exists(tpath):
            for dd, _, fs in os.walk(d):
                if base + '（逐字稿）.md' in fs:
                    tpath = os.path.join(dd, base + '（逐字稿）.md')
                    break
        if not os.path.exists(tpath):
            print(os.path.relpath(n, root), '| 無對應逐字稿，跳過')
            continue
        found += 1
        issues = check(open(tpath, encoding='utf-8').read(), open(n, encoding='utf-8').read())
        if issues:
            print(os.path.relpath(n, root), '|', ' | '.join(issues))
        else:
            print(os.path.relpath(n, root), '| PASS')
    print('====== checked', found, 'notes')

if __name__ == '__main__':
    main()