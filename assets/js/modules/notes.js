import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { notes } = site;

export default {
  id: 'notes',
  label: '笔记',
  order: 40,
  render() {
    return el('section', { class: 'section', id: 'notes' }, [
      el('div', { class: 'shell' }, [
        el('header', { class: 'section-head', 'data-reveal': '' }, [
          el('p', { class: 'eyebrow' }, notes.eyebrow),
          el('h2', { class: 'section-title' }, notes.title),
          el('p', { class: 'section-desc' }, notes.desc),
        ]),
        el(
          'div',
          { class: 'rows', 'data-reveal': '' },
          notes.items.map((item) =>
            el('div', { class: 'row' }, [
              el('time', { class: 'row-date', datetime: item.date }, item.date),
              el(
                'div',
                { class: 'row-title' },
                item.href ? el('a', { href: item.href }, item.title) : el('span', {}, item.title)
              ),
              item.meta ? el('span', { class: 'row-meta' }, item.meta) : null,
            ])
          )
        ),
      ]),
    ]);
  },
};
