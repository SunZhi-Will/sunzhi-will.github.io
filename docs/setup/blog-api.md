# 留言與人數統計

後端在 `workers/blog-api`：Cloudflare Workers 加 D1 資料庫，使用免費方案。超過免費額度時請求會失敗，不會扣款；網站會自動隱藏人數，文章照常閱讀。

網站沒設定 `NEXT_PUBLIC_BLOG_API_URL` 時，留言區與人數都不顯示。

## 第一次部署

在 `workers/blog-api` 資料夾執行：

1. `npx wrangler d1 create sun-blog`，把回傳的 `database_id` 填進 `wrangler.jsonc`。
2. `npx wrangler d1 migrations apply sun-blog --remote`
3. `npx wrangler deploy`，記下回傳的網址。
4. `npx wrangler secret put HASH_SECRET`，貼上一組隨機字串。
5. `npx wrangler secret put ADMIN_EMAIL`，輸入站長的 Google 信箱。只有這個帳號能進後台。
6. 到 Google Cloud 的「用戶端」建立網頁應用程式，「已授權的 JavaScript 來源」填後台網域，把用戶端 ID 填進 `wrangler.jsonc` 的 `GOOGLE_CLIENT_ID`。不需要用戶端密鑰。
7. 到 GitHub repo 的 Settings、Secrets and variables、Actions、Variables，新增 `NEXT_PUBLIC_BLOG_API_URL`，值是第 3 步的網址，再重新執行網站部署。

想在有新留言時收到 Discord 通知，再執行 `npx wrangler secret put NOTIFY_WEBHOOK`，貼上頻道的 webhook 網址。通知只含文章代號。

## 日常使用

打開 <https://blog-admin.synvize.com>，用站長的 Google 帳號登入，一次有效 7 天：

- 審核、回覆、刪除留言。新留言一律先待確認，按「公開」才會出現在文章下方。
- 「總覽」看每日觀看、熱門文章、訪客從哪裡來（電子報點進來的會單獨列出）。
- 「文章」看每篇的累計觀看與留言，可切換網格（有封面）與列表。標題與封面來自網站的 `/posts.json`，網站部署後自動更新。

## 人數怎麼算

- 同一人同一天看同一頁只算一次，隔天再來會再算一次，網站與後台顯示的「觀看」都是這個數字。
- 不用 cookie，不存 IP。去重用的是每天更換的雜湊值，前天以前的會在有新訪客時自動刪除。留言會保留當天的雜湊值，用來限制洗版。
- 搜尋引擎與常見機器人不計入。
- 從部署那天開始累計，之前的造訪補不回來。

## 本機測試

```bash
cd workers/blog-api
npx wrangler d1 migrations apply sun-blog --local
npx wrangler dev --ip 127.0.0.1 --port 8811 --host 127.0.0.1:8811 --var HASH_SECRET:local ADMIN_EMAIL:owner@example.com GOOGLE_CLIENT_ID:test-client GOOGLE_JWKS_URL:http://127.0.0.1:8812 ADMIN_ORIGIN:http://127.0.0.1:8811 SITE_URL:http://127.0.0.1:4387
```

另開一個終端機執行 `node --test test/api.test.mjs`。

## 後台登入怎麼運作

- 瀏覽器向 Google 登入，後端驗證憑證的簽章、對象、期限與信箱，全部符合才發登入 cookie。
- 換站長：重設 `ADMIN_EMAIL`，舊的登入會立刻失效。
- 要強制所有裝置登出：重設 `HASH_SECRET`。當天的訪客會因此重複計算一次。
