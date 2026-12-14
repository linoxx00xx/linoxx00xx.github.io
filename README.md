# linoxx00xx.github.io

个人主页。原生 HTML / CSS / JS，无框架、无构建、无依赖。

线上地址：<https://linoxx00xx.github.io>

## 目录结构

```
.
├── index.html                # 唯一页面：骨架 + 导航容器 + main + footer
├── assets
│   ├── css
│   │   ├── tokens.css        # 设计变量（颜色、圆角、间距、字体）
│   │   ├── base.css          # 重置与排版
│   │   ├── layout.css        # 导航、容器、分节、页脚
│   │   └── components.css    # 按钮、卡片、标签、Hero、列表
│   └── js
│       ├── main.js           # 启动：注册模块 → 挂载 → 开动效
│       ├── core              # dom / registry / theme / reveal / scrollspy
│       ├── data/site.js      # 全站文字内容（改这里就够了）
│       └── modules           # 每个区块一个文件
└── README.md
```

## 加一个模块

1. 新建 `assets/js/modules/uses.js`：

```js
import { el } from '../core/dom.js';

export default {
  id: 'uses',              // 锚点 #uses
  label: '在用的东西',      // 导航上的名字
  order: 45,               // 数字小的排前面
  render() {
    return el('section', { class: 'section', id: 'uses' }, [
      el('div', { class: 'shell' }, [
        el('h2', { class: 'section-title' }, '在用的东西'),
      ]),
    ]);
  },
};
```

2. 在 `assets/js/main.js` 里加两行：

```js
import uses from './modules/uses.js';
const MODULES = [hero, about, projects, notes, uses, contact, footer];
```

导航项、锚点、排序、滚动高亮都会自动出现，不用改别的地方。

模块可选字段：

| 字段 | 说明 |
| --- | --- |
| `id` | 唯一标识，同时作为锚点 |
| `label` | 导航显示的名字 |
| `order` | 排序，小的在前，默认 100 |
| `slot` | `'main'`（默认）或 `'footer'` |
| `nav` | `false` 则不进导航 |

## 改内容

文字全部在 `assets/js/data/site.js`：名字、简介、项目列表、笔记、联系方式。
改配色和圆角去 `assets/css/tokens.css`，亮/暗色两套变量都在那个文件里。

## 本地预览

页面用的是 ES Module，`file://` 直接打开会被浏览器的跨域策略挡住，起个本地服务就行：

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 部署

仓库名必须是 `linoxx00xx.github.io`。推到 `main` 分支后：

1. 仓库 **Settings → Pages**
2. **Source** 选 `Deploy from a branch`
3. Branch 选 `main`，目录选 `/ (root)`，保存

等一两分钟，`https://linoxx00xx.github.io` 就生效。之后每次 push 都会自动更新。
