"""JLaw 全套正課批次轉錄與雙檔重構管線（支援優先模組排序、斷點續傳、Python 保護 Frontmatter 與 429 優雅停止）。"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from jlaw_transcribe_one import CACHE_DIR, extract_mp3, call_groq_whisper, load_env  # noqa: E402
from jlaw_refactor_one import atomic_write, call_gemini, fmt_ts  # noqa: E402

VAULT_DIR = Path(r"C:\Trading Vault")
JLAW_DIR = VAULT_DIR / "JLaw"
ZK_DIR = JLAW_DIR / "JLaw_正課"
VMAP_PATH = VAULT_DIR / "System" / "jlaw_video_map.json"
CHECKPOINT_PATH = CACHE_DIR / "jlaw_batch_checkpoint.json"

PRIORITY_FOLDERS = [
    "1_買入系統",
    "2_賣出系統",
    "3_持貨系統",
    "4_MRA系統",
    "5_沽空操作",
    "6_附錄資源",
]


def norm_title(s: str) -> str:
    return re.sub(r"[\s_\-（）()【】\[\]：:，,。.!?？]+", "", s).lower()


def extract_video_code(vname: str) -> str:
    """將影片檔名正規化為與筆記一致的課號（含 P / E / E2 / A-F 變體）。"""
    vname = vname.strip()
    is_pre = "課前預習" in vname
    is_ext = "課後延伸" in vname
    m = re.search(r"(\d+\.\d+[a-zA-Z]*)", vname)
    if not m:
        return ""
    base = m.group(1).lower()
    part_m = re.search(r"Part\s*([A-F])\b", vname, re.I)
    if part_m and base == "1.11":
        return f"1.11{part_m.group(1).lower()}"
    if is_pre:
        return f"{base}p"
    if is_ext:
        if "（下）" in vname or "(下)" in vname:
            return f"{base}e2"
        return f"{base}e"
    return base


def extract_note_code(nname: str) -> str:
    nname = nname.replace("（整理）", "").strip()
    m = re.match(r"^(\d+\.\d+[a-zA-Z0-9]*)", nname)
    return m.group(1).lower() if m else ""


def match_videos_to_notes() -> list[tuple[str, dict, Path]]:
    vmap: dict[str, dict] = json.loads(VMAP_PATH.read_text(encoding="utf-8"))
    notes = [
        p for p in ZK_DIR.rglob("*（整理）.md")
        if "詳錄" not in p.parts and "逐字稿" not in p.parts
    ]
    by_code: dict[str, list[Path]] = {}
    for n in notes:
        c = extract_note_code(n.stem)
        if c:
            by_code.setdefault(c, []).append(n)

    pairs: list[tuple[str, dict, Path]] = []
    unmatched: list[str] = []
    for vkey, vinfo in sorted(vmap.items()):
        vstem = Path(vkey).stem
        vcode = extract_video_code(vstem)
        cands = by_code.get(vcode, [])
        if len(cands) > 1:
            vt = norm_title(vstem)
            exact = [c for c in cands if norm_title(c.stem.replace("（整理）", "")) == vt]
            if exact:
                cands = exact
        if len(cands) == 1:
            pairs.append((vkey, vinfo, cands[0]))
        else:
            unmatched.append(f"{vkey} (code={vcode}, cands={len(cands)})")

    if unmatched:
        raise RuntimeError(f"Unmatched videos ({len(unmatched)}):\n" + "\n".join(unmatched))

    def sort_key(item: tuple[str, dict, Path]) -> tuple[int, str]:
        rel = item[2].relative_to(ZK_DIR)
        top = rel.parts[0] if rel.parts else ""
        prio = PRIORITY_FOLDERS.index(top) if top in PRIORITY_FOLDERS else 99
        return (prio, str(rel))

    pairs.sort(key=sort_key)
    return pairs


def split_frontmatter(md_text: str) -> tuple[str, str]:
    m = re.match(r"^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$", md_text)
    if not m:
        return "", md_text
    return m.group(1), m.group(2)


def inject_video_frontmatter(fm_raw: str, local_video: str, drive_id: str) -> str:
    """保留原有 YAML 所有欄位，僅安全更新/注入 local_video 與 drive_id。"""
    lines = fm_raw.splitlines()
    out: list[str] = []
    has_local = False
    has_drive = False
    for line in lines:
        if re.match(r"^local_video\s*:", line):
            out.append(f'local_video: "{local_video}"')
            has_local = True
        elif re.match(r"^drive_id\s*:", line):
            out.append(f"drive_id: {drive_id}")
            has_drive = True
        else:
            out.append(line)
            if re.match(r"^source\s*:", line):
                if not has_local and not any(re.match(r"^local_video\s*:", l) for l in lines):
                    out.append(f'local_video: "{local_video}"')
                    has_local = True
                if not has_drive and not any(re.match(r"^drive_id\s*:", l) for l in lines):
                    out.append(f"drive_id: {drive_id}")
                    has_drive = True
    if not has_local:
        out.append(f'local_video: "{local_video}"')
    if not has_drive:
        out.append(f"drive_id: {drive_id}")
    return "---\n" + "\n".join(out) + "\n---\n"


def get_moc_name(note_path: Path) -> str:
    rel = note_path.relative_to(ZK_DIR)
    top = rel.parts[0] if rel.parts else ""
    if top and top[0].isdigit():
        return f"MOC_JL-ZK-{top[0]}"
    return "MOC_JL-ZK"


def build_prompt(orig_body: str, timeline_text: str, note_stem: str) -> str:
    return f"""你是專業的繁體中文交易知識庫編輯，專精 JLaw（股票趨勢交易 / VCP / 突破 / 賣出與倉位管理）體系，並熟悉粵語轉繁體書面語與美股術語校正。

