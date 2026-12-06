// Passport-style "thunk" stamp when a stop is complete
import { vibrate, wait } from '../util.js';

export async function stamp(container, html) {
  const el = document.createElement('div');
  el.className = 'stamp';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = html;
  container.appendChild(el);
  await wait(330);
  vibrate(40);
  await wait(700);
}
