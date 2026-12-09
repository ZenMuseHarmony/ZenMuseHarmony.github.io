// 小游戏注册表。新增游戏：
//   1. 把游戏放到 public/games/<slug>/index.html（纯 HTML/CSS/JS，可带其它资源文件）
//   2. 在下面数组里加一项，slug 与文件夹同名
// cover 可选：封面图路径（如 '/games/<slug>/cover.png'），不填则显示字符图标

export const games = [
  {
    slug: 'gradient-descent',
    title: '梯度下降 · Gradient Descent',
    desc: '调节学习率，让小球沿着随机生成的损失曲面找到全局最小值。步数越少分数越高。',
    tags: ['ML', 'Puzzle'],
    icon: '∇',
    date: '2026-12',
    cover: '',
  },
]
