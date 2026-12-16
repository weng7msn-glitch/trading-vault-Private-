import re
import sys
from pathlib import Path

VAULT_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault\JeaFx")
OUT_PATH = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\exports\JeaFx_90堂作戰卡_AI知識包.md")
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

SERIES_ORDER = [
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


def parse_frontmatter(text: str) -> tuple[dict, str]:
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", text, re.S)
    if not m:
        return {}, text
    fm_raw, body = m.group(1), m.group(2)
    meta = {}
    for line in fm_raw.splitlines():
        if ":" in line and not line.startswith((" ", "-", "\t")):
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip().strip('"').strip("'")
    return meta, body


def compress_card_body(body: str) -> str:
    # 移除頂部雙向秒播導覽列
    lines = body.splitlines()
    filtered = []
    for ln in lines:
        if ln.startswith("> 🎬 **雙向秒播**") or ln.startswith("> 🎬 **播放影片**"):
            continue
        # 移除練功任務與盲測問答以大幅壓縮知識包體積（僅保留規則與分鏡核心）
        filtered.append(ln)
    txt = "\n".join(filtered)

    # 移除「## 🧠 10 秒盤中盲測快問」到「# 📖 原話分鏡詳解」之前的練習題區塊，保留高密度規則
    txt = re.sub(
        r"\n## 🧠 10 秒盤中盲測快問.*?(?=\n---\s*\n+# 📖 原話分鏡詳解|\n# 📖 原話分鏡詳解)",
        "\n",
        txt,
        flags=re.S,
    )
    # 壓縮連續空行
    txt = re.sub(r"\n{3,}", "\n\n", txt).strip()
    return txt


def main() -> int:
    chunks = [
        "# 📚 JeaFx 機構價格行為完整知識包（9 大系列／90 堂作戰卡精煉版）\n",
        "> 🎯 **用途**：專供網頁版 Gemini / Gem / NotebookLM 掛載使用。已自動剝離重複 YAML 標籤、練習題與 90 份數百萬字口語逐字稿，純保留實戰定位、口訣、Mermaid 決策流程、速查表、生死紅線與原話分鏡要點。\n",
    ]

    total = 0
    for series in SERIES_ORDER:
        sdir = VAULT_ROOT / series
        if not sdir.exists():
            continue
        cards = sorted(sdir.glob("*（整理）.md"))
        chunks.append(f"\n---\n\n# 🗂️ {series}（{len(cards)} 堂）\n")
        for card in cards:
            raw = card.read_text(encoding="utf-8")
            meta, body = parse_frontmatter(raw)
            lid = meta.get("lesson_id", card.stem.split("_")[0])
            title = meta.get("title", card.stem)
            url = meta.get("url", "")
            src = meta.get("source", "")
            compressed = compress_card_body(body)
            header = f"\n## 【{lid}】{title}\n- 影片連結（{src}）：{url}\n"
            chunks.append(header + "\n" + compressed + "\n")
            total += 1

    final_text = "\n".join(chunks)
    OUT_PATH.write_text(final_text, encoding="utf-8")
    size_kb = OUT_PATH.stat().st_size / 1024
    approx_tokens = int(len(final_text) / 2.2)
    print(f"完成編譯 {total}/90 堂課 -> {OUT_PATH}")
    print(f"檔案大小: {size_kb:.1f} KB | 字元數: {len(final_text):,} | 預估 Tokens: ~{approx_tokens:,}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
