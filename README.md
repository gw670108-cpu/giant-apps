# 巨人應用 GIANT APPS｜官方網站

巨人應用的官方形象網站：介紹網站架設、App 開發、客製化系統、設計與維運等服務，以及目前推出的 **Windows／Android 雙平台《百業倉儲》**，並預留「更多作品陸續登場」的區塊。

全站是 **純靜態網站**（HTML + CSS + JavaScript），沒有建置步驟、沒有 npm 套件，也不需要後端；用瀏覽器直接開 `index.html` 或放到任何靜態主機即可。包含首頁與「百業倉儲」產品專頁（`/baiye/`）。

- **線上網址（公開）**：<https://gw670108-cpu.github.io/giant-apps/>
- **百業倉儲產品專頁**：<https://gw670108-cpu.github.io/giant-apps/baiye/>
- **關於巨人應用專頁**：<https://gw670108-cpu.github.io/giant-apps/about/>
- **GitHub 儲存庫**：<https://github.com/gw670108-cpu/giant-apps>

---

## 1. 快速預覽

- **線上版**：直接開啟 <https://gw670108-cpu.github.io/giant-apps/>（由 GitHub Pages 提供，任何人皆可瀏覽）。
- **直接開啟**：雙擊 `index.html`。
- **本機伺服器（建議）**：

  ```powershell
  cd giant-apps
  python -m http.server 4173
  ```

  然後打開 <http://localhost:4173>。

> 用 `http://localhost` 或線上網址時，複製 Email／需求內容的剪貼簿功能（Clipboard API）可以正常運作；用 `file://` 開啟時會自動退回備援方式。

---

## 2. 目錄結構

```
giant-apps/
├─ index.html                     # 首頁：SVG icon sprite、Hero、服務、百業倉儲、流程、關於、FAQ、聯絡、頁尾
├─ baiye/
│  └─ index.html                  # 百業倉儲產品專頁：產品定位、使用情境、核心功能、畫廊、版本比較、下載、FAQ、聯絡
├─ about/
│  └─ index.html                  # 關於巨人應用專頁：團隊簡介、服務項目、自有產品、做事原則、FAQ、聯絡
├─ README.md
├─ .nojekyll                      # 告訴 GitHub Pages 不要跑 Jekyll，原樣發佈靜態檔
├─ google3c523a79732f96db.html    # Google Search Console 驗證檔（勿刪）
├─ robots.txt                     # 備份用（搜尋引擎只讀網域根目錄的 robots.txt，見第 8 節）
├─ sitemap.xml                    # 網站地圖（首頁 + /baiye/ 產品專頁 + /about/ 關於專頁）
├─ f7b8e8d631c711053568d84c1297809f.txt   # IndexNow 金鑰檔（公開驗證用，勿隨意刪除）
└─ assets/
   ├─ css/
   │  ├─ base.css                # 設計變數、基礎樣式、按鈕、頁首、行動選單、跑馬燈
   │  ├─ hero.css                # 首頁主視覺、雙平台裝置 mockup、App 畫面（container query 等比縮放）
   │  ├─ sections.css            # 服務卡片、產品作品／平台分頁、功能矩陣、合作流程
   │  ├─ layout.css              # 關於、FAQ、聯絡表單、頁尾、浮動按鈕、Toast、燈箱
   │  ├─ responsive.css          # 中斷點（980 / 860 / 760 / 620 / 560px）與 prefers-reduced-motion
   │  └─ product.css             # 百業倉儲產品專頁專用樣式（產品主視覺、版本比較、下載卡、CTA）
   ├─ js/
   │  └─ main.js                 # 選單、滾動效果、平台分頁、畫廊與燈箱、表單寄信、複製、FAQ
   ├─ img/
   │  ├─ logo-mark.svg / favicon.svg / apple-touch-icon.png
   │  ├─ logo-512.png            # 512px 品牌標誌 PNG（JSON-LD Organization logo 用）
   │  ├─ baiye-icon.png          # 百業倉儲 App 圖示（512px）
   │  ├─ og-cover.png            # 1200×630 社群分享封面
   │  └─ work/*.webp             # 6 張 Windows 版實拍截圖（1200px 寬）
   └─ downloads/
      ├─ baiye-warehouse-v1.2.1.apk   # 百業倉儲 Android v1.2.1（約 4 MB）
      └─ baiye-warehouse-windows-free-v1.2.1.zip  # Windows 免費版 v1.2.1（約 12 MB）
```

