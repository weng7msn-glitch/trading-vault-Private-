import base64
import gzip
import json
import os
import re
import secrets
import shutil
import string
import urllib.parse
import urllib.request
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

VAULT_ROOT = r"C:\Trading Vault"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEMPLATE_DIR = os.path.join(BASE_DIR, "web_template")
CONFIG_PATH = os.path.join(BASE_DIR, "config.json")
DIST_DIR = os.path.join(BASE_DIR, "dist")
PLUGIN_DIR = os.path.join(VAULT_ROOT, ".obsidian", "plugins", "trading-os-workbench")

INCLUDE_FOLDERS = ["Allen", "01_我的交易憲法與SOP", "02_實戰練功與交易帳本"]
CAL_CACHE_PATH = os.path.join(BASE_DIR, "cal_seed_cache.json")


def load_or_create_config():
    if os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    alphabet = string.ascii_lowercase + string.digits
    cfg = {
        "secretSlug": "tos-" + "".join(secrets.choice(alphabet) for _ in range(10)),
        "password": "".join(secrets.choice(string.ascii_letters + string.digits) for _ in range(12)),
        "proxyUrl": "",
        "resetWatchedOnExport": True,
    }
    with open(CONFIG_PATH, "w", encoding="utf-8") as f:
        json.dump(cfg, f, ensure_ascii=False, indent=2)
    return cfg


def encrypt_payload(payload_obj, password):
    raw = json.dumps(payload_obj, ensure_ascii=False).encode("utf-8")
    gz_raw = gzip.compress(raw, compresslevel=9)
    salt = os.urandom(16)
    iv = os.urandom(12)
    iterations = 100000
    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=iterations)
    key = kdf.derive(password.encode("utf-8"))
    ct = AESGCM(key).encrypt(iv, gz_raw, None)
    return {
        "v": 2,
        "compressed": "gzip",
        "iterations": iterations,
        "salt": base64.b64encode(salt).decode("ascii"),
        "iv": base64.b64encode(iv).decode("ascii"),
        "ciphertext": base64.b64encode(ct).decode("ascii"),
    }


