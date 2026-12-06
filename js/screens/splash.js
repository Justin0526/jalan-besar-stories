// 1 Splash: shophouse skyline draws itself, then Home
import { esc } from '../util.js';

const SKYLINE =
  'M2 88 H24 V54 L32 46 L40 54 V88 H44 V40 H66 V34 H70 V40 V88 H74 V58 H94 V50 L102 43 L110 50 V88 ' +
  'H114 V38 L126 29 L138 38 V88 H142 V52 H164 V88 H168 V46 L178 39 L188 46 V88 H198';

export default {
  name: 'splash',

  render: ({ content }) => `
    <svg class="skyline" viewBox="0 0 200 92" aria-hidden="true"><path pathLength="1" d="${SKYLINE}"/></svg>
    <div class="stagger">
      <p class="eyebrow">${esc(content.app.place)}</p>
      <h1>${esc(content.app.name)}</h1>
      <p class="muted">${esc(content.app.tagline)}</p>
    </div>`,

  bind(el, { go }) {
    const next = () => go('/home', { replace: true });
    const timer = setTimeout(next, 2000);
    el.addEventListener('click', () => { clearTimeout(timer); next(); });
    return () => clearTimeout(timer);
  }
};
