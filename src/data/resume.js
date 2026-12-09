// 首页所有文字内容集中在这里，修改此文件即可更新主页。
// 链接字段留空（''）时对应按钮不会显示。

export const profile = {
  name: '郑墨酣',
  nameEn: 'Mohan Zheng',
  status: 'Incoming AI Application Engineer · Huawei GTS',
  roles: ['AI Application Engineer', 'Machine Learning', 'Data Science', 'Transformer & LLM Apps'],
  tagline: '让模型在真实、复杂、不完美的数据上可靠地工作 —— 从数据流水线、表示学习到可落地的 AI 应用。',
  email: 'bimohanchang@gmail.com',
  github: '', // 例如 'https://github.com/your-name'
  linkedin: '',
  scholar: '',
  resume: '', // 例如 '/resume.pdf'（把 PDF 放进 public/ 目录）
  summary: [
    '我关注 AI 与数据科学如何真正落地：把高维、多源、充满噪声的真实数据，变成可靠的特征、稳健的模型和可被使用的数据产品。',
    '技术栈以 Python / PyTorch / scikit-learn / Hugging Face 为核心，做过 ViT 与预训练表征的图像建模、深度生成模型的表示学习、时序特征工程，以及百万级规模的自动化数据流水线。',
    '佐治亚理工学院（Georgia Tech）全额奖学金硕士毕业，即将以 AI 应用工程师的身份加入华为 GTS，继续探索 Transformer-based modeling 与 AI 应用。',
  ],
}

// 公众号：把二维码图片放到 public/ 下（如 public/wechat-qr.jpg），再填 qr: '/wechat-qr.jpg'
export const wechat = {
  name: '水银堂',
  desc: '我的个人公众号，无关科技，写荒诞主义，超现实主义，灵魂与爱。',
  qr: 'wechat-qr.png',
}

export const stats = [
  { value: 'Top 4%', label: 'Kaggle UBC-OCEAN 银牌 · 47 / 1,327' },
  { value: '2M+', label: '自动化流水线处理的记录规模' },
  { value: '1,300+', label: '多源样本的标准化重分析' },
  { value: '2', label: '共同第一作者论文（NAR 系列）' },
]

export const skills = [
  {
    title: 'AI / 深度学习',
    icon: 'AI',
    items: ['PyTorch', 'Hugging Face', 'Transformer', 'ViT', 'GNN', '预训练表征', '深度生成模型 (VAE)', '图像分类'],
  },
  {
    title: '数据科学',
    icon: 'Σ',
    items: ['scikit-learn', '特征工程', '时序特征 (tsfresh)', '降维与表示学习', '实验设计与统计', '模型验证与泛化', '批次效应校正'],
  },
  {
    title: '数据工程',
    icon: '⇄',
    items: ['Python', 'R', 'Bash / Linux', 'Git', 'Snakemake', 'Nextflow', '并行批处理', '数据质控 (QC)'],
  },
  {
    title: '应用与产品',
    icon: '</>',
    items: ['JavaScript', 'React', '数据库与 Web 数据产品', '可视化', '计算生物学 / 医学影像领域经验'],
  },
]

