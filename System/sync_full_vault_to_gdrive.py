import argparse
import hashlib
import os
import shutil
import subprocess
import sys
from pathlib import Path

CLIENT_SECRET = os.environ.get(
    "GDRIVE_CLIENT_SECRET",
    r"C:\Users\eric\.secrets\gdrive\client_secret.json",
)
TOKEN_PATH = os.environ.get(
    "GDRIVE_TOKEN_PATH",
    r"C:\Users\eric\.secrets\gdrive\gdrive_trading_full_token.json",
)
SCOPES = ["https://www.googleapis.com/auth/drive"]

VAULT_ROOT = Path(r"C:\Trading Vault")
SYS_ROOT = VAULT_ROOT / "System"
LOCAL_GDRIVE_ROOT = Path(r"G:\我的雲端硬碟\Trading_Vault_Gemini")

# 完全忽略的系統/暫存/垃圾目錄（不上傳雲端，避免污染）
IGNORE_TOP_DIRS = {
    ".claude", ".cursor", ".flownote", ".freebuff", ".obsidian",
    ".opencode", ".opencode-runtime", ".trash", ".windsurf", "暫存", "_inbox",
}

# 核心黃金資料夾（除 Allen/JeaFx/JLaw 外直接歸入黃金層的實戰資料夾）
GOLD_DIRECT_DIRS = [
    "01_我的交易憲法與SOP",
    "02_實戰練功與交易帳本",
    "99_延伸與封存",
]

COURSE_SYSTEMS = ["Allen", "JeaFx", "JLaw"]


def get_service():
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from googleapiclient.discovery import build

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


def sync_file_api(service, local_path: Path, parent_id: str, children_cache: dict, stats: dict):
    from googleapiclient.http import MediaFileUpload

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


def sync_file_local(local_path: Path, target_dir: Path, stats: dict):
    target_dir.mkdir(parents=True, exist_ok=True)
    dest = target_dir / local_path.name
    if dest.exists():
        if md5_file(local_path) == md5_file(dest):
            stats["skipped"] += 1
            return
        shutil.copy2(local_path, dest)
        stats["updated"] += 1
        print(f"  [更新] {local_path.relative_to(VAULT_ROOT)}", flush=True)
    else:
        shutil.copy2(local_path, dest)
        stats["created"] += 1
        print(f"  [新增] {local_path.relative_to(VAULT_ROOT)}", flush=True)


def ensure_nested_folder(service, root_id: str, rel_parts: tuple[str, ...], folder_cache: dict) -> str:
    curr = root_id
    for part in rel_parts:
        curr = ensure_folder(service, part, curr, folder_cache)
    return curr


def collect_sync_plan() -> tuple[list[Path], list[tuple[str, Path, tuple[str, ...]]]]:
    l0_files = [
        SYS_ROOT / "00_Trading_OS_外掛完整更新狀態.md",
        SYS_ROOT / "AI_全庫實戰訓練進度儀表板.md",
        VAULT_ROOT / "01_我的交易憲法與SOP" / "0_交易員總控台.md",
        VAULT_ROOT / "01_我的交易憲法與SOP" / "3_頂級交易員養成SOP.md",
        SYS_ROOT / "00_AI_最新規則憲法_Allen.md",
        SYS_ROOT / "00_AI_最新規則憲法_JeaFx.md",
        SYS_ROOT / "exports" / "交易倫_終極全集_AI知識包.md",
        SYS_ROOT / "exports" / "JeaFx_90堂作戰卡_AI知識包.md",
    ]
    layered_files: list[tuple[str, Path, tuple[str, ...]]] = []

    for dname in GOLD_DIRECT_DIRS:
        ddir = VAULT_ROOT / dname
        if not ddir.exists():
            continue
        for p in sorted(ddir.rglob("*.md")):
            rel = p.relative_to(VAULT_ROOT)
            layered_files.append(("L1", p, rel.parts[:-1]))

    rev_dir = SYS_ROOT / "復盤"
    if rev_dir.exists():
        for p in sorted(rev_dir.rglob("*.md")):
            rel = p.relative_to(SYS_ROOT)
            layered_files.append(("L1", p, ("System",) + rel.parts[:-1]))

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
            layered_files.append(("L2" if is_cold else "L1", p, rel.parts[:-1]))

    return l0_files, layered_files


def main() -> int:
    parser = argparse.ArgumentParser(description="Trading Vault -> Google Drive 分層增量同步")
    parser.add_argument("--api", action="store_true", help="強制改用 Google Drive OAuth API 上傳")
    args = parser.parse_args()

    print("=== Step 1: 更新全庫實戰訓練進度儀表板 & AI 知識包 ===", flush=True)
    for helper in ("build_vault_progress_dashboard.py", "build_jeafx_ai_bundle.py"):
        hp = SYS_ROOT / helper
        if hp.exists():
            subprocess.run([sys.executable, str(hp)], cwd=str(VAULT_ROOT), check=False)

    l0_files, layered_files = collect_sync_plan()
    stats = {"created": 0, "updated": 0, "skipped": 0}
    use_local = (not args.api) and LOCAL_GDRIVE_ROOT.exists()

    if use_local:
        print(f"\n=== Step 2: 透過本機 Google Drive 同步磁碟執行分層增量同步 ({LOCAL_GDRIVE_ROOT}) ===", flush=True)
        l0_dir = LOCAL_GDRIVE_ROOT / "00_Gemini_黃金總控與進度"
        l1_dir = LOCAL_GDRIVE_ROOT / "01_Vault_黃金作戰與實戰庫"
        l2_dir = LOCAL_GDRIVE_ROOT / "02_Vault_冷存逐字稿庫"
        for p in l0_files:
            if p.exists():
                sync_file_local(p, l0_dir, stats)
        for layer, p, parts in layered_files:
            base = l2_dir if layer == "L2" else l1_dir
            sync_file_local(p, base.joinpath(*parts), stats)
    else:
        print("\n=== Step 2: 連線 Google Drive API 並執行全庫分層增量同步 ===", flush=True)
        service = get_service()
        folder_cache = {}
        children_cache = {}
        root_id = ensure_folder(service, "Trading_Vault_Gemini", None, folder_cache)
        l0_id = ensure_folder(service, "00_Gemini_黃金總控與進度", root_id, folder_cache)
        l1_id = ensure_folder(service, "01_Vault_黃金作戰與實戰庫", root_id, folder_cache)
        l2_id = ensure_folder(service, "02_Vault_冷存逐字稿庫", root_id, folder_cache)
        for p in l0_files:
            if p.exists():
                sync_file_api(service, p, l0_id, children_cache, stats)
        for layer, p, parts in layered_files:
            base_id = l2_id if layer == "L2" else l1_id
            target_parent = ensure_nested_folder(service, base_id, parts, folder_cache)
            sync_file_api(service, p, target_parent, children_cache, stats)

    print("\n" + "=" * 60)
    print(f"Trading Vault 全庫同步完成！新增: {stats['created']} | 更新: {stats['updated']} | 無異動跳過: {stats['skipped']}")
    print("雲端總控入口: Google Drive / Trading_Vault_Gemini / 00_Gemini_黃金總控與進度")
    print("=" * 60)
    return 0


if __name__ == "__main__":
    sys.exit(main())
