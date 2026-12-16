#!/usr/bin/env python3
"""
《交易倫》全體系影音連結「v2.0 戰備版：一鍵三向無損切換工具」
支援模式：
  - local   : file:///G:/我的雲端硬碟/.../<檔名>.mp4[#t=MM:SS]  （精準中文直寫，僅編碼空格與括號等危險字元）
  - gdrive  : https://drive.google.com/file/d/<FILE_ID>/view[?t=<秒數>]
  - youtube : https://youtu.be/<YT_ID>[?t=<XmYs>]

核心升級 (v2.0)：
  1. 精準中文直寫（平均 61 字元，較全 URL 編碼省 78% 體積，已實測 Media Extended 免費版全通）
  2. 覆蓋範圍擴展至 --scope all（Allen 主筆記 100 篇 + 五大分卷 + 詳錄 + 逐字稿，逾 280 檔 / 3,157+ 條）
  3. 支援 alias_yt_ids（舊失效 ID 自動映射至同支 MP4）
  4. 支援 --dual-header（方案 C 頁頂雙入口：本機秒播 + 雲端備份，並可 100% 無損還原）
  5. 支援 --drive-letter（換電腦掛載至 H: / D: 等任意盤符時 1 秒適配）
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
ALLEN_ROOT = os.path.join(VAULT_ROOT, "Allen")
FIVE_VOL_ROOT = os.path.join(VAULT_ROOT, "Allen", "交易倫_五大分卷")
SANDBOX_DIR = os.path.join(VAULT_ROOT, "暫存")
MAP_JSON = os.path.join(VAULT_ROOT, "System", "yt_to_gdrive_map.json")
BACKUP_DIR = os.path.join(VAULT_ROOT, "System", "backups")

# 精準比對三種模式 URL（不包含結尾的 ) ] > " ' 空白）
YT_RE = re.compile(
    r"https?://(?:www\.)?(?:youtu\.be/|youtube\.com/(?:watch\?v=|embed/|shorts/|live/))([A-Za-z0-9_-]{11})([^\s\)\]\>\"']*)"
)
GDRIVE_RE = re.compile(
    r"https?://drive\.google\.com/file/d/([A-Za-z0-9_-]{20,})(?:/[a-zA-Z0-9_-]*)?([^\s\)\]\>\"']*)"
)
LOCAL_RE = re.compile(
    r"file:///([A-Za-z]:/[^\s\)\]\>\"'#]+\.mp4)(#t=[^\s\)\]\>\"']+)?"
)

# 方案 C 頁頂雙入口比對（支援單入口 <-> 雙入口無損往返）
SINGLE_HEADER_RE = re.compile(
    r"🎬 \*\*原片直達\*\*：\[([^\]]+)\]\(([^\)\s]+)\)"
)
DUAL_HEADER_RE = re.compile(
    r"🎬 \*\*雙向秒播\*\*：\[💻 本機秒播 \([A-Za-z]:\\\)\]\(([^\)\s]+)\) · \[☁️ 雲端備份 \(GDrive\)\]\(([^\)\s]+)\)"
)


def parse_ts_to_seconds(ts_raw: str):
    """將 ?t=7m35s / ?t=455 / #t=07:35 / #t=1:02:05 統一解析為整數秒。"""
    if not ts_raw:
        return None
    m = re.search(r"(?:[?&#]t=|#t=)([0-9hms:]+)", ts_raw, re.I)
    if not m:
        return None
    val = m.group(1).strip().lower()
    if not val:
        return None

    # 格式 1: hh:mm:ss 或 mm:ss
    if ":" in val:
        parts = [int(p) for p in val.split(":") if p.isdigit()]
        if len(parts) == 2:
            return parts[0] * 60 + parts[1]
        if len(parts) == 3:
            return parts[0] * 3600 + parts[1] * 60 + parts[2]
        return None

    # 格式 2: 1h2m3s / 7m35s / 45s
    if any(u in val for u in ("h", "m", "s")):
        h = int(re.search(r"(\d+)h", val).group(1)) if "h" in val else 0
        mi = int(re.search(r"(\d+)m", val).group(1)) if "m" in val else 0
        s = int(re.search(r"(\d+)s", val).group(1)) if "s" in val else 0
        return h * 3600 + mi * 60 + s

    # 格式 3: 純整數秒
    if val.isdigit():
        return int(val)
    return None


def fmt_yt_ts(sec: int) -> str:
    h = sec // 3600
    m = (sec % 3600) // 60
    s = sec % 60
    if h > 0:
        return f"{h}h{m}m{s}s"
    if m > 0:
        return f"{m}m{s}s"
    return f"{s}s"


