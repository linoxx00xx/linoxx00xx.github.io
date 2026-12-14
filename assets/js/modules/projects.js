import { el, externalAttrs } from '../core/dom.js';
import { site } from '../data/site.js';

const { projects } = site;

function projectRow(item, index) {
  const content = [
    el('span', { class: 'row-date' }, item.year || '—'),
    el('div', { class: 'row-main' }, [
      el(
        'div',
        { class: 'row-title' },
        item.href
          ? el('a', { href: item.href, ...externalAttrs(item.href) }, item.title)
          : el('span', {}, item.title)
      ),
      el('p', { class: 'row-desc' }, item.desc),
      item.tags && item.tags.length
        ? el('ul', { class: 'tags' }, item.tags.map((tag) => el('li', { class: 'tag' }, tag)))
        : null,
    ]),
    el(
      'span',
      { class: 'row-tail' },
      item.href ? el('span', { class: 'row-arrow', 'aria-hidden': 'true' }, '→') : el('span', {}, '待补')
    ),
  ];

  const props = {
    class: 'row',
    'data-anim': '',
    style: { '--d': `${140 + index * 60}ms` },
  };

  if (item.href) {
    props.href = item.href;
    Object.assign(props, externalAttrs(item.href));
  }

  return el(item.href ? 'a' : 'div', props, content);
}

export default {
  id: 'projects',
  label: '作品',
  order: 40,
  render() {
    return el('div', { class: 'page', id: 'projects' }, [
      el('div', { class: 'shell' }, [
        el('div', { class: 'split' }, [
          el('p', { class: 'split-label', 'data-anim': '' }, projects.label),
          el('div', {}, [
            el('h2', { class: 'title', 'data-anim': '', style: { '--d': '50ms' } }, projects.title),
            el('p', { class: 'sub', 'data-anim': '', style: { '--d': '90ms' } }, projects.desc),
            el(
              'div',
              { class: 'list' },
              projects.items.map((item, index) => projectRow(item, index))
            ),
          ]),
        ]),
      ]),
    ]);
  },
};
