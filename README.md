# CampusFlow｜大學生活儀表板

專為大學生設計的純前端校園生活整合網站，適合直接部署至 **GitHub Pages**。不需後端伺服器，所有資料皆自動儲存於瀏覽器 `localStorage`，並支援 JSON 備份匯出與一鍵範例資料載入。

## 核心功能

1. **即時課堂雷達（Live Banner）**
   - 自動計算「正在上課中（含剩餘下課時間）」或「距離下一堂課還有多久」。
   - 顯示下一堂課的教學大樓與教室編號，並同步統計近期急迫 DDL 與預估 GPA。

2. **互動式課表 ＆ 教室快速查詢**
   - 支援週一～週五（可切換顯示週六）節次課表，自動合併連堂時段。
   - 依課名、教授、教室大樓即時搜尋與大樓快速篩選標籤。
   - 點擊課程即可編輯基本資訊、查看/紀錄**評分標準**與**課程筆記**，或一鍵為該課程建立 DDL。

3. **DDL 看板 ＆ 月曆行事曆**
   - **緊急程度看板**：自動分類為「今天到期＆已逾期」、「本週到期」、「本月到期」、「更晚之後」與「已完成」。
   - **月曆檢視**：在月曆中呈現各日截止任務，點擊日期可查看當日行程或直接新增 DDL。
   - 支援提醒標籤（`分組報告`、`個人作業`、`需上台`、`期中考試`、`期末考試`、`小考`）、依課程篩選與總完成進度條。

4. **學分門檻 ＆ GPA 即時試算**
   - 自動同步課表中的課程與學分數（依「必修」、「選修」、「通識」分類）。
   - 支援 **4.5 制（預設，東華等第制）**、**4.3 制** 與 **4.0 制** 切換，輸入百分制分數可自動換算等第並試算「本學期 GPA」與「預估總累積 GPA」。
   - 支援自訂畢業總學分與各類別門檻，即時顯示目前進度與尚缺學分。

## 專案結構

```text
.
├── index.html          # 主頁面結構與 Modal 視窗
├── css/
│   └── styles.css      # 響應式版面、淺色／深色主題樣式
├── js/
│   ├── store.js        # localStorage 狀態管理與範例資料生成
│   ├── timetable.js    # 互動式課表、教室查詢與即時下堂課計算
│   ├── ddl.js          # DDL 看板、月曆視圖與倒數計算
│   ├── gpa.js          # 畢業學分進度與 GPA 試算邏輯
│   └── app.js          # 主控制器、頁籤切換、JSON 匯出／匯入
└── README.md
```

## 本機預覽

直接雙擊開啟 `index.html`，或在專案資料夾執行簡易靜態伺服器：

```bash
python3 -m http.server 8080
```

接著在瀏覽器開啟 `http://localhost:8080`。

## 部署到 GitHub Pages 步驟

1. 在 GitHub 建立一個新的公開（Public）Repository（例如 `campus-flow`）。
2. 將本專案檔案上傳或 Push 到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Initial commit: CampusFlow college dashboard"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的Repository名稱>.git
   git push -u origin main
   ```
3. 進入 GitHub Repository 的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 選擇 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`，點擊 **Save**。
5. 等待約 1～2 分鐘，頁面頂端會顯示專屬網址 `https://<你的帳號>.github.io/<你的Repository名稱>/`。
