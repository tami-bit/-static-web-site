# 🚀 部署到 Cloudflare Pages

《人生能量仪表盘》是一个纯静态网站，非常适合部署到 [Cloudflare Pages](https://pages.cloudflare.com/)。

## 前置条件

1. 一个 [Cloudflare](https://dash.cloudflare.com/) 账号（免费版即可）。
2. 一个 GitHub / GitLab 账号（推荐方式），或准备直接上传文件。

## 方式一：通过 Git 仓库部署（推荐）

### 第 1 步：初始化 Git 仓库并推送

如果你还没有把代码提交到 Git，先在项目目录执行：

```bash
cd D:\mytest

git init
git add .
git commit -m "init: 人生能量仪表盘"
```

然后在 GitHub / GitLab 创建一个空仓库（不要勾选 README），按页面提示推送：

```bash
git remote add origin https://github.com/你的用户名/life-energy-dashboard.git
git branch -M main
git push -u origin main
```

### 第 2 步：连接 Cloudflare Pages

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 左侧菜单选择 **Workers & Pages** → **Pages**。
3. 点击 **Create a project** → **Connect to Git**。
4. 选择你刚才创建的 GitHub/GitLab 仓库，点击 **Begin setup**。
5. 配置构建参数：
   - **Project name**: `life-energy-dashboard`
   - **Production branch**: `main`
   - **Build command**: （留空，纯静态无需构建）
   - **Build output directory**: `/` 或 `.`
6. 点击 **Save and Deploy**。

等待约 1-2 分钟，Cloudflare 会生成一个 `https://life-energy-dashboard.pages.dev` 的访问链接。

## 方式二：通过本地上传部署（最快）

如果你不想用 Git，可以直接上传文件：

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 左侧菜单选择 **Workers & Pages** → **Pages**。
3. 点击 **Create a project** → **Upload assets**。
4. 将 `D:\mytest` 下的文件（`index.html`、`css/`、`js/`、`_headers`、`wrangler.toml`）打包成 zip，或直接拖拽上传整个文件夹。
5. 设置 **Project name** 为 `life-energy-dashboard`。
6. 点击 **Deploy site**。

> 注意：直接上传方式不支持持续部署，后续更新需要重新上传。

## 方式三：使用 Wrangler CLI 部署（高级）

如果你已安装 Node.js 和 Wrangler：

```bash
# 安装 Wrangler（如未安装）
npm install -g wrangler

# 登录 Cloudflare
wrangler login

# 进入项目目录并部署
cd D:\mytest
wrangler pages deploy .
```

按提示选择或创建项目即可。

## 部署后验证

1. 打开 Cloudflare 提供的 `*.pages.dev` 链接。
2. 确认欢迎页、8 道题目、结果页和人生形象正常显示。
3. 在 **Pages** → **Deployments** 中查看构建日志。

## 自定义域名（可选）

1. 在 Cloudflare Pages 项目页，点击 **Custom domains**。
2. 点击 **Set up a custom domain**，输入你的域名。
3. 按提示添加 DNS 记录，等待生效即可。

## 文件说明

- `wrangler.toml`: Wrangler / Pages 项目配置。
- `_headers`: 自定义 HTTP 响应头（安全、缓存）。
- `DEPLOY.md`: 本部署说明。
