# Trading Vault — 個人交易作業系統知識庫

整合四大交易體系知識庫、自研 Obsidian 工作台外掛（Trading OS Workbench）、65 張數據驅動 SVG 視覺手冊、0-Token 本地 FTS5 檢索、Groq 標準 SRT 影音秒播流水線與 Cloudflare Workers 加密網頁版。

---

## 核心目錄結構

| 目錄 | 角色定位 | 備註 |
|---|---|---|
| `01_我的交易憲法與SOP/` | **L0 最高交易憲法**、總控台、虧損疫苗庫、養成 SOP | 所有規則衝突時以此為最高準則 |
| `02_實戰練功與交易帳本/` | 實盤日誌、每日成績單與 `4_A+圖庫_PB/`（現役 **65 張 SVG**：44 實戰＋21 基礎） | 個人帳本由 `.gitignore` 隔離不上雲 |
| `Allen/`、`JeaFx/`、`JLaw/`、`Vesper/` | 四大交易體系整理筆記、原話逐字稿與 MOC 總控台 | Vesper 已完成 EP01–EP30 黃金雙層結構 |
| `.obsidian/plugins/trading-os-workbench/` | **現役工作台外掛 SSOT**（`main.js`、`styles.css`、`manifest.json`） | 內含雙手冊大綱、常駐 Range Server、LRU 預熱 |
| `System/` | 核心腳本（`vault_query.py`、`scripts/transcribe_to_srt.py`、`scripts/svg_chart_kit.py`、`scripts/verify_trading_os_ssot.py`）、`web_export/`、術語表與模板 | 歷史備份外移至 `G:\我的雲端硬碟\Trading_Vault_冷備份_*.zip` |
| `_inbox/` | 外部資料暫存入稿區 | 搭配 `/capture` 入庫後清空 |

---

## AI 規範與 Skills 總表

| 任務場景 | 對應 Skill | 規範範圍 |
|---|---|---|
| 課程轉錄、SRT 與黃金筆記（含 Vesper） | `course-notes`（全域） | 雙層結構（實戰定位精簡＋分鏡詳解秒跳）、雙端 SRT、MOC `[▶️]` 驗收 |
| 65 張實戰／基礎 SVG 製程與稽核 | `trading-svg-engine` | 4 主題色票、1200×640、20px(15pt) 標題、①藍②綠③黃四位一體對色、碰撞斷言 |
| 查詢 Vault 規則與實戰案例 | `vault-rag-router` | L0 憲法優先 ＋ `System/vault_query.py` 0-Token FTS5 微切片檢索 |
| 外部文章／推文快速入庫 | `vault-capture` | `/capture` 結構化萃取、衝突偵測與 FTS5 重建 |
| 跨系統概念對照與缺口發現 | `vault-connect` | `/connect` Allen / Vesper / JLaw 跨體系連結寫回 |
| 外掛熱修、Web Export 部署與 Vault 治理 | `trading-os-release` | 原子寫入、四重驗證、Shim 相容檢查、瀏覽器解密複測、Git 推送紀律 |

---

## 快速驗證與線上版

- **SSOT 完整性驗證**：`python "C:\Trading Vault\System\scripts\verify_trading_os_ssot.py"`
- **0-Token FTS5 檢索**：`python "C:\Trading Vault\System\vault_query.py" "<關鍵詞>"`
- **加密網頁版（Cloudflare Workers）**：`https://allen-trading-os.weng7msn.workers.dev/tos-yjazccjl5q/`（原始打包位於 `System/web_export/`）
