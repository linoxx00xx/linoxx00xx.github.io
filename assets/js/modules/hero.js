import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const { hero, meta } = site;

export default {
  id: 'home',
  label: '首页',
  order: 10,
  render() {
    const title = hero.title.map((line, index) =>
      index === hero.title.length - 1
        ? el('span', { class: 'grad' }, line)
        : el('span', {}, line)
    );

    return el('section', { class: 'hero', id: 'home' }, [
      el('div', { class: 'hero-glow', 'aria-hidden': 'true' }),
      el('div', { class: 'shell hero-inner' }, [
        el('p', { class: 'eyebrow', 'data-reveal': '' }, hero.kicker),
        el(
          'h1',
          { class: 'hero-title', 'data-reveal': '', style: { '--reveal-delay': '60ms' } },
          title
        ),
        el(
          'p',
          { class: 'hero-lede', 'data-reveal': '', style: { '--reveal-delay': '120ms' } },
          hero.lede
        ),
        el(
          'div',
          { class: 'hero-actions', 'data-reveal': '', style: { '--reveal-delay': '180ms' } },
          [
            el('a', { class: 'btn btn-primary', href: hero.primary.href }, hero.primary.label),
            el(
              'a',
              {
                class: 'btn btn-ghost',
                href: hero.secondary.href,
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              hero.secondary.label
            ),
          ]
        ),
        el(
          'ul',
          { class: 'hero-facts', 'data-reveal': '', style: { '--reveal-delay': '240ms' } },
          hero.facts.map((fact) => el('li', {}, fact))
        ),
        el(
          'p',
          { class: 'small muted hero-url', 'data-reveal': '', style: { '--reveal-delay': '300ms' } },
          meta.url.replace(/^https?:\/\//, '')
        ),
      ]),
    ]);
  },
};
