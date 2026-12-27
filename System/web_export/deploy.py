import argparse
import os
import subprocess
import sys
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent


def load_dotenv() -> None:
    """讀取同目錄 .env 中的環境變數（如 TOS_WEB_PASSWORD、CLOUDFLARE_API_TOKEN）。"""
    env_file = SCRIPT_DIR / ".env"
    if not env_file.exists():
        return
    for line in env_file.read_text(encoding="utf-8", errors="ignore").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and v and k not in os.environ:
            os.environ[k] = v


def main() -> int:
    load_dotenv()
    parser = argparse.ArgumentParser(description="打包並部署 Trading OS 網頁至 Cloudflare Workers")
    parser.add_argument("--password", help="網頁解鎖密碼（預設讀 TOS_WEB_PASSWORD 或 .env）")
    parser.add_argument("--skip-build", action="store_true", help="跳過打包步驟直接部署")
    args = parser.parse_args()

    if not args.skip_build:
        build_cmd = [sys.executable, str(SCRIPT_DIR / "build_web_export.py")]
        if args.password:
            build_cmd.extend(["--password", args.password])
        res = subprocess.run(build_cmd, cwd=str(SCRIPT_DIR), check=False)
        if res.returncode != 0:
            return res.returncode

    deploy_cmd = ["npx", "wrangler", "deploy"]
    res = subprocess.run(deploy_cmd, cwd=str(SCRIPT_DIR), shell=True, check=False)
    return res.returncode


if __name__ == "__main__":
    sys.exit(main())
