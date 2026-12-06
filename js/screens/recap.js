// 7 Recap: "Wrapped"-style chapter card
import { esc, toast, reducedMotion } from '../util.js';

function countUp(el) {
  const target = Number(el.dataset.count);
  if (reducedMotion()) { el.textContent = target; return; }
  const t0 = performance.now();
  const dur = 900;
  const tick = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default {
  name: 'recap',

  render: ({ content, state }) => {
    const total = content.stops.length;
    const done = state.completedStops.length;
    const tag = state.tagName
      ? `<div class="tag tag--small" aria-label="Your metal tag: ${esc(state.tagName)}"><span class="tag-hole"></span><span class="tag-letters">${esc(state.tagName)}</span></div>`
      : '';

    return `
      <div class="screen-body">
        <article class="recap-card">
          <button class="icon-btn" data-share aria-label="Share">&#8599;</button>
          <p class="eyebrow">Chapter ${content.chapter.number} · ${esc(content.chapter.title)}</p>
          <h1>${esc(content.recap.headline)}</h1>
          <div class="stats">
            <div class="stat"><strong><span data-count="${done}">0</span>/${total}</strong><span class="small">stops</span></div>
            <div class="stat"><strong>${esc(content.recap.distance)}</strong><span class="small">walked</span></div>
          </div>
          ${tag}
          <p class="recap-line">${esc(content.recap.line)}</p>
        </article>
      </div>
      <div class="screen-footer">
        <button class="btn" data-next>What's next</button>
      </div>`;
  },

  bind(el, { content, go }) {
    el.querySelectorAll('[data-count]').forEach(countUp);
    el.querySelector('[data-share]').addEventListener('click', () => toast(content.recap.shareToast));
    el.querySelector('[data-next]').addEventListener('click', () => go('/after'));
  }
};
