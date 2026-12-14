/**
 * scrollspy.js —— 滚动时高亮当前分节对应的导航项
 */

export function initScrollSpy(ids) {
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const links = new Map(
    [...document.querySelectorAll('.nav-link[data-spy]')].map((a) => [a.dataset.spy, a])
  );

  if (!sections.length || !links.size) return;

  const activate = (id) => {
    for (const [key, link] of links) {
      if (key === id) link.dataset.active = 'true';
      else delete link.dataset.active;
    }
  };

  if (!('IntersectionObserver' in window)) {
    activate(sections[0].id);
    return;
  }

  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      if (!visible.size) return;
      // 取文档里最靠前的可见分节，避免边界处来回跳
      const current = sections.find((section) => visible.has(section.id));
      if (current) activate(current.id);
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}