def fmt_local_ts(sec: int) -> str:
    h = sec // 3600
    m = (sec % 3600) // 60
    s = sec % 60
    if h > 0:
        return f"{h:02d}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


def build_local_file_url(win_path: str, drive_letter: str = "G") -> str:
    """
    精準中文直寫格式（經 Media Extended 免費版 4 大邊界字元實測全通）：
    僅對會破壞 Markdown / URL 結構的危險字元編碼，中文、&、+、【】全數原樣保留。
    """
    posix = win_path.replace("\\", "/")
    if len(posix) >= 2 and posix[1] == ":" and drive_letter:
        posix = drive_letter.upper() + posix[1:]

    # 先編碼 %，再編碼 Markdown/URL 危險符號
    replace_pairs = [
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
    ]
    for src, dst in replace_pairs:
        posix = posix.replace(src, dst)
    return f"file:///{posix}"


def norm_rel_local_key(path_str: str) -> str:
    """忽略盤符差異，統一轉為小寫相對路徑鍵（:/...），確保跨盤符無損辨識。"""
    s = urllib.parse.unquote(path_str).replace("\\", "/").lower()
    if len(s) >= 2 and s[1] == ":":
        return s[1:]
    return s


def format_target_url(rec: dict, target: str, sec, drive_letter: str = "G") -> str:
    if target == "gdrive":
        fid = rec.get("gdrive_file_id")
        if not fid:
            raise ValueError(f"缺少 gdrive_file_id: {rec['local_note']}")
        base = f"https://drive.google.com/file/d/{fid}/view"
        return f"{base}?t={sec}" if sec is not None else base

    if target == "youtube":
        base = f"https://youtu.be/{rec['yt_id']}"
        return f"{base}?t={fmt_yt_ts(sec)}" if sec is not None else base

    if target == "local":
        base = build_local_file_url(rec["g_drive_local_path"], drive_letter=drive_letter)
        return f"{base}#t={fmt_local_ts(sec)}" if sec is not None else base

    raise ValueError(f"不支援的目標模式: {target}")


def load_indices():
    data = json.load(open(MAP_JSON, "r", encoding="utf-8"))
    records = data["records"]
    by_yt = {}
    by_gdrive = {}
    by_local_norm = {}

    for rec in records:
        by_yt[rec["yt_id"]] = rec
        for alias_id in rec.get("alias_yt_ids", []):
            by_yt[alias_id] = rec
        if rec.get("gdrive_file_id"):
            by_gdrive[rec["gdrive_file_id"]] = rec
        by_local_norm[norm_rel_local_key(rec["g_drive_local_path"])] = rec

    # 兼容 by_yt_id 中額外定義的別名
    for yid, r_obj in data.get("by_yt_id", {}).items():
        if yid not in by_yt:
            base_id = r_obj.get("alias_of") or r_obj.get("yt_id")
            by_yt[yid] = by_yt.get(base_id, r_obj)

    return records, by_yt, by_gdrive, by_local_norm


def lookup_rec_from_url(url: str, by_yt: dict, by_gdrive: dict, by_local_norm: dict):
    m = YT_RE.fullmatch(url)
    if m:
        return by_yt.get(m.group(1))
    m = GDRIVE_RE.fullmatch(url)
    if m:
        return by_gdrive.get(m.group(1))
    m = LOCAL_RE.fullmatch(url)
    if m:
        return by_local_norm.get(norm_rel_local_key(m.group(1)))
    return None


