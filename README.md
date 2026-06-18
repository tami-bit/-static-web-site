# ⚡ 人生能量仪表盘

一个科技感十足的网页版能量自测工具。用户通过 8 个维度（睡眠、情绪、专注、身体、学习、行动、财富、人际）的幽默选择题，获得 0-100 分的维度评分与综合能量分，并收到对应的状态评价和专属「人生形象」SVG 头像。

## 📁 项目结构

```
D:\mytest\
├── index.html          # 页面主入口
├── css/
│   └── style.css       # 科技感视觉样式
├── js/
│   └── app.js          # 题目数据、评分逻辑、结果渲染
├── docs/               # 需求文档目录
├── copy/               # 文案资源目录
├── design/             # 设计说明目录
└── README.md           # 本说明文件
```

## 🚀 本地运行方式

### 方式一：直接双击打开（最简单）

1. 打开文件资源管理器，进入 `D:\mytest`
2. 双击 `index.html`
3. 系统会自动用默认浏览器打开页面

> 注意：直接双击打开时，页面地址通常是 `file:///D:/mytest/index.html`，功能完全正常，但部分浏览器的本地字体加载可能受限制，核心功能不受影响。

### 方式二：用本地服务器运行（推荐）

如果你电脑已安装 Python：

```bash
# 进入项目目录
cd D:\mytest

# Python 3
python -m http.server 8080

# Python 2（如果还在用）
python -m SimpleHTTPServer 8080
```

然后浏览器访问：

```
http://localhost:8080
```

如果你电脑已安装 Node.js：

```bash
# 进入项目目录
cd D:\mytest

# 使用 npx 启动静态服务器
npx serve .
```

或者安装 `http-server`：

```bash
npm install -g http-server
http-server -p 8080
```

## 🌐 部署到 Cloudflare Pages

本项目已配置好 Cloudflare Pages 部署文件，详见 `DEPLOY.md`。

快速步骤：

1. 将代码推送到 GitHub / GitLab 仓库。
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Pages**。
3. 点击 **Create a project** → **Connect to Git**，选择仓库。
4. 构建配置：
   - **Build command**: 留空
   - **Build output directory**: `/`
5. 点击 **Save and Deploy**，等待生成 `https://你的项目名.pages.dev` 链接。

不想用 Git？也可以直接通过 **Upload assets** 上传整个 `D:\mytest` 文件夹。

## ✏️ 如何修改文案

所有题目、选项、评分、状态评价文案都集中在 `js/app.js` 文件中。

### 修改题目与选项

找到 `const questions = [...]` 数组，每个对象代表一个维度：

```javascript
{
    dimension: '睡眠',           // 维度名称
    icon: '🌙',                  // 维度图标 emoji
    title: '昨晚的睡眠质量是？',  // 题干
    subtitle: '诚实点...',        // 题干小字提示
    options: [
        { text: '像婴儿一样香甜...', score: 100 },
        { text: '像猫一样打盹...', score: 75 },
        { text: '像猫头鹰一样熬夜...', score: 50 },
        { text: '像程序员一样通宵...', score: 25 }
    ]
}
```

- 修改 `text` 即可改变选项文案。
- 修改 `score` 即可改变该选项对应分值（范围 0-100）。
- 维度的顺序由数组中的顺序决定。

### 修改状态评价文案

找到 `const evaluations = [...]` 数组：

```javascript
{
    min: 90,                     // 分数段下限（含）
    max: 100,                    // 分数段上限（含）
    title: '能量满格 ⚡',         // 状态标题
    desc: '你正在人生巅峰...',    // 状态描述
    color: '#00ffa3'             // 状态主题色
}
```

- 修改 `title` 和 `desc` 改变评价文案。
- 修改 `color` 改变该分数段的强调色。

### 修改人生形象

找到 `const lifeAvatars = [...]` 数组，每个对象代表一个分数段的形象：

```javascript
{
    min: 90,
    max: 100,
    name: '满级能量体',          // 形象称号
    color: '#00ffa3',            // 形象主题色（影响光晕）
    svg: `<svg ...>...</svg>`    // 内联 SVG 代码
}
```

- 修改 `name` 改变称号文案。
- 修改 `color` 改变光晕和 SVG 主色。
- 替换 `svg` 中的 SVG 代码即可更换形象。建议使用 `viewBox="0 0 140 140"` 的矢量图形，无需依赖外部图片。

### 修改综合分计算方式

默认综合能量分 = 8 个维度得分的平均值。

如需加权平均，修改 `showResult()` 函数中的计算逻辑：

```javascript
// 当前：简单平均
const average = Math.round(total / scores.length);

// 加权平均示例（睡眠、情绪权重 1.5，其他权重 1）
const weights = [1.5, 1.5, 1, 1, 1, 1, 1, 1];
const weightedSum = scores.reduce((sum, s, i) => sum + s * weights[i], 0);
const weightTotal = weights.reduce((sum, w) => sum + w, 0);
const average = Math.round(weightedSum / weightTotal);
```

### 修改视觉样式

所有样式在 `css/style.css` 中：

- `--bg-deep`：背景深色
- `--accent-cyan` / `--accent-purple`：主色调
- `.main-title`：标题字号
- `.glass-card`：卡片玻璃拟态效果
- `.energy-ring`：结果页能量环

## 🛠 技术栈

- HTML5
- CSS3（Flexbox / Grid / 动画 / 玻璃拟态）
- 原生 JavaScript（无第三方框架）

## 📌 注意事项

1. 页面使用 Google Fonts 在线字体，离线环境下会回退到系统默认字体。
2. 页面为纯静态，无需构建工具，无需安装依赖。
3. 推荐在现代浏览器（Chrome / Edge / Firefox / Safari 最新版）中打开，以获得最佳动效体验。
