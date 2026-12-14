import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { about } = site;

export default {
  id: 'about',
  label: '关于',
  order: 20,
  render() {
    return el('section', { class: 'section', id: 'about' }, [
      el('div', { class: 'shell' }, [
        el('header', { class: 'section-head', 'data-reveal': '' }, [
          el('p', { class: 'eyebrow' }, about.eyebrow),
          el('h2', { class: 'section-title' }, about.title),
        ]),
        el('div', { class: 'about-grid' }, [
          el(
            'div',
            { class: 'about-copy', 'data-reveal': '' },
            about.paragraphs.map((text) => el('p', { html: text }))
          ),
          el(
            'ul',
            { class: 'facts', 'data-reveal': '', style: { '--reveal-delay': '80ms' } },
            about.facts.map((fact) =>
              el('li', { class: 'fact' }, [
                el('span', { class: 'fact-k' }, fact.k),
                el('span', { class: 'fact-v' }, fact.v),
              ])
            )
          ),
        ]),
      ]),
    ]);
  },
};
