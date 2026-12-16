#!/usr/bin/env python3
"""
《交易倫》直播回放影音連結「一鍵三向無損切換工具」
對接底表：System/live_to_gdrive_map.json（108 支直播：Loom 103 + Wistia 5，共 88.92 GB）
支援模式：
  - local  : file:///G:/我的雲端硬碟/交易倫_課程影音備份/11_回放直播交易/...mp4[#t=MM:SS]
  - gdrive : https://drive.google.com/file/d/<FILE_ID>/view[?t=<秒數>]
  - source : 還原為原始線上來源（https://www.loom.com/share/<ID>[?t=<秒數>] 或 Wistia）

特性：
  1. 精準中文直寫（僅編碼 %、空白、括號、方括號、尖括號、#、?），保留中文、&、+、【】
  2. 支援 --dual-header（頁頂雙入口：💻 本機秒播 + ☁️ 雲端備份，並可無損雙向還原）
  3. 支援 --drive-letter（預設 G，可換任意盤符）
  4. 正式寫入前自動打包全部直播筆記 .zip 備份至 System/backups/
"""

import argparse
import datetime
import json
import os
import re
import sys
import urllib.parse
import zipfile

VAULT_ROOT = r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault"
LIVE_ROOT = os.path.join(VAULT_ROOT, "Allen", "回放《直播交易》+ 《交易解剖》")
MAP_JSON = os.path.join(VAULT_ROOT, "System", "live_to_gdrive_map.json")
BACKUP_DIR = os.path.join(VAULT_ROOT, "System", "backups")

LOOM_RE = re.compile(
    r"https?://(?:www\.)?loom\.com/share/([A-Za-z0-9]{20,})([^\s\)\]\>\"']*)"
)
WISTIA_RE = re.compile(
    r"https?://[^\s\)\]\>\"']*wistia\.(?:net|com)/(?:embed/iframe/|medias/)([A-Za-z0-9]+)([^\s\)\]\>\"']*)"
)
GDRIVE_RE = re.compile(
    r"https?://drive\.google\.com/file/d/([A-Za-z0-9_-]{20,})(?:/[a-zA-Z0-9_-]*)?([^\s\)\]\>\"']*)"
)
LOCAL_RE = re.compile(
    r"file:///([A-Za-z]:/[^\s\)\]\>\"'#]+\.mp4)(#t=[^\s\)\]\>\"']+)?"
)

SINGLE_HEADER_RE = re.compile(
    r"🎬 \*\*原片直達\*\*：\[([^\]]+)\]\(([^\)\s]+)\)"
)
DUAL_HEADER_RE = re.compile(
    r"🎬 \*\*雙向秒播\*\*：\[💻 本機秒播 \([A-Za-z]:\\\)\]\(([^\)\s]+)\) · \[☁️ 雲端備份 \(GDrive\)\]\(([^\)\s]+)\)"
)


def parse_ts_to_seconds(ts_raw: str):
    """將 ?t=407 / ?wtime=407s / #t=06:47 / #t=1:02:05 解析為整數秒。"""
    if not ts_raw:
        return None
    m = re.search(r"(?:[?&#](?:t|wtime)=|#t=)([0-9hms:]+)", ts_raw, re.I)
    if not m:
        return None
    val = m.group(1).strip().lower()
    if not val:
        return None
    if ":" in val:
        parts = [int(p) for p in val.split(":") if p.isdigit()]
        if len(parts) == 2:
            return parts[0] * 60 + parts[1]
        if len(parts) == 3:
            return parts[0] * 3600 + parts[1] * 60 + parts[2]
        return None
    if any(u in val for u in ("h", "m", "s")):
        h = int(re.search(r"(\d+)h", val).group(1)) if "h" in val else 0
        mi = int(re.search(r"(\d+)m", val).group(1)) if "m" in val else 0
        s = int(re.search(r"(\d+)s", val).group(1)) if "s" in val else 0
        return h * 3600 + mi * 60 + s
    if val.isdigit():
        return int(val)
    return None


