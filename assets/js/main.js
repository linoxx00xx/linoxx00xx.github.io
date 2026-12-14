/**
 * main.js —— 启动
 *
 * 页面是横向分屏：每个模块返回一个 .screen，按 order 排进 #main.rail。
 * 翻页、导航高亮、圆点、页码都由 pager.js 统一驱动。
 *
 * 加一屏只要两步：
 *   1. 在 assets/js/modules/ 下新建文件，default export 模块对象
 *   2. 下面的 import 和 MODULES 各加一行
 */

import { el, clear } from './core/dom.js';
import { defineModule, getModules } from './core/registry.js';
import { createPager } from './core/pager.js';
import { initTheme, createThemeToggle } from './core/theme.js';
import { site } from './data/site.js';

import home from './modules/home.js';
import about from './modules/about.js';
import fpv from './modules/fpv.js';
import projects from './modules/projects.js';
import notes from './modules/notes.js';
import contact from './modules/contact.js';

const MODULES = [home, about, fpv, projects, notes, contact];

let pager = null;

/* ---------- 顶部导航 ---------- */
function buildNav(modules) {
  const nav = document.getElementById('nav');
  if (!nav) return;
  clear(nav);

  const brand = el('a', { class: 'brand', href: '#home' }, [
    el('span', { class: 'brand-mark', 'aria-hidden': 'true' }, site.meta.mark),
    el('span', {}, site.meta.name),
  ]);
  brand.addEventListener('click', (event) => {
    event.preventDefault();
    pager.goTo(0);
  });

  const links = el('nav', { class: 'nav-links', 'aria-label': '主导航' });
  modules.forEach((mod, index) => {
    const link = el(
      'a',
      { class: 'nav-link', href: `#${mod.id}`, dataset: { nav: mod.id } },
      mod.label
    );
    link.addEventListener('click', (event) => {
      event.preventDefault();
      pager.goTo(index);
    });
    links.append(link);
  });

  nav.append(brand, links, createThemeToggle());
}

/* ---------- 左侧圆点 ---------- */
function buildDots(modules) {
  const dots = document.getElementById('dots');
  if (!dots) return;
  clear(dots);

  modules.forEach((mod, index) => {
    const dot = el('button', {
      class: 'dot',
      type: 'button',
      'aria-label': mod.label,
      title: mod.label,
      dataset: { dot: mod.id },
    });
    dot.addEventListener('click', () => pager.goTo(index));
    dots.append(dot);
  });
}

/* ---------- 页码 + 进度条 + 高亮 ---------- */
function createIndicator(total) {
  const counter = document.getElementById('pager-count');
  const fill = document.getElementById('pager-fill');
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const dots = [...document.querySelectorAll('[data-dot]')];

  return (index) => {
    if (counter) {
      const pad = (n) => String(n).padStart(2, '0');
      counter.textContent = `${pad(index + 1)} / ${pad(total)}`;
    }
    if (fill) fill.style.width = `${((index + 1) / total) * 100}%`;

    navLinks.forEach((link, i) => {
      if (i === index) link.dataset.active = 'true';
      else delete link.dataset.active;
    });
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  };
}

/* ---------- 底部提示，动一下就收 ---------- */
function bindHint() {
  const hint = document.getElementById('scroll-hint');
  if (!hint) return;

  const touch = window.matchMedia('(hover: none)').matches || window.innerWidth <= 760;
  hint.textContent = touch ? '← 左右滑动翻页 →' : '滚轮 / ← → 翻页';

  const hide = () => {
    hint.classList.add('is-hidden');
    clearTimeout(timer);
    window.removeEventListener('wheel', hide);
    window.removeEventListener('keydown', hide);
    window.removeEventListener('touchstart', hide);
  };

  const timer = setTimeout(hide, 5200);
  window.addEventListener('wheel', hide, { passive: true, once: true });
  window.addEventListener('keydown', hide, { once: true });
  window.addEventListener('touchstart', hide, { passive: true, once: true });
}

function mountSections(modules) {
  const rail = document.getElementById('main');
  if (!rail) return null;
  clear(rail);

  for (const mod of modules) {
    try {
      rail.append(mod.render({ site }));
    } catch (error) {
      // 单个模块坏了不该整页空掉
      console.error(`[module:${mod.id}] 渲染失败`, error);
    }
  }
  return rail;
}

function boot() {
  initTheme();

  for (const mod of MODULES) {
    defineModule(mod);
  }

  const modules = getModules();

  buildNav(modules);
  buildDots(modules);

  const rail = mountSections(modules);
  if (!rail) return;

  const update = createIndicator(modules.length);
  pager = createPager(rail, { onChange: update });
  update(pager.index);

  bindHint();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
