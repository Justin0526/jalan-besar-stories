// 6a Making Station, "Step inside": explains the hands-on activity.
// The making itself happens by hand in the shop, not on the phone.
import { esc, backBtn } from '../util.js';

export default {
  name: 'making',

  render: ({ content }) => {
    const stop = content.stops.find((s) => s.type === 'making');
    const steps = (stop.steps || []).map((s, i) => `
      <li><span class="step-num" aria-hidden="true">${i + 1}</span><span>${esc(s)}</span></li>`).join('');

    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">Stop ${stop.id} of ${content.stops.length} · ${esc(stop.title)}</p></div>
      <div class="screen-body stagger">
        <img class="bench" src="assets/svg/making-bench.svg" alt="">
        <h1>Step inside</h1>
        <p class="muted">${esc(stop.place)}</p>
        <blockquote class="quote">${esc(stop.story)}<cite>${esc(content.persona.name)}</cite></blockquote>

        <section class="card making-card">
          <p class="eyebrow">Hands-on, in the shop</p>
          <h3>${esc(stop.activity)}</h3>
          <p class="small muted">${esc(stop.duration || '')} · the shopkeeper shows you how</p>
          <ol class="steps">${steps}</ol>
          <p class="by-hand">Phone away. This part is done by hand.</p>
        </section>

        ${stop.fact ? `
        <div class="fact">
          <p class="eyebrow">Did you know?</p>
          <p>${esc(stop.fact.text)}</p>
          <p class="small muted">Source: ${esc(stop.fact.source)}</p>
        </div>` : ''}
      </div>
      <div class="screen-footer">
        <button class="btn" data-done>I'm done making</button>
      </div>`;
  },

  bind(el, { go }) {
    el.querySelector('[data-done]').addEventListener('click', () => go('/making/tag'));
  }
};