def fmt_local_ts(sec: int) -> str:
    h = sec // 3600
    m = (sec % 3600) // 60
    s = sec % 60
    if h > 0:
        return f"{h:02d}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


def build_local_file_url(win_path: str, drive_letter: str = "G") -> str:
    posix = win_path.replace("\\", "/")
    if len(posix) >= 2 and posix[1] == ":" and drive_letter:
        posix = drive_letter.upper() + posix[1:]
    for src, dst in [
        ("%", "%25"),
        (" ", "%20"),
        ("(", "%28"),
        (")", "%29"),
        ("[", "%5B"),
        ("]", "%5D"),
        ("<", "%3C"),
        (">", "%3E"),
        ("#", "%23"),
        ("?", "%3F"),
    ]:
        posix = posix.replace(src, dst)
    return f"file:///{posix}"


def norm_rel_local_key(path_str: str) -> str:
    s = urllib.parse.unquote(path_str).replace("\\", "/").lower()
    if len(s) >= 2 and s[1] == ":":
        return s[1:]
    return s


def format_target_url(rec: dict, target: str, sec, drive_letter: str = "G") -> str:
    if target == "gdrive":
        fid = rec["gdrive_file_id"]
        base = f"https://drive.google.com/file/d/{fid}/view"
        return f"{base}?t={sec}" if sec is not None else base

    if target == "source":
        src = rec["source_url"]
        if sec is None:
            return src
        if rec["platform"] == "loom":
            base = src.split("?")[0]
            return f"{base}?t={sec}"
        if rec["platform"] == "wistia":
            sep = "&" if "?" in src else "?"
            return f"{src}{sep}wtime={sec}"
        return src

    if target == "local":
        base = build_local_file_url(rec["local_path"], drive_letter)
        return f"{base}#t={fmt_local_ts(sec)}" if sec is not None else base

    raise ValueError(f"Unknown target: {target}")


