# Trading Vault

網課筆記知識庫：將投資理財網課逐字稿整理成結構化 Obsidian 筆記（正體中文）。

---
---

## 整理 INBOX 流程

_Inbox 為臨時入稿區，處理完的檔案請移走。

| 觸發指令              | 說明                               |
| ----------------- | -------------------------------- |
| `整理 INBOX GEMINI` | Gemini 網頁產出 → clean → 抽查 → 入庫    |
| `整理 INBOX NBLM`   | NotebookLM 產出 → clean → 抽查 → 入庫  |
| `整理 INBOX 逐字稿`    | 原始  逐字稿 → 僅加 frontmatter（內容一字不動） |

**原則**：
- 逐字稿：僅加屬性（frontmatter），內容一字不動（隱私零暴露），放置 [ (與整理版同層逐字稿/ ，並標示（逐字稿）] 。
- 無逐字稿 ⇒ 不作品質抽查（避免不必要的 LLM 讀取）。

---
---
## 目錄導覽

```
_inbox\          字幕檔暫存區（放檔後說「整理 inbox」或「整理 INBOX GEMINI」）
System\README.md 操作備忘（雙方案、觸發詞、入庫規則）← 主要文件
System\_Index\   儀表板（課程總覽、術語庫、交接狀態）
System\skills\   提示詞文件（note-prompt.md）
System\scripts\  工具腳本（抓字幕、清洗、清理、manifest）
<講者>\<課程>\   整理後筆記＋逐字稿\
```


---
--- 

## 雙方案速選

| 情境 | 方案 | 觸發詞 |
|------|------|--------|
| 批次 5+ 支／追求零差異品質 | 方案 2：SKILL 自動化 | 「整理這堂課」「整理 inbox」 |
| 有 NotebookLM 輸出／省 token／單支 | 方案 1.5：NotebookLM 輔助 | 「整理 INBOX NBLM」等 |
| 有 Gemini 輸出／省 token／單支 | 方案 2.5：Gemini 輔助 | 「整理 INBOX GEMINI」等 |

詳細流程、全部觸發詞與入庫規則見 `System\README.md`；進度狀態見 `System\_Index\交接狀態.md`。