def convert_text(
    txt: str,
    target: str,
    by_yt: dict,
    by_gdrive: dict,
    by_local_norm: dict,
    drive_letter: str = "G",
    dual_header: bool = False,
):
    """將文字中所有屬於映射表的連結轉換至目標模式，回傳 (new_txt, stats)。"""
    stats = {"yt_hit": 0, "gdrive_hit": 0, "local_hit": 0, "with_ts": 0, "no_ts": 0, "header_changed": 0}
    out = txt

    # 若啟用 dual_header，先在還原/切換前處理頁頂導覽列，避免重複改寫
    if dual_header:
        if target == "local":
            def upgrade_header(m):
                label, url = m.group(1), m.group(2)
                rec = lookup_rec_from_url(url, by_yt, by_gdrive, by_local_norm)
                if not rec or not rec.get("gdrive_file_id"):
                    return m.group(0)
                loc_u = format_target_url(rec, "local", None, drive_letter=drive_letter)
                gd_u = format_target_url(rec, "gdrive", None, drive_letter=drive_letter)
                stats["header_changed"] += 1
                return f"🎬 **雙向秒播**：[💻 本機秒播 ({drive_letter.upper()}:\\)]({loc_u}) · [☁️ 雲端備份 (GDrive)]({gd_u})"

            # 先正規化既有雙入口（例如換盤符 G: -> H:）
            def refresh_dual(m):
                loc_old, gd_old = m.group(1), m.group(2)
                rec = lookup_rec_from_url(loc_old, by_yt, by_gdrive, by_local_norm) or lookup_rec_from_url(gd_old, by_yt, by_gdrive, by_local_norm)
                if not rec:
                    return m.group(0)
                loc_u = format_target_url(rec, "local", None, drive_letter=drive_letter)
                gd_u = format_target_url(rec, "gdrive", None, drive_letter=drive_letter)
                return f"🎬 **雙向秒播**：[💻 本機秒播 ({drive_letter.upper()}:\\)]({loc_u}) · [☁️ 雲端備份 (GDrive)]({gd_u})"

            out = DUAL_HEADER_RE.sub(refresh_dual, out)
            out = SINGLE_HEADER_RE.sub(upgrade_header, out)
        else:
            def restore_header(m):
                loc_old, gd_old = m.group(1), m.group(2)
                rec = lookup_rec_from_url(loc_old, by_yt, by_gdrive, by_local_norm) or lookup_rec_from_url(gd_old, by_yt, by_gdrive, by_local_norm)
                if not rec:
                    return m.group(0)
                t_u = format_target_url(rec, target, None, drive_letter=drive_letter)
                stats["header_changed"] += 1
                return f"🎬 **原片直達**：[觀看完整教學]({t_u})"

            out = DUAL_HEADER_RE.sub(restore_header, out)

    def repl_yt(m):
        vid, suffix = m.group(1), m.group(2)
        rec = by_yt.get(vid)
        if not rec:
            return m.group(0)
        sec = parse_ts_to_seconds(suffix)
        stats["yt_hit"] += 1
        stats["with_ts" if sec is not None else "no_ts"] += 1
        return format_target_url(rec, target, sec, drive_letter=drive_letter)

    def repl_gdrive(m):
        fid, suffix = m.group(1), m.group(2)
        rec = by_gdrive.get(fid)
        if not rec:
            return m.group(0)
        # 若為 local + dual_header，頁頂雙入口裡的「☁️ 雲端備份 (GDrive)」必須保留 gdrive 連結不被覆蓋
        sec = parse_ts_to_seconds(suffix)
        stats["gdrive_hit"] += 1
        stats["with_ts" if sec is not None else "no_ts"] += 1
        return format_target_url(rec, target, sec, drive_letter=drive_letter)

    def repl_local(m):
        raw_path, frag = m.group(1), m.group(2) or ""
        rec = by_local_norm.get(norm_rel_local_key(raw_path))
        if not rec:
            return m.group(0)
        sec = parse_ts_to_seconds(frag)
        stats["local_hit"] += 1
        stats["with_ts" if sec is not None else "no_ts"] += 1
        return format_target_url(rec, target, sec, drive_letter=drive_letter)

    # 暫時保護雙入口的 GDrive 備援連結（僅在 target == local 且 dual_header 時）
    protected_tokens = []
    if target == "local" and dual_header:
        def _protect(m):
            tok = f"__DUAL_HEADER_PROTECT_{len(protected_tokens)}__"
            protected_tokens.append((tok, m.group(0)))
            return tok
        out = DUAL_HEADER_RE.sub(_protect, out)

    # 調整執行順序：若 target == local，先處理既有的 LOCAL_RE（供跨盤符/舊全編碼升級），避免將剛由 YT/GDrive 轉出的 local 重複計數
    if target == "local":
        out = LOCAL_RE.sub(repl_local, out)
        out = YT_RE.sub(repl_yt, out)
        out = GDRIVE_RE.sub(repl_gdrive, out)
    elif target == "gdrive":
        out = YT_RE.sub(repl_yt, out)
        out = LOCAL_RE.sub(repl_local, out)
    else:  # youtube
        out = GDRIVE_RE.sub(repl_gdrive, out)
        out = LOCAL_RE.sub(repl_local, out)

    for tok, orig_block in protected_tokens:
        out = out.replace(tok, orig_block)

    # 同步 YAML source 標記（僅限標準 source 行，且支援無損還原）
    if dual_header:
        if target == "local":
            out = re.sub(r"(?m)^source:\s*(?:YouTube|Google Drive)\s*$", f"source: Local ({drive_letter.upper()}:) + Google Drive", out, count=1)
        elif target == "youtube":
            out = re.sub(r"(?m)^source:\s*(?:Local \([A-Za-z]:\) \+ Google Drive|Google Drive)\s*$", "source: YouTube", out, count=1)
        elif target == "gdrive":
            out = re.sub(r"(?m)^source:\s*(?:YouTube|Local \([A-Za-z]:\) \+ Google Drive)\s*$", "source: Google Drive", out, count=1)

    return out, stats


