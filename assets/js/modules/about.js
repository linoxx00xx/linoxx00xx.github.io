import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { about } = site;

export default {
  id: 'about',
  label: '关于',
  order: 20,
  render() {
    return el('section', { class: 'screen', id: 'about' }, [
      el('div', { class: 'screen-inner' }, [
        el('div', { class: 'split' }, [
          el('p', { class: 'split-label', 'data-anim': '' }, about.label),
          el('div', {}, [
            el('h2', { class: 'title', 'data-anim': '', style: { '--d': '60ms' } }, about.title),
            el(
              'div',
              { class: 'copy', 'data-anim': '', style: { '--d': '120ms' } },
              about.paragraphs.map((text) => el('p', { html: text }))
            ),
            el(
              'div',
              { class: 'kv', 'data-anim': '', style: { '--d': '190ms' } },
              about.facts.map((fact) =>
                el('div', { class: 'kv-row' }, [
                  el('span', { class: 'kv-k' }, fact.k),
                  el('span', { class: 'kv-v' }, fact.v),
                ])
              )
            ),
          ]),
        ]),
      ]),
    ]);
  },
};
