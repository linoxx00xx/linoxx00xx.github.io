import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { fpv } = site;

export default {
  id: 'fpv',
  label: 'LINOFPV',
  order: 30,
  render() {
    return el('div', { class: 'page', id: 'fpv' }, [
      el('div', { class: 'shell' }, [
        el('div', { class: 'split' }, [
          el('p', { class: 'split-label', 'data-anim': '' }, fpv.label),
          el('div', {}, [
            el('div', { class: 'fpv-logo', 'data-anim': '', style: { '--d': '40ms' } }, fpv.logo),
            el('h2', { class: 'title', 'data-anim': '', style: { '--d': '90ms' } }, fpv.title),
            el('p', { class: 'sub', 'data-anim': '', style: { '--d': '130ms' } }, fpv.desc),
            el(
              'div',
              { class: 'fpv-grid' },
              fpv.cards.map((card, index) =>
                el(
                  'article',
                  {
                    class: 'glass fpv-card',
                    'data-anim': '',
                    style: { '--d': `${170 + index * 60}ms` },
                  },
                  [
                    el('span', { class: 'fpv-k' }, card.k),
                    el('span', { class: 'fpv-v' }, card.v),
                    el('span', { class: 'fpv-d' }, card.d),
                  ]
                )
              )
            ),
            el(
              'div',
              { class: 'fpv-log', 'data-anim': '', style: { '--d': '420ms' } },
              fpv.logs.map((item) =>
                el('div', { class: 'fpv-log-row' }, [
                  el('span', { class: 'fpv-log-date' }, item.date),
                  el('span', { class: 'fpv-log-title' }, item.title),
                  el('span', { class: 'fpv-log-meta' }, item.meta),
                ])
              )
            ),
            el('p', { class: 'footnote', 'data-anim': '', style: { '--d': '470ms' } }, fpv.note),
          ]),
        ]),
      ]),
    ]);
  },
};
