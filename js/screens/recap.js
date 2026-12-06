// 7 Recap: "Wrapped"-style chapter card
import { esc, toast, reducedMotion } from '../util.js';

// Count a number up from 0. Works with decimals (e.g. 0.8).
function countUp(el, delay = 0) {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals || 0);
  const show = (v) => { el.textContent = v.toFixed(decimals); };
  if (reducedMotion()) { show(target); return; }
  show(0);
  setTimeout(() => {
    const t0 = performance.now();
    const dur = 900;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      show(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, delay);
}

export default {
  name: 'recap',

  render: ({ content, state }) => {
    const total = content.stops.length;
    const done = state.completedStops.length;
    const dist = parseFloat(content.recap.distance) || 0;
    const unit = String(content.recap.distance).replace(/^[\d.\s]+/, '') || 'km';

    const stamps = content.stops.map((s, i) => {
      const got = state.completedStops.includes(s.id);
      return `
        <li class="mini-stamp ${got ? '' : 'mini-stamp--missed'}" style="--i:${i}">
          <span class="mini-stamp-num">${s.id}</span>
          <span class="mini-stamp-title">${esc(s.title)}</span>
        </li>`;
    }).join('');

    const tag = state.tagName
      ? `<div class="tag tag--small" aria-label="Your metal tag: ${esc(state.tagName)}"><span class="tag-hole"></span><span class="tag-letters">${esc(state.tagName)}</span></div>`
      : '';

    return `
      <div class="screen-body">
        <p class="eyebrow recap-eyebrow">Your chapter card</p>
        <article class="recap-card">
          <div class="recap-tiles" aria-hidden="true"></div>
          <button class="icon-btn" data-share aria-label="Share your chapter card">&#8599;</button>

          <div class="recap-inner">
            <p class="eyebrow">Chapter ${content.chapter.number} · ${esc(content.chapter.title)}</p>
            <h1>${esc(content.recap.headline)}</h1>

            <ol class="mini-stamps" aria-label="Stops collected">${stamps}</ol>

            <div class="stats">
              <div class="stat"><strong><span data-count="${done}">0</span>/${total}</strong><span class="small">stops</span></div>
              <div class="stat"><strong><span data-count="${dist}" data-decimals="1">0</span> ${esc(unit)}</strong><span class="small">walked</span></div>
            </div>

            ${tag}
            <p class="recap-line">${esc(content.recap.line)}</p>
          </div>

          <div class="perforation" aria-hidden="true"></div>
          <p class="recap-foot">${esc(content.app.name)} · ${esc(content.app.place)}</p>
        </article>
      </div>
      <div class="screen-footer">
        <button class="btn" data-next>What's next</button>
      </div>`;
  },

  bind(el, { content, go }) {
    // numbers count up after the card has flipped in
    el.querySelectorAll('[data-count]').forEach((n) => countUp(n, 600));
    el.querySelector('[data-share]').addEventListener('click', () => toast(content.recap.shareToast));
    el.querySelector('[data-next]').addEventListener('click', () => go('/after'));
  }
};
