/**
 * main.js —— 启动
 *
 * 菜单点击 = 换页（hash 路由）；页面内部正常上下滚动。
 * 顶栏会随滚动收窄 + 底部进度条。
 *
 * 加一页只要两步：
 *   1. 在 assets/js/modules/ 下新建文件，default export 模块对象
 *   2. 下面的 import 和 MODULES 各加一行
 */

import { el, clear } from './core/dom.js';
import { defineModule, getModules } from './core/registry.js';
import { createRouter } from './core/router.js';
import { initTheme, createThemeToggle } from './core/theme.js';
import { createAI } from './features/ai.js';
import { site } from './data/site.js';

import home from './modules/home.js';
import about from './modules/about.js';
import fpv from './modules/fpv.js';
import projects from './modules/projects.js';
import notes from './modules/notes.js';
import contact from './modules/contact.js';

const MODULES = [home, about, fpv, projects, notes, contact];

/* ---------- 顶部导航 ---------- */
function buildNav(modules) {
  const nav = document.getElementById('nav');
  if (!nav) return;
  clear(nav);

  const brand = el('a', { class: 'brand', href: '#home' }, [
    el('img', {
      class: 'brand-logo',
      src: './assets/img/logo.svg',
      alt: '',
      width: '30',
      height: '30',
    }),
    el('span', { class: 'brand-name' }, site.meta.name),
  ]);

  const links = el('nav', { class: 'nav-links', 'aria-label': '主导航' });
  modules.forEach((mod) => {
    const link = el(
      'a',
      { class: 'nav-link', href: `#${mod.id}`, dataset: { nav: mod.id } },
      mod.label
    );
    links.append(link);
  });

  const actions = el('div', { class: 'nav-actions' }, [createThemeToggle()]);
  const progress = el('span', { class: 'nav-progress', id: 'nav-progress', 'aria-hidden': 'true' });

  nav.append(brand, links, actions, progress);
}

/* ---------- 滚动：顶栏收缩 + 进度条 ---------- */
function bindScroll() {
  const root = document.documentElement;
  const progress = document.getElementById('nav-progress');

  const update = () => {
    root.classList.toggle('is-scrolled', window.scrollY > 16);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.width = `${p * 100}%`;
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function boot() {
  initTheme();

  for (const mod of MODULES) {
    defineModule(mod);
  }

  const modules = getModules();
  buildNav(modules);
  bindScroll();

  const view = document.getElementById('view');
  if (!view) return;

  createRouter({
    view,
    modules,
    onChange: (id) => {
      document.querySelectorAll('[data-nav]').forEach((link) => {
        if (link.dataset.nav === id) link.dataset.active = 'true';
        else delete link.dataset.active;
      });
      const mod = modules.find((m) => m.id === id);
      document.title = id === 'home' || !mod ? site.meta.name : `${mod.label} · ${site.meta.name}`;
    },
  });

  createAI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
