import argparse
import base64
import getpass
import gzip
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

SCRIPT_DIR = Path(__file__).resolve().parent
VAULT_DIR = SCRIPT_DIR.parent.parent
TEMPLATE_DIR = SCRIPT_DIR / "template"
PLUGIN_DIR = VAULT_DIR / ".obsidian" / "plugins" / "trading-os-workbench"
DIST_DIR = SCRIPT_DIR / "dist" / "tos-yjazccjl5q"
ASSETS_OUT_DIR = DIST_DIR / "assets"

INCLUDE_DIRS = [
    "01_我的交易憲法與SOP",
    "02_實戰練功與交易帳本",
    "Allen",
    "JLaw",
]

EXTRA_FILES = [
    "System/trading-os-config.json",
    "System/stepper-config.json",
    "System/cases-index.json",
]

TEXT_EXTS = {".md", ".canvas", ".svg"}
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
SKIP_DIRS = {".git", ".obsidian", ".trash", "node_modules", "__pycache__"}

WIKI_IMG_RE = re.compile(r"!\[\[([^\]]+)\]\]")
MD_IMG_RE = re.compile(r"!\[[^\]]*\]\(([^)]+)\)")
LOCAL_VIDEO_RE = re.compile(r"file:///([A-Za-z]:/[^\s\)\]\>\"'#]+\.mp4)(#t=[^\s\)\]\>\"']+)?")
LOOM_VIDEO_RE = re.compile(r"https?://(?:www\.)?loom\.com/share/([A-Za-z0-9]{20,})([^\s\)\]\>\"']*)")
YT_VIDEO_RE = re.compile(
    r"https?://(?:www\.)?(?:youtu\.be/|youtube\.com/(?:watch\?v=|embed/|shorts/|live/))([A-Za-z0-9_-]{11})([^\s\)\]\>\"']*)"
)


def _norm_local_path(p: str) -> str:
    p = urllib.parse.unquote(p).replace("\\", "/").strip()
    if len(p) >= 2 and p[1] == ":":
        p = p[2:]
    return p.lower()


def _parse_ts_seconds(ts_raw: str | None) -> int | None:
    if not ts_raw:
        return None
    m = re.search(r"(?:[?&#](?:t|wtime)=|#t=)([0-9hms:]+)", ts_raw, re.I)
    if not m:
        return None
    val = m.group(1).strip().lower()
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
    return int(val) if val.isdigit() else None


def load_gdrive_maps() -> tuple[dict[str, str], dict[str, str], dict[str, str], dict[str, str]]:
    """載入 yt_to_gdrive_map.json 與 live_to_gdrive_map.json 建立查詢索引。"""
    by_path: dict[str, str] = {}
    by_name: dict[str, str] = {}
    by_yt: dict[str, str] = {}
    by_loom: dict[str, str] = {}

    yt_path = VAULT_DIR / "System" / "yt_to_gdrive_map.json"
    if yt_path.exists():
        yt = json.loads(yt_path.read_text(encoding="utf-8"))
        for rec in yt.get("records", []):
            fid = rec.get("gdrive_file_id")
            if not fid:
                continue
            if rec.get("g_drive_local_path"):
                by_path[_norm_local_path(rec["g_drive_local_path"])] = fid
            if rec.get("mp4_name"):
                by_name.setdefault(rec["mp4_name"].lower(), fid)
            if rec.get("yt_id"):
                by_yt[rec["yt_id"]] = fid
        for yid, info in yt.get("by_yt_id", {}).items():
            if isinstance(info, dict) and info.get("gdrive_file_id"):
                by_yt[yid] = info["gdrive_file_id"]

    live_path = VAULT_DIR / "System" / "live_to_gdrive_map.json"
    if live_path.exists():
        lv = json.loads(live_path.read_text(encoding="utf-8"))
        for item in lv.get("items", []):
            fid = item.get("gdrive_file_id")
            if not fid:
                continue
            if item.get("local_path"):
                by_path[_norm_local_path(item["local_path"])] = fid
            if item.get("mp4_name"):
                by_name.setdefault(item["mp4_name"].lower(), fid)
            if item.get("video_id"):
                by_loom[item["video_id"]] = fid

    for map_file in ("jlaw_video_map.json", "allen_video_map.json"):
        mpath = VAULT_DIR / "System" / map_file
        if mpath.exists():
            jm = json.loads(mpath.read_text(encoding="utf-8"))
            for rel_key, info in jm.items():
                fid = info.get("drive_id")
                if not fid:
                    continue
                if info.get("local_path"):
                    by_path[_norm_local_path(info["local_path"])] = fid
                mp4_name = info.get("name") or Path(rel_key).name
                if mp4_name:
                    by_name.setdefault(mp4_name.lower(), fid)

    return by_path, by_name, by_yt, by_loom


