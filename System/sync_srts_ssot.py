#!/usr/bin/env python3
"""
Trading Vault SSOT 字幕雙端同步器
- 單一事實來源：比較 G:\ 影片旁 .srt 與 Vault System/media-lib/*.zh-TW.srt 修改時間，最新者同步給另一邊
- 若為新轉出的 _whisper_srts，自動轉繁體 (s2tw) ＋ 基礎淨化並建立 media-lib 索引
"""
import hashlib
import json
import os
import re
import shutil
import sys
import urllib.parse

GDRIVE_ROOT = r"G:\我的雲端硬碟"
BACKUP_ROOT = os.path.join(GDRIVE_ROOT, "交易倫_課程影音備份")
SRT_RAW_ROOT = os.path.join(BACKUP_ROOT, "_whisper_srts")
MANIFEST_FP = os.path.join(BACKUP_ROOT, "_colab_srt", "srt_whisper_manifest.json")
VAULT_ROOT = r"c:\Trading Vault"
MEDIA_LIB_DIR = os.path.join(VAULT_ROOT, "System", "media-lib")

def make_uid(rel_mp4):
    return hashlib.sha256(rel_mp4.encode("utf-8")).hexdigest()[:24]

def to_file_url(win_path):
    p = win_path.replace("\\", "/")
    drive, rest = p[:2], p[2:]
    return f"file:///{drive}{urllib.parse.quote(rest, safe='/')}"

def safe_filename(s):
    for ch in r'\/:*?"<>|':
        s = s.replace(ch, "_")
    return s.strip()

def _copy_with_split(gd_srt, ml_srt):
    shutil.copy2(gd_srt, ml_srt)

def main():
    pull_only = "--pull" in sys.argv[1:]
    if not os.path.isfile(MANIFEST_FP):
        print(f"找不到 manifest: {MANIFEST_FP}")
        return 1

    with open(MANIFEST_FP, "r", encoding="utf-8") as fh:
        manifest = json.load(fh)

    # 讀取現有 media-lib 索引中對應的 video URL 與字幕路徑
    video_to_ml_srt = {}
    for f in os.listdir(MEDIA_LIB_DIR):
        if not f.endswith(".md"):
            continue
        fp = os.path.join(MEDIA_LIB_DIR, f)
        txt = open(fp, "r", encoding="utf-8", errors="ignore").read()
        mv = re.search(r'^video:\s*(.+)$', txt, re.M)
        mc = re.search(r'\[\[([^#\]]+\.srt)', txt)
        if mv and mc:
            v_dec = urllib.parse.unquote(mv.group(1).strip().strip('"').strip("'")).lower()
            srt_name = mc.group(1)
            cand = os.path.join(MEDIA_LIB_DIR, srt_name)
            if not os.path.isfile(cand):
                # 支援放在附件資料夾的既有檔（如 Day_3 的 eXPJ.srt）
                for root, _, fs in os.walk(VAULT_ROOT):
                    if srt_name in fs:
                        cand = os.path.join(root, srt_name)
                        break
            video_to_ml_srt[v_dec] = cand

    cc = None
    gd_to_ml = 0
    ml_to_gd = 0
    new_indexed = 0

    for it in manifest.get("items", []):
        rel_mp4 = it["gdrive_rel_mp4"].replace("/", "\\")
        dst_mp4 = os.path.join(GDRIVE_ROOT, rel_mp4)
        if not os.path.isfile(dst_mp4):
            continue
        gd_srt = os.path.splitext(dst_mp4)[0] + ".srt"
        raw_srt = os.path.join(SRT_RAW_ROOT, it["group"], f"{it['stem']}.srt")
        v_url = to_file_url(dst_mp4)
        v_dec = urllib.parse.unquote(v_url).lower()

        # 若 G:\ 還沒有同名字幕但 _whisper_srts 有，自動轉 s2tw 部署
        if not os.path.isfile(gd_srt) and os.path.isfile(raw_srt):
            if cc is None:
                from opencc import OpenCC
                cc = OpenCC("s2tw")
            raw_txt = open(raw_srt, "r", encoding="utf-8", errors="ignore").read()
            out_lines = [
                ln if (not ln.strip() or ln.strip().isdigit() or "-->" in ln) else cc.convert(ln)
                for ln in raw_txt.splitlines()
            ]
            with open(gd_srt, "w", encoding="utf-8") as fh:
                fh.write("\n".join(out_lines) + "\n")

        if not os.path.isfile(gd_srt):
            continue

        ml_srt = video_to_ml_srt.get(v_dec)
        if not ml_srt:
            # 尚未建立 media-lib 索引，自動建置
            uid = make_uid(rel_mp4)
            srt_vault_name = f"{uid}.zh-TW.srt"
            ml_srt = os.path.join(MEDIA_LIB_DIR, srt_vault_name)
            _copy_with_split(gd_srt, ml_srt)
            stem = os.path.splitext(os.path.basename(dst_mp4))[0]
            note_fp = os.path.join(MEDIA_LIB_DIR, f"{safe_filename(stem)}.md")
            if os.path.exists(note_fp):
                note_fp = os.path.join(MEDIA_LIB_DIR, f"{safe_filename(stem)}_{uid[:6]}.md")
            with open(note_fp, "w", encoding="utf-8") as fh:
                fh.write(
                    "---\n"
                    f"mx-uid: {uid}\n"
                    f"video: {v_url}\n"
                    "captions:\n"
                    f'  - "[[{srt_vault_name}#lang=zh-TW&label=繁體中文&default=true]]"\n'
                    "---\n\n"
                    f"✏️ [[{srt_vault_name}|在右欄編輯繁體字幕]]\n"
                )
            new_indexed += 1
            continue

        if os.path.isfile(ml_srt):
            t_gd = os.path.getmtime(gd_srt)
            t_ml = os.path.getmtime(ml_srt)
            if "--force-pull" in sys.argv[1:] or t_gd - t_ml > 2.0:
                _copy_with_split(gd_srt, ml_srt)
                gd_to_ml += 1
            elif not pull_only and t_ml - t_gd > 2.0:
                shutil.copy2(ml_srt, gd_srt)
                ml_to_gd += 1

    print(f"SSOT 同步完成！G:\\→media-lib: {gd_to_ml} 支 | media-lib→G:\\: {ml_to_gd} 支 | 新增索引: {new_indexed} 支")
    return 0

if __name__ == "__main__":
    sys.exit(main())