請根據「原始整理筆記」與「Groq Whisper 粵英時間軸逐字稿」，產出嚴格有效的 JSON 物件（不要 markdown code fence，不要輸出 YAML frontmatter），包含三個字串欄位：
1. "organized_body": 重構後的精華整理內文（不含頂部 `---` frontmatter，也不含頂部雙向連結列），必須嚴格遵守「掃讀作戰卡」高易讀性規範（**禁止產生 `mermaid` 流程圖**）：
   - `## 🎯 實戰定位`：標題下方空一行再列 4 行 2 字固定短標籤（`**環節**`、`**目的**`、`**啟動**`、`**略過**`），每行 `≤ 25` 字，只負責「3 秒判斷該不該用這張牌」，禁止寫長散文、禁止複述下方速查表具體數字。
   - `## 🧭 盤中決策唯一流程`：標題下方空一行，放 `> [!IMPORTANT] **口訣：...**`，底下用 **3~5 步精簡有序清單**（`1. **步驟**：條件 → 動作 [MM:SS]`，每步 `≤ 30` 字，關鍵指標以 `` `行內標籤` `` 高亮，**每步句尾必附對應時間戳 `[MM:SS]`**，**禁止使用 `mermaid`**）。
   - `## 📊 核心參數與檢查速查表`：Markdown 表格，每格限精簡短語（`≤ 15` 字），最後一欄固定為 `秒跳`（只放純 `[MM:SS]`，絕不併入前欄、不寫超連結 URL）。
   - `## ⛔ 盤中生死紅線（✅ 必做 vs ❌ 禁做）`：四欄表格（`| ✅ 盤中必做 | 秒跳 | ❌ 盤中禁做 | 秒跳 |`），`✅` 與 `❌` 僅留表頭，內容列禁重複放 `✅/❌` 圖示；每格精簡短語（`≤ 18` 字），時間戳 `[MM:SS]` 獨立放入各自對應的 `秒跳` 欄確保垂直對齊。
   - `## 🧠 20 秒盤中盲測快問`：2-3 題預設摺疊 `> [!success]- ❓ 盲測 N：...`，答案分 `- **結論**：` 與 `- **原因**：` 兩行，結尾附 `[MM:SS]`。
   - `## 🏋️ 本課 15 分鐘練功任務`：3 條分層任務，主行放 `- [ ] **項目**：`[MM:SS]``，下一行縮排子條列（`\t- 任務描述`）放具體動作，避免折行對不齊。
   - `## 🎬 影片章節跳轉索引`：三欄表格固定順序為 `| 段號 | 章節核心主題 | 時間戳 |`（時間戳放最後一欄置中 ` :---: `，用純 `[MM:SS]`）。
   - `# 📖 原話分鏡詳解`：必須與上方章節表 **1:1 同號同名**（`### 1️⃣ 主題`，禁止重複加 `####` 副標、標題不放時間戳且標題下空一行）；底下用 2~4 條短標籤條列（每條 `≤ 28` 字，**時間戳統一放句尾 `[MM:SS]`**），原話引用框一律改為預設收合 `> [!info]- 🎙️ JLaw 原話（點擊展開）`（句尾附 `[MM:SS]`）。
   - 所有時間戳必須對齊下方 Groq 時間軸，寫成 `[MM:SS]` 或 `` `[MM:SS]` ``（不要自己生造超連結 URL）。
