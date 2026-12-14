/**
 * theme.js —— 亮/暗色切换
 * 默认跟随系统；用户点过之后就记在 localStorage，不再跟系统。
 */

import { el } from './dom.js';

const KEY = 'site-theme';

const SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.1M12 19.1v2.1M4.7 12H2.6M21.4 12h-2.1M6.5 6.5 4.9 4.9M19.1 19.1l-1.6-1.6M17.5 6.5l1.6-1.6M4.9 19.1l1.6-1.6"/></svg>';
const MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.8A8.4 8.4 0 1 1 9.2 3.8a6.9 6.9 0 0 0 11 11Z"/></svg>';

const query = () => window.matchMedia('(prefers-color-scheme: dark)');

/** ?theme=light / ?theme=dark —— 用来预览和分享固定配色，优先于系统与记忆 */
function forcedTheme() {
  try {
    const value = new URLSearchParams(window.location.search).get('theme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function storeGet() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function storeSet(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* 隐私模式忽略 */
  }
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
}

export function initTheme() {
  const forced = forcedTheme();
  const initial = forced || storeGet() || (query().matches ? 'dark' : 'light');
  apply(initial);

  const mql = query();
  const onChange = (event) => {
    if (!forced && !storeGet()) apply(event.matches ? 'dark' : 'light');
  };
  if (typeof mql.addEventListener === 'function') mql.addEventListener('change', onChange);
  else if (typeof mql.addListener === 'function') mql.addListener(onChange);

  return initial;
}

export function createThemeToggle() {
  const button = el('button', { class: 'icon-btn', type: 'button' });

  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? '切换到浅色模式' : '切换到深色模式';
    button.innerHTML = dark ? SUN : MOON;
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  };

  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    storeSet(next);
    sync();
  });

  sync();
  return button;
}
