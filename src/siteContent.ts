export type Project = {
  id: string;
  title: string;
  discipline: string;
  year: string;
  status: string;
  description: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'neon-atlas',
    title: 'Neon Atlas',
    discipline: '数字艺术指导',
    year: '2026',
    status: '进行中',
    description: '为城市夜行者构建一套会呼吸的视觉地图，让信息像霓虹一样被重新发现。',
    featured: true,
  },
  {
    id: 'orbital-interface',
    title: 'Orbital Interface',
    discipline: '产品体验',
    year: '2025',
    status: '已发布',
    description: '把复杂的轨道数据整理成可以被快速理解、探索和操作的产品界面。',
  },
  {
    id: 'signal-garden',
    title: 'Signal Garden',
    discipline: 'WebGL 实验',
    year: '2025',
    status: '持续更新',
    description: '一场关于光、声音与实时图形的浏览器实验，记录数字空间的生长方式。',
  },
  {
    id: 'field-manual',
    title: 'Field Manual',
    discipline: '编辑系统',
    year: '2024',
    status: '已归档',
    description: '为一组不安分的研究笔记设计可持续扩展的内容与视觉系统。',
  },
];

export const featuredProject = projects.find((project) => project.featured) ?? projects[0];

export const projectCopy = {
  hero: {
    brandNote: '这是我的个人项目档案，记录正在发生的设计、代码与实验。',
    whatIDo: '我把想法做成可以进入的数字现场。',
    fields: ['品牌叙事', '界面与交互', 'WebGL 与实验', '影像与动效'],
    title: ['我把意外', '做成', '数字现场'],
  },
  latest: {
    eyebrow: '01 / 最新项目',
    title: '让想法先于答案抵达。',
    description: '我用设计、工程与一点必要的偏航，把复杂问题变成值得进入的体验。',
    linkLabel: '查看项目索引',
  },
  index: {
    eyebrow: '02 / 项目索引',
    title: '正在运行的项目',
    intro: '一份持续更新的项目目录，记录完整项目、实验片段与仍在变化的想法。',
    footer: '项目档案 / 2026',
    footerNote: '精选项目、过程记录与实验片段',
    linkLabel: '前往联系',
  },
  contact: {
    eyebrow: '03 / 关于作者',
    title: '一起做点不合常规的事。',
    description: '开放品牌合作、产品体验、实验项目与其他值得被认真完成的数字尝试。',
    linkLabel: '发起一次对话',
  },
} as const;

export const navItems = [
  { label: '关于我', href: '#hero' },
  { label: '最新项目', href: '#services' },
  { label: '项目档案', href: '#archive' },
  { label: '索引', href: '#archive' },
  { label: 'D.O.T', href: '#contact' },
  { label: '联系', href: '#contact' },
] as const;
