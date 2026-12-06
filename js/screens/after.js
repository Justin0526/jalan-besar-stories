// 8 The story doesn't end here: year-round stops, Youth Story Crew, next festival
import { esc, backBtn } from '../util.js';

export default {
  name: 'after',

  render: ({ content }) => {
    const a = content.after;
    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">After the festival</p></div>
      <div class="screen-body">
        <h1>The story doesn't end here</h1>
        <div class="after-cards stagger">
          <section class="card">
            <h3>${esc(a.yearRound.title)}</h3>
            <p class="muted">${esc(a.yearRound.body)}</p>
          </section>
          <section class="card card--crew" data-crew>
            <h3>${esc(a.storyCrew.title)}</h3>
            <p class="muted">${esc(a.storyCrew.body)}</p>
            <button class="btn" data-signup>${esc(a.storyCrew.cta)}</button>
          </section>
          <section class="card">
            <h3>${esc(a.nextFestival.title)}</h3>
            <p class="muted">${esc(a.nextFestival.body)}</p>
          </section>
        </div>
        <div class="restart"><button class="btn-quiet" data-restart>Restart demo</button></div>
      </div>`;
  },

  bind(el, { content, go, reset }) {
    const btn = el.querySelector('[data-signup]');
    btn.addEventListener('click', () => {
      const p = document.createElement('p');
      p.className = 'success';
      p.setAttribute('role', 'status');
      p.textContent = `✓ ${content.after.storyCrew.success}`;
      btn.replaceWith(p);
    });
    el.querySelector('[data-restart]').addEventListener('click', () => {
      reset();
      go('/home');
    });
  }
};
