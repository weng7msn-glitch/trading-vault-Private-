import hashlib
import os
import sys
from pathlib import Path
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

CLIENT_SECRET = os.environ.get(
    "GDRIVE_CLIENT_SECRET",
    r"C:\Users\eric\.secrets\gdrive\client_secret.json",
)
TOKEN_PATH = os.environ.get(
    "GDRIVE_TOKEN_PATH",
    r"C:\Users\eric\.secrets\gdrive\gdrive_trading_full_token.json",
)
SCOPES = ["https://www.googleapis.com/auth/drive"]

JEAFX_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault\JeaFx")
SYS_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System")

SERIES_DIRS = [
    "01_為什麼你沒在獲利",
    "02_交易系統蛻變",
    "03_供需區精通",
    "04_市場結構精通",
    "05_流動性精通",
    "06_技術訓練營",
    "07_K線理論精通",
    "08_理解價格基礎",
    "09_實戰覆盤與專題補充",
]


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


def ensure_folder(service, name: str, parent_id: str | None = None) -> str:
    q = f"name='{name}' and mimeType='application/vnd.google-apps.folder' and trashed=false"
    if parent_id:
        q += f" and '{parent_id}' in parents"
    else:
        q += " and 'root' in parents"
    res = service.files().list(q=q, fields="files(id,name)", pageSize=10).execute()
    files = res.get("files", [])
    if files:
        return files[0]["id"]
    meta = {"name": name, "mimeType": "application/vnd.google-apps.folder"}
    if parent_id:
        meta["parents"] = [parent_id]
    created = service.files().create(body=meta, fields="id").execute()
    return created["id"]


def list_children_map(service, folder_id: str) -> dict[str, dict]:
    out = {}
    page_token = None
    while True:
        res = (
            service.files()
            .list(
                q=f"'{folder_id}' in parents and trashed=false",
                fields="nextPageToken,files(id,name,md5Checksum,mimeType)",
                pageSize=200,
                pageToken=page_token,
            )
            .execute()
        )
        for f in res.get("files", []):
            out[f["name"]] = f
        page_token = res.get("nextPageToken")
        if not page_token:
            break
    return out


def sync_file(service, local_path: Path, parent_id: str, existing_map: dict[str, dict], stats: dict):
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
        print(f"  [更新] {name}", flush=True)
    else:
        meta = {"name": name, "parents": [parent_id]}
        service.files().create(body=meta, media_body=media, fields="id").execute()
        stats["created"] += 1
        print(f"  [新增] {name}", flush=True)


def main() -> int:
    # 1. 先自動重新編譯最新知識包
    import subprocess
    bundle_script = SYS_ROOT / "build_jeafx_ai_bundle.py"
    print("=== Step 1: 編譯最新 JeaFx 90 堂精煉 AI 知識包 ===", flush=True)
    rc = subprocess.run([sys.executable, str(bundle_script)], check=False).returncode
    if rc != 0:
        print("知識包編譯失敗！")
        return rc

    print("\n=== Step 2: 連線 Google Drive 並執行物理分層增量同步 ===", flush=True)
    service = get_service()
    root_id = ensure_folder(service, "Obsidian_JeaFx_Gemini")
    core_id = ensure_folder(service, "01_JeaFx_Gemini_Core", root_id)
    arch_id = ensure_folder(service, "02_JeaFx_Archive_Transcripts", root_id)

    stats = {"created": 0, "updated": 0, "skipped": 0}

    # 同步 Core 頂層檔案（L0 憲法 + L1 知識包 + 總控台）
    core_top_map = list_children_map(service, core_id)
    for p in [
        SYS_ROOT / "00_AI_最新規則憲法_JeaFx.md",
        SYS_ROOT / "exports" / "JeaFx_90堂作戰卡_AI知識包.md",
        JEAFX_ROOT / "MOC_JeaFx_總控台.md",
    ]:
        if p.exists():
            sync_file(service, p, core_id, core_top_map, stats)

    # 同步各系列作戰卡至 01_JeaFx_Gemini_Core/<系列>/，逐字稿至 02_JeaFx_Archive_Transcripts/<系列>/
    for series in SERIES_DIRS:
        sdir = JEAFX_ROOT / series
        if not sdir.exists():
            continue

        # 作戰卡 + 系列 MOC
        sub_core_id = ensure_folder(service, series, core_id)
        sub_core_map = list_children_map(service, sub_core_id)
        for p in sorted(sdir.glob("*.md")):
            if "逐字稿" not in p.name:
                sync_file(service, p, sub_core_id, sub_core_map, stats)

        # 逐字稿隔離同步至冷存區
        tr_dir = sdir / "逐字稿"
        if tr_dir.exists():
            sub_arch_id = ensure_folder(service, series, arch_id)
            sub_arch_map = list_children_map(service, sub_arch_id)
            for p in sorted(tr_dir.glob("*.md")):
                sync_file(service, p, sub_arch_id, sub_arch_map, stats)

    print("\n" + "=" * 55)
    print(f"同步完成！新增: {stats['created']} | 更新: {stats['updated']} | 無異動跳過: {stats['skipped']}")
    print("雲端核心資料夾: Google Drive / Obsidian_JeaFx_Gemini / 01_JeaFx_Gemini_Core")
    print("=" * 55)
    return 0


if __name__ == "__main__":
    sys.exit(main())