def convert_links_to_gdrive(
    text: str,
    by_path: dict[str, str],
    by_name: dict[str, str],
    by_yt: dict[str, str],
    by_loom: dict[str, str],
) -> tuple[str, int]:
    """將筆記中的本機/YouTube/Loom 影音連結轉換為 Google Drive 連結（僅於網頁輸出時替換）。"""
    converted = 0

    def _fmt_gdrive(fid: str, ts_raw: str | None) -> str:
        nonlocal converted
        converted += 1
        sec = _parse_ts_seconds(ts_raw)
        base = f"https://drive.google.com/file/d/{fid}/view"
        return f"{base}?t={sec}" if sec is not None and sec > 0 else base

    fm_loom_m = re.search(r"^loom_url:\s*(https?://\S+)", text, re.MULTILINE)
    note_loom_fallback = fm_loom_m.group(1).strip() if fm_loom_m else None

    def _rep_local(m: re.Match) -> str:
        nonlocal converted
        np = _norm_local_path(m.group(1))
        fid = by_path.get(np) or by_name.get(Path(np).name.lower())
        if fid:
            return _fmt_gdrive(fid, m.group(2))
        if note_loom_fallback:
            converted += 1
            sec = _parse_ts_seconds(m.group(2))
            if sec is not None and sec > 0:
                sep = "&" if "?" in note_loom_fallback else "?"
                return f"{note_loom_fallback}{sep}t={sec}"
            return note_loom_fallback
        return m.group(0)

    def _rep_loom(m: re.Match) -> str:
        fid = by_loom.get(m.group(1))
        return _fmt_gdrive(fid, m.group(2)) if fid else m.group(0)

    def _rep_yt(m: re.Match) -> str:
        fid = by_yt.get(m.group(1))
        return _fmt_gdrive(fid, m.group(2)) if fid else m.group(0)

    text = LOCAL_VIDEO_RE.sub(_rep_local, text)
    text = LOOM_VIDEO_RE.sub(_rep_loom, text)
    text = YT_VIDEO_RE.sub(_rep_yt, text)
    return text, converted


def load_password(cli_pwd: str | None) -> str:
    """從參數、環境變數或本機 .env 取得加密密碼，若無則互動輸入。"""
    if cli_pwd:
        return cli_pwd
    env_pwd = os.environ.get("TOS_WEB_PASSWORD", "").strip()
    if env_pwd:
        return env_pwd
    env_file = SCRIPT_DIR / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = line.strip()
            if line.startswith("TOS_WEB_PASSWORD="):
                val = line.split("=", 1)[1].strip().strip('"').strip("'")
                if val:
                    return val
    if sys.stdin.isatty():
        pwd = getpass.getpass("請輸入網頁解鎖密碼 (TOS_WEB_PASSWORD): ").strip()
        if pwd:
            return pwd
    raise RuntimeError("未設定 TOS_WEB_PASSWORD（請透過 --password、環境變數或 System/web_export/.env 提供）")


