// Hash routing: the URL always shows the current screen, e.g. #/stop/2/ar
const routes = [];
let cleanup = null;

export function route(pattern, screen) {
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$');
  routes.push({ re, screen });
}

export function go(path, { replace = false } = {}) {
  if (replace) location.replace('#' + path);
  else location.hash = path;
}

export function start(app, ctx) {
  const render = () => {
    const path = location.hash.slice(1) || '/';
    const match = routes
      .map((r) => ({ r, m: path.match(r.re) }))
      .find((x) => x.m);

    if (!match) { go('/home', { replace: true }); return; }

    const { r, m } = match;
    const screenCtx = { ...ctx, params: m.groups || {} };

    if (cleanup) cleanup();
    cleanup = null;

    const el = document.createElement('section');
    el.className = `screen screen--${r.screen.name}`;
    el.tabIndex = -1;
    el.innerHTML = r.screen.render(screenCtx);
    app.replaceChildren(el);

    el.querySelectorAll('[data-back]').forEach((b) =>
      b.addEventListener('click', () => (history.length > 1 ? history.back() : go('/home')))
    );

    cleanup = (r.screen.bind && r.screen.bind(el, screenCtx)) || null;
    el.focus({ preventScroll: true });
  };

  window.addEventListener('hashchange', render);
  render();
}