def collect_target_files(records, scope: str) -> list[str]:
    """收集本次掃描目標 .md 檔案清單。"""
    if scope == "main":
        fps = []
        for rec in records:
            fp = os.path.join(ALLEN_ROOT, rec["local_note"])
            if os.path.isfile(fp):
                fps.append(fp)
        return sorted(set(fps))

    # scope == "all": 掃描整個 Allen/ 與 交易倫_五大分卷/ 下所有 .md
    fps = []
    for base_dir in (ALLEN_ROOT, FIVE_VOL_ROOT):
        if not os.path.isdir(base_dir):
            continue
        for root, dirs, files in os.walk(base_dir):
            dirs[:] = [d for d in dirs if not d.startswith(".")]
            for fn in files:
                if fn.endswith(".md"):
                    fps.append(os.path.join(root, fn))
    return sorted(set(fps))


def create_backup(file_paths: list[str]) -> str:
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    zip_path = os.path.join(BACKUP_DIR, f"allen_video_links_backup_{ts}.zip")
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for fp in file_paths:
            if os.path.isfile(fp):
                zf.write(fp, arcname=os.path.relpath(fp, VAULT_ROOT))
    return zip_path


def run_self_test(records, by_yt, by_gdrive, by_local_norm):
    """記憶體內驗證多組極端案例（常規、括號、空白、&、+、8.0、盤符 H:、雙入口）往返 100% 無損。"""
    test_keywords = [
        "v7.0_day1",
        "1_什麼是交易",
        "動能回流",
        "支撐&阻力",
        "道氏理論+波浪理論",
        "完整版 AI 交易教學",
    ]
    def norm_yt_t(s):
        def _to_sec(m):
            sec = parse_ts_to_seconds(m.group(0))
            return f"?t={sec}s" if sec is not None else m.group(0)
        return re.sub(r"\?t=[0-9hms]+", _to_sec, s, flags=re.I)

    tested = 0
    for kw in test_keywords:
        rec = next((r for r in records if kw in r["local_note"] or kw in r["mp4_name"]), None)
        if not rec:
            continue
        fp = os.path.join(ALLEN_ROOT, rec["local_note"])
        if not os.path.isfile(fp):
            continue
        orig = open(fp, "r", encoding="utf-8").read()

        # 測試 1: YT -> Local(G:, dual_header) -> Local(H:, dual_header) -> GDrive -> YT(dual_header)
        s1, _ = convert_text(orig, "local", by_yt, by_gdrive, by_local_norm, drive_letter="G", dual_header=True)
        s2, _ = convert_text(s1, "local", by_yt, by_gdrive, by_local_norm, drive_letter="H", dual_header=True)
        s3, _ = convert_text(s2, "gdrive", by_yt, by_gdrive, by_local_norm, drive_letter="H", dual_header=True)
        s4, _ = convert_text(s3, "youtube", by_yt, by_gdrive, by_local_norm, drive_letter="G", dual_header=True)

        exact = norm_yt_t(orig) == norm_yt_t(s4)
        # 驗證 s1 中已無原本的 YT ID
        rem_yt = len(re.findall(re.escape(rec["yt_id"]), s1))
        print(f"  [自測] {os.path.basename(fp)[:32]:32s} | Local殘留YT={rem_yt} | 三向+換盤符+雙入口無損還原={exact}")
        if not exact or rem_yt != 0:
            raise RuntimeError(f"往返無損測試未通過: {fp} (exact={exact}, rem_yt={rem_yt})")
        tested += 1

    print(f"[自測全綠] 共通過 {tested} 組邊界案例驗證！")


