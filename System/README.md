# Trading Vault 系統操作備忘

> 本檔案是**操作手冊**：整理筆記的三方案、全部觸發詞、入庫規則、常見問題。
> 總入口見根層 `README.md`；階段狀態見 `System\_Index\交接狀態.md`。

## 一、系統結構速覽

```
Trading Vault\
├── README.md            # 總入口（Vault 用途＋導覽＋雙方案速選）
├── _inbox\            # 字幕檔暫存（NB/Gemini 網頁輸出也放這）
│   └── clean\         # clean 腳本輸出（待抽查/入庫）
├── System\
│   ├── _Index\        # 儀表板（00-課程總覽.md、術語庫.md、課程總覽.base、交接狀態.md、隱私分析.md）
│   ├── 工作台\        # 學習工作台.md（右欄儀表盤，釘選使用）
│   ├── 復盤\          # 每日\（Daily Notes）、每月\（手動建檔）
│   ├── skills\        # 技能/提示詞文件（note-prompt.md、inbox-整理標準.md、逐字稿標準.md、逐字稿轉筆記思路.md）
│   ├── Templates\     # Obsidian 筆記模板（網課筆記模板、MOC 模板、startup-listener.md）
│   ├── scripts\       # 工具（add_frontmatter.py、clean_asr.py、clean_srt.py、faithfulness_check.py、fetch_subs.py、notebooklm_clean.py、sync_lesson_url.py）
│   └── manifest.csv   # 課程清單（status: pending/organized/error）
├── System\README.md   # 本檔（操作備忘）
└── <講者>\<課程>\     # 整理檔＋逐字稿\
```

## 二、整理筆記三方案（選用規則）

| 情境 | 方案 |
|------|------|
| 批次 5+ 支／追求零差異品質／全自動 | 方案 2（主路徑） |
| 單支／網頁手動備援（NotebookLM） | 方案 1.5 |
| 單支／網頁手動備援（Gemini） | 方案 2.5 |

### 方案 2：SKILL 自動化（主路徑，高品質）

觸發詞「整理這堂課」或「整理 inbox」→ AI 依 course-notes SKILL 執行：
抓字幕（fetch_subs.py）→ 清洗（clean_srt.py）→ 產生結構化筆記 → 更新 manifest。
執行來源：`C:\Users\eric\.agents\skills\course-notes\SKILL.md`

### 方案 1.5：NotebookLM 網頁手動（備援）

1. **網頁產出**：NotebookLM 網頁貼 `System\skills\note-prompt.md` 提示詞＋逐字稿＋既有屬性表 → 複製聊天內容存 `_inbox\`
2. **清理**：執行 `notebooklm_clean.py`（刪前置區塊、code fence、引用標記、引用来源）→ 輸出 `_inbox\clean\`＋檢查報告
3. **抽查**：AI 抽讀檢查（frontmatter、錯字、術語、屬性比對）
4. **入庫**：改名 `N._標題（整理）.md` → 搬入課程資料夾 → manifest 更新

### 方案 2.5：Gemini 網頁手動（備援）

同方案 1.5 流程，引擎改為 **Gemini 網頁**（gemini.google.com）：貼提示詞＋逐字稿 → 分段輸出 → 複製存 `_inbox\` → clean（僅 fence 處理）→ 抽查 → 入庫。
✅ 使用 **AI Pro 訂閱版**（對話預設不訓練）；若改用免費帳號需注意訓練風險。
詳細步驟、執行格式與常見錯誤見 `System\skills\inbox-整理標準.md`（含「整理 inbox gemini」批次入庫標準）。

## 三、觸發詞速查表

### 方案 2（SKILL 自動化）
| 觸發詞                       | 動作                 |
| ------------------------- | ------------------ |
| 「整理這堂課」「把這支影片做成筆記」        | 單支：抓字幕→清洗→建筆記→入庫   |
| 「整理 inbox」「批次整理 manifest」 | 批次：處理 `_inbox\` 全部 |

### 方案 1.5／2.5（網頁手動備援）
| 觸發詞                        | 動作                                                               |
| -------------------------- | ---------------------------------------------------------------- |
| 「整理 NB 檔 `<路徑>`」         | 單支 clean：`python System\scripts\notebooklm_clean.py --file <路徑>` |
| 「整理 INBOX NBLM」           | 批次 clean：`python System\scripts\notebooklm_clean.py --inbox`     |
| 「整理 INBOX GEMINI」        | Gemini 網頁產出處理（複製存 `_inbox\` → clean（僅 fence）→ frontmatter 對齊 manifest → faithfulness_check（有逐字稿才驗忠實度；無逐字稿不品質抽查）→ 入庫）              |
| 「抽查 `_inbox\clean\xxx.md`」 | 單支抽查（frontmatter＋2 段＋屬性比對）                                       |
| 「抽查 `_inbox\clean\`」       | 批次抽查（報告＋抽樣）→ ✓／⚠️ 清單                                             |
| 「入庫 `_inbox\clean\xxx.md`」 | 單支入庫：改名→搬課程夾→manifest                                            |
| 「入庫 `_inbox\clean\``       | 批次入庫：逐支依 course 定位課程夾、接續編號改名；**同名存在不覆寫，標 ⚠️**                    |

