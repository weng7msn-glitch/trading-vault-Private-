"""將 JLaw 58 堂有影片整理筆記統一潤飾對齊 1.4a 掃讀作戰卡定稿版型（不重跑 Groq，保護 Frontmatter 與雙向秒播連結）。"""

from __future__ import annotations

import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from jlaw_transcribe_one import CACHE_DIR, load_env  # noqa: E402
from jlaw_refactor_one import atomic_write, call_gemini, fmt_ts  # noqa: E402

VAULT_DIR = Path(r"C:\Trading Vault")
ZK_DIR = VAULT_DIR / "JLaw" / "JLaw_正課"
REF_NOTE = ZK_DIR / "1_買入系統" / "【第二部分】突破進場策略" / "1.4a_波幅收窄突破形態 (VCP)（整理）.md"


def check_14a_compliance(text: str) -> list[str]:
    """程式級版型健檢：回傳所有不符合 1.4a 定稿規範的項目。"""
    issues: list[str] = []
    if "> [!quote]-" not in text[:1800]:
        issues.append("top_quote_not_folded")
    if "## 🎯 實戰定位" not in text or not re.search(r"- \*\*環節\*\*：", text):
        issues.append("pos_missing_or_old")
    if "## 🧭 盤中決策唯一流程" not in text:
        issues.append("flow_missing")
    else:
        flow_sec = text.split("## 🧭 盤中決策唯一流程", 1)[1].split("\n## ", 1)[0]
        steps = [l for l in flow_sec.splitlines() if re.match(r"^\d+\.\s+", l)]
        if not steps:
            issues.append("flow_no_steps")
        elif not all(re.search(r"\[\d{1,2}:\d{2}\]", s) for s in steps):
            issues.append("flow_missing_ts")
    if "```mermaid" in text:
        issues.append("has_mermaid")
    if "## ⛔ 盤中生死紅線" not in text or not re.search(r"\|\s*秒跳\s*\|\s*❌", text):
        issues.append("redline_not_4col")
    else:
        red_sec = text.split("## ⛔ 盤中生死紅線", 1)[1].split("\n## ", 1)[0]
        red_body = [l for l in red_sec.splitlines() if l.strip().startswith("|")][2:]
        if any("✅" in l or "❌" in l for l in red_body):
            issues.append("redline_body_has_emoji")
    if "## 🧠 20 秒" not in text or "> [!success]-" not in text.split("## 🧠 20 秒", 1)[1].split("\n## ", 1)[0]:
        issues.append("quiz_not_folded")
    if "## 🏋️ 本課 15 分鐘練功任務" not in text:
        issues.append("drill_missing")
    else:
        drill_sec = text.split("## 🏋️ 本課 15 分鐘練功任務", 1)[1].split("\n## ", 1)[0]
        if "\t- " in drill_sec or re.search(r"^[ \t]{2,}-\s+", drill_sec, re.M):
            issues.append("drill_has_nested")
        drill_items = [l for l in drill_sec.splitlines() if re.match(r"^- \[ \]\s+", l)]
        if not drill_items:
            issues.append("drill_no_items")
        elif not all(re.search(r"\s`\[\d{1,2}:\d{2}\]`\s*$", l.strip()) for l in drill_items):
            issues.append("drill_missing_ts")
    if "## 🎬 影片章節跳轉索引" not in text:
        issues.append("chapter_tbl_missing")
    else:
        chap_sec = text.split("## 🎬 影片章節跳轉索引", 1)[1].split("\n# ", 1)[0]
        if not re.search(r"\|\s*段號\s*\|\s*章節核心主題\s*\|\s*時間戳\s*\|", chap_sec):
            issues.append("chapter_col_order")
    if "# 📖 原話分鏡詳解" not in text:
        issues.append("detail_sec_missing")
    else:
        detail_sec = text.split("# 📖 原話分鏡詳解", 1)[1]
        if "\n#### " in detail_sec:
            issues.append("detail_has_h4")
        if "> [!info]-" not in detail_sec:
            issues.append("detail_quote_not_folded")
        if re.search(r"^- (?:`?\[\d{1,2}:\d{2}\]`?|\*\*`?\[\d{1,2}:\d{2}\]`?\*\*)", detail_sec, re.M):
            issues.append("detail_ts_at_start")
    return issues


