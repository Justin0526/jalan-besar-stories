// 6b Making Station, "Your tag": a digital copy of the tag the user stamped by hand.
import { esc, backBtn, wait, vibrate, reducedMotion } from '../util.js';
import { stamp } from '../components/stampAnimation.js';

const MAX = 10;

function sparkle(tag) {
  if (reducedMotion()) return;
  for (let i = 0; i < 4; i++) {
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.style.left = `${40 + Math.random() * 50}%`;
    s.style.top = `${30 + Math.random() * 40}%`;
    s.style.setProperty('--dx', `${(Math.random() - 0.5) * 40}px`);
    s.style.setProperty('--dy', `${(Math.random() - 0.5) * 40}px`);
    tag.appendChild(s);
    setTimeout(() => s.remove(), 600);
  }
}

export default {
  name: 'making-tag',

  render: ({ content, state }) => {
    const stop = content.stops.find((s) => s.type === 'making');
    return `
      <div class="topbar">${backBtn()}<p class="eyebrow">Stop ${stop.id} of ${content.stops.length} · Your tag</p></div>
      <div class="screen-body stagger">
        <h1>What did you stamp?</h1>
        <p class="muted">Type the name on your real tag. We'll make a digital copy for your chapter card.</p>
        <div class="tag" data-tag aria-label="Digital copy of your metal tag">
          <span class="tag-hole"></span><span class="tag-letters" data-letters aria-live="polite"></span>
        </div>
        <div class="field" data-field>
          <label for="tagname">The name on your tag (up to ${MAX} letters)</label>
          <input id="tagname" maxlength="${MAX}" autocomplete="off" autocapitalize="characters"
                 spellcheck="false" value="${esc(state.tagName)}" placeholder="YOUR NAME">
        </div>
        <p class="copy-note" data-note hidden>${esc(stop.copyNote || '')}</p>
      </div>
      <div class="screen-footer">
        <button class="btn" data-save>Save my tag</button>
      </div>`;
  },

  bind(el, { content, go, completeStop, setTagName }) {
    const stop = content.stops.find((s) => s.type === 'making');
    const input = el.querySelector('#tagname');
    const tag = el.querySelector('[data-tag]');
    const letters = el.querySelector('[data-letters]');
    const btn = el.querySelector('[data-save]');
    let saved = false;

    btn.addEventListener('click', async () => {
      if (saved) {
        btn.disabled = true;
        await stamp(el, `Stop ${stop.id}<br>complete`);
        completeStop(stop.id);
        go('/map');
        return;
      }

      const name = input.value.toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim().slice(0, MAX);
      if (!name) { input.focus(); return; }

      btn.disabled = true;
      input.blur(); // closes the phone keyboard
      letters.textContent = '';

      for (const ch of name) {
        const span = document.createElement('span');
        span.textContent = ch === ' ' ? ' ' : ch;
        letters.appendChild(span);
        tag.classList.remove('shake');
        void tag.offsetWidth; // restart the shake animation
        tag.classList.add('shake');
        sparkle(tag);
        vibrate(15);
        await wait(240);
      }

      tag.classList.add('shine');
      setTagName(name);
      saved = true;
      el.querySelector('[data-field]').hidden = true;
      el.querySelector('[data-note]').hidden = false;
      btn.textContent = 'Keep it & continue';
      btn.disabled = false;
    });
  }
};
