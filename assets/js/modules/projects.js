import { el, externalAttrs } from '../core/dom.js';
import { site } from '../data/site.js';

const { projects } = site;

function projectCard(item, index) {
  return el(
    'article',
    {
      class: 'card',
      'data-reveal': '',
      style: { '--reveal-delay': `${Math.min(index, 6) * 70}ms` },
    },
    [
      el('div', { class: 'project-top' }, [
        el('h3', { class: 'card-title' }, item.title),
        item.year ? el('span', { class: 'small muted' }, item.year) : null,
      ]),
      el('p', { class: 'card-desc' }, item.desc),
      item.tags && item.tags.length
        ? el('ul', { class: 'tags' }, item.tags.map((tag) => el('li', { class: 'tag' }, tag)))
        : null,
      item.href
        ? el('a', { class: 'card-link', href: item.href, ...externalAttrs(item.href) }, [
            item.linkLabel || '查看',
            el('span', { class: 'arrow', 'aria-hidden': 'true' }, '→'),
          ])
        : null,
    ]
  );
}

export default {
  id: 'projects',
  label: '作品',
  order: 30,
  render() {
    return el('section', { class: 'section', id: 'projects' }, [
      el('div', { class: 'shell' }, [
        el('header', { class: 'section-head', 'data-reveal': '' }, [
          el('p', { class: 'eyebrow' }, projects.eyebrow),
          el('h2', { class: 'section-title' }, projects.title),
          el('p', { class: 'section-desc' }, projects.desc),
        ]),
        el(
          'div',
          { class: 'grid-projects' },
          projects.items.map((item, index) => projectCard(item, index))
        ),
      ]),
    ]);
  },
};
