AI BODY COACH — Android PWA

部署到 GitHub Pages：
1. 登入 GitHub，建立一個新的 Public repository，例如 body-coach。
2. 將本 ZIP 解壓縮，把 index.html、manifest.webmanifest、sw.js、icon-192.png、icon-512.png 放在 repository 根目錄。
3. 在 repository 的 Settings → Pages。
4. Build and deployment 選 Deploy from a branch；Branch 選 main，資料夾選 /(root)，按 Save。
5. 等待 GitHub Pages 顯示公開網址，通常是 https://你的帳號.github.io/body-coach/ 。

Android 安裝：
1. 用 Chrome 開啟 GitHub Pages 網址。
2. 點 Chrome 右上角 ⋮ →「安裝應用程式」或「新增至主畫面」。
3. 確認新增，桌面就會出現 BODY COACH 圖示。

資料與限制：
- 飲食、訓練、習慣資料存在該瀏覽器的 localStorage；不會自動同步到其他裝置。
- 請在「我的」定期匯出 JSON 備份。
- 此版本是離線優先的紀錄 App，不含雲端 AI API、照片辨識或帳號登入。
- 這個 ZIP 尚未部署到 GitHub；公開網址需由使用者自己的 GitHub 帳號建立。
