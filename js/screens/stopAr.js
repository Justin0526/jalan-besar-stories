// 5b Arrived (AR view) + 5c Story card
// Background: nowPhoto if set, otherwise the Street View, frozen so the drag moves the divider.
import { esc, backBtn, getStop } from '../util.js';
import { wipeSlider } from '../components/wipeSlider.js';
import { storyCard, openStoryCard } from '../components/storyCard.js';
import { stamp } from '../components/stampAnimation.js';

const START = 20;

export default {
  name: 'ar',

  render: ({ content, params }) => {
    const stop = getStop(content, params.id);
    if (!stop || stop.type !== 'story') return '';
    const isLast = stop.id === content.stops[content.stops.length - 1].id;

    const now = stop.nowPhoto
      ? `<img src="${esc(stop.nowPhoto)}" alt="${esc(stop.place)} today">`
      : stop.streetViewEmbed
        ? `<iframe src="${esc(stop.streetViewEmbed)}" title="${esc(stop.place)} today" tabindex="-1"
             allow="accelerometer; gyroscope; magnetometer" loading="eager" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
        : `<div class="now-placeholder">${esc(stop.place)}</div>`;

    const then = stop.thenOverlay
      ? `<img src="${esc(stop.thenOverlay)}" alt="${esc(stop.title)} in the ${esc(content.chapter.era)}">`
      : `<div class="then-placeholder"><span>${esc(content.chapter.era)} illustration<br><small>${esc(stop.title)} (to draw)</small></span></div>`;

    return `
      <div class="wipe" data-wipe tabindex="0" role="slider" aria-label="Drag to compare today and the ${esc(content.chapter.era)}"
           aria-valuemin="0" aria-valuemax="100" aria-valuenow="${START}">
        <div class="wipe-now">${now}</div>
        <div class="wipe-shield"></div>
        <div class="wipe-then">${then}</div>
        <div class="wipe-handle"><span class="wipe-knob" aria-hidden="true">&harr;</span></div>
        <span class="wipe-label wipe-label--then">${esc(content.chapter.era)}</span>
        <span class="wipe-label wipe-label--now">Today</span>
        <div class="viewfinder" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="ar-top">${backBtn()}<span class="chip">Stop ${stop.id} · ${esc(stop.title)}</span></div>
      <p class="ar-hint" data-hint>Drag to see ${esc(content.chapter.era)}</p>
      <div class="ar-bottom" data-bottom>
        <button class="btn" data-open>Hear ${esc(content.persona.name)}'s story</button>
      </div>
      <div class="sheet-backdrop" data-backdrop></div>
      ${storyCard(stop, content.persona.name, isLast)}`;
  },

  bind(el, { content, params, go, completeStop }) {
    const stop = getStop(content, params.id);
    if (!stop) { go('/map', { replace: true }); return; }
    if (stop.type === 'making') { go('/making', { replace: true }); return; }
    const isLast = stop.id === content.stops[content.stops.length - 1].id;

    const hint = el.querySelector('[data-hint]');
    wipeSlider(el.querySelector('[data-wipe]'), {
      start: START,
      onFirstMove: () => hint.classList.add('hide')
    });

    el.querySelector('[data-open]').addEventListener('click', () => {
      el.querySelector('[data-bottom]').classList.add('hide');
      hint.classList.add('hide');
      el.querySelector('[data-backdrop]').classList.add('show');
      openStoryCard(el);
    });

    const next = el.querySelector('[data-next]');
    next.addEventListener('click', async () => {
      next.disabled = true;
      await stamp(el, `Stop ${stop.id}<br>complete`);
      completeStop(stop.id);
      go(isLast ? '/recap' : '/map');
    });
  }
};