def collect_vault_payload(reset_watched=True, zero_ledger=True, include_folders=None):
    raw_files = {}
    referenced_imgs = set()

    ledger_record_dirs = (
        "02_實戰練功與交易帳本/1_單筆交易日誌/",
        "02_實戰練功與交易帳本/2_每日成績單_DRC/",
        "02_實戰練功與交易帳本/3_看圖作業_HW/",
        "02_實戰練功與交易帳本/4_A+圖庫_PB/",
    )

    for folder in (include_folders or INCLUDE_FOLDERS):
        root_dir = os.path.join(VAULT_ROOT, folder)
        if not os.path.exists(root_dir):
            continue
        for dirpath, dirnames, filenames in os.walk(root_dir):
            dirnames[:] = [d for d in dirnames if not d.startswith(".") and d != "_audio_guides"]
            for fn in filenames:
                if not fn.endswith((".md", ".canvas")):
                    continue
                fp = os.path.join(dirpath, fn)
                rel = os.path.relpath(fp, VAULT_ROOT).replace("\\", "/")
                if zero_ledger and any(rel.startswith(p) for p in ledger_record_dirs) and ("模板" not in fn and "範例" not in fn):
                    continue
                with open(fp, "r", encoding="utf-8") as f:
                    txt = f.read()
                if fn.endswith(".md") and reset_watched:
                    txt = re.sub(r"^(watched:\s*)true\b", r"\1false", txt, flags=re.MULTILINE)
                raw_files[rel] = txt
                if fn.endswith(".md"):
                    for m in re.findall(r"!\[\[([^\]|]+)(?:\|[^\]]+)?\]\]", txt):
                        referenced_imgs.add(m.strip())
                    for m in re.findall(r"!\[[^\]]*\]\(([^)]+)\)", txt):
                        if not m.startswith("http"):
                            referenced_imgs.add(m.strip())

    # 建立本機 file:/// 影片路徑 -> GDrive / YouTube 雲端網址對照表（正規化編碼與檔名）
    def norm_vid_key(u):
        return urllib.parse.unquote(u.split("#")[0]).strip()

    def parse_ts_seconds(frag):
        if not frag:
            return None
        m = re.search(r"t=(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)", frag)
        if m:
            h = int(m.group(1) or 0)
            mi = int(m.group(2))
            s = int(float(m.group(3)))
            return h * 3600 + mi * 60 + s
        m2 = re.search(r"t=(\d+(?:\.\d+)?)", frag)
        if m2:
            return int(float(m2.group(1)))
        return None

    vid_map = {}
    vid_base_map = {}
    for txt in raw_files.values():
        f_urls = re.findall(r"file:///(?:[^()\s]|\([^()\s]*\))+", txt)
        g_urls = re.findall(r"https://(?:drive\.google\.com|youtu\.be|www\.youtube\.com)/[^\s\)\]>\"']+", txt)
        if f_urls and g_urls:
            for fu in f_urls:
                nk = norm_vid_key(fu)
                vid_map.setdefault(nk, g_urls[0])
                vid_base_map.setdefault(os.path.basename(nk), g_urls[0])

    def rewrite_local_video_links(txt):
        def _rep_md(m):
            label, full_url = m.group(1), m.group(2)
            parts = full_url.split("#", 1)
            nk = norm_vid_key(parts[0])
            frag = parts[1] if len(parts) > 1 else ""
            cloud = vid_map.get(nk) or vid_base_map.get(os.path.basename(nk))
            if not cloud:
                return m.group(0)
            sec = parse_ts_seconds(frag)
            if sec is not None and sec > 0:
                sep = "&" if "?" in cloud else "?"
                suffix = f"t={sec}s" if ("youtu" in cloud) else f"t={sec}"
                return f"[{label}]({cloud}{sep}{suffix})"
            return f"[{label}]({cloud})"

        def _rep_bare(m):
            full_url = m.group(0)
            parts = full_url.split("#", 1)
            nk = norm_vid_key(parts[0])
            frag = parts[1] if len(parts) > 1 else ""
            cloud = vid_map.get(nk) or vid_base_map.get(os.path.basename(nk))
            if not cloud:
                return full_url
            sec = parse_ts_seconds(frag)
            if sec is not None and sec > 0:
                sep = "&" if "?" in cloud else "?"
                suffix = f"t={sec}s" if ("youtu" in cloud) else f"t={sec}"
                return f"{cloud}{sep}{suffix}"
            return cloud

        txt = re.sub(r"\[([^\]]+)\]\((file:///(?:[^()\s]|\([^()\s]*\))+)\)", _rep_md, txt)
        txt = re.sub(r"file:///(?:[^()\s]|\([^()\s]*\))+", _rep_bare, txt)
        return txt

    files = {
        rel: (rewrite_local_video_links(txt) if rel.endswith(".md") else txt)
        for rel, txt in raw_files.items()
    }

    # Index available image assets in System/assets and Allen
    img_exts = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg")
    asset_index = {}
    for search_sub in ["System/assets", "Allen", "01_我的交易憲法與SOP"]:
        sdir = os.path.join(VAULT_ROOT, search_sub)
        if not os.path.exists(sdir):
            continue
        for dirpath, _, filenames in os.walk(sdir):
            for fn in filenames:
                if fn.lower().endswith(img_exts):
                    fp = os.path.join(dirpath, fn)
                    rel = os.path.relpath(fp, VAULT_ROOT).replace("\\", "/")
                    asset_index[rel] = fp
                    asset_index[fn] = fp

    assets_map = {}
    copied_assets = []
    for ref in sorted(referenced_imgs):
        src = asset_index.get(ref) or asset_index.get(ref.split("/")[-1])
        if src and os.path.exists(src):
            safe_name = os.path.basename(src)
            assets_map[ref] = f"./assets/{safe_name}"
            assets_map[safe_name] = f"./assets/{safe_name}"
            copied_assets.append((src, safe_name))

    cal_seed = []
    try:
        req = urllib.request.Request(
            "https://nfs.faireconomy.media/ff_calendar_thisweek.json",
            headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"},
        )
        with urllib.request.urlopen(req, timeout=8) as r:
            cal_seed = json.loads(r.read().decode("utf-8"))
        if isinstance(cal_seed, list) and cal_seed:
            with open(CAL_CACHE_PATH, "w", encoding="utf-8") as cf:
                json.dump(cal_seed, cf, ensure_ascii=False)
    except Exception as e:
        print("Warn: failed to fetch calendar seed:", e)
        if os.path.exists(CAL_CACHE_PATH):
            with open(CAL_CACHE_PATH, "r", encoding="utf-8") as cf:
                cal_seed = json.load(cf)
            print(f"Loaded fallback calendar seed from cache: {len(cal_seed)} events")

    return {"files": files, "assets": assets_map, "rawCalSeed": cal_seed}, copied_assets


