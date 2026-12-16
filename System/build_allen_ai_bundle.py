#!/usr/bin/env python3
"""
《交易倫》終極全集 AI 知識包自動編譯腳本（Single Source of Truth）
從 交易倫_五大分卷/ (01~09) 自動清洗雜質並合併為單一高密度 Markdown，
專供 NotebookLM（通勤音頻播客）、ChatGPT、Gemini、Claude 等外部 AI 單檔上傳問答使用。
"""

import datetime
import os
import re
import sys

VAULT = r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault"
VOL5_DIR = os.path.join(VAULT, "Allen", "交易倫_五大分卷")
OUT_PATH = os.path.join(VAULT, "System", "exports", "交易倫_終極全集_AI知識包.md")

ORDERED_FILES = [
    ("總綱｜頂級交易員養成 SOP（完整成長路徑與階段晉級門檻）", os.path.join(VAULT, "01_我的交易憲法與SOP", "3_頂級交易員養成SOP.md")),
    ("卷一｜工具篇（裸 K、趨勢線、支撐阻力、供需、三大趨勢理論）", "01_交易倫_工具篇.md"),
    ("卷二｜v1.0 核心思維與基礎趨勢", "02_交易倫_1.0基礎班.md"),
    ("卷三｜v5.0 動能回流實戰班", "03_交易倫_5.0實戰班.md"),
    ("卷三附錄｜v5.0 頂級質量組合拳 SOP", "03_5.0頂級質量組合拳 SOP.md"),
    ("卷四｜v6.0 聰明錢技術分析高階班", "04_交易倫_6.0高階班.md"),
    ("卷五｜v7.0 流動性系統班", "05_交易倫_7.0流動性班.md"),
    ("卷六｜交易清單（29 集系統化執行核對）", "06_交易倫_交易清單.md"),
    ("卷七｜終極實戰操作攻略（1.0～8.0 ＋ 0721 最新撤單新規）", "07_交易倫_終極實戰操作攻略.md"),
    ("卷八｜交易心理學精華（v4.0 防自我搞砸）", "08_交易倫_交易心理學(v4.0精華).md"),
    ("卷九｜實戰排雷 FAQ（12 集學員 QNA ＋ 2026 直播精華）", "09_交易倫_實戰排雷FAQ(學員QNA與直播精華).md"),
]

# 清除早期 AI 對話結尾引導句、Dataview 程式碼區塊、HTML 錨點
AI_CHATTER_RE = re.compile(r"(?m)^(?:💡|🕯️|📌|👉|🔥|✨)?\s*想(?:接續)?了解《.+?\n?")
DATAVIEW_RE = re.compile(r"```dataview(?:js)?\n.*?```\n?", re.S)
ANCHOR_RE = re.compile(r'(?:<a\s+id="section-\d+"\s*>\s*</a>|<!--\s*version-override-callout\s*-->)\s*')
WIKI_ALIAS_RE = re.compile(r"\[\[[^\]\|]+\|([^\]]+)\]\]")
WIKI_PLAIN_RE = re.compile(r"\[\[([^\]]+)\]\]")


def strip_yaml(txt: str) -> str:
    txt = txt.replace("\r\n", "\n")
    if txt.startswith("---\n"):
        end = txt.find("\n---\n", 4)
        if end != -1:
            return txt[end + 5 :]
    return txt


def clean_for_ai(txt: str) -> str:
    b = strip_yaml(txt)
    b = DATAVIEW_RE.sub("", b)
    b = ANCHOR_RE.sub("", b)
    b = AI_CHATTER_RE.sub("", b)
    # 轉換內部 Wikilinks 為外部 AI 可讀文字
    b = WIKI_ALIAS_RE.sub(r"\1", b)
    b = WIKI_PLAIN_RE.sub(r"《\1》", b)
    # 合併重複橫線與多餘空行
    b = re.sub(r"(?m)(?:^---\s*\n){2,}", "---\n", b)
    b = re.sub(r"\n{3,}", "\n\n", b)
    return b.strip()


def main() -> int:
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    today = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")

    sections = []
    toc_lines = []
    included = 0
    total_cjk = 0

    for label, fn in ORDERED_FILES:
        fp = fn if os.path.isabs(fn) else os.path.join(VOL5_DIR, fn)
        src_name = os.path.basename(fp)
        if not os.path.isfile(fp):
            print(f"[WARN] 找不到來源檔，略過: {fn}")
            continue
        raw = open(fp, "r", encoding="utf-8", errors="ignore").read()
        cleaned = clean_for_ai(raw)
        cjk = len(re.findall(r"[\u4e00-\u9fff]", cleaned))
        total_cjk += cjk
        included += 1
        toc_lines.append(f"- **{label}**（約 {cjk:,} 字｜來源：`{src_name}`）")
        sections.append(f"# {label}\n\n{cleaned}")

    header = (
        "# 《交易倫》終極全集 AI 知識包（自動編譯最新版）\n\n"
        f"> **編譯時間**：{today}  \n"
        f"> **單一真相源**：自動彙整自 `交易倫_五大分卷/` 共 **{included} 份** 最新正本（總計約 **{total_cjk:,} 中文字**，已包含 `0721` 最新撤單新規、交易清單、交易心理學與實戰排雷 FAQ）。  \n"
        "> **用途**：專供上傳至 **NotebookLM**（製作通勤語音播客／問答）、ChatGPT、Gemini、Claude 等外部 AI 作為單一知識庫使用；請勿直接編輯本檔，所有規則更新請改回 `交易倫_五大分卷/` 後重跑 `System/build_allen_ai_bundle.py`。\n\n"
        "## 總目錄\n\n"
        + "\n".join(toc_lines)
        + "\n\n---\n\n"
    )

    full_doc = header + "\n\n---\n\n".join(sections) + "\n"
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(full_doc)

    sz_kb = os.path.getsize(OUT_PATH) / 1024
    yt_cnt = len(re.findall(r"https?://(?:youtu\.be/|www\.youtube\.com/)", full_doc))
    print(f"OK 編譯完成: {OUT_PATH}")
    print(f"納入卷數: {included}/10 份 | 總大小: {sz_kb:.1f} KB | 中文字數: {total_cjk:,} 字 | 保留 YouTube 時間戳: {yt_cnt} 條")
    print(f"0721 新規收錄驗證: {'0721' in full_doc and '1:1.2' in full_doc}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
