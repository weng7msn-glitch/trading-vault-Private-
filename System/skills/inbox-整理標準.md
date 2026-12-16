# INBOX 整理標準流程

> 定義 `_inbox` 兩條標準整理管線：**逐字稿**（原始字幕，只加屬性）與 **整理稿**（Gemini/NB 產出，粵語→書面語）。
> 適用：任何 AI Agent（OpenCode／Codex／Claude Code）。觸發詞表見 `_inbox\README.md` 與 `System\README.md`。

---

## 方案 2（SKILL 自動化）

| 觸發詞 | 動作 |
|--------|------|
| 「整理這堂課」「把這支影片做成筆記」 | 單支：抓字幕→清洗→建筆記→入庫 |
| 「整理 inbox」 | 批次：抓字幕→清洗→建筆記→入庫＋逐字稿入庫（方案2+管線A） |
| 「整理逐字稿」 | 批次：逐字稿入庫（只加屬性） |
| 「整理 gemini」 | 批次：Gemini 產出→整理稿（管線B） |

---

## 一、管線總覽

| 管線 | 觸發詞 | 輸入 | 輸出 | 內容處理 | 忠實度 | manifest |
|------|--------|------|------|---------|--------|----------|
| 整理 inbox（方案2+管線A） | 「整理 inbox」 | `_inbox\<課程>\` 內全部檔案 | `<課程>\<系統>\` | 抓字幕→清洗→建筆記→入庫＋逐字稿入庫 | `faithfulness_check.py`（有逐字稿才驗） | pending→organized |
| 整理 gemini（管線B） | 「整理 gemini」 | `_inbox\<課程>\` 內 Gemini 網頁產出 | `<課程>\<系統>\` 根層（整理）.md | 粵語口語→繁體中文書面語；僅清 code fence，正文不動 | `faithfulness_check.py`（有逐字稿才驗） | pending→organized |

---

## 二、整理逐字稿（原始字幕入庫）

### 觸發
「整理逐字稿」（批次）／「整理逐字稿 `<路徑>`」（單檔）／「檢核逐字稿標準」（全量驗證）

### 步驟
1. **定位輸入**：`_inbox\` 下找課程資料夾（如 `JLaw_正課\`）；資料夾名含「逐字稿」→ 一律視為逐字稿，不依內容長短判斷。
2. **讀取基準**：`System\manifest.csv` 對應行（lesson_id、course_id、episode、title、url、note 欄的 課型｜Day）＋ 參照既有逐字稿 frontmatter 格式（`<系統>\逐字稿\` 內任一支）。
3. **寫入 frontmatter（完整版 15 欄）**：
   ```
   lesson_id / course_id / course / lecturer / episode(帶引號) / title / source / url
   / date / status: organized / watched: false / 系統 / Day / 課型 / tags
   ```
   - 課型值：`正課`／`課前預習`／`課後延伸學習`／`補充`／`附錄`
   - 附錄（course_id JL-ZK-6）：`episode: "6.x"`、`Day: null`
   - tags = `網課 / 課型 / 系統 / 逐字稿`
   - 正文（frontmatter 之後）**一字不動**，hash 驗證（更動即 FAIL）
   - **url 同步規則（2026-08-20 訂）**：補 url 時**只改整理稿 frontmatter**，執行 `python System\scripts\sync_lesson_url.py` → 逐字稿 url 自動抓取整理稿值、manifest.csv 同 lesson_id 行一併更新（整理稿 url 為空時不動逐字稿）；**url 無值一律留空，不寫「待補」**
4. **檔名**：`<節碼>_<標題>（逐字稿）.md`，前綴對齊 lesson_id 尾碼（如 `1.3bS_`、`1.11A_`）。
5. **搬移**：入 `<課程>\<系統>\逐字稿\`；**manifest 不改 status**。
6. **驗證**：重跑腳本應全數「無變更」。

### 工具
`System\scripts\add_frontmatter.py`（依 manifest 插 frontmatter；course_id 取 manifest row[1]）

---

## 三、整理 gemini（網頁產出整理稿入庫）

### 觸發
「整理 gemini」（批次：Gemini 產出→整理稿）

### 步驟
1. **分類輸入**：`_inbox\<課程>\` 內 Gemini 產出（特徵：已含 lesson_id 等 frontmatter、雙視圖結構「# 第一部分：導航視圖」）。
2. **逐支對應 manifest**：依檔名／lesson_id 建立映射（勿用 lesson_id 猜測——Gemini 產出的 lesson_id 常錯，如 `1.3b-preview`、`3.8B`、`DOC-01`；一律以 manifest 為準）。
3. **clean（僅 fence 處理）**：正文若以 ``` 開頭，剝離最外層 code fence；其餘正文不動。
4. **frontmatter 重寫為完整版 15 欄**（同逐字稿標準；整理稿 tags 無 `逐字稿`）：
   - `episode` 帶引號；`Day`／`課型`／`url` 全部取自 manifest note 欄與 url 欄（Gemini 常自訂 Day、系統名、title——全部覆蓋為 manifest 值）
