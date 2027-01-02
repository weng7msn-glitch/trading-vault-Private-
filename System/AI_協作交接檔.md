# Trading OS 雙代理協作交接檔（Antigravity ↔ 桌面板 Gemini）

> **更新時間**：2027-01-02
> **知識庫本體（SSOT）**：`C:\Trading Vault`
> **每日異動紀錄**：`C:\Trading Vault\System\logs\YYYY-MM-DD_工作紀錄.md`（今日：`2027-01-02_工作紀錄.md`）
> **協作原則**：單一寫入＋跨代理驗收，**嚴禁雙代理同時編輯同一目錄或同一檔案**。

---

## 一、最高紅線（兩位 AI 必須共同嚴守）

1. **未經主人明確同意，嚴禁執行以下操作**：
   - 執行 `C:\Trading Vault\System\web_export\build_web_export.py` 重新打包本機 Web Export。
   - 執行 `deploy.py` 上傳 Cloudflare Workers 或執行 `git push`。
   - 呼叫瀏覽器進行線上／雙端實測。
   - 修改 `C:\Trading Vault\.obsidian\plugins\trading-os-workbench\` 外掛程式碼（`main.js` / `styles.css`）。
2. **先報告異常清單，經主人確認後再動筆修改**（除非主人明確授權直接修正）。
3. **原子寫入規範**：修改任何 `.md` 檔案時，必須寫入 `.tmp` 後以 `os.replace()` 替換，確保無殘留 `.tmp` 暫存檔。
4. **檔案格式底線**：
   - 全數使用**正體中文**。
   - **嚴禁使用 `$` LaTeX 語法**，比較符號一律使用 `≥`、`≤`、`>`、`<`。
   - 兩層清單內縮必須使用真實 Tab（`\t- `），不可改用空白縮排。
   - 時間戳統一置於句尾，以單行反引號包覆（`` `[MM:SS]` ``），禁止捏造超過影片總長或原文不存在的時間戳。
   - **完整保留原檔 YAML 屬性區塊**（`url`、`local_video`、`drive_id` 等）與頂部 `> [!quote]- 🎬 雙向秒播 · 詳錄 · 返回目錄` 摺疊 Callout。

---

## 二、已完成狀態快照（Antigravity 已落盤於本機）

1. **JLaw 正課 63 堂**：
   - 排版標準對齊 `1.4a_波幅收窄突破形態 (VCP)（整理）.md`（無 `: ` 後對齊樣式、`\t- ` 雙層清單、句尾 `` `[MM:SS]` ``）。
   - `1.1`、`1.1E` 重寫與其餘異常時間戳修正完成；MOC 9 份分流完成。
2. **Obsidian 外掛與本機播放**：
   - `trading-os-workbench` 已修復 Live Preview `▶ MM:SS` Widget，並釋放 `.srt` 註冊以解決 Media Extended `4.2.14` 載入衝突。
3. **Allen 系統影片與排版對齊（本機已完成）**：
   - **GDrive 串流映射**：已建立 `C:\Trading Vault\System\allen_video_map.json`（含 `736` 筆映像）並整合至 `build_web_export.py`；保留 Allen 筆記本機 `file:///G:/我的雲端硬碟/交易倫_課程影音備份/...mp4` 串流架構不動。
   - **Loom 轉換**：`《社群貼文》新人學習順序導引（整理）.md` 的 8 處連結已轉為 `G:\` 路徑；`《1%菁英實戰訓練營》20260325` 因無 `.mp4` 備份而保留原 Loom 連結。
   - **頂部與標題統一（213 篇整理筆記）**：已移除多餘 H1，統一為 `> [!quote]- 🎬 雙向秒播 · 詳錄 · 返回目錄` 預設摺疊區塊。
   - **`## 🧭` 流程章節統一（109 篇）**：已移除全部 Mermaid 圖表與多餘 `---` 分隔線，保留各篇原副標題與 `> [!IMPORTANT] **一句口訣**`，並轉寫為比照 `JLaw 1.4a` 的編號步驟清單（`\t- ` 縮排＋句尾 `` `[MM:SS]` ``）。

---

## 三、當前分工鎖定（避免衝突）

