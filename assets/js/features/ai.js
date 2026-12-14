/**
 * ai.js —— 右下角的 AI 助手
 *
 * 纯前端调用 OpenAI 兼容的 /chat/completions 接口（默认 DeepSeek）。
 * API Key 只存在浏览器 localStorage，不发到别的地方；不填也能看页面，只是聊不了。
 */

import { el } from '../core/dom.js';
import { site } from '../data/site.js';

const KEY_STORAGE = 'lino-ai-key';

const SPARKLE =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5Z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/></svg>';

function readKey() {
  try {
    return localStorage.getItem(KEY_STORAGE) || '';
  } catch (e) {
    return '';
  }
}

function saveKey(value) {
  try {
    localStorage.setItem(KEY_STORAGE, value);
  } catch (e) {
    /* 隐私模式忽略 */
  }
}

function strip(html) {
  return String(html || '').replace(/<[^>]+>/g, '');
}

function systemPrompt() {
  const { meta, hero, about, fpv, projects, notes, contact } = site;
  return [
    `你是 ${meta.name} 个人网站上的 AI 助手，替站主回答访客的问题。`,
    '回答用简洁、口语化的中文。不知道的就直说不知道，不要编造站主没讲过的事。',
    '站点里的信息：',
    `- 站主：${meta.name}，邮箱 ${meta.email}，GitHub ${meta.github}`,
    `- 简介：${hero.lede}`,
    `- 关于：${about.paragraphs.map(strip).join(' ')}`,
    `- LINOFPV：${fpv.desc}；${fpv.cards.map((c) => `${c.k}：${c.v}（${c.d}）`).join('；')}`,
    `- 项目：${projects.items.map((i) => i.title).join('、')}`,
    `- 笔记：${notes.items.map((i) => i.title).join('、')}`,
    `- 联系方式：${contact.items.map((i) => `${i.label} ${i.value}`).join('；')}`,
  ].join('\n');
}

export function createAI() {
  const cfg = site.ai || {};
  const endpoint = cfg.endpoint || 'https://api.deepseek.com/chat/completions';
  const model = cfg.model || 'deepseek-chat';

  const messages = [];
  let busy = false;
  let controller = null;

  const body = el('div', { class: 'ai-body' });
  const input = el('textarea', {
    class: 'ai-input',
    rows: '1',
    placeholder: '问点什么…',
    'aria-label': '输入问题',
  });
  const sendBtn = el('button', { class: 'ai-send', type: 'submit' }, '发送');
  const form = el('form', { class: 'ai-form' }, [input, sendBtn]);

  const panel = el('section', {
    class: 'ai-panel',
    hidden: true,
    'aria-label': 'AI 助手',
  });

  const closeBtn = el('button', { class: 'icon-btn', type: 'button', 'aria-label': '关闭' }, '×');
  const resetBtn = el('button', { class: 'icon-btn', type: 'button', 'aria-label': '清空对话', title: '清空对话' }, '↺');

  const head = el('header', { class: 'ai-head' }, [
    el('span', { class: 'ai-title' }, [el('span', { class: 'ai-dot' }), 'LINO AI']),
    resetBtn,
    closeBtn,
  ]);

  const fab = el('button', {
    class: 'ai-fab',
    type: 'button',
    'aria-label': '打开 AI 助手',
    'aria-expanded': 'false',
    html: SPARKLE,
  });

  const root = el('div', { class: 'ai', id: 'ai' }, [panel, fab]);
  panel.append(head, body, form);

  function scrollToEnd() {
    body.scrollTop = body.scrollHeight;
  }

  function bubble(role, text) {
    const node = el('div', { class: `ai-msg ${role}` }, text);
    body.append(node);
    scrollToEnd();
    return node;
  }

  function renderSetup() {
    body.replaceChildren();
    const keyInput = el('input', {
      class: 'ai-input',
      type: 'password',
      placeholder: 'sk-...',
      autocomplete: 'off',
    });
    const save = el('button', { class: 'ai-save', type: 'button' }, '保存并开始');

    save.addEventListener('click', () => {
      const value = keyInput.value.trim();
      if (!value) return;
      saveKey(value);
      renderChat();
      input.focus();
    });

    keyInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') save.click();
    });

    body.append(
      el('div', { class: 'ai-setup' }, [
        el('p', {
          html: '还没有 API Key。填一个 <strong>DeepSeek</strong> 的 key（<code>sk-</code> 开头），它只存在这个浏览器的 localStorage 里，不会发到别处。',
        }),
        keyInput,
        save,
        el('p', {
          class: 'small muted',
          html: '去 <a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noopener">platform.deepseek.com</a> 建一个。不想填也行，页面照常看。',
        }),
      ])
    );
  }

  function renderChat() {
    body.replaceChildren();
    if (!messages.length) {
      bubble('bot', '你好，这里是 linoxx00xx 的 AI 助手。可以问我这个站、LINOFPV 或者站主的作品。');
    } else {
      for (const m of messages) bubble(m.role === 'user' ? 'user' : 'bot', m.content);
    }
  }

  async function send(text) {
    const key = readKey();
    if (!key) {
      renderSetup();
      return;
    }
    if (busy) return;

    busy = true;
    sendBtn.disabled = true;
    input.value = '';
    input.style.height = '';

    messages.push({ role: 'user', content: text });
    bubble('user', text);

    const out = bubble('bot', '…');
    let acc = '';
    controller = new AbortController();

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model,
          stream: true,
          messages: [{ role: 'system', content: systemPrompt() }, ...messages],
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status} ${detail.slice(0, 160)}`);
      }

      if (!response.body) {
        const data = await response.json();
        acc = data.choices?.[0]?.message?.content || '（空回复）';
        out.textContent = acc;
      } else {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let cut = buffer.indexOf('\n');
          while (cut >= 0) {
            const line = buffer.slice(0, cut).trim();
            buffer = buffer.slice(cut + 1);
            cut = buffer.indexOf('\n');
            if (!line.startsWith('data:')) continue;
            const payload = line.slice(5).trim();
            if (payload === '[DONE]') continue;
            try {
              const chunk = JSON.parse(payload);
              const delta = chunk.choices?.[0]?.delta?.content;
              if (delta) {
                acc += delta;
                out.textContent = acc;
                scrollToEnd();
              }
            } catch (e) {
              /* 单块解析失败就跳过 */
            }
          }
        }
      }

      if (!acc) out.textContent = '（没收到内容）';
      messages.push({ role: 'assistant', content: acc || '' });
    } catch (error) {
      if (error.name === 'AbortError') {
        out.textContent = acc || '已停止';
        if (acc) messages.push({ role: 'assistant', content: acc });
      } else {
        out.remove();
        bubble('msg error', `出错了：${error.message}\n如果是 401，检查一下 key；如果是网络错误，可能是浏览器跨域被拦了。`);
      }
    } finally {
      busy = false;
      sendBtn.disabled = false;
      controller = null;
      scrollToEnd();
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text) send(text);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
  });

  function open() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    if (readKey()) {
      if (!body.childElementCount) renderChat();
      input.focus();
    } else {
      renderSetup();
    }
  }

  function close() {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.focus();
  }

  fab.addEventListener('click', () => {
    if (panel.hidden) open();
    else close();
  });

  closeBtn.addEventListener('click', close);

  resetBtn.addEventListener('click', () => {
    messages.length = 0;
    if (readKey()) renderChat();
    else renderSetup();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) close();
  });

  document.body.append(root);
  return root;
}
