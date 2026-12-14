import { el, externalAttrs } from '../core/dom.js';
import { site } from '../data/site.js';

const { hero, meta } = site;

export default {
  id: 'home',
  label: '首页',
  order: 10,
  render() {
    return el('section', { class: 'screen', id: 'home' }, [
      el('div', { class: 'screen-inner' }, [
        el('div', { class: 'hero' }, [
          el('div', { class: 'avatar', 'data-anim': '', style: { '--d': '0ms' } }, meta.avatar),
          el('h1', { class: 'hero-name', 'data-anim': '', style: { '--d': '70ms' } }, hero.name),
          el('p', { class: 'hero-role', 'data-anim': '', style: { '--d': '130ms' } }, hero.role),
          el('p', { class: 'hero-lede', 'data-anim': '', style: { '--d': '190ms' } }, hero.lede),
          el(
            'div',
            { class: 'hero-links', 'data-anim': '', style: { '--d': '250ms' } },
            hero.links.map((link) =>
              el(
                'a',
                {
                  class: `pill${link.solid ? ' pill-solid' : ''}`,
                  href: link.href,
                  ...externalAttrs(link.href),
                },
                link.label
              )
            )
          ),
        ]),
      ]),
    ]);
  },
};