def build():
    cfg = load_or_create_config()
    slug = cfg["secretSlug"].strip("/")
    out_app_dir = os.path.join(DIST_DIR, slug)

    if os.path.exists(DIST_DIR):
        shutil.rmtree(DIST_DIR)
    os.makedirs(os.path.join(out_app_dir, "assets"), exist_ok=True)

    # 1. 根目錄放 robots.txt 與空白 404 阻擋頁
    with open(os.path.join(DIST_DIR, "robots.txt"), "w", encoding="utf-8") as f:
        f.write("User-agent: *\nDisallow: /\n")
    with open(os.path.join(DIST_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(
            '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">'
            "<title>404 Not Found</title></head><body style='font-family:sans-serif;padding:40px;color:#64748b;'>"
            "<h1>404 Not Found</h1></body></html>"
        )

    # 2. 複製模板與最新外掛檔案
    for fn in ["index.html", "obsidian-web-shim.js", "web-reader.css"]:
        shutil.copy2(os.path.join(TEMPLATE_DIR, fn), os.path.join(out_app_dir, fn))
    for fn in ["main.js", "styles.css"]:
        shutil.copy2(os.path.join(PLUGIN_DIR, fn), os.path.join(out_app_dir, fn))

    # 3. 寫入 config.js（僅含公開設定 proxyUrl，不含密碼）
    with open(os.path.join(out_app_dir, "config.js"), "w", encoding="utf-8") as f:
        f.write(f"window.TOS_WEB_CONFIG = {json.dumps({'proxyUrl': cfg.get('proxyUrl', '')}, ensure_ascii=False)};\n")

    # 4. 打包與加密筆記資料
    payload, copied_assets = collect_vault_payload(
        reset_watched=cfg.get("resetWatchedOnExport", True),
        zero_ledger=cfg.get("zeroLedgerRecordsOnExport", True),
        include_folders=cfg.get("includeFolders", INCLUDE_FOLDERS),
    )
    for src, safe_name in copied_assets:
        shutil.copy2(src, os.path.join(out_app_dir, "assets", safe_name))

    enc_pkg = encrypt_payload(payload, cfg["password"])
    enc_path = os.path.join(out_app_dir, "vault-data.enc.json")
    with open(enc_path, "w", encoding="utf-8") as f:
        json.dump(enc_pkg, f, ensure_ascii=False)

    print("=== Build Web Export Complete ===")
    print(f"Notes packed : {len(payload['files'])}")
    print(f"Assets copied: {len(copied_assets)}")
    print(f"Enc file size: {os.path.getsize(enc_path) / (1024*1024):.2f} MB")
    print(f"Output dir   : {out_app_dir}")
    print(f"Secret slug  : /{slug}/")
    print(f"Access pass  : {cfg['password']}")
    print(f"Proxy URL    : {cfg.get('proxyUrl') or '(未設定，請部署 worker.js 後填入 config.json)'}")


if __name__ == "__main__":
    build()
