# linoxx00xx.github.io

个人主页：菜单切页 + 上下滚动 + 毛玻璃卡片 + 右下角 AI 助手。原生 HTML / CSS / JS，无框架、无构建、无依赖。

线上地址：<https://linoxx00xx.github.io>

## 交互

- 顶部菜单点击 = 换一整页（hash 路由，如 `#fpv`、`#projects`，可以直接分享）
- 页面里正常上下滚；页面越长，顶栏会自动变矮、变实，底部跟一条进度线
- 右下角圆形按钮打开 AI 助手（第一次用要填 API Key，见下）
- `?theme=light` / `?theme=dark` 强制配色；默认深色

## 目录结构

```
.
├── index.html                # 骨架：背景光斑 + 玻璃顶栏 + #view
├── assets
│   ├── img/logo.svg          # 左上角图标，同时是浏览器标签页的小图标
│   ├── css
│   │   ├── tokens.css        # 设计变量（玻璃、光斑、圆角、亮暗两套）
│   │   ├── base.css          # 重置、排版、切页入场
│   │   ├── layout.css        # 顶栏（滚动收缩）、页面容器、双栏
│   │   └── components.css    # 玻璃卡、列表、标签、按钮、Hero、AI 面板
│   └── js
│       ├── main.js           # 启动：挂载导航 → 路由 → 滚动效果 → AI
│       ├── core
│       │   ├── dom.js        # el() / clear() / externalAttrs()
│       │   ├── registry.js   # defineModule / getModules
│       │   ├── router.js     # hash 路由：点菜单换页
│       │   └── theme.js      # 亮暗切换
│       ├── features
│       │   └── ai.js         # 右下角 AI 助手（OpenAI 兼容接口）
│       ├── data/site.js      # 全站文字内容（改这里就够了）
│       └── modules           # 一页一个文件：home / about / fpv / projects / notes / contact
└── README.md
```

## AI 助手

- 右下角按钮点开，第一次会让你填一个 **DeepSeek** 的 API Key（`sk-` 开头，在 <https://platform.deepseek.com/api_keys> 建）
- Key 只存在**当前浏览器的 localStorage**（键名 `lino-ai-key`），不会写进代码、不会进 git、不会发给别的服务器
- 接口和模型在 `data/site.js` 的 `ai` 里改：

```js
ai: {
  endpoint: 'https://api.deepseek.com/chat/completions',
  model: 'deepseek-chat',
}
```

- 想换成别家，只要支持 OpenAI 的 `/chat/completions` + 流式返回就行
- 不填 Key 也不影响看页面
- 如果聊天报「网络错误」，可能是浏览器跨域被拦了（DeepSeek 的接口是否允许浏览器直连取决于它的 CORS 设置）。遇到这种情况就换一个支持浏览器直连的接口，或者自己加一个转发代理

## 加一页

1. 新建 `assets/js/modules/uses.js`：

```js
import { el } from '../core/dom.js';

export default {
  id: 'uses',              // 锚点 #uses，也是 hash 路由
  label: '在用的东西',      // 导航上的名字
  order: 45,               // 数字小的排前面
  render() {
    return el('div', { class: 'page', id: 'uses' }, [
      el('div', { class: 'shell' }, [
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

导航项、菜单高亮、页面标题、hash 路由都会自动跟上。

模块可选字段：

| 字段 | 说明 |
| --- | --- |
| `id` | 唯一标识，同时作为 hash 路由 |
| `label` | 导航上显示的名字 |
| `order` | 排序，小的在前，默认 100 |

## 改内容

文字都在 `assets/js/data/site.js`：名字、简介、FPV 装备、项目、笔记、联系方式。
配色去 `assets/css/tokens.css`。
左上角图标是 `assets/img/logo.svg`，改它就同时改了顶栏和浏览器标签页的图标。

## 本地预览

用的是 ES Module，`file://` 直接打开会被跨域策略挡住，起个本地服务：

```bash
cd D:\Users\lino\Documents\GitHub\linoxx00xx.github.io
python -m http.server 8019
# 打开 http://127.0.0.1:8019
```

## 部署

推 `main`，GitHub Pages（Deploy from a branch / `main` / `/ (root)`）会自动重建。
推完大约 30–60 秒全量生效，期间可能部分文件 404。
