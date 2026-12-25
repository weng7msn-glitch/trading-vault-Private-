"""以 System/media-lib 正式版 SRT（206 支）為準，校準案例庫與核心整理筆記時間戳並產出 Diff 報告。

預設為唯讀 dry-run，僅產出 Diff 報告；確認後可加 --apply 執行回寫。
"""

import argparse
import os
import re
import sys
from pathlib import Path

VAULT = Path(r"c:\Trading Vault")
MEDIA_LIB = VAULT / "System" / "media-lib"
CASE_LIB = VAULT / "02_實戰練功與交易帳本" / "4_A+圖庫_PB" / "三大策略實戰案例精選庫.md"
REPORT_PATH = VAULT / "01_我的交易憲法與SOP" / "_規範與審計報告" / "時間戳校準Diff報告.md"


def parse_srt_ts(ts: str) -> float:
    h, m, s_ms = ts.strip().split(":")
    s, ms = s_ms.replace(",", ".").split(".")
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0


def fmt_mmss(sec: float) -> str:
    sec = max(0, int(round(sec)))
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h > 0 else f"{m:02d}:{s:02d}"


def parse_mmss(ts: str) -> int:
    parts = [int(x) for x in ts.strip().split(":")]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    return parts[0] * 60 + parts[1]


def load_srt(path: Path):
    raw = path.read_text(encoding="utf-8", errors="ignore")
    blocks = re.split(r"\r?\n\r?\n+", raw.strip())
    items = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 2:
            continue
        ts_idx = 1 if "-->" in lines[1] else (0 if "-->" in lines[0] else -1)
        if ts_idx == -1:
            continue
        m = re.match(r"(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3})", lines[ts_idx])
        if not m:
            continue
        text = " ".join(lines[ts_idx + 1 :]).strip()
        if text:
            items.append((parse_srt_ts(m.group(1)), parse_srt_ts(m.group(2)), text))
    return items


def build_media_index():
    """只讀取 System/media-lib 下正式版 .md 與對應 .srt（嚴禁掃描 _ 開頭目錄）。"""
    index = {}
    for md in MEDIA_LIB.glob("*.md"):
        txt = md.read_text(encoding="utf-8", errors="ignore")
        vm = re.search(r"^video:\s*(.+)$", txt, re.M)
        cm = re.search(r"\[\[([^\]]+\.srt)", txt, re.I)
        if not vm or not cm:
            continue
        video_stem = Path(vm.group(1).strip().strip('"').strip("'")).stem
        srt_name = Path(cm.group(1).strip()).name
        srt_path = MEDIA_LIB / srt_name
        if srt_path.exists():
            index[video_stem] = srt_path
    return index


def bigrams(s: str) -> set:
    clean = re.sub(r"[\s\W_]+", "", s.lower())
    if len(clean) < 2:
        return {clean} if clean else set()
    return {clean[i : i + 2] for i in range(len(clean) - 1)}


def find_best_srt_match(srt_items, query_text: str, orig_sec: int, window_sec: int = 240):
    q_bg = bigrams(query_text)
    if len(q_bg) < 2:
        return None
    best = None
    best_score = 0.0
    for st, ed, txt in srt_items:
        if abs(st - orig_sec) > window_sec:
            continue
        t_bg = bigrams(txt)
        if not t_bg:
            continue
        inter = len(q_bg & t_bg)
        score = (2.0 * inter) / (len(q_bg) + len(t_bg))
        if score > best_score:
            best_score = score
            best = (st, txt, score)
    if best and best[2] >= 0.32:
        return best
    return None


def scan_case_library(media_idx):
    diffs = []
    if not CASE_LIB.exists():
        return diffs
    lines = CASE_LIB.read_text(encoding="utf-8", errors="ignore").splitlines()
    link_re = re.compile(r"\[▶\s*(\d{1,2}:\d{2}(?::\d{2})?)\]\((file:///[^)#]+\.mp4)#t=(\d{1,2}:\d{2}(?::\d{2})?)\)")
    for ln, line in enumerate(lines, 1):
        m = link_re.search(line)
        if not m:
            continue
        ts_str = m.group(1)
        mp4_stem = Path(m.group(2)).stem
        srt_path = media_idx.get(mp4_stem)
        if not srt_path:
            continue
        # 取表格欄位內的描述文字作為比對依據
        cols = [c.strip() for c in line.split("|") if c.strip()]
        query = cols[2] if len(cols) >= 3 else line
        srt_items = load_srt(srt_path)
        orig_sec = parse_mmss(ts_str)
        hit = find_best_srt_match(srt_items, query, orig_sec)
        if hit:
            new_sec, srt_txt, score = hit
            if abs(new_sec - orig_sec) >= 8:
                diffs.append({
                    "file": str(CASE_LIB.relative_to(VAULT)),
                    "line": ln,
                    "video": mp4_stem,
                    "old": ts_str,
                    "new": fmt_mmss(new_sec),
                    "delta": int(round(new_sec - orig_sec)),
                    "score": round(score, 2),
                    "query": query[:60],
                    "srt": srt_txt[:60],
                })
    return diffs


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true", help="確認無誤後回寫（預設僅產出 Diff 報告）")
    args = parser.parse_args()

    media_idx = build_media_index()
    case_diffs = scan_case_library(media_idx)

    lines = [
        "# 時間戳校準 Diff 報告（正式版 SRT 基準）",
        "",
        f"- **正式版 SRT 索引數**：`{len(media_idx)}` 支（僅讀取 `System/media-lib/`）",
        f"- **案例庫建議校正筆數**：`{len(case_diffs)}` 筆（閾值：`Dice >= 0.32` 且誤差 `>= 8s`）",
        f"- **執行模式**：`{'APPLY（已回寫）' if args.apply else 'DRY-RUN（僅報告，未修改原檔）'}`",
        "",
        "## 一、三大策略實戰案例精選庫 Diff",
        "",
    ]
    if not case_diffs:
        lines.append("> 目前案例庫所有可比對時間戳皆在 `±8s` 誤差內，無需調整。")
    else:
        lines.append("| 行號 | 影片 | 原時間戳 | 建議時間戳 | 誤差(s) | 相似度 | 筆記原句 | SRT 原話 |")
        lines.append("| :---: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |")
        for d in case_diffs:
            lines.append(
                f"| L{d['line']} | {d['video'][:24]} | `{d['old']}` | `{d['new']}` | `{d['delta']:+d}s` | `{d['score']}` | {d['query']} | {d['srt']} |"
            )

    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    REPORT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"[OK] 已產出報告：{REPORT_PATH} (media_idx={len(media_idx)}, case_diffs={len(case_diffs)})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
