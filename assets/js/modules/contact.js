import { el, externalAttrs } from '../core/dom.js';
import { site } from '../data/site.js';

const { contact } = site;

function copyButton(text) {
  const button = el('button', { class: 'btn btn-ghost btn-sm', type: 'button' }, '复制邮箱');

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = '已复制';
    } catch {
      button.textContent = '复制失败，手动选一下';
    }
    setTimeout(() => {
      button.textContent = '复制邮箱';
    }, 2000);
  });

  return button;
}

function contactCard(item) {
  const isLink = Boolean(item.href);

  return el(
    isLink ? 'a' : 'div',
    {
      class: 'card contact-card',
      href: item.href,
      ...(isLink ? externalAttrs(item.href) : {}),
      'data-reveal': '',
    },
    [
      el('span', { class: 'contact-label' }, item.label),
      el('span', { class: 'contact-value' }, item.value),
      item.copy ? el('div', { class: 'contact-actions' }, copyButton(item.copy)) : null,
    ]
  );
}

export default {
  id: 'contact',
  label: '联系',
  order: 50,
  render() {
    return el('section', { class: 'section', id: 'contact' }, [
      el('div', { class: 'shell' }, [
        el('header', { class: 'section-head', 'data-reveal': '' }, [
          el('p', { class: 'eyebrow' }, contact.eyebrow),
          el('h2', { class: 'section-title' }, contact.title),
          el('p', { class: 'section-desc' }, contact.desc),
        ]),
        el('div', { class: 'grid-contact' }, contact.items.map(contactCard)),
      ]),
    ]);
  },
};
