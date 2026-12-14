# linoxx00xx.github.io

个人主页：横向翻屏 + 毛玻璃卡片。原生 HTML / CSS / JS，无框架、无构建、无依赖。

线上地址：<https://linoxx00xx.github.io>

## 交互

- 滚轮上下 / 触控板 → 左右翻一屏（屏内还有内容没看完时，先把屏内滚完）
- `←` `→`、`PageUp` `PageDown`、`空格`、`Home` `End` 也能翻
- 手机：左右滑动
- 地址栏带 hash 可直接落到某一屏，比如 `/#fpv`、`/#projects`
- `?theme=light` / `?theme=dark` 强制配色；默认深色

## 目录结构

```
.
├── index.html                # 骨架：背景光斑 + 玻璃导航 + #main.rail + 页码
├── assets
│   ├── css
│   │   ├── tokens.css        # 设计变量（玻璃、光斑、圆角、字体、亮暗两套）
│   │   ├── base.css          # 重置、排版、分屏入场动画
│   │   ├── layout.css        # 横向轨道、每屏、导航、圆点、页码
│   │   └── components.css    # 玻璃卡、行列表、标签、按钮、FPV 卡片
│   └── js
│       ├── main.js           # 启动：挂载各屏 → 建导航/圆点 → 接上 pager
│       ├── core
│       │   ├── dom.js        # el() / clear() / externalAttrs()
│       │   ├── registry.js   # defineModule / getModules
│       │   ├── pager.js      # 横向翻页：滚轮、键盘、页码、hash
│       │   └── theme.js      # 亮暗切换
│       ├── data/site.js      # 全站文字内容（改这里就够了）
│       └── modules           # 一屏一个文件：home / about / fpv / projects / notes / contact
└── README.md
```

## 加一屏

1. 新建 `assets/js/modules/uses.js`：

```js
import { el } from '../core/dom.js';

export default {
  id: 'uses',              // 锚点 #uses，也是 hash
  label: '在用的东西',      // 导航上的名字
  order: 45,               // 数字小的排前面，翻页顺序跟着它走
  render() {
    return el('section', { class: 'screen', id: 'uses' }, [
      el('div', { class: 'screen-inner' }, [
        el('div', { class: 'split' }, [
          el('p', { class: 'split-label', 'data-anim': '' }, 'Uses'),
          el('div', {}, [
            el('h2', { class: 'title', 'data-anim': '' }, '在用的东西'),
          ]),
        ]),
      ]),
    ]);
  },
};
```

2. 在 `assets/js/main.js` 里加两行：

```js
import uses from './modules/uses.js';
const MODULES = [home, about, fpv, projects, notes, uses, contact];
```

导航项、左侧圆点、页码、hash 全自动跟着变，不用改别的地方。

模块可选字段：

| 字段 | 说明 |
| --- | --- |
| `id` | 唯一标识，同时作为锚点和 hash |
| `label` | 导航 / 圆点上显示的名字 |
| `order` | 排序，小的在前，默认 100 |

## 常用 class

| class | 用途 |
| --- | --- |
| `.screen` / `.screen-inner` | 一屏 + 屏内最大宽度容器 |
| `.split` / `.split-label` | 左标签右内容的两栏（参照站那套骨架） |
| `.title` / `.sub` / `.copy` | 大标题 / 副文案 / 正文 |
| `.glass` | 毛玻璃卡片 |
| `.row` / `.list` | 行式列表 |
| `.kv` / `.kv-row` | 键值两条 |
| `.fpv-grid` / `.fpv-card` | FPV 页的四宫格 |
| `.pill` / `.pill-solid` | 胶囊按钮 |
| `data-anim` + `style="--d:120ms"` | 该屏激活时依次淡入 |

## 改内容

文字都在 `assets/js/data/site.js`：名字、简介、FPV 装备、项目、笔记、联系方式。
配色去 `assets/css/tokens.css`——玻璃的观感主要由 `--glass`、`--glass-line`、`--blur`、`--blob-opacity` 决定。

## 本地预览

用的是 ES Module，`file://` 直接打开会被跨域策略挡住，起个本地服务：

```bash
cd D:\Users\lino\Documents\GitHub\linoxx00xx.github.io
python -m http.server 8018
# 打开 http://127.0.0.1:8018
```

## 部署

推 `main`，GitHub Pages（Deploy from a branch / `main` / `/ (root)`）会自动重建。
推完别急着看，大约 30–60 秒后全量生效，期间可能部分文件 404。
