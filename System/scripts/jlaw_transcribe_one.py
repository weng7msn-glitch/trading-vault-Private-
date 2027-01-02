"""JLaw 影片音訊抽取與 Groq Whisper 時間軸定錨工具（支援斷點續傳與單檔 <25MB 壓縮）。"""

from __future__ import annotations

import json
import mimetypes
import os
import subprocess
import sys
import urllib.error
import urllib.request
import uuid
from pathlib import Path

ENV_PATH = Path(r"C:\Trading Vault\System\.env")
FFMPEG = r"C:\Program Files\FFMPEG\bin\ffmpeg.EXE"
CACHE_DIR = Path(r"C:\Users\eric\.gemini\antigravity\brain\a15d6f69-bb20-4253-b133-4c3ddb11dcfe\scratch\jlaw_asr")


def load_env() -> dict[str, str]:
    env: dict[str, str] = {}
    if ENV_PATH.exists():
        for line in ENV_PATH.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = line.strip()
            if "=" in line and not line.startswith("#"):
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def extract_mp3(mp4_path: Path, mp3_path: Path) -> None:
    if mp3_path.exists() and mp3_path.stat().st_size > 10000:
        print(f"Reuse cached mp3: {mp3_path.name} ({mp3_path.stat().st_size / 1048576:.2f} MB)")
        return
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        FFMPEG, "-y", "-i", str(mp4_path),
        "-vn", "-ac", "1", "-ar", "16000", "-b:a", "32k",
        str(mp3_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"ffmpeg failed: {res.stderr[-400:]}")
    size_mb = mp3_path.stat().st_size / 1048576
    print(f"Extracted mp3: {mp3_path.name} ({size_mb:.2f} MB)")
    if size_mb >= 24.5:
        raise RuntimeError(f"mp3 size {size_mb:.2f} MB exceeds Groq 25MB limit")


def call_groq_whisper(mp3_path: Path, api_key: str) -> dict:
    boundary = uuid.uuid4().hex
    parts: list[bytes] = []

    def add_field(name: str, value: str) -> None:
        parts.append(f"--{boundary}\r\n".encode())
        parts.append(f'Content-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n'.encode())

    add_field("model", "whisper-large-v3-turbo")
    add_field("response_format", "verbose_json")
    add_field("timestamp_granularities[]", "segment")
    add_field("language", "zh")
    add_field("prompt", "港股美股趨勢交易、VCP 波幅收窄形態、Pivot Point 樞紐點、RVOL、Minervini、止損位。")

    ctype = mimetypes.guess_type(mp3_path.name)[0] or "audio/mpeg"
    parts.append(f"--{boundary}\r\n".encode())
    parts.append(f'Content-Disposition: form-data; name="file"; filename="{mp3_path.name}"\r\n'.encode())
    parts.append(f"Content-Type: {ctype}\r\n\r\n".encode())
    parts.append(mp3_path.read_bytes())
    parts.append(f"\r\n--{boundary}--\r\n".encode())

    body = b"".join(parts)
    req = urllib.request.Request(
        "https://api.groq.com/openai/v1/audio/transcriptions",
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": f"multipart/form-data; boundary={boundary}",
            "User-Agent": "TradingVault-Transcribe/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"Groq HTTP {e.code}: {err_body}") from e


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python jlaw_transcribe_one.py <key_or_substring>")
        return 1
    query = sys.argv[1]
    vmap = json.loads(Path(r"C:\Trading Vault\System\jlaw_video_map.json").read_text(encoding="utf-8"))
    matches = [k for k in vmap if query in k and "課前預習" not in k]
    if not matches:
        matches = [k for k in vmap if query in k]
    if not matches:
        print(f"No video found for query: {query}")
        return 1
    key = matches[0]
    info = vmap[key]
    mp4_path = Path(info["local_path"])
    slug = mp4_path.stem.replace(" ", "_")
    mp3_path = CACHE_DIR / f"{slug}.mp3"
    json_path = CACHE_DIR / f"{slug}.groq.json"

    if json_path.exists():
        data = json.loads(json_path.read_text(encoding="utf-8"))
        print(f"Reuse cached Groq JSON: {json_path} (segments={len(data.get('segments', []))})")
        return 0

    env = load_env()
    groq_key = env.get("GROQ_API_KEY") or os.environ.get("GROQ_API_KEY", "")
    if not groq_key:
        print("ERROR: GROQ_API_KEY not found in System/.env or environment.")
        return 1

    extract_mp3(mp4_path, mp3_path)
    print("Uploading to Groq whisper-large-v3-turbo...")
    data = call_groq_whisper(mp3_path, groq_key)
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    json_path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    segs = data.get("segments", [])
    print(f"Success! Saved {json_path} (duration={data.get('duration')}s, segments={len(segs)})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
