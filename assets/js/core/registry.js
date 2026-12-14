/**
 * registry.js —— 模块登记处
 *
 * 一个模块长这样：
 *   { id, label, order?, slot?, nav?, render(ctx) -> HTMLElement }
 *
 * - id     唯一标识，同时是锚点 #id
 * - label  导航上显示的名字
 * - order  排序，数字小的在前
 * - slot   'main'（默认）或 'footer'
 * - nav    false 表示不出现在导航里
 */

const modules = new Map();

export function defineModule(mod) {
  if (!mod || !mod.id) throw new Error('[registry] 模块缺少 id');
  if (typeof mod.render !== 'function') {
    throw new Error(`[registry] 模块 ${mod.id} 缺少 render()`);
  }
  if (modules.has(mod.id)) {
    console.warn(`[registry] 重复注册的模块：${mod.id}，后一个覆盖前一个`);
  }

  modules.set(mod.id, {
    id: mod.id,
    label: mod.label || mod.id,
    order: Number.isFinite(mod.order) ? mod.order : 100,
    slot: mod.slot === 'footer' ? 'footer' : 'main',
    nav: mod.nav !== false,
    render: mod.render,
  });

  return modules.get(mod.id);
}

export function getModules() {
  return [...modules.values()].sort((a, b) => a.order - b.order);
}
