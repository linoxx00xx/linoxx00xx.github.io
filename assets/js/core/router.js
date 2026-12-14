/**
 * router.js —— hash 路由：菜单切换整页，页面本身上下滚动。
 *
 *   #home / #about / #fpv / #projects / #notes / #contact
 * 切页就是换 <main> 里的内容 + 回到顶部，不横向划动。
 */

export function createRouter({ view, modules, onChange, defaultId }) {
  const ids = modules.map((m) => m.id);
  const fallback = defaultId || ids[0];
  let current = null;

  function resolve() {
    const raw = (location.hash || '').replace(/^#\/?/, '');
    return ids.includes(raw) ? raw : null;
  }

  function render(id) {
    const mod = modules.find((m) => m.id === id) || modules[0];
    current = mod.id;

    view.replaceChildren();
    try {
      view.append(mod.render());
    } catch (error) {
      console.error(`[module:${mod.id}] 渲染失败`, error);
      const note = document.createElement('p');
      note.className = 'shell muted';
      note.textContent = '这一页没渲染出来，看看控制台。';
      view.append(note);
    }

    window.scrollTo(0, 0);
    if (typeof onChange === 'function') onChange(mod.id);
  }

  function go(id) {
    const target = ids.includes(id) ? id : fallback;
    if (location.hash === `#${target}`) render(target);
    else location.hash = target;
  }

  // 只有认得的路由才换页；#view 这种锚点不动页面
  window.addEventListener('hashchange', () => {
    const id = resolve();
    if (id) render(id);
  });
  render(resolve() || fallback);

  return {
    go,
    get current() {
      return current;
    },
  };
}