| 代理 | 當前鎖定任務／權限範圍 | 狀態 |
| --- | --- | --- |
| **桌面板 Gemini** | **Allen 本機階段 B 原子修正**（Batch 1–5 共修正 `46` 篇，已完成並交回） | ✅ **已完成（2026-12-31 交付 Antigravity 終檢）** |
| **Antigravity** | **全庫 Python 格式終檢已完成**（`Allen` 224 篇 ＋ `JLaw_正課` 補修 7 篇；Web Export 打包、雙端實測與部署仍須主人授權） | ✅ **格式終檢通過，等待主人授權重打包** |

---

## 四、指派任務詳情：Allen 本機 `[MM:SS]` 與語意抽檢（桌面板 Gemini 接手）

### 1. 抽檢目標範圍（共 `213` 篇整理筆記）
位於 `C:\Trading Vault\Allen\` 各子目錄：
- `Allen_正課`：`32` 篇
- `交易倫_基礎班(新手村)`：`18` 篇
- `交易倫_工具篇`：`8` 篇
- `交易倫_交易清單`：`29` 篇
- `交易倫_學員QNA`：`12` 篇
- `Allen_社群補充`：`5` 篇
- `回放《直播交易》+ 《交易解剖》`：`109` 篇

> 對照基準：`Allen\` 目錄下共有 **`206` 篇 `（詳錄）.md`** 與 **`97` 篇 `（逐字稿）.md`**（優先以同名／同課的逐字稿或詳錄核對）。若某篇無時間戳或無對應逐字稿／詳錄，請單獨列出不強行修改。

### 2. 抽檢標準（比照 JLaw 62 堂抽檢規格）
針對每篇整理筆記的：
1. **`## 🧭` 流程步驟**、**速查表／紅線表「秒跳」欄**、**`## 🎬 影片章節跳轉索引`** 與 **`# 📖 原話分鏡詳解`**。
2. 核對 `[MM:SS]` 是否真實存在且未超出該課影片總長（即逐字稿／詳錄最末時間戳）。
3. 進行 **±30 秒語意比對**，重點抓出以下 4 類問題：
   - **跨課錯置**：整篇或大段內容與該課逐字稿／詳錄完全不符。
   - **超出片長**：時間戳大於該課逐字稿／詳錄的最大時間戳。
   - **語意錯位／偏移**：整理筆記所寫的規則、案例（如商品代號、均線參數、進場條件）與該 `[MM:SS]` 前後 30 秒原話對不上，並找出正確應對應的 `[MM:SS]`。
   - **格式破壞**：是否有殘留 `$` LaTeX、空白縮排替代 `\t- `、或誤改頂部 YAML／Callout。

### 3. 建議工作流與回報格式
- **階段 A（唯讀抽檢，先勿修改檔案）**：
  - 建議按目錄分批抽檢（優先順序：`Allen_正課 (32)` → `交易倫_基礎班 (18)` + `工具篇 (8)` → `交易清單 (29)` → `學員QNA (12)` + `社群補充 (5)` → `回放直播/解剖 (109)`）。
  - 整理成 **異常清單表格**（欄位：`異常類型`｜`檔案相對路徑`｜`行號／條目`｜`原時間戳`｜`建議修正時間戳`｜`對照詳錄／逐字稿實況說明`），回報給主人確認，並將結論同步更新於下方「五、抽檢進度與交接紀錄」。
- **階段 B（主人確認後原子修正）**：
  - 僅針對主人核准的異常項目執行原子寫入（`.tmp` + `os.replace()`），並標記完成日期與修改筆數，交由 Antigravity 進行全庫格式終檢。

---

## 五、抽檢進度與交接紀錄（由桌面板 Gemini 更新）

