# Cloudflare 重新部署与 Google 索引恢复指南

本文以 `https://gradequartzsand.com` 为唯一正式地址，推荐部署到 Cloudflare Pages。项目已经生成静态预渲染 HTML，因此访客获得 React 交互，搜索引擎首次请求也能直接读取完整正文。

## 一、这次索引失效的原因

2026-09-06 对线上站点与旧源码的检查发现：

1. `http://gradequartzsand.com/` 与 `https://gradequartzsand.com/` 都返回 `200 OK`。HTTP 没有永久跳转到 HTTPS，Google 会看到两个协议版本。
2. Search Console 截图中使用的是 `http://gradequartzsand.com/` URL 前缀属性，而正式页面应统一为 HTTPS。该属性也看不到 HTTPS 版本的完整数据。
3. 线上 `/sitemap.xml` 内的全部地址仍是旧的 `little-shadow-2575.wangfuming666.workers.dev` 域名。
4. 旧源码使用了 `robot.txt`，正确文件名必须是根目录下的 `robots.txt`。
5. 线上 `/robots.txt` 只有 Cloudflare Content Signals 说明，没有站点地图地址。Cloudflare 在源站没有有效 `robots.txt` 时会生成这类内容。
6. `www.gradequartzsand.com` 当前没有 DNS 解析。
7. 旧页面没有自引用 canonical，HTTP、HTTPS、旧 Worker 域名与 `.html` 地址之间缺少一致的首选版本信号。

新项目已经修复第 3、4、5、7 项，并包含旧 `.html` 路径到无扩展名路径的 `301` 规则。第 1、2、6 项需要在 Cloudflare 与 Search Console 控制台中完成。

Cloudflare 托管 robots 的行为说明：<https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/>

Google canonical 说明：<https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls>

## 二、本地构建与检查

建议安装 Node.js 22.12 或更新的 Node 22 LTS，然后在项目根目录运行：

```powershell
npm ci
npm test
npm run audit
npm run build
```

可部署文件全部位于 `dist`。不要上传整个项目，也不要只上传 `src`。

本地预览：

```powershell
npm run preview -- --host 127.0.0.1 --port 4173
```

访问 `http://127.0.0.1:4173/`。部署前至少检查首页、Company、Products、Technology、Applications、Contact 和一个不存在的路径。

## 三、推荐方式：Cloudflare Pages + Git 自动部署

Cloudflare 官方 Vite/Pages 流程：<https://developers.cloudflare.com/pages/framework-guides/deploy-a-vite3-project/>

1. 将当前项目提交到一个私有 GitHub 或 GitLab 仓库。不要提交账号密码、API Token、`.env` 或 `node_modules`。
2. 登录 Cloudflare，进入 `Workers & Pages`。
3. 选择 `Create application`，再选择 `Pages` 和 `Import an existing Git repository`。
4. 选择仓库和生产分支，例如 `main`。
5. 构建设置填写：
   - Framework preset：`Vite`
   - Build command：`npm run build`
   - Build output directory：`dist`
   - Root directory：留空，除非仓库内还有上级目录
6. 环境变量可添加 `NODE_VERSION=22.12.0`。
7. 点击 `Save and Deploy`。以后每次推送生产分支都会自动重新构建与发布，Pull Request 会得到独立预览地址。

## 四、不使用 Git：直接上传 dist

Cloudflare 官方 Direct Upload 说明：<https://developers.cloudflare.com/pages/get-started/direct-upload/>

控制台方式：

1. 先运行 `npm run build`。
2. 进入 `Workers & Pages`，创建或打开 Direct Upload Pages 项目。
3. 选择 `Create a new deployment`。
4. 上传整个 `dist` 文件夹，而不是项目根目录。

Wrangler 方式：

```powershell
npx wrangler login
npx wrangler pages deploy dist --project-name=你的Pages项目名
```

如果已有 Pages 项目，必须继续使用原项目名，否则会产生第二个站点。

## 五、绑定正式域名

Cloudflare 官方自定义域名说明：<https://developers.cloudflare.com/pages/configuration/custom-domains/>

1. 打开 Pages 项目，进入 `Custom domains`。
2. 选择 `Set up a domain`，输入 `gradequartzsand.com`。
3. 按控制台提示激活。域名已经由 Cloudflare 管理时，控制台会自动创建所需 DNS 记录。
4. 不要只在 DNS 页面手动创建一个 CNAME 而不先关联 Pages 项目；Cloudflare 官方说明这种做法可能产生 `522`。
5. 再将 `www.gradequartzsand.com` 添加为该 Pages 项目的自定义域名，使其获得有效 DNS 与证书。
6. 在 `Rules` → `Redirect Rules` 创建一个永久重定向：`www.gradequartzsand.com/*` 到 `https://gradequartzsand.com/$1`，状态码选择 `301`，并保留查询字符串。

