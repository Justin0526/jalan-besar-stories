// Then/now divider. Works with finger and mouse (Pointer Events) and arrow keys.
export function wipeSlider(root, { start = 20, onFirstMove } = {}) {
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

  root.addEventListener('pointerdown', (e) => {
    dragging = true;
    root.setPointerCapture(e.pointerId);
    fromEvent(e);
  });
  root.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
  const stop = () => { dragging = false; };
  root.addEventListener('pointerup', stop);
  root.addEventListener('pointercancel', stop);

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { set(pct - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { set(pct + 5); e.preventDefault(); }
  });

  set(start);
}
