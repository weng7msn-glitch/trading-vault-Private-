"""以 Gemini 結合 Groq 時間軸 segments 重構單篇 JLaw 筆記為（整理 + 詳錄 + 校正逐字稿）。"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ENV_PATH = Path(r"C:\Trading Vault\System\.env")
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


def fmt_ts(seconds: float) -> str:
    sec = max(0, int(round(seconds)))
    m, s = divmod(sec, 60)
    h, m = divmod(m, 60)
    if h > 0:
        return f"{h:02d}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


import time

def call_gemini(prompt: str, api_key: str) -> str:
    models = ["gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-flash-latest", "gemini-3-flash-preview"]
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.2,
            "maxOutputTokens": 32768,
            "responseMimeType": "application/json",
        },
    }
    data_bytes = json.dumps(payload).encode("utf-8")
    last_err = None
    for model in models:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        req = urllib.request.Request(
            url,
            data=data_bytes,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            print(f"Trying model: {model} ...")
            with urllib.request.urlopen(req, timeout=180) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            cands = data.get("candidates", [])
            if cands:
                return cands[0]["content"]["parts"][0]["text"]
            last_err = RuntimeError(f"{model} empty candidates")
        except urllib.error.HTTPError as e:
            err_txt = e.read().decode("utf-8", errors="ignore")
            last_err = RuntimeError(f"{model} HTTP {e.code}: {err_txt}")
            if e.code in (429, 503, 500):
                time.sleep(2)
                continue
            raise last_err from e
    raise last_err or RuntimeError("All Gemini models failed")


def atomic_write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(content, encoding="utf-8")
    os.replace(tmp, path)


def main() -> int:
    note_path = Path(r"C:\Trading Vault\JLaw\JLaw_正課\1_買入系統\【第二部分】突破進場策略\1.4a_波幅收窄突破形態 (VCP)（整理）.md")
    detail_path = note_path.parent / "詳錄" / "1.4a_波幅收窄突破形態 (VCP)（詳錄）.md"
    transcript_path = note_path.parent / "逐字稿" / "1.4a_波幅收窄突破形態 (VCP)（逐字稿）.md"
    groq_json_path = CACHE_DIR / "1.4a_波幅收窄突破形態_(VCP).groq.json"

    env = load_env()
    gemini_key = env.get("GEMINI_API_KEY") or os.environ.get("GEMINI_API_KEY", "")
    if not gemini_key:
        print("ERROR: GEMINI_API_KEY missing")
        return 1

    groq_data = json.loads(groq_json_path.read_text(encoding="utf-8"))
    segs = groq_data.get("segments", [])
    timeline_text = "\n".join(f"[{fmt_ts(s['start'])}] {s['text'].strip()}" for s in segs if s.get("text", "").strip())

    orig_note = note_path.read_text(encoding="utf-8")
    vmap = json.loads(Path(r"C:\Trading Vault\System\jlaw_video_map.json").read_text(encoding="utf-8"))
    vinfo = vmap["Day 3-買入系統-【第二部分】突破進場策略/1.4a 波幅收窄突破形態 (VCP).mp4"]
    local_file_url = "file:///" + urllib.parse.quote(vinfo["local_path"].replace("\\", "/"), safe="/:")
    drive_url = vinfo["drive_url"]

    prompt = f"""你是高階港美股交易系統知識架構師。請根據以下兩份真實來源，將 JLaw 1.4a《波幅收窄突破形態 (VCP)》重構為繁體中文標準 Vault 雙檔架構，並同時產出校正後帶時間軸逐字稿。

【來源一：Groq Whisper 實測影片時間軸片段（影片總長 {fmt_ts(groq_data.get('duration', 0))}）】
{timeline_text}

【來源二：原有整理筆記（含案例細節、原本濃縮要點）】
{orig_note}

