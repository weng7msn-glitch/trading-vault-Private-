"""繁體中文互動式安全配置腳本：設定並驗證 JLaw 轉錄管線所需的 API 金鑰。"""

from __future__ import annotations

import getpass
import os
import urllib.error
import urllib.request
from pathlib import Path

ENV_PATH = Path(r"C:\Trading Vault\System\.env")


def mask_secret(val: str) -> str:
    """將金鑰去識別化顯示，僅保留前 4 碼與後 4 碼。"""
    val = val.strip()
    if not val:
        return "（未設定）"
    if len(val) <= 10:
        return "****"
    return f"{val[:4]}...{val[-4:]}"


def load_env_file(path: Path) -> dict[str, str]:
    """讀取現有 .env 內容。"""
    data: dict[str, str] = {}
    if not path.exists():
        return data
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        data[k.strip()] = v.strip().strip('"').strip("'")
    return data


def save_env_file(path: Path, data: dict[str, str]) -> None:
    """寫回 .env 並確保權限僅限本機建立。"""
    path.parent.mkdir(parents=True, exist_ok=True)
    lines = ["# Trading Vault JLaw 轉錄與校正管線本機密鑰（已由 .gitignore 屏蔽）"]
    for k, v in data.items():
        lines.append(f'{k}="{v}"')
    tmp = path.with_suffix(".env.tmp")
    tmp.write_text("\n".join(lines) + "\n", encoding="utf-8")
    os.replace(tmp, path)


def test_groq_connection(api_key: str) -> tuple[bool, str]:
    """驗證 GROQ_API_KEY 連通性。"""
    if not api_key:
        return False, "未提供 GROQ_API_KEY"
    req = urllib.request.Request(
        "https://api.groq.com/openai/v1/models",
        headers={
            "Authorization": f"Bearer {api_key}",
            "User-Agent": "TradingVault-Setup/1.0",
        },
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status == 200:
                return True, "連線成功（HTTP 200，可存取 Groq 模型）"
            return False, f"HTTP {resp.status}"
    except urllib.error.HTTPError as e:
        return False, f"HTTP {e.code}：{e.reason}"
    except Exception as e:
        return False, f"連線異常：{e}"


def test_gemini_connection(api_key: str) -> tuple[bool, str]:
    """驗證 GEMINI_API_KEY 連通性。"""
    if not api_key:
        return False, "未提供 GEMINI_API_KEY"
    url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
    req = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status == 200:
                return True, "連線成功（HTTP 200，可存取 Gemini 模型）"
            return False, f"HTTP {resp.status}"
    except urllib.error.HTTPError as e:
        return False, f"HTTP {e.code}：{e.reason}"
    except Exception as e:
        return False, f"連線異常：{e}"


def prompt_key(env_data: dict[str, str], key_name: str, label: str) -> str:
    """互動提示輸入金鑰，直接按 Enter 保留原值。"""
    current = env_data.get(key_name) or os.environ.get(key_name, "")
    print(f"\n[{label}] 目前狀態：{mask_secret(current)}")
    entered = getpass.getpass(f"請輸入新的 {key_name}（輸入時隱藏，直接按 Enter 保留現值）：").strip()
    if entered:
        return entered
    return current


def main() -> None:
    print("=== JLaw 雙引擎轉錄與校正環境設定（Groq + Gemini）===")
    print(f"設定檔路徑：{ENV_PATH}")
    env_data = load_env_file(ENV_PATH)

    groq_key = prompt_key(env_data, "GROQ_API_KEY", "Groq Whisper 時間軸引擎")
    gemini_key = prompt_key(env_data, "GEMINI_API_KEY", "Gemini 粵英校正與筆記重構引擎")

    if groq_key:
        env_data["GROQ_API_KEY"] = groq_key
    if gemini_key:
        env_data["GEMINI_API_KEY"] = gemini_key

    save_env_file(ENV_PATH, env_data)
    print(f"\n已安全儲存設定至 {ENV_PATH}。")

    print("\n--- 開始連通性驗證 ---")
    ok_g, msg_g = test_groq_connection(env_data.get("GROQ_API_KEY", ""))
    print(f"1. Groq API   : {'✅' if ok_g else '❌'} {msg_g}")

    ok_gem, msg_gem = test_gemini_connection(env_data.get("GEMINI_API_KEY", ""))
    print(f"2. Gemini API : {'✅' if ok_gem else '❌'} {msg_gem}")


if __name__ == "__main__":
    main()