def index_vault_images() -> tuple[dict[str, Path], dict[str, list[Path]]]:
    """建立 Vault 內所有圖片檔案的相對路徑與檔名索引。"""
    by_rel: dict[str, Path] = {}
    by_name: dict[str, list[Path]] = {}
    for root, dirs, files in os.walk(VAULT_DIR):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for fname in files:
            ext = Path(fname).suffix.lower()
            if ext not in IMAGE_EXTS:
                continue
            full = Path(root) / fname
            rel = full.relative_to(VAULT_DIR).as_posix()
            by_rel[rel] = full
            by_name.setdefault(fname, []).append(full)
    return by_rel, by_name


def collect_files() -> tuple[dict[str, str], int]:
    """收集納入範圍內的 Markdown、Canvas、SVG 與系統設定檔，並將影音連結轉為 GDrive。"""
    by_path, by_name, by_yt, by_loom = load_gdrive_maps()
    files_map: dict[str, str] = {}
    total_converted = 0
    for rel_dir in INCLUDE_DIRS:
        base = VAULT_DIR / rel_dir
        if not base.exists():
            continue
        for root, dirs, files in os.walk(base):
            dirs[:] = [d for d in sorted(dirs) if d not in SKIP_DIRS]
            for fname in sorted(files):
                ext = Path(fname).suffix.lower()
                if ext not in TEXT_EXTS:
                    continue
                full = Path(root) / fname
                rel = full.relative_to(VAULT_DIR).as_posix()
                content = full.read_text(encoding="utf-8", errors="replace")
                if ext == ".md":
                    content, cnt = convert_links_to_gdrive(content, by_path, by_name, by_yt, by_loom)
                    total_converted += cnt
                files_map[rel] = content

    for rel_file in EXTRA_FILES:
        full = VAULT_DIR / rel_file
        if full.exists():
            files_map[rel_file] = full.read_text(encoding="utf-8", errors="replace")

    return files_map, total_converted


def collect_assets(files_map: dict[str, str], by_rel: dict[str, Path], by_name: dict[str, list[Path]]) -> dict[str, str]:
    """掃描筆記中引用的圖片並複製至 dist/assets，回傳映射表。"""
    ASSETS_OUT_DIR.mkdir(parents=True, exist_ok=True)
    assets_map: dict[str, str] = {}
    copied: dict[Path, str] = {}

    def resolve_and_copy(raw_target: str, note_rel: str) -> None:
        target = raw_target.split("|", 1)[0].split("#", 1)[0].strip()
        if not target or target.startswith(("http://", "https://", "data:")):
            return
        ext = Path(target).suffix.lower()
        if ext not in IMAGE_EXTS:
            return

        matched: Path | None = None
        if target in by_rel:
            matched = by_rel[target]
        else:
            note_dir = Path(note_rel).parent.as_posix()
            joined = f"{note_dir}/{target}" if note_dir != "." else target
            norm = Path(joined).as_posix()
            if norm in by_rel:
                matched = by_rel[norm]
            else:
                base_name = Path(target).name
                candidates = by_name.get(base_name, [])
                if candidates:
                    matched = candidates[0]

        if not matched or not matched.exists():
            return

        if matched not in copied:
            rel_hash = hashlib.sha1(matched.relative_to(VAULT_DIR).as_posix().encode("utf-8")).hexdigest()[:8]
            out_name = matched.name
            if (ASSETS_OUT_DIR / out_name).exists():
                out_name = f"{matched.stem}-{rel_hash}{matched.suffix}"
            shutil.copyfile(matched, ASSETS_OUT_DIR / out_name)
            copied[matched] = f"./assets/{out_name}"

        web_path = copied[matched]
        assets_map[target] = web_path
        assets_map[Path(target).name] = web_path
        assets_map[matched.relative_to(VAULT_DIR).as_posix()] = web_path

    for note_rel, content in files_map.items():
        if not note_rel.endswith(".md"):
            continue
        for m in WIKI_IMG_RE.finditer(content):
            resolve_and_copy(m.group(1), note_rel)
        for m in MD_IMG_RE.finditer(content):
            resolve_and_copy(m.group(1), note_rel)

    return assets_map


