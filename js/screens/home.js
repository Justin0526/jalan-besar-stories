// 2 Home: chapter carousel, Chapter 3 open
import { esc } from '../util.js';

const LABEL = { past: 'Past festival', next: 'Next festival' };

export default {
  name: 'home',

  render: ({ content }) => {
    const ch = content.chapter;
    const chapters = [
      ...content.otherChapters.filter((c) => c.state === 'past'),
      { ...ch, state: 'open' },
      ...content.otherChapters.filter((c) => c.state === 'next')
    ];
    const cards = chapters.map((c) => `
      <article class="chapter chapter--${c.state}" ${c.state !== 'open' ? 'aria-disabled="true"' : ''}>
        <p class="eyebrow">Chapter ${c.number}${c.state === 'next' ? ' · Locked' : ''}</p>
        <h2>${esc(c.title)}</h2>
        <p class="small">${c.state === 'open' ? `${esc(ch.era)} · Open now` : LABEL[c.state]}</p>
      </article>`).join('');

    return `
      <div class="screen-body">
        <div class="stagger">
          <p class="eyebrow">${esc(content.app.name)} · ${esc(content.app.place)}</p>
          <h1>Chapter ${ch.number}: ${esc(ch.title)}</h1>
          <p class="muted">${esc(ch.hook)}</p>
        </div>
        <div class="carousel" data-carousel>${cards}</div>
      </div>
      <div class="screen-footer">
        <button class="btn" data-start>Start Chapter ${ch.number}</button>
      </div>`;
  },

  bind(el, { go, reset }) {
    const carousel = el.querySelector('[data-carousel]');
    const open = el.querySelector('.chapter--open');
    carousel.scrollLeft = open.offsetLeft - (carousel.clientWidth - open.clientWidth) / 2;

    el.querySelector('[data-start]').addEventListener('click', () => {
      reset();
      go('/persona');
    });
  }
};
