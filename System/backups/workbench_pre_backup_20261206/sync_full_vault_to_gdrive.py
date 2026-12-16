import hashlib
import os
import subprocess
import sys
from pathlib import Path
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

CLIENT_SECRET = r"C:\Users\eric\Downloads\電腦 的用戶端 ID.json"
TOKEN_PATH = r"C:\Users\eric\Downloads\.gdrive_trading_full_token.json"
SCOPES = ["https://www.googleapis.com/auth/drive"]

VAULT_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault")
SYS_ROOT = VAULT_ROOT / "System"

# 完全忽略的系統/暫存/垃圾目錄（不上傳雲端，避免污染）
IGNORE_TOP_DIRS = {
    ".claude", ".cursor", ".flownote", ".freebuff", ".obsidian",
    ".opencode", ".opencode-runtime", ".trash", ".windsurf", "暫存", "_inbox",
}

# 核心黃金資料夾（除 Allen/JeaFx/JLaw 外直接歸入黃金層的實戰資料夾）
GOLD_DIRECT_DIRS = [
    "01_練功與成長",
    "02_我的交易憲法",
    "交易倫_90天實戰特訓",
    "交易倫_五大分卷",
    "區塊鏈",
    "xhs",
]

COURSE_SYSTEMS = ["Allen", "JeaFx", "JLaw"]