---

## 3. 上線前必改清單

> 聯絡方式（已設定）：Email `gw670108@gmail.com`、LINE ID `gw670108`（好友連結 `https://line.me/ti/p/~gw670108`）。要更換時，改 `assets/js/main.js` 的 `SITE_CONFIG`（`email`／`lineId`／`lineUrl`）即可同步更新全站連結；`index.html` 內靜態文字與 JSON-LD 也請一併搜尋取代。

1. **網域**：目前線上網址是 GitHub Pages 的 `https://gw670108-cpu.github.io/giant-apps/`，已寫入 `index.html` 的 `canonical`、`og:url`、`og:image`、`twitter:image` 與 JSON-LD `url`。日後改用自訂網域（例如 `giantapps.tw`）時，請把 `index.html` 內這 5 處網址一起換掉，並在 repo 的 Settings → Pages 設定 Custom domain。
2. **社群分享網址已是完整網址**：`og:image`、`twitter:image` 已指向 `https://gw670108-cpu.github.io/giant-apps/assets/img/og-cover.png`（1200×630）。若改了網域，記得同步更新。
3. **補上隱私權政策／服務條款頁面**：目前沒有隱私權頁面；若要把 Android App 上架 Google Play，或網站會投放廣告、收集分析數據，請先補上。
4. **Windows／Android 免費版下載**：已放上 `assets/downloads/baiye-warehouse-windows-free-v1.2.1.zip` 與 `assets/downloads/baiye-warehouse-v1.2.1.apk`，產品區標題簡介、Windows 分頁、Android 分頁與 `/baiye/` 產品專頁皆提供直接下載按鈕；Windows 免費版為獨立資料夾、獨立 exe，內建 10 款商品上限與首次啟動示範資料。更新版本時替換下載檔、HTML 內的版本文字、`a[download]` 與 JSON-LD。
5. **Android 版本更新**：替換 `assets/downloads/` 的 APK 檔名與版本（HTML 內的 `v1.2.1` 文字、`data-*`、`android-meta`、JSON-LD），並同步更新 `a[download]` 的檔名。

---

## 4. 部署方式

整包 `giant-apps/` 就是網站根目錄，無需建置指令，發佈目錄選根目錄即可：

- **GitHub Pages（目前已使用）**：repo 為 `gw670108-cpu/giant-apps`（公開），`main` 分支根目錄已開啟 Pages。更新網站只要在 `giant-apps/` 內提交並推送到 `main`，約 1～2 分鐘後自動生效：

  ```powershell
  cd giant-apps
  git add -A
  git commit -m "更新內容"
  git push
  ```

- **GitHub Pages 根目錄 repo**：`gw670108-cpu/gw670108-cpu.github.io`（公開）只放幾樣東西：
  - `robots.txt`：搜尋引擎只讀取網域根目錄的 `/robots.txt`，這裡指向本頁的 sitemap 並阻擋 APK 被當網頁收錄。
  - `index.html`：把 `https://gw670108-cpu.github.io/` 自動轉址到 `https://gw670108-cpu.github.io/giant-apps/`（短網址）。
  - `<IndexNow 金鑰>.txt`：IndexNow 網域層級金鑰檔（`https://gw670108-cpu.github.io/f7b8e8d631c711053568d84c1297809f.txt`），用來提交根目錄與 `/giant-apps/` 兩個網址。