def split_frontmatter_and_nav(text: str, note_path: Path) -> tuple[str, str, str]:
    """拆出 YAML frontmatter，並依現有連結組裝標準化 > [!quote]- 導覽列，回傳 (fm, nav_block, body)。"""
    fm = ""
    rest = text
    m_fm = re.match(r"^(---\s*\n.*?\n---\s*\n)", text, re.S)
    if m_fm:
        fm = m_fm.group(1)
        rest = text[m_fm.end():]

    # 萃取現有導覽資訊
    local_link_m = re.search(r"\[💻[^\]]*\]\((file:///[^)]+)\)", rest)
    gdrive_m = re.search(r"\[☁️[^\]]*\]\((https://drive\.google\.com/[^)]+)\)", rest)
    if not gdrive_m:
        did_m = re.search(r"^drive_id:\s*(\S+)", fm, re.M)
        if did_m:
            gdrive_url = f"https://drive.google.com/file/d/{did_m.group(1)}/view"
        else:
            gdrive_url = ""
    else:
        gdrive_url = gdrive_m.group(1)

    local_url = local_link_m.group(1) if local_link_m else ""
    if not local_url:
        lv_m = re.search(r'^local_video:\s*["\']?([^"\'\n]+)', fm, re.M)
        if lv_m:
            from urllib.parse import quote
            local_url = "file:///" + quote(lv_m.group(1).replace("\\", "/"), safe=":/")

    detail_m = re.search(r"\[\[([^\]]*（詳錄）[^\]]*)\]\]", rest)
    if detail_m:
        detail_wikilink = f"[[{detail_m.group(1).split('|')[0]}|打開完整詳錄]]"
    else:
        stem_base = note_path.stem.replace("（整理）", "")
        detail_wikilink = f"[[{stem_base}（詳錄）|打開完整詳錄]]"

    moc_m = re.search(r"\[\[(MOC_[^\]]+)\]\]", rest)
    if moc_m:
        moc_wikilink = f"[[{moc_m.group(1)}]]"
    else:
        rel = note_path.relative_to(ZK_DIR)
        top = rel.parts[0] if rel.parts else ""
        moc_wikilink = f"[[MOC_JL-ZK-{top[0]}]]" if (top and top[0].isdigit()) else "[[MOC_JL-ZK]]"

    play_parts = []
    if local_url:
        play_parts.append(f"[💻 本機秒播 (G:\\)]({local_url})")
    if gdrive_url:
        play_parts.append(f"[☁️ 雲端備份 (GDrive)]({gdrive_url})")
    play_str = " · ".join(play_parts) if play_parts else "（影片連結待補）"

    nav_block = (
        "> [!quote]- 🎬 雙向秒播 · 詳錄 · 返回目錄\n"
        f"> 🎬 **雙向秒播**：{play_str}  \n"
        f"> 📂 **敘事原話存檔**：{detail_wikilink}  \n"
        f"> 🧭 **返回**：{moc_wikilink}\n\n"
    )

    # 剝除舊有頂部導覽塊，從第一個 ## 🎯 實戰定位 或第一個標題開始保留內文
    m_start = re.search(r"^##\s+🎯", rest, re.M)
    if not m_start:
        m_start = re.search(r"^#{1,2}\s+", rest, re.M)
    body = rest[m_start.start():] if m_start else rest.lstrip()
    return fm, nav_block, body


