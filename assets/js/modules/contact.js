import { el, externalAttrs } from '../core/dom.js';
import { site } from '../data/site.js';

const { contact } = site;

function copyButton(text) {
  const button = el('button', { class: 'pill', type: 'button' }, '复制');

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = '已复制';
    } catch (e) {
      button.textContent = '复制失败';
    }
    setTimeout(() => {
      button.textContent = '复制';
    }, 1800);
  });

  return button;
}

function contactRow(item, index) {
  const value = item.href
    ? el(
        'a',
        { href: item.href, ...externalAttrs(item.href) },
        item.value
      )
    : el('span', {}, item.value);

  return el(
    'div',
    {
      class: 'glass contact-row',
      'data-anim': '',
      style: { '--d': `${150 + index * 60}ms` },
    },
    [
      el('span', { class: 'contact-k' }, item.label),
      el('span', { class: 'contact-v' }, value),
      item.copy ? copyButton(item.copy) : null,
    ]
  );
}

export default {
  id: 'contact',
  label: '联系',
  order: 60,
  render() {
    return el('section', { class: 'screen', id: 'contact' }, [
      el('div', { class: 'screen-inner' }, [
        el('div', { class: 'split' }, [
          el('p', { class: 'split-label', 'data-anim': '' }, contact.label),
          el('div', {}, [
            el('h2', { class: 'title', 'data-anim': '', style: { '--d': '50ms' } }, contact.title),
            el('p', { class: 'sub', 'data-anim': '', style: { '--d': '90ms' } }, contact.desc),
            el(
              'div',
              { class: 'contact-list' },
              contact.items.map((item, index) => contactRow(item, index))
            ),
            el(
              'p',
              { class: 'footnote', 'data-anim': '', style: { '--d': '400ms' } },
              contact.footnote.map((text) => el('span', {}, text))
            ),
          ]),
        ]),
      ]),
    ]);
  },
};
