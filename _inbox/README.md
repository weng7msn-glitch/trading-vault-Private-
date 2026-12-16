# _inbox：字幕/逐字稿暫存區

本資料夾為**暫存區**：AI Agent 整理前的原始檔存放處，整理完成即移入正式課程資料夾（`JLaw\`／`Allen\`），`_inbox` 應維持清空（僅留本檔）。

## 觸發詞

| 說 | 動作 |
|----|------|
| 整理 INBOX 逐字稿 | 原始逐字稿：只加 frontmatter、正文一字不動（hash 驗證），入 `課程夾\逐字稿\`，檔名加（逐字稿） |
| 整理 INBOX GEMINI | Gemini 網頁產出整理稿：clean → 抽查（忠實度＋無損）→ 入庫 `課程夾\（整理）.md` |
| 整理 INBOX NBLM | NotebookLM 網頁產出整理稿：同 GEMINI 流程 |

## 原則

- **只加屬性，內容一字不動**（逐字稿）；整理稿經抽查後才入庫
- **⚠️ 隱私紅線**：付費課程逐字稿為版權內容，**禁止**貼上 Gemini／NotebookLM 網頁（會上傳外部）；整理流程細節見 `System\skills\inbox-整理標準.md`
- 完成後更新 `System\manifest.csv` 與 `System\_Index\交接狀態.md`
