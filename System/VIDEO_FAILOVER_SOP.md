---
title: YouTube 失效秒轉災備手冊（Allen 交易倫全體系）
version: v2.0
updated: 2026-12-03
status: standby-ready
tags:
  - 系統文件
  - 災備SOP
  - 影音切換
---
# 🛡️ 日後萬一 YouTube 真的失效，只要跑這 1 行（或對奴才說「啟動影音秒轉備案」）：
```powershell

python "C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\switch_allen_video_links.py" --target local --scope all --dual-header --apply
```
# 🛡️ YouTube 失效秒轉災備手冊（10 秒拉閘復活指南）

> 💡 **戰備定位**：平時維持全庫 YouTube 連結（享手機／多端免設定便利）；**一旦 YouTube 頻道下架、轉私人、封號或網路異常，10 秒內執行本手冊指令，即可讓 Allen 全體系 285 檔、3,170 條影音連結無縫接管復活**。
> 🧭 **核心資產位置**：
> - 影音映射底表：`System/yt_to_gdrive_map.json`（課程 100 支含別名 101 個 YT ID，37.65 GB）
> - 直播映射底表：`System/live_to_gdrive_map.json`（回放直播 108 支，88.92 GB）
> - 一鍵切換引擎：`System/switch_allen_video_links.py`（v2.0 戰備版）
> - 本機串流掛載：`G:\我的雲端硬碟\交易倫_課程影音備份`（Google Drive 桌面版串流，不佔 C 槽）

---
## 一、實測鎖定的技術結論（為什麼選這套規格？）

1. **為何不選「Google Drive 網頁主模式」內嵌播放？**
   - 實測確認：Obsidian 免費版 `Media Extended` **不支援登入私人 Google 帳號**，點擊私人 GDrive 連結會被擋在登入頁；而付費課程亦不宜開放公開連結。
2. **為何選定「`G:\` 本機串流 ＋ 精準中文直寫」為主模式？**
   - 實測確認：`file:///G:/...mp4#t=MM:SS` 透過 Windows 系統層已登入的 Google Drive 桌面版串流，**免費版 `Media Extended` 直接右側分欄秒開、免登入、免廣告、精準秒跳**，且影片維持 100% 私人安全。
   - **精準中文直寫規則**：僅對 Markdown 語法危險字元轉碼（空白 $\rightarrow$ `%20`、半形括號 `(` `)` $\rightarrow$ `%28` `%29`），繁簡中文字、`&`、`+`、`【】` 全數原樣保留。
   - **邊界實測結果**：4 大特殊符號（`()`、空白、`&`、`+`）已全數實測全通；單條連結平均僅 **61 字元**（較傳統全 URL 編碼 284 字元瘦身 **78%**，全庫節省約 70 萬字元，人眼好讀、AI 讀筆記最省 Token）。
3. **手機／平板跨裝置怎麼看？**
   - 開啟 `--dual-header` 參數後，每篇主筆記頁頂導覽列會同步放上雙入口：
     - `💻 本機秒播 (G:\)`（Windows Obsidian 點擊秒開分屏）
     - `☁️ 雲端備份 (GDrive)`（手機／平板點擊自動喚起已登入的 Google Drive App）

---
## 二、緊急啟動流程（YouTube 失效當天，30 秒完成接管）

> ⚠️ **啟動前提**：確認 Windows 右下角「Google Drive 桌面版」已登入並掛載為 `G:` 槽（若換新電腦掛在其他盤符如 `H:`，將下方指令加上 `--drive-letter H` 即可）。

### 步驟 1：演練預覽（不改動任何正式檔，確認命中數與零報錯）
```powershell
python "C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\switch_allen_video_links.py" --target local --scope all --dual-header --self-test --dry-run
```

### 步驟 2：一鍵正式秒轉（自動先打包 zip 完整備份至 `System/backups/`）
```powershell
python "C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\switch_allen_video_links.py" --target local --scope all --dual-header --apply
```
- **覆蓋範圍**：Allen 全體系（主筆記 100 篇 ＋ `交易倫_五大分卷` ＋ 各課 `詳錄/` ＋ `逐字稿/`，實測演練 **285 檔、3,071 條內文連結 ＋ 99 篇頁頂雙入口，殘留 YouTube 0 檔**）。
- **換新電腦盤符不同時**：只需追加 `--drive-letter H`（例如 `--target local --scope all --drive-letter H --dual-header --apply`）。

### 步驟 3：驗收檢查
1. 在 Obsidian 隨手開啟 1 篇正課（如 `v7.0_day1`）與 1 篇含括號課（如 `02_Allen_基礎班(新手村)`），點 1 條時間戳確認右側分欄秒開跳轉。
2. 若未來需要切換至純雲端連結（給無電腦純平板環境）或還原回 YouTube：
```powershell
# 一鍵無損還原回 YouTube
python "C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\switch_allen_video_links.py" --target youtube --scope all --dual-header --apply

# 一鍵切換至純 Google Drive 雲端連結
python "C:\Users\eric\OneDrive\obsidian_note\Trading Vault\System\switch_allen_video_links.py" --target gdrive --scope all --apply
```

---
## 三、日常維護紀律（確保備案永遠 100% 涵蓋）

1. **新課入庫習慣**：未來 Allen 發布新課（如 8.0 正式班）時，下載 MP4 存入 `G:\我的雲端硬碟\交易倫_課程影音備份\` 對應資料夾，並補 1 筆紀錄到 `System/yt_to_gdrive_map.json`（若同一堂課出現舊/新兩個 YT ID，可加至 `alias_yt_ids` 欄位，v2.0 腳本自動識別）。
2. **半年一次冷備份**：目前 208 支影音（約 126.6 GB）存放於單一 Google 帳號，建議每半年將 `G:\我的雲端硬碟\交易倫_課程影音備份` 拷貝一份至外接硬碟，徹底消除單一雲端帳號風險。
3. **非 Allen 資料夾備註**：`JLaw`（23 支）與 `區塊鏈`（3 支）目前尚未納入本備案，日後如有需要可依相同 JSON 格式獨立建表擴充。
