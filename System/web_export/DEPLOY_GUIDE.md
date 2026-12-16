# Allen 課程系統 ＋ Trading OS 靜態網頁部署指南（Cloudflare 免費版）

本架構採用 **「純靜態網站（AES-GCM 密碼加密＋隨機路徑）＋ 免費 Cloudflare Worker（情報中心 CORS 代理）」**，無需購買伺服器、無需綁定信用卡。

---

## 第一步：建立免費 Cloudflare 帳號
1. 前往 [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) 使用 Email 註冊免費帳號並完成信箱驗證。

---

## 第二步：部署情報中心代理（Cloudflare Worker）
1. 登入 Cloudflare 後台左側選單 → 點擊 **「Workers 和 Pages (Workers & Pages)」** → **「建立 (Create)」** → **「建立 Worker」**。
2. 名稱可自訂（例如 `trading-os-proxy`），點選 **「部署 (Deploy)」**。
3. 點擊 **「編輯程式碼 (Edit code)」**，將本資料夾內的 `worker.js` 全選覆寫貼上，點擊右上角 **「部署 (Deploy)」**。
4. 複製畫面顯示的 Worker 網址（格式如 `https://trading-os-proxy.<你的帳號>.workers.dev`）。

---

## 第三步：重新產出帶入 Worker 的靜態網站
1. 打開 `C:\Trading Vault\System\web_export\config.json`（若無則建置時自動產生）：
   - 將 `proxyUrl` 填入剛才複製的 Worker 網址。
   - 確認 `password`（預設或自訂您的訪問密碼）與 `secretSlug`（隨機長路徑）。
2. 執行建置腳本重新打包：
   ```powershell
   python "C:\Trading Vault\System\web_export\build_web_export.py"
   ```
   產出物會更新在 `C:\Trading Vault\System\web_export\dist\`。

---

## 第四步：直接拖曳上傳部署網站（Cloudflare Pages）
1. 回到 Cloudflare 後台 **「Workers 和 Pages」** → **「建立」** → 切換到 **「Pages」** 分頁 → 選 **「使用直接上傳 (Direct Upload)」**。
2. 輸入專案名稱（例如 `allen-trading-os`）→ 建立專案。
3. 將整個 `C:\Trading Vault\System\web_export\dist` 資料夾拖曳進去 → 點擊 **「部署網站」**。
4. 部署完成後，您的專屬限定連結即為：
   `https://allen-trading-os.pages.dev/<secretSlug>/`
   - 根目錄會自動顯示 404 空白拒絕頁，**必須同時知道完整隨機長路徑與訪問密碼** 才能解密進入！
   - 若要更新課程或交易示範，只要在本地重跑 `build_web_export.py` 再拖曳上傳 `dist` 即可。
