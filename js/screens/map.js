// 4 Route map: stylised map (not a real map), 5 pins, dotted path
import { esc, backBtn } from '../util.js';

// Pin positions on the illustrated map, in % (x, y). Layout only, not real coordinates.
const POS = [[18, 84], [48, 70], [26, 50], [60, 32], [80, 13]];

export default {
  name: 'map',

  render: ({ content, state }) => {
    const stops = content.stops;
    const points = POS.slice(0, stops.length).map(([x, y]) => `${x},${y}`).join(' ');
    const pins = stops.map((s, i) => {
      const [x, y] = POS[i];
      const done = state.completedStops.includes(s.id);
      const current = s.id === state.currentStop;
      const cls = done ? 'pin--done' : current ? 'pin--current' : '';
      return `
        <span class="pin ${cls}" style="left:${x}%;top:${y}%" aria-label="Stop ${s.id}: ${esc(s.title)}${done ? ', done' : ''}">${done ? '&check;' : s.id}</span>
        <span class="pin-label" style="left:${x}%;top:${y}%" aria-hidden="true">${esc(s.title)}</span>`;
    }).join('');

    const next = stops.find((s) => s.id === state.currentStop);
    const footer = next
      ? `<p class="next-stop"><strong>Next: ${esc(next.title)}</strong><br><span class="muted small">${esc(next.place)} · ${esc(next.walk)}</span></p>
         <button class="btn" data-go="/stop/${next.id}/go">Go to stop ${next.id}</button>`
      : `<button class="btn" data-go="/recap">See your recap</button>`;

    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">Chapter ${content.chapter.number} · ${esc(content.chapter.title)}</p></div>
      <div class="map" role="img" aria-label="Route map with ${stops.length} stops">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${points}"/></svg>
        ${pins}
      </div>
      <div class="screen-footer">${footer}</div>`;
  },

  bind(el, { go }) {
    el.querySelector('[data-go]').addEventListener('click', (e) => go(e.currentTarget.dataset.go));
  }
};