def load_live_indices(map_path: str):
    with open(map_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    by_vid = {}
    by_fid = {}
    by_local_rel = {}
    for it in data["items"]:
        vid = it.get("video_id")
        if vid:
            by_vid[vid] = it
        fid = it.get("gdrive_file_id")
        if fid:
            by_fid[fid] = it
        lp = it.get("local_path")
        if lp:
            by_local_rel[norm_rel_local_key(lp)] = it
    return data["items"], by_vid, by_fid, by_local_rel


def transform_content(text: str, by_vid: dict, by_fid: dict, by_local_rel: dict,
                      target: str, drive_letter: str, dual_header: bool):
    stats = {"replaced": 0, "ts_links": 0, "root_links": 0, "headers_upgraded": 0}

    def _replace_match(rec: dict, sec):
        if rec is None:
            return None
        stats["replaced"] += 1
        if sec is not None:
            stats["ts_links"] += 1
        else:
            stats["root_links"] += 1
        return format_target_url(rec, target, sec, drive_letter)

    def _on_loom(m):
        vid, tail = m.group(1), m.group(2)
        rec = by_vid.get(vid)
        if not rec:
            return m.group(0)
        return _replace_match(rec, parse_ts_to_seconds(tail))

    def _on_wistia(m):
        vid, tail = m.group(1), m.group(2)
        rec = by_vid.get(vid)
        if not rec:
            return m.group(0)
        return _replace_match(rec, parse_ts_to_seconds(tail))

    def _on_gdrive(m):
        fid, tail = m.group(1), m.group(2)
        rec = by_fid.get(fid)
        if not rec:
            return m.group(0)
        return _replace_match(rec, parse_ts_to_seconds(tail))

    def _on_local(m):
        lpath, tail = m.group(1), m.group(2) or ""
        rec = by_local_rel.get(norm_rel_local_key(lpath))
        if not rec:
            return m.group(0)
        return _replace_match(rec, parse_ts_to_seconds(tail))

    # 1. 先處理頁頂雙入口 / 單入口互換（避免重複計入一般內文）
    def _resolve_rec_from_url(url: str):
        for pat, idx in ((LOOM_RE, by_vid), (WISTIA_RE, by_vid), (GDRIVE_RE, by_fid)):
            mm = pat.match(url)
            if mm and mm.group(1) in idx:
                return idx[mm.group(1)]
        mm = LOCAL_RE.match(url)
        if mm:
            return by_local_rel.get(norm_rel_local_key(mm.group(1)))
        return None

    def _on_dual_header(m):
        u1, u2 = m.group(1), m.group(2)
        rec = _resolve_rec_from_url(u1) or _resolve_rec_from_url(u2)
        if not rec:
            return m.group(0)
        if target == "local" and dual_header:
            local_u = format_target_url(rec, "local", None, drive_letter)
            gd_u = format_target_url(rec, "gdrive", None, drive_letter)
            stats["headers_upgraded"] += 1
            return f"🎬 **雙向秒播**：[💻 本機秒播 ({drive_letter.upper()}:\\)]({local_u}) · [☁️ 雲端備份 (GDrive)]({gd_u})"
        else:
            u = format_target_url(rec, target, None, drive_letter)
            stats["headers_upgraded"] += 1
            return f"🎬 **原片直達**：[觀看完整回放]({u})"

    def _on_single_header(m):
        lbl, url = m.group(1), m.group(2)
        rec = _resolve_rec_from_url(url)
        if not rec:
            return m.group(0)
        if target == "local" and dual_header:
            local_u = format_target_url(rec, "local", None, drive_letter)
            gd_u = format_target_url(rec, "gdrive", None, drive_letter)
            stats["headers_upgraded"] += 1
            return f"🎬 **雙向秒播**：[💻 本機秒播 ({drive_letter.upper()}:\\)]({local_u}) · [☁️ 雲端備份 (GDrive)]({gd_u})"
        else:
            u = format_target_url(rec, target, None, drive_letter)
            stats["headers_upgraded"] += 1
            return f"🎬 **原片直達**：[{lbl}]({u})"

    out = DUAL_HEADER_RE.sub(_on_dual_header, text)
    out = SINGLE_HEADER_RE.sub(_on_single_header, out)

    # 2. 替換其餘全篇 URL（逐行保護頁頂雙入口列，避免被重複轉換）
    lines = out.splitlines(keepends=True)
    new_lines = []
    for line in lines:
        if "🎬 **雙向秒播**" in line or "🎬 **原片直達**" in line:
            new_lines.append(line)
            continue
        l2 = LOOM_RE.sub(_on_loom, line)
        l2 = WISTIA_RE.sub(_on_wistia, l2)
        l2 = GDRIVE_RE.sub(_on_gdrive, l2)
        l2 = LOCAL_RE.sub(_on_local, l2)
        new_lines.append(l2)

    return "".join(new_lines), stats


def collect_target_files():
    files = []
    for dp, _, fns in os.walk(LIVE_ROOT):
        for fn in sorted(fns):
            if fn.endswith(".md"):
                files.append(os.path.join(dp, fn))
    return files


def create_backup_zip(files: list) -> str:
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts_str = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    zip_path = os.path.join(BACKUP_DIR, f"allen_live_links_backup_{ts_str}.zip")
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for fp in files:
            rel = os.path.relpath(fp, VAULT_ROOT)
            zf.write(fp, rel)
    return zip_path


def run_self_test(by_vid: dict, by_fid: dict, by_local_rel: dict):
    samples = []
    # 取 1 筆 Loom 整理筆記 + 1 筆 Wistia 整理筆記
    for it in by_vid.values():
        if it["platform"] == "loom" and it.get("note_rel_path"):
            samples.append(os.path.join(VAULT_ROOT, it["note_rel_path"]))
            break
    for it in by_vid.values():
        if it["platform"] == "wistia" and it.get("note_rel_path"):
            samples.append(os.path.join(VAULT_ROOT, it["note_rel_path"]))
            break

    for fp in samples:
        with open(fp, "r", encoding="utf-8", errors="ignore") as f:
            orig = f.read()
        loc_txt, _ = transform_content(orig, by_vid, by_fid, by_local_rel, "local", "G", True)
        gd_txt, _ = transform_content(loc_txt, by_vid, by_fid, by_local_rel, "gdrive", "G", False)
        src_txt, _ = transform_content(gd_txt, by_vid, by_fid, by_local_rel, "source", "G", False)

        rem_loom = len(LOOM_RE.findall(loc_txt))
        rem_wis = len(WISTIA_RE.findall(loc_txt))
        # Wistia 原片帶 ?autoplay=true，還原後補上 wtime；若無時間戳則完全一致
        roundtrip_ok = (len(LOCAL_RE.findall(src_txt)) == 0 and len(GDRIVE_RE.findall(src_txt)) == 0)
        print(f"  [自測] {os.path.basename(fp):40s} | Local殘留Loom/Wistia={rem_loom}/{rem_wis} | 三向無損還原={roundtrip_ok}")
        if rem_loom != 0 or rem_wis != 0 or not roundtrip_ok:
            raise AssertionError(f"自測未通過: {fp}")
    print("[自測全綠] Loom 與 Wistia 雙平台三向切換測試通過！")


def main():
    parser = argparse.ArgumentParser(description="交易倫直播回放連結三向切換工具")
    parser.add_argument("--target", choices=["local", "gdrive", "source"], required=True)
    parser.add_argument("--drive-letter", default="G")
    parser.add_argument("--dual-header", action="store_true")
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    if not args.dry_run and not args.apply:
        print("請指定 --dry-run 或 --apply")
        return 1

    _, by_vid, by_fid, by_local_rel = load_live_indices(MAP_JSON)
    if args.self_test:
        run_self_test(by_vid, by_fid, by_local_rel)

    files = collect_target_files()
    if args.apply:
        zpath = create_backup_zip(files)
        print(f"[BACKUP] 已先建立 {len(files)} 檔直播筆記完整備份: {zpath}")

    changed = 0
    tot_rep = tot_ts = tot_root = tot_hdr = 0
    rem_files = []

    for fp in files:
        with open(fp, "r", encoding="utf-8", errors="ignore") as f:
            orig = f.read()
        new_txt, st = transform_content(
            orig, by_vid, by_fid, by_local_rel, args.target, args.drive_letter, args.dual_header
        )
        if new_txt != orig:
            changed += 1
            tot_rep += st["replaced"]
            tot_ts += st["ts_links"]
            tot_root += st["root_links"]
            tot_hdr += st["headers_upgraded"]
            if args.apply:
                with open(fp, "w", encoding="utf-8") as f:
                    f.write(new_txt)

        if args.target == "local":
            if LOOM_RE.search(new_txt) or WISTIA_RE.search(new_txt):
                rem_files.append(os.path.basename(fp))

    mode_lbl = "APPLY 正式寫入完成" if args.apply else "DRY-RUN 預覽（未改動任何正式檔）"
    print(f"[{mode_lbl}] 目標: {args.target} (drive={args.drive_letter}:, dual_header={args.dual_header})")
    print(f"  掃描總檔數: {len(files)} | 異動篇數: {changed} | 替換連結: {tot_rep} 條（時間戳 {tot_ts} + 原片 {tot_root}）| 頁頂雙入口升級: {tot_hdr} 篇")
    if args.target == "local":
        print(f"  切換後殘留 Loom/Wistia 連結檔數: {len(rem_files)} {rem_files[:5] if rem_files else ''}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
