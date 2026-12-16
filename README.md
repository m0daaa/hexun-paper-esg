# 禾循紙業股份有限公司（HEXUN PAPER）永續發展專區

《569008 企業永續報告書編製實務》第六組（造紙業）期末提案之虛擬公司官網「永續發展專區（對應計畫書 5.1）」與互動展示網站。

## 2 分鐘部署到 GitHub Pages

1. 在 GitHub 建立一個新的公開 Repository（例如 `hexun-paper-esg`）。
2. 將本資料夾 `hexun-paper-site/` 內的所有檔案（`index.html`、`data.html`、`styles.css`、`data.js`、`app.js`、`qr-print.html`、`assets/`）上傳或 `git push` 至 `main` 分支根目錄。
3. 前往 Repository 的 **Settings → Pages**：
   - **Source**：`Deploy from a branch`
   - **Branch**：`main` / `/ (root)` → 按 **Save**。
4. 等待約 1 分鐘即可取得公開網址：`https://<你的帳號>.github.io/hexun-paper-esg/`。
5. 開啟該網址下的 `/qr-print.html`（或直接在本機用瀏覽器開啟 `qr-print.html` 並貼上公開網址），按「列印卡片」即可輸出寬度 11 cm、含禾循紙業標誌的海報專用 QR Code 貼紙。

## 檔案清單
- `index.html`：首頁（v2 故事型首頁：封面、序、01 循環、02 碳費、03 減碳與 NPV、04 ESG 行動、05 移工六語申訴、06 時程、07 預算、常見問題）
- `data.html`：資料室（表 2–37 完整表格、組織圖、雙重重大性矩陣、12 項方案全文、KPI 總表、17 列甘特圖、證書與內控清單；手機上表格自動改為卡片）
- `styles.css`：再生紙肌理編輯排版設計系統（直書標題、撕紙邊緣、底部抽屜）
- `data.js`：同步自 26 頁定稿計畫書之完整數據、甘特圖、KPI 與六語系申訴文字
- `app.js`：兩頁共用的互動模組（循環卡片＋詳細抽屜、碳費四情境、NPV 試算、ESG 方案抽屜、六語申訴、時間軸、矩陣、甘特圖）

> 改版前（v1）的檔案備份在上一層的 `hexun-paper-site-v1-backup/`，不需要上傳。
- `assets/hexun-esg-plan-2026.pdf`：26 頁定稿版《企業永續報告書編製計畫書》PDF
- `qr-print.html`：海報右下角專用 QR Code 列印卡產生器
