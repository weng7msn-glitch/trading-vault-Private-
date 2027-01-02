import re

srt_path = r"G:\我的雲端硬碟\交易倫_課程影音備份\08_v5.0_動能回流\第二天 - 動能回流 （完整版）.srt"
md_path = r"C:\Trading Vault\Allen\Allen_正課\v5.0\v5.0_day2_動能回流（完整版）（整理）.md"
out_path = r"C:\Trading Vault\99_延伸與封存\backups_timestamps\audit_ts_report.md"

with open(srt_path, "r", encoding="utf-8-sig") as f:
    blocks = re.split(r"\r?\n\r?\n", f.read().strip())

cues = []
for b in blocks:
    lines = b.strip().splitlines()
    if len(lines) >= 3:
        m = re.match(r"(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})", lines[1])
        if m:
            h, mi, s, ms = map(int, m.groups()[:4])
            sec = h * 3600 + mi * 60 + s + ms / 1000.0
            cues.append((sec, " ".join(lines[2:]).strip()))

with open(md_path, "r", encoding="utf-8") as f:
    lines = f.read().splitlines()

def to_sec(ts):
    p = list(map(int, ts.split(":")))
    return p[0] * 60 + p[1] if len(p) == 2 else p[0] * 3600 + p[1] * 60 + p[2]

pattern = re.compile(r"#t=([0-9:]+)|\[([0-9]{1,2}:[0-9]{2}(?::[0-9]{2})?)\]|`([0-9]{1,2}:[0-9]{2})`")

entries = []
for idx, line in enumerate(lines, 1):
    found = []
    for m in pattern.finditer(line):
        ts = m.group(1) or m.group(2) or m.group(3)
        kind = "#t=" if m.group(1) else ("[]" if m.group(2) else "tick")
        found.append((kind, ts))
    if found:
        # deduplicate by ts per line preserving order
        seen = set()
        uniq = []
        for k, ts in found:
            if ts not in seen:
                seen.add(ts)
                uniq.append((k, ts))
        entries.append((idx, line.strip(), uniq))

out_lines = ["# 唯讀時間戳稽核報告：v5.0_day2_動能回流（完整版）（整理）.md", ""]
for idx, line, uniq in entries:
    for k, ts in uniq:
        sec = to_sec(ts)
        win = [txt for s, txt in cues if (sec - 30) <= s <= (sec + 30)]
        summary = " / ".join(win[:12])
        if len(summary) > 220:
            summary = summary[:220] + "..."
        out_lines.append(f"- L{idx} `[{k}] {ts}`")
        out_lines.append(f"  - 筆記行：{line[:120]}")
        out_lines.append(f"  - 前後30秒字幕：{summary if summary else '（無字幕）'}")

with open(out_path, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(out_lines) + "\n")
print("TOTAL_ENTRIES:", sum(len(x[2]) for x in entries))