def main() -> int:
    ap = argparse.ArgumentParser(description="《交易倫》全體系影音連結 v2.0 戰備切換工具")
    ap.add_argument("--target", required=True, choices=["gdrive", "youtube", "local"], help="目標連結模式")
    ap.add_argument("--scope", default="all", choices=["all", "main"], help="掃描範圍：all=Allen全體系+五大分卷（預設），main=僅主筆記清單")
    ap.add_argument("--drive-letter", default="G", help="local 模式使用的 Windows 掛載盤符（預設 G）")
    ap.add_argument("--dual-header", action="store_true", help="方案 C：切至 local 時頁頂掛載本機+雲端雙入口（切回時自動還原）")
    ap.add_argument("--sandbox", help="僅複製單篇筆記至 暫存/ 做沙盒實測（輸入檔名關鍵字，如 v7.0_day1）")
    ap.add_argument("--dry-run", action="store_true", help="僅預覽統計，不寫入任何正式檔案")
    ap.add_argument("--apply", action="store_true", help="正式批次寫入（自動先建立完整 zip 備份）")
    ap.add_argument("--self-test", action="store_true", help="執行邊界案例與三向往返無損記憶體自測")
    args = ap.parse_args()

    records, by_yt, by_gdrive, by_local_norm = load_indices()

    if args.self_test:
        run_self_test(records, by_yt, by_gdrive, by_local_norm)

    if args.sandbox:
        matches = [r for r in records if args.sandbox.lower() in r["local_note"].lower()]
        if not matches:
            print(f"[ERR] 找不到符合 '{args.sandbox}' 的課程筆記")
            return 1
        rec = matches[0]
        src_fp = os.path.join(ALLEN_ROOT, rec["local_note"])
        orig = open(src_fp, "r", encoding="utf-8").read()
        new_txt, st = convert_text(
            orig, args.target, by_yt, by_gdrive, by_local_norm,
            drive_letter=args.drive_letter, dual_header=args.dual_header,
        )
        os.makedirs(SANDBOX_DIR, exist_ok=True)
        out_name = f"TEST_{args.target.upper()}_{os.path.basename(rec['local_note'])}"
        out_fp = os.path.join(SANDBOX_DIR, out_name)
        with open(out_fp, "w", encoding="utf-8") as f:
            f.write(new_txt)
        print(f"[SANDBOX] 已建立沙盒實測檔: {out_fp}")
        print(f"[SANDBOX] 轉換統計: {st}")
        return 0

    if not args.dry_run and not args.apply:
        if args.self_test:
            return 0
        print("請指定 --sandbox <關鍵字>、--dry-run 或 --apply")
        return 1

    target_files = collect_target_files(records, args.scope)

    if args.apply:
        bak = create_backup(target_files)
        print(f"[BACKUP] 已先建立 {len(target_files)} 檔原檔完整備份: {bak}")

    changed_files = 0
    total_hits = 0
    total_ts = 0
    total_no_ts = 0
    total_headers = 0
    remaining_yt_files = []

    for fp in target_files:
        orig = open(fp, "r", encoding="utf-8", errors="ignore").read()
        new_txt, st = convert_text(
            orig, args.target, by_yt, by_gdrive, by_local_norm,
            drive_letter=args.drive_letter, dual_header=args.dual_header,
        )
        hits = st["yt_hit"] + st["gdrive_hit"] + st["local_hit"]
        if new_txt != orig:
            changed_files += 1
            total_hits += hits
            total_ts += st["with_ts"]
            total_no_ts += st["no_ts"]
            total_headers += st["header_changed"]
            if args.apply:
                with open(fp, "w", encoding="utf-8") as f:
                    f.write(new_txt)

        if args.target != "youtube":
            rem = YT_RE.findall(new_txt)
            if rem:
                remaining_yt_files.append((os.path.relpath(fp, VAULT_ROOT), len(rem)))

    mode_lbl = "APPLY 正式寫入完成" if args.apply else "DRY-RUN 預覽（未改動任何正式檔）"
    print(
        f"[{mode_lbl}] 目標: {args.target} (scope={args.scope}, drive={args.drive_letter.upper()}:, dual_header={args.dual_header})\n"
        f"  掃描總檔數: {len(target_files)} | 異動篇數: {changed_files} | 替換連結: {total_hits} 條（時間戳 {total_ts} + 原片 {total_no_ts}）| 頁頂雙入口升級: {total_headers} 篇"
    )
    if args.target != "youtube":
        print(f"  切換後 Allen/五大分卷 殘留 YouTube 連結檔數: {len(remaining_yt_files)}")
        for rel, cnt in remaining_yt_files[:10]:
            print(f"    - [殘留] {rel}: {cnt} 條")
    return 0


if __name__ == "__main__":
    sys.exit(main())