- **Netlify**：把 `giant-apps` 資料夾拖進 Netlify Drop，或連結 Git repo（Build command 留空、Publish directory 設為 `giant-apps` 或 `.`）。
- **Cloudflare Pages**：直接上傳 `giant-apps/` 資料夾，或連結 Git repo（Framework preset：None）。
- **任何靜態主機**：把 `giant-apps/` 內的檔案上傳到網站根目錄即可（Apache / Nginx / cPanel 皆可）。

---

## 5. 互動與功能說明

| 位置 | 行為 |
| --- | --- |
| 頁首導覽 | 桌機版（> 1020px）顯示完整導覽；≤ 1020px 切換為漢堡選單（含遮罩、`Esc` 關閉、點連結自動收合、鎖定背景捲動）。捲動時有進度條、列高縮小、目前區段高亮。 |
| 首頁主視覺 | 左側文案＋右側 Windows 視窗畫面與 Android 手機 mockup（純 CSS/容器查詢繪製的百業倉儲介面示意）＋浮動徽章。 |
| 服務卡片 | 4 張卡片（網站架設／App 開發／客製化系統／設計與維運）。點「聊聊…」會跳到聯絡區，**自動勾選對應主題**並高亮表單。 |
| 產品作品 | 深色區塊＋ Windows／Android 分頁（支援滑鼠與鍵盤 `←` `→` `Home` `End`）。產品標題簡介提供「下載 Windows 免費版」與「下載 Android 免費版」直接下載按鈕；Windows 分頁：6 張截圖縮圖切換、上／下一張循環播放、點大圖或右上角放大鈕開啟燈箱（`Esc` 關閉、`←` `→` 切換、可點背景關閉、焦點還原），並提供 Windows 免費版 ZIP 下載與完整版聯絡入口。Android 分頁：Android 免費版 APK 直接下載、Windows 免費版下載、功能清單與方案說明。 |
| 更多作品 | 「NEXT UP」區塊文案與 CTA 可日後直接複製卡片新增作品。 |
| 合作流程／關於／FAQ | 4 步驟流程、價值觀卡片、6 題 FAQ（一次只展開一題）。 |
| 聯絡表單 | **無後端**。送出時驗證必填欄位，組成需求內容後以 `mailto:` 開啟使用者的郵件程式（收件人為 `SITE_CONFIG.email`，即 `gw670108@gmail.com`）；同時在表單下方顯示狀態與「複製需求內容」按鈕。若複製 API 不可用，會自動選取需求內容並提示按 `Ctrl+C`／`⌘+C`。表單下方的備註也提供 Email 與 LINE 連結。 |
| 其他 | 聯絡區可直接複製 Email 與 LINE ID（`gw670108`），LINE ID 另連到好友連結 `https://line.me/ti/p/~gw670108`；頁尾同步列出 Email 與 LINE；回到頁首按鈕、Toast 提示、跳至主要內容（skip link）、`prefers-reduced-motion` 減少動態效果、JSON-LD 結構化資料（含 `email` 與 LINE `sameAs`）。 |

### 想改成「站內收信」？

目前表單靠 `mailto:`，使用者必須有設定郵件程式才會跳出寄信視窗。若希望訪客直接在網頁上送出，可以把 `contactForm` 的 submit 處理改成呼叫第三方表單服務（例如 Formspree、Getform、Netlify Forms、Cloudflare Pages Functions），或自行接 API。

### 想改配色／字體

所有設計變數集中在 `assets/css/base.css` 的 `:root`（`--ink`、`--paper`、`--orange`、`--gold`、`--teal`、字體、圓角、container 寬度等），改一處即可全站套用。各區段樣式依照 `index.html` 載入順序拆分在 `base.css` → `hero.css` → `sections.css` → `layout.css` → `responsive.css`。

### 想改服務／產品內容

所有文案都在 `index.html`，以註解標示區段（`===== Services =====`、`===== Work / Product =====` 等）。`data-interest` 連結的值需對應表單 `input[name="topic"]` 的 `value`；`data-message` 會在需求說明為空時預填。

