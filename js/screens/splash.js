// 1 Splash: shophouse skyline draws itself, then Home
import { esc } from '../util.js';

const SKYLINE =
  'M2 88 H24 V54 L32 46 L40 54 V88 H44 V40 H66 V34 H70 V40 V88 H74 V58 H94 V50 L102 43 L110 50 V88 ' +
  'H114 V38 L126 29 L138 38 V88 H142 V52 H164 V88 H168 V46 L178 39 L188 46 V88 H198';

export default {
  name: 'splash',

  render: ({ content }) => `
    <svg class="skyline" viewBox="0 0 200 96" aria-hidden="true">
      <circle class="sun" cx="150" cy="24" r="12"/>
      <path class="outline" pathLength="1" d="${SKYLINE}"/>
      <path class="ground" pathLength="1" d="M0 92 H200"/>
    </svg>
    <div class="splash-text">
      <p class="eyebrow">${esc(content.app.place)}</p>
      <h1>${esc(content.app.name)}</h1>
      <div class="tile-divider" aria-hidden="true"></div>
      <p class="muted">${esc(content.app.tagline)}</p>
    </div>`,

  bind(el, { go }) {
    const next = () => go('/home', { replace: true });
    const timer = setTimeout(next, 2600);
    el.addEventListener('click', () => { clearTimeout(timer); next(); });
    return () => clearTimeout(timer);
  }
};
