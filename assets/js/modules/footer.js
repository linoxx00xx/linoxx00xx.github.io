import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { meta } = site;

export default {
  id: 'footer',
  slot: 'footer',
  nav: false,
  order: 999,
  render() {
    return el('div', { class: 'shell footer-inner' }, [
      el('span', {}, `© ${new Date().getFullYear()} ${meta.name}`),
      el('span', { class: 'muted' }, '原生 HTML / CSS / JS · 无依赖'),
      el('div', { class: 'footer-links' }, [
        el('a', { href: meta.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub'),
        el('a', { href: `mailto:${meta.email}` }, 'Email'),
        el('a', { href: '#home' }, '回到顶部'),
      ]),
    ]);
  },
};