| 批次 | 目錄範圍 | 篇數 | 狀態 | 檢出異常數 | 備註／負責人 |
| --- | --- | :---: | :---: | :---: | --- |
| Batch 1 | `Allen_正課` | 32 | ✅ 階段 B 修正完成 | 14 處時間戳＋146 處縮排（14 篇） | 桌面板 Gemini（2026-12-31 原子修正完成：超長 2、語意偏移 12、v3.0 6 篇 146 處空白縮排轉 `\t- `） |
| Batch 2 | `交易倫_基礎班(新手村)` ＋ `交易倫_工具篇` | 26 | ✅ 階段 B 修正完成 | 4 處時間戳＋7 處格式＋25 處對齊（5 篇） | 桌面板 Gemini（2026-12-31 原子修正完成：工具篇語意偏移 4、空白縮排轉 `\t- ` 6、孤立空列刪 1、差 1 秒連結對齊 25） |
| Batch 3 | `交易倫_交易清單` | 29 | ✅ 階段 B 修正完成 | 6 處時間戳（2 篇） | 桌面板 Gemini（2026-12-31 原子修正完成：第 1 課 1 處、第 21 課 5 處語意偏移全數修正） |
| Batch 4 | `交易倫_學員QNA` ＋ `Allen_社群補充` | 17 | ✅ 階段 B 修正完成 | 3 處時間戳（2 篇；1 篇列管不動） | 桌面板 Gemini（2026-12-31 原子修正完成：QNA 交易日 2 處、1% 訓練營 1 處修正；新人學習順序導引列管不動） |
| Batch 5 | `回放《直播交易》+ 《交易解剖》` | 109 | ✅ 階段 B 修正完成 | 33 處時間戳＋8 處孤立列（23 篇） | 桌面板 Gemini（2026-12-31 原子修正完成：22 篇語意偏移 33 處修正、2025/1205 孤立時間戳空列 8 處併回句尾） |

---

## 六、周邊實戰工具交接：舊手機 Trading Deck 雙模式（2027-01-01 新增）

> **工具位置**：`C:\Users\eric\Tools\trading-deck\`（目前**獨立於 `C:\Trading Vault` Git 倉庫之外**，尚未納入版控）
> **實體裝置**：舊手機 `ASUS_T00F`（ADB 序號 `MedfieldFBE23998`，解析度 `720×1280` / 橫向 `1280×720`）

### 1. 兩項已開發功能與桌面入口
1. **第二螢幕觸控模式**：`C:\Users\eric\Desktop\Trading Deck(第二螢幕觸控).lnk`
	- 啟動腳本：`C:\Users\eric\Tools\trading-deck\start_deck_screen2.pyw`（`pythonw.exe` 靜默啟動）。
	- 運作方式：配合 `spacedesk` USB 延伸副屏，透過 Win32 `EnumDisplayMonitors` 自動定位副螢幕座標，於本機啟動 Chrome 全螢幕呈現控制面板，電腦主機滑鼠可跨屏操作，手機亦可同步觸控。
2. **純觸控快捷盤模式**：`C:\Users\eric\Desktop\Trading Deck (純觸控).lnk`
	- 啟動腳本：`C:\Users\eric\Tools\trading-deck\start_deck_touch.pyw`（`pythonw.exe` 靜默啟動）。
	- 運作方式：不啟用 `spacedesk` 副屏、不影響電腦主螢幕游標；檢查 `adb devices` 後建立 `adb reverse tcp:8765 tcp:8765`，喚醒手機並於手機端 `com.android.chrome` 全螢幕開啟 `http://127.0.0.1:8765/`，純粹作為實體觸控快捷盤。
3. **按鈕編輯器（獨立網址方案，已定案不注入 Obsidian）**：`C:\Users\eric\Desktop\Trading Deck (按鈕編輯).lnk`
	- 啟動腳本：`C:\Users\eric\Tools\trading-deck\start_deck_editor.pyw`（自動確保 `server.py` 啟動後以瀏覽器開啟 `http://127.0.0.1:8765/editor`）。
	- 功能：`GET /editor`、`POST /api/config`（原子寫入＋`buttons.json.bak` 備份）、`POST /api/config/restore`、實戰面板右上角 `⚙` 雙向跳轉，以及手機端 `5 秒` 輪詢自動同步。

### 2. 核心服務與目前按鈕定義
- **本機服務**：`server.py` 綁定 `http://127.0.0.1:8765`（啟動器內建 `CREATE_BREAKAWAY_FROM_JOB` 避免隨父行程結束而中斷；支援 `--no-phone-chrome`）。
- **面板功能**（`index.html` + `buttons.json`）：
	- 頂部資訊列：美東／台北即時時間、手機電量與溫度。
	- 時框倒數列：`5M / 15M / 1H / 4H` K 線收盤倒數並支援一鍵切換時框。
	- `5×2` 快捷鍵（10 顆）：`📓 Obsidian`（切換 `Obsidian.exe` 視窗）、`↩ 復原`（`Ctrl+Z`）、`─ 水平線`（`Alt+H`）、`1D 日線`、`XAUUSD`、`📸 截圖`、`↺ 重置視圖`（`Alt+R`）、`╱ 趨勢線`（`Alt+T`）、`⛶ 放大圖表`（`Alt+Enter`）、`NQ1!`。

