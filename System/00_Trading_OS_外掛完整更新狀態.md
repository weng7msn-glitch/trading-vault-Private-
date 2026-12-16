---
type: workbench_ai_sync
plugin_id: trading-os-workbench
version: 2.0.0
updated_at: "2026/12/16 12:49:14"
---

# 🤖 Trading OS Workbench 外掛完整更新狀態（AI 同步檔）

> 本文件由外掛打包／同步腳本（`scripts/sync-gemini-status.mjs`）自動生成並即時寫入 Google Drive，供外部 Gemini 隨時掌握外掛最新架構、功能規則與改版狀態。

---

## 1. 基本身分與部署路徑

- **外掛名稱**：Trading OS Workbench（`trading-os-workbench`）
- **目前版本**：`v2.0.0`
- **最後同步時間（台北）**：2026/12/16 12:49:14
- **原始碼工作區**：`c:\Users\eric\.gemini\test\trading-os-workbench`
- **Obsidian 安裝路徑**：`C:\Trading Vault\.obsidian\plugins\trading-os-workbench`
- **建置指令**：`npm run build (node esbuild.config.mjs production)` ｜ `npm run dev (node esbuild.config.mjs)` ｜ `npm run typecheck (tsc --noEmit --skipLibCheck)` ｜ `npm run test (vitest run)` ｜ `npm run sync:gemini (node scripts/sync-gemini-status.mjs)` ｜ `npm run release:zip (node scripts/pack-release.mjs)`

### Vault 資料目錄契約
- **交易日誌**：`02_實戰練功與交易帳本/1_單筆交易日誌`
- **每日成績單（DRC）**：`02_實戰練功與交易帳本/2_每日成績單_DRC/YYYY-MM-DD_DRC.md`
- **看圖作業（HW）**：`02_實戰練功與交易帳本/3_看圖作業_HW`
- **A+ Playbook 圖庫**：`02_實戰練功與交易帳本/4_A+圖庫_PB`（策略圖解自動覆蓋目錄：`4_A+圖庫_PB/策略圖解/<代號>.png`）
- **模板目錄**：`02_實戰練功與交易帳本/模板`（含 `模板_每日成績單_DRC.md`）

---

## 2. 最新功能規則與近期重要變更摘要

### ⚔️ 今日作戰（Ops）
- **頂部紅標數據避雷橫幅（`renderIntelBanner`）**：
  - 當日尚有**未公布或公布中（15 分鐘內）**之 `High` 紅標數據（含利率決議、非農、CPI/PCE、GDP 等所有紅標）→ 統一顯示 **紅框紅底紅字（`.is-ban`）**，與「🔴 紅標數據」文字對齊。
  - 當日所有紅標數據皆已公布超過 15 分鐘 → 退回**中性外框**避免全日警覺疲勞。
  - 日曆離線異常（`calError`）→ **黃框（`.is-warn`）**；無紅標數據 → **綠框（`.is-ok`）**。
- **持倉中極簡提醒膠囊（`.tos-top-pos-pill`）**：與至頂「⚔️ 今日作戰」分頁列同行吸頂顯示（空手時完全隱藏，零佔位）；有未平倉單時顯示於分頁列右側，懸停顯示持倉明細與策略保護提醒（BE / 時間止損），點擊直接開啟交易單。
- **今日候選品種決策單（`custom-modules: watchlist`）**：可於編排模式新增至任意分頁，盤前快速切換 6 大品種「⏳ 待看 / 🎯 等警報 / 🚫 跳過」與一句理由，跨日自動重置。
- **開倉閘門（7 題檢核）**：未全數勾選時鎖定狀態為「只要有一題未答，寧可空手。」，同步呈紅底紅框紅字警示。
- **手數試算（Position Sizer）**：已完成「四支柱」視覺校正——統一中性微卡底色與邊框、固定標籤（目前商品／餘額／風險／點值／止損）降噪為 `--tos-text-dim`、保留 `1px` 純色左側條（風險青、目標綠）、移除發光 `box-shadow`、鐵律條統一 `4%` 淡紅底＋`1px` 純紅左線。
- **今日 DRC 結算（`ensureAndSaveDrc`）**：
  - 點擊「💾 暫存草稿」或「🏁 結算並標記完成」時，自動彙整當日所有**已平倉交易單**，同步寫入 frontmatter：`trades_count`、`day_r`（兩位小數）、`day_pnl_usd`（淨盈虧）、`rule_violations`。
  - 若當日 `YYYY-MM-DD_DRC.md` 尚未存在，首次建檔會自動套用 `模板_每日成績單_DRC.md`。
  - 底部三顆操作按鈕並排：**`📄 原檔`**｜**`💾 暫存草稿`**｜**`🏁 結算並標記完成`**。

