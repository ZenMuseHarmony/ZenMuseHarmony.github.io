# Mohan Zheng · 个人主页

基于 **React 19 + Vite + Tailwind CSS v4** 的个人主页，简约科技风。包含首页、博客（Markdown）和 HTML 小游戏三个部分。

## 本地开发

需要 Node.js 20+（https://nodejs.org）。

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出到 dist/
```

## 页面结构

| 地址 | 内容 |
| --- | --- |
| `/` | 首页（关于 / 技能 / 项目 / 博客与游戏入口 / 经历 / 成果 / 联系） |
| `/#/blog` | 博客列表 |
| `/#/blog/<slug>` | 博客文章 |
| `/#/games` | 小游戏列表 |
| `/#/games/<slug>` | 游戏页（内嵌 iframe） |

用的是 hash 路由，GitHub Pages 不需要任何额外配置，刷新也不会 404。

---

## ✍️ 写一篇新博客

在 `src/content/blog/` 下新建一个 `.md` 文件，**文件名就是文章地址**（如 `2027-01-llm-notes.md` → `/#/blog/2027-01-llm-notes`）：

```markdown
---
title: 文章标题
date: 2027-01-15
summary: 列表页显示的一句话简介
tags: [LLM, 笔记]
draft: false
---

正文用 Markdown 写，支持标题、列表、代码块、表格、引用、图片等。
```

- `date` 决定排序（新的在前），格式 `YYYY-MM-DD`
- `draft: true` 的文章只在 `npm run dev` 本地可见，线上不显示
- 图片放到 `public/blog/` 下，正文里写 `![说明](/blog/xxx.png)`
- 列表页、首页"博客"卡片、标签筛选、阅读时长、上一篇/下一篇都会自动更新

## 🎮 添加一个新小游戏

1. 新建文件夹 `public/games/<slug>/`，放入 `index.html`（纯 HTML/CSS/JS，可以引用同目录下的其它 js、图片、音频）
2. 在 [`src/data/games.js`](src/data/games.js) 数组里加一项：

```js
{
  slug: 'my-game',            // 与文件夹同名
  title: '游戏名 · English Name',
  desc: '一两句话介绍玩法',
  tags: ['Puzzle'],
  icon: '◆',                  // 无封面时显示的字符图标
  date: '2027-01',
  cover: '',                  // 可选：'/games/my-game/cover.png'
},
```

游戏会出现在 `/#/games` 列表和首页入口卡片里，点开后内嵌显示，带"全屏"和"新窗口打开"按钮。
游戏页面建议自适应宽高（iframe 比例 16:10，手机 4:3），可以参考自带的 `public/games/gradient-descent/index.html`。

## 修改首页内容

- 首页文字：[`src/data/resume.js`](src/data/resume.js)
  - `profile.github / linkedin / scholar`：填入链接后自动显示
  - `profile.resume`：把 PDF 放入 `public/` 后填 `'/resume.pdf'`，首页出现"简历 PDF"按钮
  - `projects[].links`、`publications[].href`、`awards[].href`：外链
- 公众号「水银堂」：`resume.js` 里的 `wechat`。把二维码放到 `public/wechat-qr.jpg` 并填 `qr: '/wechat-qr.jpg'`
- 主题色：[`src/index.css`](src/index.css) 的 `@theme`（`--color-accent` 等）

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库 **`<你的用户名>.github.io`**
2. 推送本项目到 `main` 分支
3. 仓库 Settings → Pages → Source 选择 **GitHub Actions**
4. 之后每次 push（包括新文章、新游戏）都会通过 `.github/workflows/deploy.yml` 自动构建发布

> 若仓库名不是 `<用户名>.github.io`，需把 `vite.config.js` 中的 `base` 改为 `'/<仓库名>/'`，
> 并把 Markdown / games.js 中以 `/` 开头的资源路径加上仓库名前缀。
