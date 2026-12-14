/**
 * main.js —— 启动
 *
 * 加模块的流程只有两步：
 *   1. 在 assets/js/modules/ 下新建一个文件，default export 模块对象
 *   2. 在下面的 import 和 MODULES 里各加一行
 * 导航、锚点、排序、滚动高亮都会自动跟上。
 */

import { clear } from './core/dom.js';
import { defineModule, getModules } from './core/registry.js';
import { initTheme, createThemeToggle } from './core/theme.js';
import { initReveal } from './core/reveal.js';
import { initScrollSpy } from './core/scrollspy.js';
import { site } from './data/site.js';

import hero from './modules/hero.js';
import about from './modules/about.js';
import projects from './modules/projects.js';
import notes from './modules/notes.js';
import contact from './modules/contact.js';
import footer from './modules/footer.js';

const MODULES = [hero, about, projects, notes, contact, footer];

function mountNav(modules) {
  const nav = document.getElementById('nav');
  if (!nav) return;

  clear(nav);

  const brand = document.createElement('a');
  brand.className = 'brand';
  brand.href = '#home';
  brand.innerHTML =
    '<span class="brand-dot" aria-hidden="true"></span>' +
    `<span class="brand-name">${site.meta.name}</span>`;

  const links = document.createElement('nav');
  links.className = 'nav-links';
  links.setAttribute('aria-label', '主导航');

  for (const mod of modules) {
    if (!mod.nav || mod.slot === 'footer') continue;
    const link = document.createElement('a');
    link.className = 'nav-link';
    link.href = `#${mod.id}`;
    link.dataset.spy = mod.id;
    link.textContent = mod.label;
    links.append(link);
  }

  nav.append(brand, links, createThemeToggle());
}

function mountSections(modules, context) {
  const main = document.getElementById('main');
  const footer = document.getElementById('footer');
  if (!main || !footer) return;

  clear(main);
  clear(footer);

  for (const mod of modules) {
    const target = mod.slot === 'footer' ? footer : main;
    try {
      target.append(mod.render(context));
    } catch (error) {
      // 单个模块坏掉不该拖垮整页
      console.error(`[module:${mod.id}] 渲染失败`, error);
    }
  }
}

function boot() {
  initTheme();

  for (const mod of MODULES) {
    defineModule(mod);
  }

  const modules = getModules();
  const context = { site };

  mountNav(modules);
  mountSections(modules, context);

  initReveal();
  initScrollSpy(modules.filter((m) => m.slot === 'main').map((m) => m.id));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
