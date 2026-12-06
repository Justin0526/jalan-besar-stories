// Small shared helpers
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const backBtn = () => `<button class="back" data-back aria-label="Back">&larr;</button>`;

export const getStop = (content, id) => content.stops.find((s) => s.id === Number(id));

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const wait = (ms) => new Promise((r) => setTimeout(r, reducedMotion() ? 0 : ms));

export function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}

export function vibrate(ms) {
  if (navigator.vibrate) navigator.vibrate(ms); // Android only; iPhone ignores it
}
