# 高校二手交易 H5 可交互预览版

这是一个可直接在浏览器中演示的 H5 Demo，不依赖微信开发者工具、真实后端或 MySQL。商品、订单、收藏和身份状态全部保存在浏览器 `localStorage` 中，刷新页面后仍会保留。

## 项目结构

```text
h5-demo/
  src/
    App.vue          # 主要交互页面
    main.js          # Vue 入口
    mock.js          # 本地 mock 数据
    styles.css       # H5 小程序风格样式
  index.html
  package.json
  vite.config.js
  vercel.json        # Vercel 部署配置
  dist/              # npm run build 后生成的线上部署产物
```

## 已实现交互

- 首页商品列表：搜索、分类筛选、学校/校区筛选、点击进入详情
- 商品详情：图片、价格、卖家身份标签、成交次数、好评率、收藏、咨询卖家、预约取货
- 发布商品：填写商品信息、选择学校校区、交易地点、交易方式、预约时间，发布后进入首页
- 预约取货：选择交易方式、学校、校区、地点、日期和时间段，确认后生成订单
- 订单页：展示状态、取货时间、地点、交易方式，支持确认完成和评价卖家
- 个人中心：展示身份、学校、校区、学院、成交次数、好评率、信用分，支持模拟切换身份
- 身份认证：校园卡认证、邀请码认证、学生证认证三种模拟方式，成功后显示“海南大学认证学生”
- 底部导航：首页、发布、订单、我的

## Windows 11 本地运行

1. 安装 Node.js LTS

   访问 [https://nodejs.org](https://nodejs.org) 下载并安装 LTS 版本。安装完成后重新打开 PowerShell。

2. 检查 Node.js 和 npm

   ```powershell
   node -v
   npm -v
   ```

3. 进入 H5 Demo 目录

   ```powershell
   cd C:\Users\Fseven\Documents\Codex\2026-06-24\ni\outputs\campus-secondhand-mvp\h5-demo
   ```

4. 安装依赖，本项目不需要后端和数据库

   ```powershell
   npm install
   ```

5. 启动开发服务器

   ```powershell
   npm run dev
   ```

6. 打开浏览器访问

   ```text
   http://localhost:5173
   ```

## 本地打包

```powershell
npm run build
```

打包完成后会生成：

```text
dist/
```

`dist` 是静态网站产物，可以部署到 Vercel、Netlify、GitHub Pages 或任意静态托管服务。

## 部署到 Vercel

### 方式一：通过 GitHub 导入

1. 把 `h5-demo` 文件夹作为一个独立前端项目上传到 GitHub。
2. 打开 [https://vercel.com](https://vercel.com)，登录后点击 `Add New...`。
3. 选择 `Project`，导入你的 GitHub 仓库。
4. 如果仓库根目录就是 `h5-demo`，保持 Root Directory 为空。
5. 如果仓库包含整个 `campus-secondhand-mvp`，Root Directory 填：

   ```text
   h5-demo
   ```

6. Vercel 配置：

   ```text
   Framework Preset: Vite
   Install Command: npm install
   Build Command: npm run build
   Output Directory: dist
   ```

7. 点击 `Deploy`，等待部署完成。
8. Vercel 会生成一个公开访问链接，例如：

   ```text
   https://your-project-name.vercel.app
   ```

### 方式二：使用 Vercel CLI

```powershell
npm install -g vercel
vercel login
vercel
vercel --prod
```

首次执行 `vercel` 时，选择当前目录为项目目录。生产部署完成后，命令行会输出公开访问链接。

## Vercel 配置说明

项目根目录提供了 `vercel.json`：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

`rewrites` 会把线上刷新或直接访问子路径的请求回写到 `index.html`，避免 Vue/Vite 单页应用刷新后出现 404。

## 演示数据

页面右上角有“重置”按钮，可以清空本地模拟数据并恢复初始商品。

如果需要手动清理，也可以在浏览器控制台执行：

```js
localStorage.removeItem('campus-secondhand-h5-demo')
location.reload()
```

## 交互数据说明

线上版本没有数据库。每位访问者的商品、订单、身份认证、收藏等数据只保存在自己的浏览器 `localStorage` 中：

- 同一个浏览器刷新页面后数据保留。
- 换浏览器、换设备或清空浏览器数据后会恢复初始 mock 数据。
- 不同用户之间的数据不会互通。