2. "detail_body": 無損敘事存檔版內文（不含 YAML frontmatter，也不含頂部返回連結）：
   - 保留完整教學敘事、舉例邏輯與實戰推演，每個段落開頭附 `[MM:SS]` 時間錨點，校正粵語同音錯字（如港式粵語口語轉清楚繁體中文，保留英文專有名詞）。
3. "corrected_transcript_body": 完整校正版逐字稿（不含 YAML frontmatter）：
   - 保留 `[MM:SS]` 時間軸分段，修正 Groq ASR 的粵語同音錯字與英文術語（如 VCP、Pivot、RVOL、Minervini、50MA/200MA、EPS、RS 等），不漏段。

課堂名稱：{note_stem}

=== 原始整理筆記內文 ===
{orig_body[:16000]}

=== Groq Whisper 實際時間軸逐字稿 ===
{timeline_text[:32000]}
"""


def process_one(
    vkey: str,
    vinfo: dict,
    note_path: Path,
    groq_key: str,
    gemini_key: str,
    force: bool = False,
) -> str:
    stem = note_path.stem.replace("（整理）", "")
    detail_path = note_path.parent / "詳錄" / f"{stem}（詳錄）.md"
    transcript_path = note_path.parent / "逐字稿" / f"{stem}（逐字稿）.md"

    orig_text = note_path.read_text(encoding="utf-8")
    fm_raw, orig_body = split_frontmatter(orig_text)
    if not force and detail_path.exists() and "drive_id:" in fm_raw:
        return "SKIPPED"

    safe_name = re.sub(r'[\\/:*?"<>|\s]+', "_", stem)
    mp3_path = CACHE_DIR / f"{safe_name}.mp3"
    groq_json_path = CACHE_DIR / f"{safe_name}.groq.json"

    # 1) 抽取 MP3 & Groq Whisper（斷點續傳）
    if not groq_json_path.exists():
        mp4_path = Path(vinfo["local_path"])
        extract_mp3(mp4_path, mp3_path)
        groq_data = call_groq_whisper(mp3_path, groq_key)
        groq_json_path.parent.mkdir(parents=True, exist_ok=True)
        groq_json_path.write_text(json.dumps(groq_data, ensure_ascii=False, indent=2), encoding="utf-8")
    else:
        groq_data = json.loads(groq_json_path.read_text(encoding="utf-8"))

    segs = groq_data.get("segments", [])
    timeline_text = "\n".join(
        f"[{fmt_ts(s['start'])}] {s['text'].strip()}"
        for s in segs
        if s.get("text", "").strip()
    )

    # 2) Gemini 校正與三檔重構
    prompt = build_prompt(orig_body, timeline_text, stem)
    raw_resp = call_gemini(prompt, gemini_key).strip()
    if raw_resp.startswith("```"):
        raw_resp = re.sub(r"^```(?:json)?\s*", "", raw_resp)
        raw_resp = re.sub(r"\s*```$", "", raw_resp)
    try:
        res = json.loads(raw_resp, strict=False)
    except json.JSONDecodeError:
        fixed = re.sub(r'\\(?!["\\/bfnrtu])', r"\\\\", raw_resp)
        res = json.loads(fixed, strict=False)
    if isinstance(res, list) and res and isinstance(res[0], dict):
        res = res[0]

    local_video = str(vinfo["local_path"]).replace("\\", "/")
    drive_id = vinfo["drive_id"]
    file_uri = "file:///" + urllib.parse.quote(local_video, safe=":/")
    drive_url = f"https://drive.google.com/file/d/{drive_id}/view"
    moc_name = get_moc_name(note_path)

    nav_bar = (
        f"> [!quote]- 🎬 雙向秒播 · 詳錄 · 返回目錄\n"
        f"> 🎬 **雙向秒播**：[💻 本機秒播 (G:\\)]({file_uri}) · "
        f"[☁️ 雲端備份 (GDrive)]({drive_url})  \n"
        f"> 📂 **敘事原話存檔**：[[{stem}（詳錄）|打開完整詳錄]]  \n"
        f"> 🧭 **返回**：[[{moc_name}]]\n\n"
    )
    new_fm = inject_video_frontmatter(fm_raw, local_video, drive_id)
    organized_full = new_fm + "\n" + nav_bar + res["organized_body"].strip() + "\n"

    detail_fm = (
        f"---\n"
        f"title: {stem}（詳錄）\n"
        f"course: JLaw_正課\n"
        f"status: detail-archive\n"
        f"---\n\n"
        f"> 🔙 返回核心作戰卡：[[{stem}（整理）|← 回到精華整理]] ｜ [☁️ 雲端備份 (GDrive)]({drive_url})\n\n"
    )
    detail_full = detail_fm + res["detail_body"].strip() + "\n"

    transcript_fm = (
        f"---\n"
        f"title: {stem}（逐字稿）\n"
        f"course: JLaw_正課\n"
        f"status: transcript\n"
        f"tags:\n  - 逐字稿\n  - JLaw\n---\n\n"
        f"> 🔙 返回整理筆記：[[{stem}（整理）]]\n\n"
    )
    transcript_full = transcript_fm + res["corrected_transcript_body"].strip() + "\n"

    atomic_write(note_path, organized_full)
    atomic_write(detail_path, detail_full)
    atomic_write(transcript_path, transcript_full)
    return "DONE"


import urllib.parse  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--limit", type=int, default=0)
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    pairs = match_videos_to_notes()
    print(f"Matched {len(pairs)} videos 1:1 with JLaw_正課 notes.")
    if args.dry_run:
        for idx, (vk, _vi, np) in enumerate(pairs, 1):
            print(f"  [{idx:02d}] {np.relative_to(ZK_DIR)}  <--  {vk}")
        return 0

    env = load_env()
    groq_key = env.get("GROQ_API_KEY") or os.environ.get("GROQ_API_KEY", "")
    gemini_key = env.get("GEMINI_API_KEY") or os.environ.get("GEMINI_API_KEY", "")
    if not groq_key or not gemini_key:
        print("ERROR: GROQ_API_KEY or GEMINI_API_KEY missing in System/.env")
        return 1

    done_cnt = 0
    skip_cnt = 0
    for idx, (vkey, vinfo, note_path) in enumerate(pairs, 1):
        if args.limit and done_cnt >= args.limit:
            print(f"Reached --limit {args.limit}, stopping gracefully.")
            break
        rel = note_path.relative_to(ZK_DIR)
        print(f"\n[{idx}/{len(pairs)}] Processing: {rel}")
        try:
            status = process_one(vkey, vinfo, note_path, groq_key, gemini_key, force=args.force)
            if status == "SKIPPED":
                skip_cnt += 1
                print("  -> SKIPPED (already refactored)")
            else:
                done_cnt += 1
                print("  -> DONE")
                time.sleep(2)
        except Exception as e:
            msg = str(e)
            print(f"  -> ERROR: {msg}")
            if "HTTP 429" in msg or "rate_limit" in msg.lower():
                print("Groq/API 429 rate limit reached. Stopping gracefully for checkpoint resume.")
                break
            # 非 429 單篇錯誤記錄後繼續下一篇
            continue

    print(f"\nBatch summary: done={done_cnt}, skipped={skip_cnt}, total={len(pairs)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
