// 8 The story doesn't end here: year-round stops, Youth Story Crew, next festival
import { esc, backBtn, vibrate } from '../util.js';

// Small line icons (decorative)
const ICON = {
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/><path d="M14 6l3 3"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
};

export default {
  name: 'after',

  render: ({ content }) => {
    const a = content.after;
    const next = content.otherChapters.find((c) => c.state === 'next');
    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">After the festival</p></div>
      <div class="screen-body">
        <h1>The story doesn't end here</h1>
        <div class="tile-divider" aria-hidden="true"></div>
        <div class="after-cards stagger">
          <section class="card after-card">
            <span class="after-icon">${ICON.pin}</span>
            <div>
              <h3>${esc(a.yearRound.title)}</h3>
              <p class="muted">${esc(a.yearRound.body)}</p>
            </div>
          </section>

          <section class="card after-card card--crew" data-crew>
            <span class="after-icon after-icon--accent">${ICON.pen}</span>
            <div>
              <h3>${esc(a.storyCrew.title)}</h3>
              <p class="muted">${esc(a.storyCrew.body)}</p>
              <div data-crew-action>
                <button class="btn" data-signup>${esc(a.storyCrew.cta)}</button>
              </div>
            </div>
          </section>

          <section class="card after-card card--next">
            <span class="after-icon after-icon--muted">${ICON.lock}</span>
            <div>
              <p class="eyebrow">${next ? `Chapter ${next.number} · Locked` : 'Coming soon'}</p>
              <h3>${esc(a.nextFestival.title)}</h3>
              <p class="muted">${esc(a.nextFestival.body)}</p>
            </div>
          </section>
        </div>
        <div class="restart"><button class="btn-quiet" data-restart>Restart demo</button></div>
      </div>`;
  },

  bind(el, { content, go, reset }) {
    el.querySelector('[data-signup]').addEventListener('click', () => {
      const slot = el.querySelector('[data-crew-action]');
      slot.innerHTML = `
        <p class="success" role="status">
          <span class="success-check" aria-hidden="true">&check;</span>
          <span>${esc(content.after.storyCrew.success)}</span>
        </p>`;
      el.querySelector('[data-crew]').classList.add('card--joined');
      vibrate(30);
    });
    el.querySelector('[data-restart]').addEventListener('click', () => {
      reset();
      go('/home');
    });
  }
};
