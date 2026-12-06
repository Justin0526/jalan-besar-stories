// Then/now divider. Works with finger and mouse (Pointer Events) and arrow keys.
// nudge: after a short pause the divider slides across a little and back, to show it can be dragged.
import { reducedMotion } from '../util.js';

export function wipeSlider(root, { start = 20, onFirstMove, nudge = true } = {}) {
  const then = root.querySelector('.wipe-then');
  const handle = root.querySelector('.wipe-handle');
  let pct = start;
  let dragging = false;
  let moved = false;

  const set = (p) => {
    pct = Math.max(0, Math.min(100, p));
    then.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = `${pct}%`;
    root.setAttribute('aria-valuenow', String(Math.round(pct)));
    if (!moved && Math.abs(pct - start) > 3) {
      moved = true;
      if (onFirstMove) onFirstMove();
    }
  };

  const fromEvent = (e) => {
    const rect = root.getBoundingClientRect();
    set(((e.clientX - rect.left) / rect.width) * 100);
  };

  let touched = false;

  root.addEventListener('pointerdown', (e) => {
    touched = true;
    dragging = true;
    root.setPointerCapture(e.pointerId);
    fromEvent(e);
  });
  root.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
  const stop = () => { dragging = false; };
  root.addEventListener('pointerup', stop);
  root.addEventListener('pointercancel', stop);

  root.addEventListener('keydown', (e) => {
    touched = true;
    if (e.key === 'ArrowLeft') { set(pct - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { set(pct + 5); e.preventDefault(); }
  });

  set(start);

  // The nudge moves the divider without counting as the user's first move.
  if (nudge && !reducedMotion()) {
    const amp = 22;
    const dur = 1100;
    setTimeout(() => {
      if (touched) return;
      const t0 = performance.now();
      const tick = (t) => {
        if (touched || !root.isConnected) return;
        const k = Math.min(1, (t - t0) / dur);
        const p = start + amp * Math.sin(Math.PI * k); // out and back
        then.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
        handle.style.left = `${p}%`;
        if (k < 1) requestAnimationFrame(tick);
        else { pct = start; }
      };
      requestAnimationFrame(tick);
    }, 700);
  }
}
