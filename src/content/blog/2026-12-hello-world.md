---
title: Hello, World —— 关于这个主页
date: 2026-12-08
summary: 主页上线了。这里会记录 AI 应用、机器学习与数据科学的笔记，也会放一些我自己做的 HTML 小游戏。
tags: [随笔, 建站]
---

主页终于上线了 👋

这里大概会有三类内容：

1. **博客** —— AI 应用、机器学习、数据科学相关的笔记与思考；
2. **小游戏** —— 用纯 HTML / JS 写的小玩意儿，在 [小游戏](#/games) 页面可以直接玩；
3. **项目与经历** —— 见 [首页](#projects)。

## 技术栈

整个站点用 React + Vite + Tailwind CSS 构建，托管在 GitHub Pages 上。博客文章是放在仓库里的 Markdown 文件，推送后由 GitHub Actions 自动构建发布：

```bash
# 新建一篇文章
src/content/blog/2026-12-my-new-post.md

git add . && git commit -m "new post" && git push
```

> 更多文章会同步发布在我的微信公众号「水银堂」，欢迎关注。
