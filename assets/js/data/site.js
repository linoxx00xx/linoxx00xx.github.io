/**
 * site.js —— 全站内容都在这里。
 * 改文字、换项目、加笔记，只动这个文件，不用碰结构代码。
 */

export const site = {
  meta: {
    name: 'linoxx00xx',
    url: 'https://linoxx00xx.github.io',
    github: 'https://github.com/linoxx00xx',
    email: 'linoxx00xx@qq.com',
  },

  hero: {
    kicker: 'Hi，我是 linoxx00xx',
    title: ['把想法写成', '能跑起来的东西'],
    lede: '写前端、折腾工具、偶尔做点小东西。这个页面用来放作品和笔记，保持干净，也保持简单。',
    primary: { label: '看看作品', href: '#projects' },
    secondary: { label: 'GitHub', href: 'https://github.com/linoxx00xx' },
    facts: ['前端 / 工具', 'GitHub Pages', '喜欢简洁的界面'],
  },

  about: {
    eyebrow: '关于',
    title: '事情做干净，比说得漂亮重要',
    paragraphs: [
      '我是 linoxx00xx，主要在写网页和工具类的东西。喜欢把界面做到「不多一步、不少一步」——该露的信息露出来，剩下的收进层级里。',
      '技术上偏前端：HTML / CSS / JavaScript，偶尔用 Node 写点脚本。做东西的习惯是先让它能跑、能用，再慢慢磨细节。',
      '这个站只有 <strong>原生 HTML / CSS / JS</strong>，没有框架、没有构建、没有依赖。改一行推上去就生效，几年后回来它还能跑。',
    ],
    facts: [
      { k: '现在在做', v: '个人站点 / 小工具' },
      { k: '常用', v: 'JavaScript · CSS' },
      { k: '环境', v: 'Windows + VS Code' },
      { k: '联系方式', v: '邮件 & GitHub' },
    ],
  },

  projects: {
    eyebrow: '作品',
    title: '一些做出来的东西',
    desc: '有完成品，也有还在打磨的。点进去能看到实际效果。',
    items: [
      {
        title: '个人主页',
        year: '2026',
        desc: '就是现在这个页面。模块化结构，加一个区块只要多写一个文件。',
        tags: ['HTML', 'CSS', '原生 JS'],
        href: 'https://github.com/linoxx00xx/linoxx00xx.github.io',
        linkLabel: '看源码',
      },
      {
        title: '待补充项目',
        year: '2026',
        desc: '在 site.js 的 projects.items 里加一条，就会自动出现在这里——标题、说明、标签、链接都能填。',
        tags: ['占位'],
        href: '',
      },
      {
        title: '待补充项目',
        year: '2026',
        desc: '网格会自动排布：两栏、三栏、手机上单栏，不用手写响应式。',
        tags: ['占位'],
        href: '',
      },
    ],
  },

  notes: {
    eyebrow: '笔记',
    title: '最近写的',
    desc: '零碎的记录、踩过的坑、想清楚的事。',
    items: [
      { date: '2026-12-14', title: '把站点重做了一遍：原生三件套 + 模块化', meta: '前端' },
      { date: '2026-11-30', title: '做界面时我会先问自己的三个问题', meta: '设计' },
      { date: '2026-11-12', title: '一个 CSS 变量撑起整套暗色主题', meta: 'CSS' },
    ],
  },

  contact: {
    eyebrow: '联系',
    title: '有想法就说',
    desc: '合作、提问、或者只是想聊两句，都可以。',
    items: [
      { label: 'Email', value: 'linoxx00xx@qq.com', copy: 'linoxx00xx@qq.com' },
      { label: 'GitHub', value: 'github.com/linoxx00xx', href: 'https://github.com/linoxx00xx' },
      { label: '本站', value: 'linoxx00xx.github.io', href: 'https://linoxx00xx.github.io' },
    ],
  },
};