### 網頁輸出輔助（NB／Gemini 共用）
| 觸發詞                       | 動作                                   |
| ------------------------- | ------------------------------------ |
| 「給我 NB 提示詞」「給我 Gemini 提示詞」 | 輸出 `System\skills\note-prompt.md` 全文 |
| 「生成 NB 輸入包 `<lesson_id>`」 | 組裝逐字稿＋既有屬性表＋課程資訊（可整段複製貼 NB／Gemini）          |

### 系統
| 觸發詞                | 動作                            |
| ------------------ | ----------------------------- |
| 「開工」               | 開工：載入 `System/_Index/交接狀態.md` |
| 「收工／結束」            | 更新交接狀態.md＋回報 checklist        |
| 「整理進度」「status 統計」  | 彙報 reviewed/organized 統計＋待審清單 |
| 「開月復盤」              | 依 `System\Templates\月復盤模板.md` 建立 `System\復盤\每月\YYYY-MM.md` |
| 「驗證 `<lesson_id>`」 | 檢查該課在總覽／Bases／術語庫／MOC 收錄正常    |

## 四、入庫規則

- 檔名：`N._標題（整理）.md`（接續課程夾現有編號）
- 目標：`<講者>\<課程資料夾>\`（課程夾名含雙空格，沿用既有名稱）
- frontmatter 必須是**檔案第一行**（`---` 開頭）；存檔前刪除 code fence 標記
- 整理完成後更新 `System\manifest.csv` 對應列 status（pending→organized）
- **url 補齊**：無提供網址時，以逐字稿內容（標題＋講者＋課程關鍵詞）自動搜尋 YouTube 連結填入；搜尋不到才留空（**不寫「待補」**）
- 原始逐字稿放 `<課程夾>\逐字稿\`（無 lesson_id、tags 含 `逐字稿`）；整理版不含 `逐字稿` tag

## 五、逐字稿入庫標準

- **原則**：逐字稿一律**只加屬性，內容一字不動**（隱私：零處理、零外部暴露；詳見 `System\skills\逐字稿標準.md`）
- **腳本**：`System\scripts\add_frontmatter.py`（依 manifest 插完整版 15 欄 frontmatter；正文 hash 驗證，更動即 FAIL）
- 觸發詞：「整理 inbox 逐字稿」（批次）、「整理逐字稿 `<路徑>`」（單檔）、「檢核逐字稿標準」（全量驗證）
- **忠實度**：`System\scripts\faithfulness_check.py`（整理稿 vs 逐字稿：英文詞／年份／括號縮寫／股票代號新增偵測；「括號股票代號新增」＝潛在幻覺重點）

### 5.1 逐字稿入庫改善措施（2026-08-19）

> 以下規則源自實際錯誤案例（1.3bS 入庫位置/frontmatter/manifest 三重錯誤），確保不再重犯。

| 規則 | 說明 | 錯誤案例 |
|---|---|---|
| **檔案位置以資料夾為準** | `_inbox/JLaw_正課 - 逐字稿/` → 入庫到 `逐字稿/` 子資料夾；不論內容長短、有無時間戳 | ❌ 誤放 `1_買入系統/` 根層 |
| **寫入前必須參照現有格式** | 先讀同類型檔案的 frontmatter（如 `逐字稿/1.3bP_...md`），確認 `status:`、`Day`、`課型`、`tags` | ❌ 直接套用「整理」筆記格式 |
| **Manifest 不改 status** | 逐字稿入庫僅加 frontmatter，不更新 manifest（pending 保持不動） | ❌ 誤改為 organized |
| **Frontmatter 標準格式** | 完整版 15 欄：`status: organized`＋`Day: <數字>`（附錄 null）＋`課型: 正課/課前預習/課後延伸學習/補充/附錄`＋`tags: 網課、課型、系統、逐字稿` | ❌ 缺 Day/課型，tags 錯誤 |
| **以資料夾位置判定類型** | 資料夾名含「逐字稿」→ 一律認定為逐字稿，不以內容長度/格式判斷 | ❌ 主觀判斷「太短不是逐字稿」 |

**執行前檢查清單（入庫前必做）**：
1. [ ] 確認 `_inbox` 子資料夾名稱 → 決定入庫目標路徑
2. [ ] 讀取目標資料夾現有檔案 → 參照 frontmatter 格式
3. [ ] 逐字稿不改 manifest status
4. [ ] 入庫後 `find` 驗證檔案位置正確

## 六、學習工作台與復盤

- **工作台**：`System\工作台\學習工作台.md` — 純 markdown＋Dataview 排版，將本檔**拖到右側邊欄釘選**即為儀表盤（今日三件事、番茄鐘、待複習、復盤入口、快速連結）
- **每日復盤**：核心 Daily Notes（`Ctrl/Cmd + P` → `Open today's daily note`），資料夾 `System\復盤\每日\`、模板 `每日復盤模板.md`；Pomodoro Timer 外掛會自動寫入當日筆記
- **月復盤**：**手動建檔**（每月一次）——說「開月復盤」由 AI 依 `月復盤模板.md` 建立 `System\復盤\每月\YYYY-MM.md`（原 Periodic Notes 外掛在 1.13.7 載入失敗且已棄維護，2026-08 起停用）
- **番茄鐘**：Pomodoro Timer 外掛（側欄計時），完成後更新當日筆記 frontmatter `pomodoros:` 計數

