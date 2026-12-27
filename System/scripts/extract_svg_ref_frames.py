"""依 trading-os-config.json 中 diagrams.source 時間戳自動抽取原課影片影格（SVG 交叉驗證用）。"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys

VAULT = r"c:\Trading Vault"
CFG_PATH = os.path.join(VAULT, "System", "trading-os-config.json")
OUT_DIR = os.path.join(VAULT, "System", "backups", "svg_ref_frames")
CLOUD_ROOT = r"G:\我的雲端硬碟\交易倫_課程影音備份"

NOTE_TO_VIDEO = {
    "29_動能回流_最新更新": os.path.join(CLOUD_ROOT, "03_Allen_交易清單", "139_動能回流_最新更新.mp4"),
    "v5.0_day1": os.path.join(CLOUD_ROOT, "08_v5.0_動能回流", "第一天- 交易想法萌芽 & 圖表設置.mp4"),
    "v5.0_day2": os.path.join(CLOUD_ROOT, "08_v5.0_動能回流", "第二天 - 動能回流 （完整版）.mp4"),
    "v5.0_day3": os.path.join(CLOUD_ROOT, "08_v5.0_動能回流", "第三天 - 動能壓縮破位.mp4"),
    "v5.0_day4": os.path.join(CLOUD_ROOT, "08_v5.0_動能回流", "第四天 - 賺大錢的最大秘密 - R倍數 （R- Multiple）.mp4"),
    "0721": os.path.join(CLOUD_ROOT, "11_回放直播交易", "04_2026_Q3", "《交易直播》0721 - 新規則 - 動能回流 & 動能壓縮破壞.mp4"),
    "0724": os.path.join(CLOUD_ROOT, "11_回放直播交易", "04_2026_Q3", "《交易解剖》0724 - A+ 交易.mp4"),
    "0918": os.path.join(CLOUD_ROOT, "11_回放直播交易", "04_2026_Q3", "《交易解剖》0918 - 非常棒的交易表現.mp4"),
    "1030": os.path.join(CLOUD_ROOT, "11_回放直播交易", "05_2026_Q4", "《交易解剖》1030 - 大家都有各自的觀點.mp4"),
    "1103": os.path.join(CLOUD_ROOT, "11_回放直播交易", "05_2026_Q4", "《交易直播》1103 - 看 我如何管理A+級別的交易.mp4"),
    "0504": os.path.join(CLOUD_ROOT, "11_回放直播交易", "03_2026_Q2", "《交易直播》0504 - 賺了一筆，虧了一筆.mp4"),
    "v7.0_day1": os.path.join(CLOUD_ROOT, "10_v7.0_流動性系統", "v7.0_day1_內部 & 外部流動性.mp4"),
    "v7.0_day2": os.path.join(CLOUD_ROOT, "10_v7.0_流動性系統", "v7.0_day2_交易區間 & 判斷偏向.mp4"),
    "v7.0_day3": os.path.join(CLOUD_ROOT, "10_v7.0_流動性系統", "v7.0_day3_交易型態 & 加倉系統.mp4"),
    "v7.0_day4": os.path.join(CLOUD_ROOT, "10_v7.0_流動性系統", "v7.0_day4_概率系統框架.mp4"),
    "v7.0_day5": os.path.join(CLOUD_ROOT, "10_v7.0_流動性系統", "v7.0_day5_流動性簡化.mp4"),
}

SEG_ALIASES = [
    ("29課", "29_動能回流_最新更新"),
    ("v5_day1", "v5.0_day1"),
    ("v5_day2", "v5.0_day2"),
    ("v5_day3", "v5.0_day3"),
    ("v5_day4", "v5.0_day4"),
    ("0721", "0721"),
    ("0724", "0724"),
    ("0918", "0918"),
    ("1030", "1030"),
    ("1103", "1103"),
    ("0504", "0504"),
    ("v7.0_day1", "v7.0_day1"),
    ("v7.0_day2", "v7.0_day2"),
    ("v7.0_day3", "v7.0_day3"),
    ("v7.0_day4", "v7.0_day4"),
    ("v7.0_day5", "v7.0_day5"),
]

TS_RE = re.compile(r"\b(\d{1,2}:\d{2}(?::\d{2})?)\b")


def norm_ts(ts: str) -> str:
    parts = ts.split(":")
    if len(parts) == 2:
        return f"00:{int(parts[0]):02d}:{int(parts[1]):02d}"
    return f"{int(parts[0]):02d}:{int(parts[1]):02d}:{int(parts[2]):02d}"


def resolve_video_and_tag(note_path: str, seg_text: str):
    for kw, map_key in SEG_ALIASES:
        if kw in seg_text:
            return NOTE_TO_VIDEO.get(map_key), map_key
    for key, vpath in NOTE_TO_VIDEO.items():
        if key in (note_path or ""):
            return vpath, key
    return None, "unknown"


def main() -> int:
    parser = argparse.ArgumentParser(description="依 SSOT 時間戳自動抽取原課影片截圖做 SVG 交叉驗證")
    parser.add_argument("--keys", nargs="*", default=["rev_5m", "rev_tl_entry", "sq_box", "sq_tl_be", "sq_tl_4r"],
                        help="要抽幀的 diagram keys")
    parser.add_argument("--all", action="store_true", help="抽取全部 diagrams")
    parser.add_argument("--all-timestamps", action="store_true", help="抽取每個 diagram source.label 內的全部時間戳")
    parser.add_argument("--skip-existing", action="store_true", help="若目標 jpg 已存在則跳過")
    args = parser.parse_args()

    if not shutil.which("ffmpeg"):
        print("[ERROR] 系統找不到 ffmpeg")
        return 1

    with open(CFG_PATH, "r", encoding="utf-8") as f:
        cfg = json.load(f)

    diagrams = cfg.get("diagrams", {})
    target_keys = list(diagrams.keys()) if args.all else args.keys
    os.makedirs(OUT_DIR, exist_ok=True)

    ok_cnt = 0
    skip_cnt = 0
    for k in target_keys:
        meta = diagrams.get(k)
        if not meta:
            print(f"[SKIP] 找不到 diagram key: {k}")
            skip_cnt += 1
            continue
        code = meta.get("imgCode", k)
        src = meta.get("source") or {}
        label = src.get("label", "")
        note_path = src.get("notePath", "")

        extracted_any = False
        for seg in label.split(" / "):
            vpath, tag = resolve_video_and_tag(note_path, seg)
            if not vpath or not os.path.exists(vpath):
                continue
            matches = list(TS_RE.finditer(seg))
            for m in matches:
                ts = norm_ts(m.group(1))
                out_name = (
                    f"{code}_{k}_{tag}_{ts.replace(':', '')}.jpg"
                    if args.all_timestamps
                    else f"{code}_{k}_{ts.replace(':', '')}.jpg"
                )
                out_path = os.path.join(OUT_DIR, out_name)
                if args.skip_existing and os.path.exists(out_path) and os.path.getsize(out_path) > 0:
                    print(f"[CACHED] {out_name}")
                    ok_cnt += 1
                    extracted_any = True
                else:
                    r = subprocess.run(
                        ["ffmpeg", "-y", "-ss", ts, "-i", vpath, "-frames:v", "1", "-q:v", "3", out_path],
                        capture_output=True, text=True
                    )
                    if r.returncode == 0 and os.path.exists(out_path):
                        print(f"[OK] {out_name} <- {os.path.basename(vpath)} @ {ts}")
                        ok_cnt += 1
                        extracted_any = True
                if not args.all_timestamps:
                    break
            if extracted_any and not args.all_timestamps:
                break
        if not extracted_any:
            print(f"[SKIP] {code}_{k}: 無匹配本地影片路徑或時間戳 ({label})")
            skip_cnt += 1

    print(f"完成：成功/快取 {ok_cnt} 張，跳過 {skip_cnt} 項 -> {OUT_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
