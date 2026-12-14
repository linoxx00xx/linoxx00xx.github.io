/**
 * site.js —— 全站内容都在这里。
 * 改文字、换项目、加笔记、填 FPV 的飞行记录，只动这个文件。
 */

export const site = {
  meta: {
    name: 'linoxx00xx',
    mark: 'L',
    avatar: 'L',
    url: 'https://linoxx00xx.github.io',
    github: 'https://github.com/linoxx00xx',
    email: 'linox0x@163.com',
  },

  hero: {
    name: 'linoxx00xx',
    role: 'Frontend · Tools · FPV',
    lede: '写网页，也玩穿越机。做东西的偏好是界面少一点、功能准一点——能跑起来，再慢慢磨细节。',
    links: [
      { label: 'GitHub', href: 'https://github.com/linoxx00xx', solid: true },
      { label: 'LINOFPV', href: '#fpv' },
      { label: 'linox0x@163.com', href: 'mailto:linox0x@163.com' },
    ],
  },

  shortcuts: [
    { id: 'fpv', k: 'LINOFPV', v: '穿越机记录', d: '机型、飞场、剪辑，都在这一页。' },
    { id: 'projects', k: 'Projects', v: '做出来的东西', d: '个人主页冒出来的那些小项目。' },
    { id: 'notes', k: 'Notes', v: '最近写的', d: '零碎记录和踩过的坑。' },
  ],

  ai: {
    endpoint: 'https://api.deepseek.com/chat/completions',
    model: 'deepseek-chat',
  },

  about: {
    label: 'About',
    title: '先把东西做出来，再谈好不好看',
    paragraphs: [
      '我是 linoxx00xx，主要写前端和一些小工具。习惯先让东西能用，再回头收拾那些看得见的细节。',
      '技术上偏原生：<strong>HTML / CSS / JavaScript</strong>，需要的时候用 Node 写点脚本。不太爱往上堆框架，够用就行。',
      '这个站没有构建、没有依赖，改一行推上去就生效。除了写代码，剩下时间基本都花在飞穿越机上。',
    ],
    facts: [
      { k: '现在在做', v: '个人站点 / 小工具' },
      { k: '常用', v: 'JavaScript · CSS' },
      { k: '环境', v: 'Windows · VS Code' },
      { k: '不写代码时', v: 'LINOFPV' },
    ],
  },

  fpv: {
    label: 'LINOFPV',
    logo: 'LINOFPV',
    title: '飞起来的那部分',
    desc: '穿越机是我的另一条线。机型、飞场、剪辑，慢慢往这儿搬。',
    cards: [
      { k: 'Aircraft', v: '5 寸穿越机', d: 'Freestyle 为主，偶尔钻缝、刷树线' },
      { k: 'Training', v: '模拟器', d: 'Liftoff / Velocidrone，练手感和线路' },
      { k: 'Footage', v: '运动相机', d: '机载为主，偶尔手接，素材回来自己处理' },
      { k: 'Edit', v: 'DaVinci Resolve', d: '卡点、调色、配乐，一条片子磨很久' },
    ],
    logs: [
      { date: '2026.12', title: '城郊空地 · 第一段像样的长航线', meta: '记录' },
      { date: '2026.11', title: '停车场 · 低位穿桩，炸了两次', meta: '记录' },
    ],
    note: '视频和长记录之后会单独放出来，这里先占个位。',
  },

  projects: {
    label: 'Projects',
    title: '一些做出来的东西',
    desc: '有完成品，也有还在打磨的。',
    items: [
      {
        title: '个人主页',
        year: '2026',
        desc: '就是现在这个页面：横向翻屏、玻璃卡片、模块化结构。',
        tags: ['HTML', 'CSS', '原生 JS'],
        href: 'https://github.com/linoxx00xx/linoxx00xx.github.io',
      },
      {
        title: 'LINOFPV 记录',
        year: '2026',
        desc: '飞行记录和片子的整理，跟着飞得多了慢慢长出来。',
        tags: ['FPV'],
        href: '',
      },
      {
        title: '待补充项目',
        year: '—',
        desc: '在 site.js 的 projects.items 里加一条就会出现，标题、说明、标签、链接都能填。',
        tags: ['占位'],
        href: '',
      },
    ],
  },

  notes: {
    label: 'Notes',
    title: '最近写的',
    desc: '零碎的记录、踩过的坑、想清楚的事。',
    items: [
      { date: '2026.12', title: '把站点改成横向翻屏，顺便换了一身毛玻璃', meta: '前端' },
      { date: '2026.11', title: '做界面时我会先问自己的三个问题', meta: '设计' },
      { date: '2026.11', title: '一个 CSS 变量撑起整套暗色主题', meta: 'CSS' },
    ],
  },

  contact: {
    label: 'Contact',
    title: '有想法就说',
    desc: '合作、提问、或者只是想聊两句，都可以。',
    items: [
      { label: 'Email', value: 'linox0x@163.com', href: 'mailto:linox0x@163.com', copy: 'linox0x@163.com' },
      { label: 'GitHub', value: 'github.com/linoxx00xx', href: 'https://github.com/linoxx00xx' },
      { label: '本站', value: 'linoxx00xx.github.io', href: 'https://linoxx00xx.github.io' },
    ],
    footnote: ['© 2026 linoxx00xx', '原生 HTML / CSS / JS'],
  },
};