### 📐 策略聖經（Strategy）
- **頂部卡片合併與可收闔**：三軌策略切換卡（`動能回流`／`動能壓縮破位`／`v7.0 流動性系統`）與對應之**原課鐵律橫幅**已合併於同一張 `strat_selector` 卡片內，並加上可收闔標題（`📐 三軌策略切換、原課鐵律`）。
- **收闔狀態顯示**：卡片收闔時，當前選擇的策略名稱徽章緊接在標題文字正後方顯示；已移除「切此策略去作戰」按鈕，鐵律橫幅色彩濃度對齊生涯地圖 `NEXT` 推進條（`7%` 底＋`36%` 語意框＋`1px` 純色左線）。
- **進場硬標準**：已移除右上角 `01`/`02` 編號徽章，全面套用 `1px` 純色左線與高可讀性內文對比。
- **點擊圖說系統（`src/view/strategy-diagrams.ts`）**：為三大策略之 `subSetups`（14 項子招式）、`checks`（12 項進場硬標準）與核心空間 `timeline` 節點建立高易讀性極簡幾何 SVG 圖解（字級 11–12px 短標＋✅/❌ 對比），每張圖說皆標註 Vault 真實課程影片時間戳（點擊直達對應筆記）；支援 `02_實戰練功與交易帳本/4_A+圖庫_PB/策略圖解/<REV-01..LIQ-07 或 diagramKey>.png` 自動覆蓋與點擊放大預覽。
- **圖說 4 步 QA 核對規範（Pre-flight Audit）**：① 時框與位置對齊 ② 動作與方向一致 ③ 必要元素最小化 ④ 紅線不灌水（單句短警語）。

### 📒 交易總帳本（Ledger）
- **最近 7 天 DRC**：標題列右側僅保留「心流均分」與「累計 R」摘要徽章（已移除冗餘「目標 X/Y」徽章）。
- **交易日曆**：格內以雙行同時顯示當日 `±X.XR` 與 `±$金額`（`is-dual`）。

---

## 3. 六大分頁與全卡片結構（共 6 分頁／26 張內建卡片）

### ⚔️ 今日作戰 (ops)（6 張）
| 卡片 ID | 顯示名稱 | 預設欄寬 | 編輯區段 |
|---|---|---|---|
| `ops_gate` | 🚦 盤中開倉閘門 | `1/3` | `ops_gate` |
| `ops_sizer` | 🧮 手數試算 | `1/3` | `ops_sizer` |
| `ops_drc` | 🌙 今日 DRC 結算 | `1/3` | `display_only` |
| `ops_rx` | 💊 疫苗處方 | `2/3` | `ops_vaccines` |
| `ops_viol` | 🚨 近期違紀次數 | `1/3` | `display_only` |
| `ops_playbook` | 🖼️ A+ 每日視覺錨定 | `full` | `ops_playbook` |

### 📡 每日資訊 (intel)（4 張）
| 卡片 ID | 顯示名稱 | 預設欄寬 | 編輯區段 |
|---|---|---|---|
| `intel_ctrl` | 📡 Allen 每日即時作戰資訊 | `1/2` | `display_only` |
| `intel_tz` | 🕒 紐約基準時區、Killzones | `1/2` | `intel_tz` |
| `intel_cal` | 📅 核心數據避雷日曆 | `full` | `display_only` |
| `intel_mkt` | 📊 6 大品種結構位 | `full` | `display_only` |