## 七、技能與提示詞文件

| 檔案 | 用途 |
|------|------|
| `System\skills\note-prompt.md` | 網課筆記建構提示詞（唯一）：貼給任何 AI（含 NotebookLM／Gemini 網頁）即可將逐字稿整理成結構化筆記，重整理時屬性強制一致 |
| `System\skills\inbox-整理標準.md` | INBOX 兩條整理管線標準流程：逐字稿（只加屬性）／Gemini（對齊 manifest＋忠實度驗證）——含執行格式、檢查清單、常見錯誤 |
| `System\skills\逐字稿標準.md` | 逐字稿入庫標準：只加屬性、內容一字不動、隱私零處理 |
| `System\skills\逐字稿轉筆記思路.md` | 逐字稿轉整理筆記的思路與流程 |

**執行來源不在此**：AI 實際執行技能時讀取技能目錄（不在 Vault 內）：

- **OpenCode / Codex**：`C:\Users\eric\.agents\skills\course-notes\SKILL.md`（若存在）
- **Claude Code**：`~/.claude\skills\`（未安裝副本則無法用技能）

修改技能內容時：執行來源以 `.agents\skills\course-notes\SKILL.md` 為準（若存在）；若改了筆記建構模板，同步更新 `System\skills\note-prompt.md`；修改後 Obsidian 需徹底重開（含系統匣）才會顯示新內容。

## 八、MOC 規格

每門課程一份 MOC，放課程資料夾根層，新課程依 `System\Templates\MOC 模板.md` 建立：

- **檔名**：`MOC_<course_id>.md`（如 `MOC_JL-P2.md`）
- **frontmatter 兩欄**：`course_id`／`course`——值**必須與同課程筆記的 frontmatter 完全一致**（照抄）。這是 `System\_Index\00-課程總覽.md`「全部課程一覽」dataviewjs（`where(p => p.course_id)`＋`groupBy(p => p.course)`＋`find("MOC_")`）掛載 MOC 入口的鍵：漏填 course_id → 入口空白；course 值不一致 → 總覽出現集數=0 的幽靈課程列
- **區塊順序**（固定）：`# MOC：<課程名>` → `> 本課程集數總覽…` 說明 → `## 集數清單`（區塊間空行）
- **三支查詢**：FROM 用完整路徑 `<講者>/<課程資料夾>`、`WHERE lesson_id`（排除 MOC 自身與 cheatsheet／逐字稿）、術語彙整按中文排序
- 內容由 Dataview 自動產生，不手動維護；新集數入庫後自動更新

## 九、常見問題

| 問題                                    | 處理                                                              |
| ------------------------------------- | --------------------------------------------------------------- |
| Obsidian 顯示不正常（頂端程式碼區塊、屬性失效）          | frontmatter 被 code fence 吃掉：刪除 ` ```yaml `／` ``` `，讓 `---` 成第一行 |
| 引用標記 `[1]`／`\[1\]`、引用来源區塊、Thoughts 前置 | `notebooklm_clean.py` 自動處理（NB 網頁輸出）                             |
| 錯字 pattern                            | clean 檢查報告自動標示（「8 波動」「美元」「（張紙）」等）                               |
| 網頁輸出屬性不一致（NB／Gemini）                  | 輸入務必附「既有屬性表」，用 v2.0 提示詞                                         |
| 術語庫收不到筆記                              | 檢查 frontmatter `term:` 存在且 YAML 可解析                             |
| 批次入庫撞名                                | 不覆寫，標 ⚠️ 待人工決定（通常是取代既有整理版）                                      |
| 外掛不顯示（Dashboard/番茄）                   | Obsidian 需徹底重開（含系統匣）；Pomodoro Timer 設定確認「寫入當日筆記」開啟              |