5. **檔名**：`<節碼>_<manifest title>（整理）.md`；附錄用 `6.x_` 前綴。
6. **撞名檢查**：目標路徑已存在 → **取代既有整理版**（直接覆寫）。
7. **版本優先規則**：當同一 lesson 存在多個整理稿版本時，**根目錄版本優先**（如 `Trading Vault/1.1E2_...（整理）.md` 優先於 `JLaw/.../1.1E2_...（整理）.md`）；複製到目標位置後刪除根目錄版本。
8. **忠實度檢查**：`python System\scripts\faithfulness_check.py`（對全部（整理）.md 比對逐字稿：英文詞／年份／括號縮寫／股票代號新增偵測）。有逐字稿才驗；無逐字稿不品質抽查。報告中的英文詞新增多為術語展開（合法），**重點看「括號股票代號新增」**＝潛在幻覺。
8. **入庫**：搬至 `<課程>\<系統>\` 根層；**manifest pending→organized**。
9. **驗證**：抽讀 2-3 支（frontmatter＋正文結構）；總覽/MOC 自動收錄。

### ⚠️ 隱私紅線（2026-08-19 增訂）
- **Gemini 網頁（AI Studio）免費 tier 明示可用於訓練＋人工審閱**——本管線輸入為版權課程內容，**不得再上傳**。既有 53 支已外流（不可逆），僅確保不再新增。
- 替代引擎（OpenCode 主 agent／付費 API／NotebookLM）使用前**先以 1 支非敏感課測試**並查證留存政策；政策不明者禁用。
- 整理稿屬版權衍生物：入庫後維持在 vault 內，**零外部上傳**；如需雲端處理先移出並加浮水印/去識別。
- 細節見 `System\_Index\隱私分析.md`「三.五」節。

---

## 四、執行格式（批次腳本範本）

```python
# 對映表：inbox 檔名 -> manifest lesson_id（全部列出，不做模糊猜測）
MAPPING = {'1.3c_免費基本因素分析網站【補充材料】.txt.md.md': 'JL-ZK-1-1.3bS', ...}
# 基準：manifest.csv（lesson_id, course_id, episode, title, url, note）
# 課型/Day 解析：note 欄「正課｜Day 5」→ 課型=正課、Day=5；「資源索引」→ 附錄、Day=null
# 系統名/資料夾：course_id → {JL-ZK-1:買入系統/1_買入系統, ...}
# 撞名：os.path.exists(目標) → 取代既有整理版（直接覆寫）
```

### 常見錯誤（血淚教訓）

| 錯誤 | 正確做法 |
|------|---------|
| 誤用 `lesson_id.rsplit('-', 2)[0]` 取 course_id | `JL-ZK-6-3` 會拆成 `JL-ZK`；**直接取 manifest row[1]** |
| 檔名「（整理）」（逐字稿）replace 後殘留 `.md` | base 要連 `.md` 一起移除，再拼接 `（逐字稿）.md` |
| 前綴 regex 用 `[A-Z0-9]` | 節碼含小寫（`1.2aE`）→ 用 `[A-Za-z0-9]` |
| Gemini 產出 lesson_id/episode/Day/系統名直接沿用 | 全部以 manifest／課程目錄 1 為準覆蓋 |
| 撞名偵測只比對「同名」 | 同課異名（如 `1.3bP_基本因素導論【課前預習】` vs `1.3bP_【課前預習】基本因素導論`）也是撞名，按 lesson_id 判斷 |
| 入庫後不改 manifest | 整理稿必須 pending→organized（逐字稿除外） |
| Python 腳本內寫中文路徑字面值 | 部分寫入環境會損壞中文 → 用 ASCII 前綴 + os.listdir/glob 動態找資料夾 |

---

## 五、完成檢查清單

- [ ] 入庫檔全部 frontmatter＝完整版 15 欄（含 episode 引號、Day、課型值正確）
- [ ] 逐字稿正文 hash 未動；Gemini 稿僅 fence 處理
- [ ] 撞名檔已取代既有整理版
- [ ] manifest：整理稿已 organized（逐字稿維持原狀）
- [ ] `faithfulness_check.py` 已跑，無「括號股票代號新增」
- [ ] `_inbox\` 已清空（僅剩撞名檔與 README）
- [ ] 交接狀態.md 已記錄本次變更