### 📐 策略聖經 (strategy)（3 張）
| 卡片 ID | 顯示名稱 | 預設欄寬 | 編輯區段 |
|---|---|---|---|
| `strat_selector` | 📐 三軌策略切換、原課鐵律 | `full` | `strat_selector` |
| `strat_left` | 📺 看盤結構、原課硬標準 | `1/2` | `strat_left` |
| `strat_right` | 🎯 子招式戰績、持倉時間軸 | `1/2` | `strat_right` |

### 📒 交易總帳本 (ledger)（3 張）
| 卡片 ID | 顯示名稱 | 預設欄寬 | 編輯區段 |
|---|---|---|---|
| `ledger_main` | 📒 交易總帳本 | `full` | `ledger_symbols` |
| `ledger_cal` | 📅 交易日曆 | `2/3` | `ledger_tz` |
| `ledger_drc` | 🌙 最近 7 天 DRC | `1/3` | `display_only` |

### 📊 數據儀表板 (stats)（5 張）
| 卡片 ID | 顯示名稱 | 預設欄寬 | 編輯區段 |
|---|---|---|---|
| `stats_overview` | ⏱️ 戰情統計、北極星 KPI | `full` | `stats_overview` |
| `stats_curve` | 📈 累計 R 淨值曲線 | `2/3` | `display_only` |
| `stats_donut` | 🍩 盈虧分佈環圖 | `1/3` | `display_only` |
| `stats_left` | 🧭 策略／品種表現 | `1/2` | `stats_left` |
| `stats_right` | 🎯 評級／時段／切片 | `1/2` | `stats_right` |

### 🗺️ 生涯地圖 (map)（5 張）
| 卡片 ID | 顯示名稱 | 預設欄寬 | 編輯區段 |
|---|---|---|---|
| `map_gates` | 🏁 生涯五關進度（必修課＋Gate 1～4） | `full` | `map_gates` |
| `map_series` | 📚 Allen 主線課程進度 | `2/3` | `map_series` |
| `map_links` | 🧭 系統入口、捷徑 | `1/3` | `map_links` |
| `map_hw` | ✍️ 畫圖作業 HW 資料庫 | `1/2` | `map_hw` |
| `map_pb` | 🎯 A+ 圖庫 PB 資料庫 | `1/2` | `map_pb` |

---

## 4. 當前外掛運行設定摘要（非敏感）

- **目前啟用策略 ID**：`reversion`
- **佈景主題 / 主色 / 密度**：`classic` / `emerald` / `compact`
- **快搜列**：關閉
- **自訂卡片標題數**：0 項
- **已自訂編排分頁**：無（全採預設佈局）
- **自訂強化模組數**：0 個

---

## 5. 最近 Git 變更紀錄

- `58e254f` 2026-12-16｜chore: initialize v2.0.0 baseline (diagram zoom, horizontal caption, slate theme)

---

## 6. 原始碼檔案地圖（`src/`）

| 檔案路徑 | 行數 |
|---|---|
| `src/core/defaults.ts` | 44 |
| `src/core/layout.ts` | 228 |
| `src/core/metrics.ts` | 116 |
| `src/core/time.ts` | 149 |
| `src/core/types.ts` | 212 |
| `src/main.ts` | 216 |
| `src/modals/card-settings.ts` | 127 |
| `src/modals/module-picker.ts` | 310 |
| `src/modals/settings-tab.ts` | 187 |
| `src/modals/setup-wizard.ts` | 224 |
| `src/modals/unified-editor.ts` | 1528 |
| `src/styles/base.css` | 4660 |
| `src/styles/hearth-upgrade.css` | 4613 |
| `src/view/command-bar.ts` | 235 |
| `src/view/custom-modules.ts` | 516 |
| `src/view/layout-host.ts` | 359 |
| `src/view/playbook-card.ts` | 111 |
| `src/view/strategy-diagram-data.ts` | 2194 |
| `src/view/strategy-diagrams.ts` | 854 |
| `src/view/theme-engine.ts` | 224 |
| `src/workbench-runtime.ts` | 5206 |
