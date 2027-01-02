import re, shutil, datetime, os

srt_path = r"G:\我的雲端硬碟\交易倫_課程影音備份\08_v5.0_動能回流\第二天 - 動能回流 （完整版）.srt"
md_path = r"C:\Trading Vault\Allen\Allen_正課\v5.0\v5.0_day2_動能回流（完整版）（整理）.md"
bak_dir = r"C:\Trading Vault\99_延伸與封存\backups_timestamps"
os.makedirs(bak_dir, exist_ok=True)
ts_now = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
bak_path = os.path.join(bak_dir, f"v5.0_day2_動能回流（完整版）（整理）_{ts_now}.md")
shutil.copy2(md_path, bak_path)

with open(srt_path, "r", encoding="utf-8-sig") as f:
    srt_text = f.read()

blocks = re.split(r"\r?\n\r?\n", srt_text.strip())
cues = []
for b in blocks:
    lines = b.strip().splitlines()
    if len(lines) >= 3:
        m = re.match(r"(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})", lines[1])
        if m:
            h, mi, s, ms = map(int, m.groups()[:4])
            sec = h * 3600 + mi * 60 + s + ms / 1000.0
            short_ts = f"{mi:02d}:{s:02d}" if h == 0 else f"{h}:{mi:02d}:{s:02d}"
            cues.append((sec, short_ts, " ".join(lines[2:]).strip()))

def to_sec(ts):
    p = list(map(int, ts.split(":")))
    return p[0] * 60 + p[1] if len(p) == 2 else p[0] * 3600 + p[1] * 60 + p[2]

def nearest_ts(ts):
    sec = to_sec(ts)
    best = min(cues, key=lambda c: abs(c[0] - sec))
    return best[1], round(abs(best[0] - sec), 2)

with open(md_path, "r", encoding="utf-8") as f:
    orig_md = f.read()

diffs = []

def repl_t(m):
    orig = m.group(1)
    nts, d = nearest_ts(orig)
    if nts != orig:
        diffs.append(("t", orig, nts, d))
    return f"#t={nts}"

new_md = re.sub(r"#t=([0-9:]+)", repl_t, orig_md)

def repl_br(m):
    orig = m.group(1)
    nts, d = nearest_ts(orig)
    if nts != orig:
        diffs.append(("br", orig, nts, d))
    return f"[{nts}]"

new_md = re.sub(r"\[([0-9]{1,2}:[0-9]{2}(?::[0-9]{2})?)\]", repl_br, new_md)

def repl_tk(m):
    orig = m.group(1)
    nts, d = nearest_ts(orig)
    if nts != orig:
        diffs.append(("tk", orig, nts, d))
    return f"`{nts}`"

new_md = re.sub(r"`([0-9]{1,2}:[0-9]{2})`", repl_tk, new_md)

tmp = md_path + ".tmp"
with open(tmp, "w", encoding="utf-8", newline="\n") as f:
    f.write(new_md)
os.replace(tmp, md_path)

report = {
    "backup": bak_path,
    "srt_cues": len(cues),
    "srt_max": cues[-1][1] if cues else None,
    "diffs_count": len(diffs),
    "diffs": diffs,
}
with open(r"C:\Trading Vault\99_延伸與封存\backups_timestamps\report.txt", "w", encoding="utf-8") as f:
    for k, v in report.items():
        f.write(f"{k}: {v}\n")
print("OK")