// links: [{ label, href }]
export const projects = [
  {
    title: '病理全切片图像分类 · Kaggle 银牌',
    period: '2023.09 – 2023.12',
    meta: 'Kaggle UBC-OCEAN Competition',
    highlight: '47 / 1,327',
    points: [
      '面向超大分辨率 WSI 与 TMA 图像搭建端到端建模流程：组织区域提取、切片、数据增强与特征生成。',
      '基于 HIPT 预训练表征提取局部特征，用 ViT 聚合区域间的空间上下文完成分类。',
      '围绕表征、图构建、验证策略与跨域泛化持续迭代，最终获银牌。',
    ],
    tags: ['PyTorch', 'ViT', 'Self-supervised', 'Computer Vision'],
    links: [{ label: '比赛主页', href: 'https://www.kaggle.com/competitions/UBC-OCEAN' }],
  },
  {
    title: '高维稀疏数据的表示学习与稳定性分析',
    period: '2025.09 – 2026',
    meta: 'Georgia Tech / Emory University',
    highlight: '12 datasets',
    points: [
      '处理 12 个高维、稀疏、多批次的真实空间组学数据集。',
      '使用 scVI（深度生成模型）学习 batch-aware 的低维表征，结合 cNMF 做可解释的因子分解与聚类。',
      '系统比较不同预处理与表征策略，量化建模假设对下游结论稳定性的影响。',
    ],
    tags: ['Representation Learning', 'VAE', 'Matrix Factorization'],
    links: [],
  },
  {
    title: 'RMVar 2.0 · 百万级数据流水线与数据库',
    period: '2023.09 – 2024.08',
    meta: '共同第一作者 · Nucleic Acids Research',
    highlight: '2M+ records',
    points: [
      '整合多种算法搭建识别流水线，并封装为可并行执行的批量脚本，覆盖 QC、注释与结果整合。',
      '设计统一质控与四级置信度体系，保障多来源数据的一致性与可复现性。',
      '最终构建为公开可查询的在线数据库。',
    ],
    tags: ['Data Pipeline', 'Parallel Computing', 'Data Product'],
    links: [
      { label: '在线数据库', href: 'https://rmvar.renlab.cn' },
      { label: '论文', href: 'https://doi.org/10.1093/nar/gkae924' },
    ],
  },
  {
    title: 'TSCRE · 多源数据整合与数据产品',
    period: '2022.08 – 2023.09',
    meta: '共同第一作者 · NAR Cancer',
    highlight: '1,366 samples',
    points: [
      '对跨 17 类、1,300+ 样本的数据做标准化重分析，搭建批量 workflow。',
      '识别并注释约 186 万条特征，整合多种外部数据源做关联分析。',
      '参与数据库与 Web 界面开发，把分析结果转化为可检索的数据产品。',
    ],
    tags: ['Workflow', 'Data Integration', 'Web'],
    links: [
      { label: '在线数据库', href: 'https://tscre.zsqylab.com' },
      { label: '论文', href: 'https://doi.org/10.1093/narcan/zcad063' },
    ],
  },
  {
    title: '时序 + 临床特征的风险预测模型',
    period: '2024',
    meta: 'Time-series Modeling',
    highlight: '',
    points: [
      '用 tsfresh 从纵向超声测量数据中自动提取时序特征，做特征筛选后融合临床变量，构建并发症风险预测模型。',
    ],
    tags: ['tsfresh', 'Feature Selection', 'Classification'],
    links: [],
  },
  {
    title: 'BioTreasury · 工具元数据平台',
    period: '2021 – 2022',
    meta: 'Web Platform',
    highlight: '10,000+ items',
    points: ['为 10,000+ 软件资源设计结构化元数据，并参与基于 React 的检索界面开发。'],
    tags: ['React', 'Metadata', 'Search'],
    links: [],
  },
]

// 经历时间线（工作 + 教育），current: true 会高亮
export const journey = [
  {
    title: 'Huawei · GTS',
    subtitle: '华为 全球技术服务部',
    detail: 'AI 应用工程师',
    period: 'Next',
    current: true,
  },
  {
    title: 'Georgia Institute of Technology',
    subtitle: '佐治亚理工学院',
    detail: 'M.S. · Bioinformatics(fully funded)',
    note: 'Machine Learning in Computational Biology · Experimental Design & Statistical Methods · Linear Algebra',
    period: '2025 – 2026',
  },
  {
    title: 'Sun Yat-sen University',
    subtitle: '中山大学',
    detail: '硕士 · 生物与医药',
    period: '2022 – 2025',
  },
  {
    title: 'Sun Yat-sen University',
    subtitle: '中山大学',
    detail: '学士 · 逸仙荣誉班',
    period: '2018 – 2022',
  },
]

export const awards = [
  {
    title: 'Kaggle UBC-OCEAN — Silver Medal',
    detail: '全球 47 / 1,327 teams',
    year: '2024',
    href: 'https://www.kaggle.com/competitions/UBC-OCEAN',
  },
  {
    title: 'iGEM — Gold Medal',
    detail: 'SYN-MACRO 项目',
    year: '2023',
    href: 'https://2023.igem.wiki/sysu-sls-china/',
  },
  { title: '全国大学生数学建模竞赛 — 二等奖', detail: 'CUMCM', year: '2021', href: '' },
  { title: 'MCM / ICM — Honorable Mention', detail: '美国大学生数学建模竞赛', year: '2020', href: '' },
]

// href 为空时不显示链接；Oncogene 与 SCLS 的 DOI 待补充
export const publications = [
  {
    venue: 'Nucleic Acids Research',
    title: 'RMVar 2.0: an updated database of functional variants in RNA modifications',
    role: '共同第一作者',
    year: '2024',
    href: 'https://doi.org/10.1093/nar/gkae924',
  },
  {
    venue: 'NAR Cancer',
    title: 'TSCRE: a comprehensive database for tumor-specific cis-regulatory elements',
    role: '共同第一作者',
    year: '2024',
    href: 'https://doi.org/10.1093/narcan/zcad063',
  },
  {
    venue: 'Oncogene',
    title: 'EZH2 PROTACs outperform catalytic inhibitors in prostate cancer by targeting a methylation-independent function of PRC2',
    role: '合作作者',
    year: '2026',
    href: 'https://www.nature.com/articles/s41388-025-03662-z'
  },
  {
    venue: 'Science China Life Sciences',
    title: 'BioTreasury: a community-based repository enabling indexing and rating of bioinformatics tools',
    role: '合作作者',
    year: '2024',
    href: 'https://link.springer.com/article/10.1007/s11427-023-2509-x' },
]