def fetch_calendar_seed() -> list:
    """抓取本週 ForexFactory 財經日曆作為備援種子，失敗時回傳空陣列。"""
    url = "https://trading-os-proxy.weng7msn.workers.dev/?url=https%3A%2F%2Fnfs.faireconomy.media%2Fff_calendar_thisweek.json"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            if isinstance(data, list):
                return data
    except Exception as exc:
        print(f"提示：抓取財經日曆備援失敗（不影響打包）: {exc}")
    return []


def encrypt_payload(payload: dict, password: str) -> dict:
    """以 gzip 壓縮並使用 PBKDF2-SHA256 + AES-256-GCM 加密。"""
    raw_bytes = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    gz_bytes = gzip.compress(raw_bytes, compresslevel=9)

    salt = os.urandom(16)
    iv = os.urandom(12)
    iterations = 100000

    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=iterations,
    )
    key = kdf.derive(password.encode("utf-8"))
    ciphertext = AESGCM(key).encrypt(iv, gz_bytes, None)

    return {
        "v": 2,
        "compressed": "gzip",
        "iterations": iterations,
        "salt": base64.b64encode(salt).decode("ascii"),
        "iv": base64.b64encode(iv).decode("ascii"),
        "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
    }


def copy_static_shell() -> None:
    """複製網頁外殼與最新 Obsidian 插件檔案至 dist。"""
    DIST_DIR.mkdir(parents=True, exist_ok=True)
    for fname in ("index.html", "config.js", "web-reader.css", "obsidian-web-shim.js"):
        src = TEMPLATE_DIR / fname
        if not src.exists():
            raise FileNotFoundError(f"缺少模板檔案: {src}")
        shutil.copyfile(src, DIST_DIR / fname)

    for fname in ("main.js", "styles.css"):
        src = PLUGIN_DIR / fname
        if not src.exists():
            raise FileNotFoundError(f"缺少插件檔案: {src}")
        shutil.copyfile(src, DIST_DIR / fname)


def main() -> int:
    parser = argparse.ArgumentParser(description="打包並加密 Trading OS 網頁輸出")
    parser.add_argument("--password", help="網頁解鎖密碼（預設讀 TOS_WEB_PASSWORD）")
    args = parser.parse_args()

    password = load_password(args.password)

    sync_script = VAULT_DIR / "System" / "scripts" / "sync_md_to_config.py"
    if sync_script.exists():
        print("🔄 打包前同步唯一手冊 .md → trading-os-config.json ...")
        subprocess.run([sys.executable, str(sync_script)], check=True)

    if DIST_DIR.exists():
        def _handle_rm_error(func, path, exc_info):
            os.chmod(path, 0o777)
            try:
                func(path)
            except OSError:
                pass
        shutil.rmtree(DIST_DIR, onerror=_handle_rm_error)

    copy_static_shell()
    files_map, converted_links = collect_files()
    by_rel, by_name = index_vault_images()
    assets_map = collect_assets(files_map, by_rel, by_name)
    raw_cal_seed = fetch_calendar_seed()
    g_by_path, g_by_name, _, _ = load_gdrive_maps()

    payload = {
        "files": files_map,
        "assets": assets_map,
        "rawCalSeed": raw_cal_seed,
        "videoGdriveMap": {
            "byPath": g_by_path,
            "byName": g_by_name,
        },
    }
    enc_pkg = encrypt_payload(payload, password)
    enc_path = DIST_DIR / "vault-data.enc.json"
    enc_path.write_text(json.dumps(enc_pkg, ensure_ascii=False), encoding="utf-8")

    print(f"打包完成 -> {DIST_DIR}")
    print(f"  - 文本/圖解/設定檔: {len(files_map)} 筆")
    print(f"  - 已轉換為 GDrive 連結: {converted_links} 條")
    print(f"  - 圖片資源映射: {len(assets_map)} 筆")
    print(f"  - 財經日曆種子: {len(raw_cal_seed)} 筆")
    print(f"  - 加密檔大小: {enc_path.stat().st_size:,} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