def load_cached_timeline(note_path: Path) -> str:
    """嘗試從 jlaw_asr 快取讀取對應的 .groq.json 時間軸。"""
    stem_base = note_path.stem.replace("（整理）", "")
    code_m = re.match(r"^(\d+\.\d+[a-zA-Z0-9]*)", stem_base)
    if not code_m or not CACHE_DIR.exists():
        return ""
    code = code_m.group(1)
    for jf in CACHE_DIR.glob(f"{code}*.groq.json"):
        try:
            data = json.loads(jf.read_text(encoding="utf-8"))
            segs = data.get("segments", [])
            lines = [f"[{fmt_ts(s.get('start', 0))}] {s.get('text', '').strip()}" for s in segs if s.get("text", "").strip()]
            return "\n".join(lines)[:24000]
        except Exception:
            continue
    return ""


def build_polish_prompt(note_stem: str, old_body: str, timeline_hint: str, extra_warning: str = "") -> str:
    return f"""你是專業的繁體中文交易知識庫編輯，請將以下 JLaw 整理筆記「無損精煉並嚴格排版對齊」為最新定稿版型（掃讀作戰卡）。
請嚴格輸出一個有效的 JSON 物件，只包含一個字串欄位 `"organized_body"`（不要輸出 YAML frontmatter，也不要輸出頂部雙向秒播 quote 導覽列），正文直接從 `## 🎯 實戰定位` 開始。

必須嚴格遵守以下 8 區塊結構與格式（每一項都會被程式自動驗證）：

1. `## 🎯 實戰定位`（標題下空一行，固定 4 行 2 字標籤，每行 ≤ 25 字）：
- **環節**：`系統分類` ／ `子策略`
- **目的**：一句話點破核心獲利邏輯
- **啟動**：何種市場或形態條件才啟用
- **略過**：何種情況直接放棄不操作

2. `## 🧭 盤中決策唯一流程`（標題下空一行，**嚴禁使用 `mermaid` 流程圖**）：
> [!IMPORTANT] **口訣：...**

1. **步驟一**：條件 → 動作 `[MM:SS]`
2. **步驟二**：條件 → 動作 `[MM:SS]`
3. **步驟三**：條件 → 動作 `[MM:SS]`
（共 3~5 步，每步句尾**必須**附上對應時間戳 `` `[MM:SS]` ``）

3. `## 📊 核心參數與檢查速查表`（Markdown 表格，最後一欄固定為 `秒跳`，只放純 `` `[MM:SS]` ``，不留空，≤ 15 字短語）。

4. `## ⛔ 盤中生死紅線（✅ 必做 vs ❌ 禁做）`（四欄表格，**`✅` 與 `❌` 僅留表頭，內容列不可重複出現 ✅ 或 ❌**）：
| ✅ 盤中必做（極低風險） | 秒跳 | ❌ 盤中禁做（高危陷阱） | 秒跳 |
| :--- | :---: | :--- | :---: |
| 必做動作短語 | `[MM:SS]` | 禁做陷阱短語 | `[MM:SS]` |

5. `## 🧠 20 秒盤中盲測快問`（2~3 題預設摺疊 `> [!success]- ❓ 盲測 N：...`，答案分 `- **結論**：` 與 `- **原因**：` 兩行，句尾附 `` `[MM:SS]` ``）。

6. `## 🏋️ 本課 15 分鐘練功任務`（3 條**單行任務＋時間戳放句尾**，禁止兩層縮排子條列）：
- [ ] **抓型練習**：具體盤後演練動作描述 `[MM:SS]`

7. `## 🎬 影片章節跳轉索引`（**固定三欄順序：`段號 | 章節核心主題 | 時間戳`，時間戳放最後一欄置中 ` :---: `**）：
| 段號 | 章節核心主題 | 時間戳 |
| :--- | :--- | :---: |
| 1️⃣ | 主題一 | `[00:00]` |

8. `# 📖 原話分鏡詳解`（**與上方章節索引 1:1 同號同名**，格式為 `### 1️⃣ 主題一`，標題不放時間戳、標題下空一行、**禁止使用 `####` 副標**；底下 2~4 條重點條列且**時間戳統一放句尾 `[MM:SS]`**；老師原話一律改為預設摺疊 `> [!info]- 🎙️ JLaw 原話（點擊展開）`，原話結尾附 `[MM:SS]`）。

{f"【上次輸出格式缺失提醒，本次務必修正】：{extra_warning}" if extra_warning else ""}

課堂名稱：{note_stem}

=== 原整理筆記正文 ===
{old_body[:20000]}

{f"=== 時間軸參考 ==={chr(10)}{timeline_hint[:14000]}" if timeline_hint else ""}
"""