def get_service():
    creds = None
    if os.path.exists(TOKEN_PATH):
        creds = Credentials.from_authorized_user_file(TOKEN_PATH, SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            try:
                creds.refresh(Request())
            except Exception:
                creds = None
        if not creds or not creds.valid:
            print("請在瀏覽器完成 Google Drive OAuth 授權...", flush=True)
            flow = InstalledAppFlow.from_client_secrets_file(CLIENT_SECRET, SCOPES)
            creds = flow.run_local_server(port=0, prompt="consent", timeout_seconds=300)
        with open(TOKEN_PATH, "w", encoding="utf-8") as f:
            f.write(creds.to_json())
    return build("drive", "v3", credentials=creds)


def md5_file(path: Path) -> str:
    h = hashlib.md5()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def ensure_folder(service, name: str, parent_id: str | None = None, cache: dict | None = None) -> str:
    key = (parent_id or "root", name)
    if cache is not None and key in cache:
        return cache[key]
    q = f"name='{name}' and mimeType='application/vnd.google-apps.folder' and trashed=false"
    q += f" and '{parent_id}' in parents" if parent_id else " and 'root' in parents"
    res = service.files().list(q=q, fields="files(id,name)", pageSize=10).execute()
    files = res.get("files", [])
    fid = files[0]["id"] if files else service.files().create(
        body={"name": name, "mimeType": "application/vnd.google-apps.folder", **({"parents": [parent_id]} if parent_id else {})},
        fields="id",
    ).execute()["id"]
    if cache is not None:
        cache[key] = fid
    return fid


def list_children_map(service, folder_id: str, cache: dict) -> dict[str, dict]:
    if folder_id in cache:
        return cache[folder_id]
    out = {}
    page_token = None
    while True:
        res = service.files().list(
            q=f"'{folder_id}' in parents and trashed=false",
            fields="nextPageToken,files(id,name,md5Checksum,mimeType)",
            pageSize=500,
            pageToken=page_token,
        ).execute()
        for f in res.get("files", []):
            out[f["name"]] = f
        page_token = res.get("nextPageToken")
        if not page_token:
            break
    cache[folder_id] = out
    return out


def sync_file(service, local_path: Path, parent_id: str, children_cache: dict, stats: dict):
    existing_map = list_children_map(service, parent_id, children_cache)
    name = local_path.name
    local_md5 = md5_file(local_path)
    media = MediaFileUpload(str(local_path), mimetype="text/markdown", resumable=False)

    if name in existing_map:
        remote = existing_map[name]
        if remote.get("md5Checksum") == local_md5:
            stats["skipped"] += 1
            return
        service.files().update(fileId=remote["id"], media_body=media).execute()
        stats["updated"] += 1
        print(f"  [更新] {local_path.relative_to(VAULT_ROOT)}", flush=True)
    else:
        created = service.files().create(body={"name": name, "parents": [parent_id]}, media_body=media, fields="id").execute()
        existing_map[name] = {"id": created["id"], "md5Checksum": local_md5}
        stats["created"] += 1
        print(f"  [新增] {local_path.relative_to(VAULT_ROOT)}", flush=True)


def ensure_nested_folder(service, root_id: str, rel_parts: tuple[str, ...], folder_cache: dict) -> str:
    curr = root_id
    for part in rel_parts:
        curr = ensure_folder(service, part, curr, folder_cache)
    return curr


def main() -> int:
    print("=== Step 1: 更新全庫實戰訓練進度儀表板 & AI 知識包 ===", flush=True)
    subprocess.run([sys.executable, str(SYS_ROOT / "build_vault_progress_dashboard.py")], check=True)
    subprocess.run([sys.executable, str(SYS_ROOT / "build_jeafx_ai_bundle.py")], check=True)

    print("\n=== Step 2: 連線 Google Drive 並執行全庫分層增量同步 ===", flush=True)
    service = get_service()
    folder_cache = {}
    children_cache = {}

    root_id = ensure_folder(service, "Trading_Vault_Gemini", None, folder_cache)
    l0_id = ensure_folder(service, "00_Gemini_黃金總控與進度", root_id, folder_cache)
    l1_id = ensure_folder(service, "01_Vault_黃金作戰與實戰庫", root_id, folder_cache)
    l2_id = ensure_folder(service, "02_Vault_冷存逐字稿庫", root_id, folder_cache)

    stats = {"created": 0, "updated": 0, "skipped": 0}

    # L0: 總控與憲法與知識包
    l0_files = [
        VAULT_ROOT / "00_全庫實戰訓練進度儀表板.md",
        VAULT_ROOT / "00_交易員總控台.md",
        VAULT_ROOT / "01_頂級交易員養成SOP.md",
        SYS_ROOT / "00_AI_最新規則憲法_Allen.md",
        SYS_ROOT / "00_AI_最新規則憲法_JeaFx.md",
        SYS_ROOT / "exports" / "交易倫_終極全集_AI知識包.md",
        SYS_ROOT / "exports" / "JeaFx_90堂作戰卡_AI知識包.md",
    ]
    for p in l0_files:
        if p.exists():
            sync_file(service, p, l0_id, children_cache, stats)

    # L1 實戰資料夾
    for dname in GOLD_DIRECT_DIRS:
        ddir = VAULT_ROOT / dname
        if not ddir.exists():
            continue
        for p in sorted(ddir.rglob("*.md")):
            rel = p.relative_to(VAULT_ROOT)
            target_parent = ensure_nested_folder(service, l1_id, rel.parts[:-1], folder_cache)
            sync_file(service, p, target_parent, children_cache, stats)

    # System/復盤
    rev_dir = SYS_ROOT / "復盤"
    if rev_dir.exists():
        for p in sorted(rev_dir.rglob("*.md")):
            rel = p.relative_to(SYS_ROOT)
            target_parent = ensure_nested_folder(service, l1_id, ("System",) + rel.parts[:-1], folder_cache)
            sync_file(service, p, target_parent, children_cache, stats)

    # Allen / JeaFx / JLaw 自動分流至 L1 (黃金作戰/MOC) 與 L2 (逐字稿/詳錄冷存)
    for sys_name in COURSE_SYSTEMS:
        sdir = VAULT_ROOT / sys_name
        if not sdir.exists():
            continue
        for p in sorted(sdir.rglob("*.md")):
            rel = p.relative_to(VAULT_ROOT)
            rel_str = rel.as_posix()
            if any(bad in rel_str for bad in ("v3.0_ICT", "archive", "backups")):
                continue
            is_cold = ("逐字稿" in rel_str) or ("詳錄" in rel_str)
            base_id = l2_id if is_cold else l1_id
            target_parent = ensure_nested_folder(service, base_id, rel.parts[:-1], folder_cache)
            sync_file(service, p, target_parent, children_cache, stats)

    print("\n" + "=" * 60)
    print(f"Trading Vault 全庫同步完成！新增: {stats['created']} | 更新: {stats['updated']} | 無異動跳過: {stats['skipped']}")
    print("雲端總控入口: Google Drive / Trading_Vault_Gemini / 00_Gemini_黃金總控與進度")
    print("=" * 60)
    return 0


if __name__ == "__main__":
    sys.exit(main())
