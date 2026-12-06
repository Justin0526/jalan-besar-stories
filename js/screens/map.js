// 4 Route map: stylised map (not a real map), 5 pins.
// The route draws itself on the first visit; after each stop, the walked line extends to it
// and that pin flips to a stamped tick.
import { esc, backBtn, reducedMotion } from '../util.js';

// Pin positions on the illustrated map, in % (x, y). Layout only, not real coordinates.
const POS = [[18, 84], [48, 70], [26, 50], [60, 32], [80, 13]];

const pathD = (pts) => (pts.length ? 'M' + pts.map((p) => p.join(',')).join(' L') : '');

export default {
  name: 'map',

  render: ({ content, state }) => {
    const stops = content.stops;
    const newest = state.completedStops[state.completedStops.length - 1];
    const pins = stops.map((s, i) => {
      const [x, y] = POS[i];
      const done = state.completedStops.includes(s.id);
      const current = s.id === state.currentStop;
      const cls = [done && 'pin--done', done && s.id === newest && 'pin--new', current && 'pin--current']
        .filter(Boolean).join(' ');
      return `
        <span class="pin ${cls}" style="left:${x}%;top:${y}%" aria-label="Stop ${s.id}: ${esc(s.title)}${done ? ', done' : current ? ', next' : ''}">${done ? '&check;' : s.id}</span>
        <span class="pin-label" style="left:${x}%;top:${y}%" aria-hidden="true">${esc(s.title)}</span>`;
    }).join('');

    const next = stops.find((s) => s.id === state.currentStop);
    const done = state.completedStops.length;
    const footer = next
      ? `<p class="next-stop"><strong>Next: ${esc(next.title)}</strong><br><span class="muted small">${esc(next.place)} · ${esc(next.walk)}</span></p>
         <button class="btn" data-go="/stop/${next.id}/go">Go to stop ${next.id}</button>`
      : `<button class="btn" data-go="/recap">See your recap</button>`;

    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">Chapter ${content.chapter.number} · ${esc(content.chapter.title)}</p></div>
      <div class="map-head">
        <h2>Ah Hock's Saturday</h2>
        <span class="progress-chip">${done}/${stops.length} stops</span>
      </div>
      <div class="map" role="img" aria-label="Route map with ${stops.length} stops, ${done} done">
        <svg class="route" aria-hidden="true"></svg>
        ${pins}
      </div>
      <div class="screen-footer">${footer}</div>`;
  },

  bind(el, { content, state, go }) {
    el.querySelector('[data-go]').addEventListener('click', (e) => go(e.currentTarget.dataset.go));

    // Draw the route in real pixels so the line animations look right at any screen size.
    const map = el.querySelector('.map');
    const svg = el.querySelector('.route');
    const { width: w, height: h } = map.getBoundingClientRect();
    const pts = POS.slice(0, content.stops.length).map(([x, y]) => [(x / 100) * w, (y / 100) * h]);
    const doneCount = content.stops.filter((s) => state.completedStops.includes(s.id)).length;
    const walked = pts.slice(0, doneCount);

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `
      <defs>
        <mask id="reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">
          <path class="reveal" d="${pathD(pts)}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </mask>
      </defs>
      <path class="route-dots" d="${pathD(pts)}" mask="url(#reveal)"/>
      <path class="route-walked" d="${pathD(walked.slice(0, -1))}"/>
      <path class="route-walked route-new" d="${pathD(walked.slice(-2))}"/>`;

    if (reducedMotion()) return;

    // First visit: the whole dotted route draws itself.
    if (doneCount === 0) {
      const reveal = svg.querySelector('.reveal');
      const len = reveal.getTotalLength();
      reveal.style.strokeDasharray = len;
      reveal.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: 1400, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' });
    }

    // After a stop: the newest walked leg draws itself.
    const leg = svg.querySelector('.route-new');
    if (walked.length >= 2) {
      const len = leg.getTotalLength();
      leg.style.strokeDasharray = len;
      leg.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: 700, delay: 250, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' });
    }
  }
};