---

## 6. 素材與資料來源

- **Windows 版截圖**：`deepseek-harness/default-workspace/inventory-app/docs/` 的實拍 PNG，轉成 1200px 寬 WebP（quality 84）放在 `assets/img/work/`，檔名：`dashboard`、`products`、`sale-variant`、`stocktake`、`sales`、`settings`。
- **Android APK**：`百業倉儲-v1.2.1/百業倉儲-v1.2.1.apk`，重新命名為 `assets/downloads/baiye-warehouse-v1.2.1.apk`（4,145,022 bytes）。版本資訊：v1.2.1、Android 7.0（API 24）以上、套件名稱 `com.baiye.warehouse`。
- **Windows 免費版 ZIP**：`inventory-app/tools/build_windows_free.py` 建置，來源輸出資料夾 `C:\Users\user\Documents\百業倉儲-免費版-v1.2.1\`，網站檔名 `assets/downloads/baiye-warehouse-windows-free-v1.2.1.zip`（約 12.7 MB）。版本資訊：v1.2.1、Windows 10／11 64 位元、免安裝單一 exe；免費版最多 10 款商品，JSON 備份還原免費，完整版解鎖不限商品數／照片／CSV 匯出。
- **App 圖示**：`百業倉儲-v1.2.1/store-icon-512.png` → `assets/img/baiye-icon.png`。
- **品牌標誌／favicon／OG 封面**：本站自製（`logo-mark.svg`、`favicon.svg`、`logo-512.png`、`apple-touch-icon.png`、`og-cover.png` 1200×630）。
- **字體**：Google Fonts 的 Archivo 與 Noto Sans TC（SIL Open Font License）。沒有網路時會退回系統字體（微軟正黑體／PingFang TC 等），版面仍可正常使用。
- **內容依據**：Windows 版 `README.md`（Windows 10／11 64 位元、SQLite、ZIP 備份、CSV 匯出、USB／藍牙掃描器）與 Android `百業倉儲-v1.2.1/交付說明.md`（免費版 10 款商品上限、專業版解鎖無限商品／商品照片／CSV 匯出、JSON 備份還原、離線使用、相機掃碼）。

---

## 7. 檢查清單（發佈前）

- [x] 全站聯絡方式已改為實際 Email `gw670108@gmail.com` 與 LINE ID `gw670108`，且沒有殘留舊佔位信箱（可搜尋 `hello@giantapps.tw` 確認）。
- [x] `og:url`、`og:image`、`twitter:image`、`canonical` 已改為完整線上網址（`https://gw670108-cpu.github.io/giant-apps/`）。
- [x] 已確認 Android APK 與 Windows 免費版 ZIP 下載連結與版本文字一致（`assets/downloads/baiye-warehouse-v1.2.1.apk`、`assets/downloads/baiye-warehouse-windows-free-v1.2.1.zip`）。
- [ ] 已在手機（iOS Safari／Android Chrome）與桌機瀏覽器實際看過版面、選單、表單與燈箱。
- [ ] 若要上架 Google Play，已補上隱私權政策頁與正式網域。
- [ ] 用真實信箱測試過表單：送出後郵件程式的收件人、主旨、內容是否正確（收件人應為 `gw670108@gmail.com`）。
- [ ] 已用 LINE 搜尋 ID `gw670108` 或開啟好友連結，確認可以加到正確的帳號。
- [x] 已提交 IndexNow（Bing 等搜尋引擎）；Google 需依「第 8 節」用你的 Google 帳號完成 Search Console 驗證與提交 sitemap。

---

## 8. 讓搜尋引擎收錄（SEO）

