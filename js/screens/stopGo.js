// 5a Head there: live Street View of the real spot (user can look around)
import { esc, backBtn, getStop } from '../util.js';

export default {
  name: 'go',

  render: ({ content, params }) => {
    const stop = getStop(content, params.id);
    if (!stop) return '';

    const view = stop.streetViewEmbed && navigator.onLine
      ? `<iframe src="${esc(stop.streetViewEmbed)}" title="Street View of ${esc(stop.place)}"
           allow="accelerometer; gyroscope; magnetometer" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      : stop.nowPhoto
        ? `<img src="${esc(stop.nowPhoto)}" alt="${esc(stop.place)} today" style="width:100%;height:100%;object-fit:cover">`
        : `<div class="now-placeholder">${esc(stop.place)}</div>`;

    const arrow = stop.bearing == null
      ? `<span class="arrow" aria-hidden="true">&#9679;</span>`
      : `<span class="arrow" style="transform:rotate(${stop.bearing}deg)" aria-hidden="true">&uarr;</span>`;

    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">Stop ${stop.id} of ${content.stops.length}</p></div>
      <div class="sv-box">${view}</div>
      <div class="screen-body">
        <div class="card go-card stagger">
          <h2>${esc(stop.title)}</h2>
          <p class="muted">${esc(stop.place)}</p>
          <p class="walk">${arrow}<span>${esc(stop.walk)}</span></p>
        </div>
      </div>
      <div class="screen-footer">
        <button class="btn" data-here>I'm here</button>
      </div>`;
  },

  bind(el, { content, params, go }) {
    const stop = getStop(content, params.id);
    if (!stop) { go('/map', { replace: true }); return; }
    el.querySelector('[data-here]').addEventListener('click', () =>
      go(stop.type === 'making' ? '/making' : `/stop/${stop.id}/ar`)
    );
  }
};