### 3. 與 Trading OS 工作台搭配之架構權衡（待後續接手評估）
- **優點（為何值得納入工作台生態）**：已實作 `focus_window` 切換 `Obsidian.exe`、TradingView 熱鍵／商品切換與一鍵截圖，能降低盤中在「看圖（TradingView）↔ 記錄／對照 SOP（Obsidian 工作台）」之間的鍵鼠切換成本。
- **風險與邊界（交接必知）**：
	1. **USB 通道互斥**：`spacedesk` USB 模式與 `adb` 會搶佔同一條 USB 通道，兩者需依桌面捷徑分開切換，不可同時啟用。
	2. **進程與埠號依賴**：純觸控模式依賴本機 `127.0.0.1:8765` 常駐服務與 `adb reverse`；若未來要由工作台直接觸發「實戰訓練倒數／覆盤截圖回寫 Vault」，需權衡是維持獨立 `server.py`（低耦合、不影響 Obsidian 穩定性）或整合為工作台外掛內的本地 HTTP/WebSocket 端點（單一生命週期管理）。
	3. **版控備份缺口**：`C:\Users\eric\Tools\trading-deck\` 目前未進 Git，重灌或換機時有遺失風險，後續決定長期納入工作台搭配使用時，建議同步評估是否將程式碼（排除 `.deck-chrome-profile` 與 `deck.log`）納入獨立 Git 或 `System/` 工具目錄。

---

## 七、待檢核區定案紀錄：`交易策略聖經.md` 與 `盤中實戰手冊.md`（2027-01-02 新增）

> **異動檔案**：
> - `C:\Trading Vault\待檢核\交易策略聖經.md`
> - `C:\Trading Vault\待檢核\盤中實戰手冊.md`
> **對照唯一來源（SSOT）**：`C:\Users\eric\Downloads\交易倫_課程影音備份`（`_audit_backup.py` 驗證 `TOTAL: 148 / MISS: 0 / OVER: 0 / EMPTY: 0`）

### 1. 本輪已完成同步修正（桌面板 Gemini 執行並回讀確認）
1. **1D 日線必要條件 A／B 順序對齊截圖原版**：
	- 明確標註 **A＋B 缺一不可、同時成立**。
	- **必要條件 A｜有強阻力**（支撐阻力、OB、高低位）。
	- **必要條件 B｜純強動能 K 線**（`0721` 新規收窄；做多收上 1/3、做空收下 1/3；剔除釘型、吞噬、晨夜星與包覆 K 線）。
2. **清除未在原文出現之殘留詞**：
	- 依 `《交易解剖》0724 - A+ 交易.txt` `[37:38]` 原話，將「震盪結構與 1D 中點不看 OB／FVG」統一修正為「**震盪結構內不看 OB／FVG**」。
3. **移除 `EMA20/50` 通道舊規包袱（改為唯一標準執行版）**：
	- 原 `v5.0_day2` `EMA 通道收緊` 依 `29 課` 移除 `EMA20` 後已不復存在，兩份文件已統一改寫為單一現行判準：
		- `交易策略聖經.md`（第 44 行）：`**1D 無空間／卡線直接跳過**：價格卡在 1D EMA50 附近無方向震盪，或前方遭 1D EMA50／週月障礙擋路`
		- `盤中實戰手冊.md`（第 10 行）：`卡在 1D EMA50 震盪或日線撞障礙直接跳過`
4. **時間戳錯位修復（先前已完成並通過 `_audit_backup.py` 驗證）**：
	- 兩份文件共 `148` 筆 `📺` 連結（去重後 `88` 個獨立時間戳）已達 `MISS: 0 / OVER: 0 / EMPTY: 0`。

### 2. 後續交接與驗證標準（給 Antigravity／後續檢核）
1. **自動化硬檢**：每次異動後重跑 `python "C:\Trading Vault\待檢核\_audit_backup.py"` 確認 `MISS / OVER / EMPTY` 皆為 `0`。
2. **防腦補四原則**：先讀逐字稿前後 30 秒原話再改字；核心名詞與編號照抄課程原話與截圖；新規覆蓋必註明來源；每次修改同步雙檔並回讀對應行號。
3. **待辦**：確認兩份文件是否已達最終定案標準，決定是否從 `C:\Trading Vault\待檢核\` 移入正式區，或接續轉譯為 SVG 繪圖規格。

---

## 八、單一修改來源與雙模式投影架構（2027-01-02 最新進度）

> **唯一編輯本體（SSOT）**：`C:\Trading Vault\01_我的交易憲法與SOP\Trading_OS_策略聖經與實戰手冊(編輯即同步工作台).md`
> **同步腳本**：`C:\Trading Vault\System\scripts\sync_md_to_config.py`
> **外掛本體**：`C:\Trading Vault\.obsidian\plugins\trading-os-workbench\main.js`、`styles.css`

### 1. 已定案並落實的單一來源雙模式投影
1. **單一編輯來源（不再維護雙份）**：
   - 主人只需編輯 `Trading_OS_策略聖經與實戰手冊(編輯即同步工作台).md` 上方 `<!-- tos:checks -->` 的 `標題` ＋ `判：`／`做：`／`禁：` 條文。
   - **已全面套用**：三大策略（`reversion`、`squeeze`、`v7`）全數 **12 條** `checks`（`rev_d1`/`1h`/`4h`/`5m`、`sq_path`/`box`/`brk`/`obs`、`v7_range`/`outer`/`pat`/`rr`）已完成單一來源轉寫，第 7 節對應圖說（`REV-02~05`、`BRK-03~06`、`LIQ-03~06`）已全面去重並改由底層 `syncStrategyTriToDiagrams`（`main.js` 與 `sync_md_to_config.py` 共用）自動寫入 `STRATEGY_DIAGRAMS`。
   - `TradingOsView.loadConfig()` 開啟時比對 `.md` 與 `trading-os-config.json` 的 `mtime`，若 `.md` 較新即靜默自動同步。
2. **雙模式顯示規範**：
   - **主工作台／盤中掃描卡片**：顯示完整條文與括號例外細節；隱藏 `判：`／`做：`／`禁：` 文字前綴，改以三色語義點符號（`.is-judge`／`.is-action`／`.is-ban`）區分，括號補充以 `.tos-rule-paren` 降噪。
   - **所有圖解視窗（策略聖經放大 `DiagramZoomModal`、實戰手冊 `StrategyReplayModal`、圖庫視窗）**：共用頂層 `toActionBreakdown(txt)`，自動剝除長括號補充說明，統一只顯示純動作分解 `判 | 做 | 禁`。
3. **SSOT 語法限制**：
   - `verify_trading_os_ssot.py` 以全形分號 `；` 切分 `判：`／`做：` 分段，因此 `判`、`做`、`禁` 句內不可出現全形分號（底層 `_extractTriFromLines` 已自動將句內 `；` 轉為逗號 `，`）。
4. **近期外掛樣式微調**：
   - `styles.css` 末尾新增 `/* === Compact Diagram Source Buttons === */`，以 `!important` 將抽屜標頭按鈕（`.tos-diag-head-actions button.tos-diag-action-btn`）鎖為 `18px` 高 / `10.5px` 字級，並修復 `.tos-inline-jumps` 的 `height: auto` 覆寫。

### 2. 當前狀態與下一步交辦（待主人授權推進）
- **目前進度**：三大策略 12 條 `checks` 單一來源雙模式結構與 `.md` `⏯️` 秒數跳轉連結已全面落盤，並通過 `sync_md_to_config.py`、`node --check`、Node Mock `require(main.js)` 及 `verify_trading_os_ssot.py`（`diagrams=66`）。
- **未上線狀態**：僅更新本機 Vault 與 Obsidian 外掛；**尚未**重新打包 Web Export、**尚未**部署 Cloudflare Workers、**尚未** `git push`。
- **下一步（待主人確認與授權）**：
  1. 確認 Obsidian `Ctrl+R` 實機檢視無誤後，依主人授權執行 Web Export 重打包（`build_web_export.py`）、Cloudflare 部署（`deploy.py`）與雙端瀏覽器驗證。
  2. 評估是否補查「六、10 大虧損疫苗庫」原課出處，以及清理／封存舊 `待檢核/` 目錄下已整併的檔案。