### 已經內建
- `title`、`description`、`keywords`、`robots`（`index, follow, max-image-preview:large`）、`googlebot`、`canonical`。
- Open Graph／Twitter Card：`og:url`、`og:image`（1200×630 絕對網址）、`og:image:alt`、`twitter:image:alt`。
- JSON-LD 結構化資料（`@graph`）：首頁有 `Organization`（含 logo、email、LINE、GitHub `sameAs`）、`WebSite`、`WebPage`、`SoftwareApplication`（百業倉儲，含版本、作業系統、功能清單、Windows 免費版 ZIP 與 Android APK 下載網址）、`FAQPage`（8 題，與頁面文字一致）；`/baiye/` 另有 `BreadcrumbList`、`SoftwareApplication`（含 `offers` 免費版、6 張截圖）、`FAQPage`（8 題）與 `WebPage`；`/about/` 有 `AboutPage`、`BreadcrumbList`、`Organization`（含 `areaServed`、`makesOffer`）與 `FAQPage`（4 題）。
- `sitemap.xml`（首頁 + `/baiye/` + `/about/` 三頁）、`apple-touch-icon.png`；真正生效的 `robots.txt` 在根目錄 repo `gw670108-cpu.github.io`（指向本頁 sitemap 並阻擋 APK 被當網頁收錄），`giant-apps/robots.txt` 只是備份；`https://gw670108-cpu.github.io/` 會自動轉址到本頁。
- 全站文字都在 HTML 內（非 JS 產生），每頁各只有一個 `h1`，圖片有 `alt`、`width`、`height`；首頁與產品專頁互相以描述性錨文字連結（「查看百業倉儲完整介紹與下載」／「百業倉儲」）。

### IndexNow（Bing／Yandex／Seznam／Naver 等）
金鑰檔：`f7b8e8d631c711053568d84c1297809f.txt`（內容就是金鑰；公開是正常設計，**不要刪除**）。兩個 repo 都有這個檔：`giant-apps/` 內的一份供子路徑驗證，根目錄 repo `gw670108-cpu.github.io` 的一份供整個網域驗證。已提交 `https://gw670108-cpu.github.io/giant-apps/`、`https://gw670108-cpu.github.io/giant-apps/baiye/`、`https://gw670108-cpu.github.io/giant-apps/about/` 與 `https://gw670108-cpu.github.io/`；之後更新內容可再推送一次：

```powershell
$body = @{
  host = "gw670108-cpu.github.io"
  key = "f7b8e8d631c711053568d84c1297809f"
  keyLocation = "https://gw670108-cpu.github.io/f7b8e8d631c711053568d84c1297809f.txt"
  urlList = @(
    "https://gw670108-cpu.github.io/giant-apps/",
    "https://gw670108-cpu.github.io/giant-apps/baiye/",
    "https://gw670108-cpu.github.io/giant-apps/about/",
    "https://gw670108-cpu.github.io/"
  )
} | ConvertTo-Json
Invoke-RestMethod -Uri "https://api.indexnow.org/indexnow" -Method Post -ContentType "application/json; charset=utf-8" -Body $body
```

### Google（需要你的 Google 帳號手動做一次）
Google 沒有匿名提交 API，請用你的 Google 帳號完成（約 3 分鐘）：

1. 開啟 <https://search.google.com/search-console>，點「新增資源」→ 選「**網址前置字元**」→ 輸入 `https://gw670108-cpu.github.io/giant-apps/`。
2. 驗證方式選「**HTML 標記**」，複製 Google 給的 `<meta name="google-site-verification" content="...">`。
3. 把那段貼到 `index.html` 的 `<head>` 裡（建議放在 `<meta name="robots">` 下方），在 `giant-apps/` 執行 `git add -A`、`git commit -m "Add Google Search Console verification"`、`git push`。
4. 等 1～2 分鐘後回到 Search Console 按「驗證」。
5. 左側「Sitemaps」→ 輸入 `sitemap.xml` → 提交。
6. （選用）上方搜尋框貼上 `https://gw670108-cpu.github.io/giant-apps/` →「要求建立索引」。

之後每天可在 Search Console 的「網頁索引」查看收錄進度（通常數天到數週）。Bing 也可在 <https://www.bing.com/webmasters> 用相同方式新增網站（直接匯入 Search Console 即可）。
