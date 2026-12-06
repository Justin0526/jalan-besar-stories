// 3 Meet Ah Hock: avatar, intro, costume checklist
import { esc, backBtn } from '../util.js';

export default {
  name: 'persona',

  render: ({ content }) => {
    const p = content.persona;
    const avatar = p.avatar
      ? `<img src="${esc(p.avatar)}" alt="Illustration of ${esc(p.name)}">`
      : `<span aria-hidden="true">${esc(p.name.split(' ').map((w) => w[0]).join(''))}</span>`;
    const items = p.costume.map((c) => `
      <li><button class="check" aria-pressed="false" data-check>
        <span class="check-box" aria-hidden="true">&check;</span><span>${esc(c)}</span>
      </button></li>`).join('');

    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">Your persona</p></div>
      <div class="screen-body stagger">
        <div class="avatar">${avatar}</div>
        <h1>Meet ${esc(p.name)}</h1>
        <p class="role muted">${p.age} · ${esc(p.role)}</p>
        <p>${esc(p.intro)}</p>
        <div class="tile-divider" aria-hidden="true"></div>
        <h3>Dress the part</h3>
        <ul class="costume">${items}</ul>
      </div>
      <div class="screen-footer">
        <button class="btn" data-begin>Begin his Saturday</button>
      </div>`;
  },

  bind(el, { go }) {
    el.querySelectorAll('[data-check]').forEach((b) =>
      b.addEventListener('click', () =>
        b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))
      )
    );
    el.querySelector('[data-begin]').addEventListener('click', () => go('/map'));
  }
};