請嚴格輸出一個 JSON 物件，包含三個字串欄位：
1. "organized_md"：重構後的整理筆記 Markdown（**不含 YAML frontmatter**，frontmatter 由程式保留並自動拼接），結構必須嚴格包含：
   - 頂部導覽列：`> 🎬 **雙向秒播**：[💻 本機秒播 (G:\\\\)]({local_file_url}) · [☁️ 雲端備份 (GDrive)]({drive_url}) ｜ 📂 **敘事原話存檔**：[[1.4a_波幅收窄突破形態 (VCP)（詳錄）|打開完整詳錄]] ｜ 🧭 返回：[[MOC_JL-ZK-1]]`
   - `## 🎯 實戰定位`（3～5 條精煉實戰要點）
   - `## 🧭 盤中決策唯一流程`（含 `> [!IMPORTANT]` 一句口訣 + `mermaid` `flowchart TD` 流程圖，節點標籤含特殊字元務必加雙引號）
   - `## 📊 VCP 條件、缺陷與量價特徵速查表`（Markdown 表格，最後一欄為 `秒跳`，填入純 `[MM:SS]` 時間戳，例如 `[05:12]`，**絕不寫成 `file:///` 連結**）
   - `## ⛔ 盤中生死紅線（✅ 必做 vs ❌ 禁做）`（雙欄表格）
   - `## 🧠 20 秒盤中盲測快問`（3～4 題 `> [!success]- ❓ ...` 預設摺疊問答，答案結尾附純 `[MM:SS]`）
   - `## 🏋️ 本課 15 分鐘練功任務`（3 條 `- [ ]` 實戰任務）
   - `## 🎬 影片章節跳轉索引`（精簡 6～8 段總表：段號｜純 `[MM:SS]`｜章節核心主題）
   - `# 📖 原話分鏡詳解`（按時間軸分為 5～7 個 `### 1️⃣ ... [MM:SS]`，底下搭配 `#### 【小節標題】 [MM:SS]`、精煉敘事要點與 `> [!info] **JLaw 原話**` 金句；所有時間戳一律只寫純 `[MM:SS]`）

2. "detail_md"：完整無損敘事存檔版（**不含 YAML frontmatter**），頂部必含：
   `> 🧭 **返回作戰卡**：[[1.4a_波幅收窄突破形態 (VCP)（整理）]] ｜ *本檔僅保留「完整無損敘事視圖」（零重複、供精準段落回溯與 AI 查庫）*`
   接著完整保留原筆記所有故事背景、SQ / 李寧 / 銀河娛樂 / 舜宇光學等案例細節與時間軸段落（每個段落附真實校正後的 `[MM:SS]`）。

3. "transcript_md"：將來源一的 136 個 Groq 片段修正粵語錯字與交易專有名詞（如 VCP、Pivot Point、Mark Minervini、RVOL、SQ、李寧、銀河娛樂、舜宇光學等），保留每段 `[MM:SS]` 時間戳的完整乾淨繁體中文逐字稿（不含 YAML frontmatter）。

注意：所有時間戳 `[MM:SS]` 必須真實對應來源一的時間軸（不可捏造超過影片總長 {fmt_ts(groq_data.get('duration', 0))} 的時間）。
"""

    print("Calling Gemini to refactor 1.4a...")
    raw_json = call_gemini(prompt, gemini_key)
    result = json.loads(raw_json)

    # 重建整理版 YAML frontmatter
    org_fm = f"""---
lesson_id: JL-ZK-1.4a
course_id: JL-ZK
course: JLaw_正課
lecturer: JLaw
title: 1.4a_波幅收窄突破形態 (VCP)（整理）
source: Local (G:) + Google Drive
local_video: "{vinfo['local_path'].replace(chr(92), '/')}"
drive_id: {vinfo['drive_id']}
url: https://jlawstradingacademy.mykajabi.com/products/j-law-1/categories/2147805650/posts/2149576302
status: organized
tags:
  - JLaw
  - 正課
  - 買入系統
  - VCP
  - 突破進場
---

"""
    detail_fm = f"""---
lesson_id: JL-ZK-1.4a-DETAIL
course_id: JL-ZK
course: JLaw_正課
lecturer: JLaw
title: 1.4a_波幅收窄突破形態 (VCP)（詳錄）
source: Local (G:) + Google Drive
local_video: "{vinfo['local_path'].replace(chr(92), '/')}"
drive_id: {vinfo['drive_id']}
status: detail-archive
tags:
  - JLaw
  - 詳錄
  - VCP
---

"""
    tr_fm = f"""---
lesson_id: JL-ZK-1.4a-TRANSCRIPT
course: JLaw_正課
lecturer: JLaw
title: 1.4a_波幅收窄突破形態 (VCP)（逐字稿）
source: Groq whisper-large-v3-turbo + Gemini 校正
local_video: "{vinfo['local_path'].replace(chr(92), '/')}"
drive_id: {vinfo['drive_id']}
status: transcript
---

"""

    atomic_write(note_path, org_fm + result["organized_md"].strip() + "\n")
    atomic_write(detail_path, detail_fm + result["detail_md"].strip() + "\n")
    atomic_write(transcript_path, tr_fm + result["transcript_md"].strip() + "\n")

    print(f"Updated organized: {note_path} ({len(result['organized_md'])} chars)")
    print(f"Created detail:    {detail_path} ({len(result['detail_md'])} chars)")
    print(f"Updated transcript:{transcript_path} ({len(result['transcript_md'])} chars)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
