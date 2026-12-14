/**
 * pager.js —— 横向分屏的翻页控制
 *
 * 滚轮、方向键、触控板、触屏滑动都走同一套状态：
 *   - .rail 是横向滚动容器，每屏 .screen 一个 scroll-snap 停靠点
 *   - 滚轮上下 → 左右翻一屏；屏内还有内容没看完时，先把屏内滚完
 *   - 页码、圆点、导航高亮都靠 onChange 回调同步
 */

export function createPager(rail, options = {}) {
  const { onChange } = options;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = 0;
  let acc = 0;
  let lockUntil = 0;
  let rafId = 0;
  let settleTimer = 0;

  const count = () => rail.children.length;
  const width = () => rail.clientWidth || 1;
  const screenAt = (i) => rail.children[i] || null;

  // CSS 上 .rail 是 scroll-behavior: smooth，所以「立刻跳」得先把行为临时关掉，
  // 否则 scrolling 会变成动画，落地位置和刚算好的页码会脱节。
  function jumpTo(left) {
    const previous = rail.style.scrollBehavior;
    rail.style.scrollBehavior = 'auto';
    rail.scrollLeft = left;
    rail.style.scrollBehavior = previous;
  }

  function setIndex(i, opts = {}) {
    const max = count() - 1;
    const next = Math.min(Math.max(i, 0), max);
    if (next === index && !opts.force) {
      // 仍然同步一次，避免初始状态没上色
      apply(next);
      return;
    }
    index = next;
    apply(index);
  }

  function apply(i) {
    for (let s = 0; s < count(); s += 1) {
      const node = rail.children[s];
      const active = s === i;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-hidden', active ? 'false' : 'true');
    }
    if (typeof onChange === 'function') onChange(i, count());
    writeHash(i);
  }

  function goTo(target, smooth = true) {
    const max = count() - 1;
    const next = Math.min(Math.max(target, 0), max);
    const left = next * width();

    if (smooth && !reduce) {
      rail.scrollTo({ left, behavior: 'smooth' });
      // 平滑滚动万一没跑（无动画环境、被别的手势打断），兜底落位
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (Math.abs(rail.scrollLeft - left) > 4) jumpTo(left);
      }, 620);
    } else {
      jumpTo(left);
    }
    setIndex(next);
    if (smooth) lockUntil = performance.now() + 480;
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  /* ---------- 屏内纵向滚动：内容没看完先不翻页 ---------- */
  function innerCanScroll(dir) {
    const node = screenAt(index);
    if (!node) return false;
    const max = node.scrollHeight - node.clientHeight;
    if (max <= 2) return false;
    return dir > 0 ? node.scrollTop < max - 1 : node.scrollTop > 1;
  }

  /* ---------- 滚轮 ---------- */
  function onWheel(event) {
    if (event.ctrlKey) return; // 触控板捏合缩放，别拦
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return; // 横向滑动手势交给原生

    const dir = event.deltaY > 0 ? 1 : -1;
    if (innerCanScroll(dir)) return;

    event.preventDefault();

    const now = performance.now();
    if (now < lockUntil) return;

    acc += event.deltaY;
    if (Math.abs(acc) < 26) return;

    goTo(index + Math.sign(acc));
    acc = 0;
  }

  /* ---------- 键盘 ---------- */
  function onKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

    switch (event.key) {
      case 'ArrowRight':
      case 'PageDown':
        event.preventDefault();
        next();
        break;
      case ' ':
        if (event.shiftKey) prev();
        else next();
        event.preventDefault();
        break;
      case 'ArrowLeft':
      case 'PageUp':
        event.preventDefault();
        prev();
        break;
      case 'Home':
        event.preventDefault();
        goTo(0);
        break;
      case 'End':
        event.preventDefault();
        goTo(count() - 1);
        break;
      default:
        break;
    }
  }

  /* ---------- 滚动位置 → 当前页 ---------- */
  function onScroll() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      const i = Math.round(rail.scrollLeft / width());
      if (i !== index) setIndex(i);
    });
  }

  /* ---------- 尺寸变化 ---------- */
  function onResize() {
    jumpTo(index * width());
  }

  /* ---------- 地址栏 hash ---------- */
  function readHash() {
    const id = (location.hash || '').replace('#', '');
    if (!id) return -1;
    for (let i = 0; i < count(); i += 1) {
      if (rail.children[i].id === id) return i;
    }
    return -1;
  }

  function writeHash(i) {
    const node = screenAt(i);
    if (!node || !node.id) return;
    const nextUrl = `${location.pathname}${location.search}#${node.id}`;
    if (location.hash === `#${node.id}`) return;
    try {
      history.replaceState(null, '', nextUrl);
    } catch (e) {
      /* 某些环境下 replaceState 会受限，忽略 */
    }
  }

  rail.addEventListener('wheel', onWheel, { passive: false });
  rail.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKey);
  window.addEventListener('resize', onResize);

  // 初始位置
  const initial = readHash();
  apply(-1);
  if (initial >= 0) {
    jumpTo(initial * width());
    setIndex(initial, { force: true });
  } else {
    setIndex(0, { force: true });
  }

  return {
    goTo,
    next,
    prev,
    syncHash: () => writeHash(index),
    get index() {
      return index;
    },
    get count() {
      return count();
    },
  };
}