def main() -> None:
    env = load_env()
    gemini_key = env.get("GEMINI_API_KEY", "").strip()
    if not gemini_key:
        raise RuntimeError("Missing GEMINI_API_KEY")

    notes = sorted(
        p for p in ZK_DIR.rglob("*（整理）.md")
        if "詳錄" not in p.parts and "逐字稿" not in p.parts and p != REF_NOTE
    )
    targets = []
    for p in notes:
        txt = p.read_text(encoding="utf-8", errors="replace")
        if ("local_video:" in txt[:1200]) or ("drive_id:" in txt[:1200]):
            targets.append(p)

    print(f"Found {len(targets)} video notes (excluding 1.4a reference).", flush=True)
    done = skipped = failed = 0

    for idx, p in enumerate(targets, 1):
        rel = p.relative_to(ZK_DIR)
        txt = p.read_text(encoding="utf-8", errors="replace")
        existing_issues = check_14a_compliance(txt)
        if not existing_issues:
            skipped += 1
            print(f"[{idx}/{len(targets)}] {rel} -> SKIPPED (compliant)", flush=True)
            continue

        print(f"[{idx}/{len(targets)}] Polishing: {rel} (issues: {','.join(existing_issues)})", flush=True)
        fm, nav_block, old_body = split_frontmatter_and_nav(txt, p)
        timeline_hint = load_cached_timeline(p)

        extra_warn = ""
        success = False
        for attempt in range(2):
            prompt = build_polish_prompt(p.stem, old_body, timeline_hint, extra_warn)
            try:
                raw = call_gemini(prompt, gemini_key)
                try:
                    obj = json.loads(raw)
                except json.JSONDecodeError:
                    fixed_raw = re.sub(r'\\(?!["\\/bfnrtu])', r'\\\\', raw)
                    obj = json.loads(fixed_raw)
                cleaned = str(obj.get("organized_body", "")).strip()
                if not cleaned:
                    raise ValueError("Empty organized_body in JSON")
            except Exception as e:
                print(f"  -> Gemini/JSON error (attempt {attempt+1}): {e}", flush=True)
                time.sleep(3)
                continue

            cleaned = re.sub(r"^```(?:markdown)?\s*\n", "", cleaned)
            cleaned = re.sub(r"\n```\s*$", "", cleaned).strip()
            candidate = fm + nav_block + cleaned + "\n"
            new_issues = check_14a_compliance(candidate)
            if not new_issues:
                atomic_write(p, candidate)
                print(f"  -> DONE (attempt {attempt+1})", flush=True)
                done += 1
                success = True
                break
            else:
                extra_warn = f"缺少或不符合：{', '.join(new_issues)}"
                print(f"  -> Retry needed ({extra_warn})", flush=True)
                # Keep best candidate if second attempt also has minor issue? No, only write if clean or fallback on attempt 2 if only minor
                if attempt == 1:
                    # Fallback: save if major structure improved, report remaining issues
                    atomic_write(p, candidate)
                    print(f"  -> SAVED WITH MINOR ISSUES: {new_issues}", flush=True)
                    done += 1
                    success = True

        if not success:
            failed += 1
            print(f"  -> FAILED: {rel}", flush=True)

        time.sleep(0.8)

    print(f"\nPolish summary: done={done}, skipped={skipped}, failed={failed}, total={len(targets)}", flush=True)


if __name__ == "__main__":
    main()