正式 canonical 选用无 `www` 的 HTTPS 地址。不要让 `www` 和裸域名长期同时返回相同的 `200` 页面。

## 六、强制 HTTPS 与 TLS

Cloudflare 官方 Always Use HTTPS 说明：<https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/>

1. 进入站点的 `SSL/TLS` → `Overview`，确认加密模式不是 `Off` 或 `Flexible`。有自管源站时优先使用 `Full (strict)`。
2. 进入 `SSL/TLS` → `Edge Certificates`。
3. 打开 `Always Use HTTPS`。
4. 确认 TLS 1.3 已开启，并将最低 TLS 版本设为 TLS 1.2。
5. 项目 `_headers` 已发送一年期 HSTS，但没有启用 `includeSubDomains` 或 `preload`。只有在所有子域名长期稳定支持 HTTPS 后，才考虑在 Cloudflare 控制台扩大 HSTS 范围。

验证 HTTP 已经永久跳转：

```powershell
curl.exe -I http://gradequartzsand.com/
```

期望看到 `301` 或 `308`，并包含：

```text
Location: https://gradequartzsand.com/
```

## 七、部署后的必要验证

```powershell
curl.exe -I https://gradequartzsand.com/
curl.exe https://gradequartzsand.com/robots.txt
curl.exe https://gradequartzsand.com/sitemap.xml
curl.exe -I https://www.gradequartzsand.com/
```

检查结果应为：

- 首页返回 `200`。
- `robots.txt` 包含 `Allow: /` 和 `Sitemap: https://gradequartzsand.com/sitemap.xml`。
- sitemap 只包含 `gradequartzsand.com` 的六个 HTTPS canonical 地址，不再包含 `workers.dev`。
- `www` 返回到裸域名的 `301`。
- 随机不存在的路径返回真正的 `404`，不能返回首页加 `200`。
- 页面响应包含 CSP、`nosniff`、`DENY` 防嵌入、Referrer Policy 和 Permissions Policy。

若部署后仍看到旧文件，Cloudflare Pages 官方建议进入域名的 `Caching` → `Configuration` 清除缓存，再重新验证：<https://developers.cloudflare.com/pages/configuration/serving-pages/>

## 八、恢复 Google Search Console 索引

Google sitemap 官方说明：<https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap>

1. 在 Search Console 新增 `Domain property`：`gradequartzsand.com`，不要只新增 `http://` URL 前缀属性。
2. 按 Google 提供的值，在 Cloudflare `DNS` 中添加 TXT 验证记录。验证通过后保留该记录。
3. 进入新 Domain property 的 `Sitemaps`，提交：

```text
https://gradequartzsand.com/sitemap.xml
```

4. 使用 `URL Inspection` 依次检查并请求编入索引：
   - `https://gradequartzsand.com/`
   - `https://gradequartzsand.com/about`
   - `https://gradequartzsand.com/products`
   - `https://gradequartzsand.com/technology`
   - `https://gradequartzsand.com/applications`
   - `https://gradequartzsand.com/contact`
5. 每个地址先运行 `Test live URL`。只有在页面允许抓取、返回 `200`、canonical 正确且没有 `noindex` 时才请求索引。
6. 在 `Pages` 报告中查看未索引的具体原因。修复后点击 `Validate fix`。
7. 不要用 Search Console 的 Removal 工具处理 HTTP/HTTPS 或旧域名重复内容。永久重定向、自引用 canonical 与 sitemap 才是正确迁移信号。

Google 说明 sitemap 是发现与 canonical 的提示，不保证立即索引。重新评估可能需要数天到数周：<https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting>

## 九、处理旧 workers.dev 地址

旧 Worker 页面仍可访问时会继续形成跨域重复内容。完成新站验证后，在原 Worker 项目中选择一种做法：

1. 最佳做法：把旧 Worker 改为逐路径 `301` 到对应正式地址，例如 `/products.html` 跳到 `https://gradequartzsand.com/products`。
2. 如果没有任何外部链接或历史流量，可以关闭旧 `workers.dev` 公开访问。

不要让旧 Worker 与正式域名同时长期返回相同正文和 `200`。

## 十、Cloudflare 安全检查

- `Security` → `Events` 中确认没有 WAF 规则拦截 Googlebot 或 Bingbot。
- 对 Verified Bots 使用允许或跳过不适合的挑战规则，不要按普通机器人统一执行 JavaScript Challenge。
- 保持 Cloudflare 代理开启、TLS 自动证书有效、Always Use HTTPS 开启。
- 不要把 Cloudflare API Token 写入前端、仓库或 Pages 环境变量中供浏览器读取。
- 需要 CI Token 时，仅授予目标 Pages 项目部署所需的最小权限，并定期轮换。
- 每次发布前运行 `npm ci`、`npm test`、`npm run audit` 和 `npm run build`。
