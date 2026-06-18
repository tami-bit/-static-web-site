已补充 Cloudflare Pages 部署配置与文档。

新增文件：
- `wrangler.toml`：Cloudflare Pages 项目配置
- `_headers`：HTTP 响应头配置（安全、缓存）
- `DEPLOY.md`：详细部署步骤（Git 连接、本地上传、Wrangler CLI 三种方式）
- `.gitignore`：Git 忽略规则

快速部署步骤：
1. 将代码推送到 GitHub/GitLab 仓库。
2. 登录 Cloudflare Dashboard → Workers & Pages → Pages。
3. Create a project → Connect to Git，选择仓库。
4. Build command 留空，Build output directory 填 `/`。
5. Save and Deploy，即可获得 `*.pages.dev` 链接。

README.md 也已补充部署章节，可直接查看。
