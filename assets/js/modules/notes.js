import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { notes } = site;

export default {
  id: 'notes',
  label: '笔记',
  order: 50,
  render() {
    return el('section', { class: 'screen', id: 'notes' }, [
      el('div', { class: 'screen-inner' }, [
        el('div', { class: 'split' }, [
          el('p', { class: 'split-label', 'data-anim': '' }, notes.label),
          el('div', {}, [
            el('h2', { class: 'title', 'data-anim': '', style: { '--d': '50ms' } }, notes.title),
            el('p', { class: 'sub', 'data-anim': '', style: { '--d': '90ms' } }, notes.desc),
            el(
              'ul',
              { class: 'list' },
              notes.items.map((item, index) =>
                el(
                  'li',
                  { class: 'row', 'data-anim': '', style: { '--d': `${150 + index * 60}ms` } },
                  [
                    el('span', { class: 'row-date' }, item.date),
                    el(
                      'div',
                      { class: 'row-main' },
                      el(
                        'div',
                        { class: 'row-title' },
                        item.href ? el('a', { href: item.href }, item.title) : el('span', {}, item.title)
                      )
                    ),
                    el('span', { class: 'row-tail' }, item.meta || ''),
                  ]
                )
              )
            ),
          ]),
        ]),
      ]),
    ]);
  },
};
