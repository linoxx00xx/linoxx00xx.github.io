/**
 * theme.js —— 亮/暗切换
 * 默认深色（毛玻璃在深底上最好看）；用户点过就记在 localStorage。
 * ?theme=light / ?theme=dark 可以强制指定，优先于一切。
 */

import { el } from './dom.js';

const KEY = 'site-theme';
const DEFAULT = 'dark';

const SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.1M12 19.1v2.1M4.7 12H2.6M21.4 12h-2.1M6.5 6.5 4.9 4.9M19.1 19.1l-1.6-1.6M17.5 6.5l1.6-1.6M4.9 19.1l1.6-1.6"/></svg>';
const MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.8A8.4 8.4 0 1 1 9.2 3.8a6.9 6.9 0 0 0 11 11Z"/></svg>';

function forcedTheme() {
  try {
    const value = new URLSearchParams(window.location.search).get('theme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch (e) {
    return null;
  }
}

function storeGet() {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch (e) {
    return null;
  }
}

function storeSet(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch (e) {
    /* 隐私模式忽略 */
  }
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
}

export function initTheme() {
  const initial = forcedTheme() || storeGet() || DEFAULT;
  apply(initial);
  return initial;
}

export function createThemeToggle() {
  const button = el('button', { class: 'icon-btn', type: 'button' });

  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? '切换到浅色' : '切换到深色';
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
