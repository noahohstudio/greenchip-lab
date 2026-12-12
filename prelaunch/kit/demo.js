// A ghost finger that plays a piece's interaction by itself, so it reads on the desk without anyone touching it.
// The first real touch or click stops it for good, and the page is yours. ?demo=0 turns it off.
//   DEMO.loop(async () => { await DEMO.tap(31, 727); await DEMO.sleep(1800); }, 1600)
//   DEMO.at(x, y), DEMO.down(), DEMO.up(), DEMO.move(x, y, ms), DEMO.hide(), DEMO.sleep(ms)
// Coordinates are the screen's (402 x 874). The page's own functions do the work; the ghost only shows where.
(function () {
  const D = (window.DEMO = {});
  const ctl = new AbortController();
  let stopped = false, el = null;
  D.onstop = null;
  addEventListener('pointerdown', (e) => {
    if (!e.isTrusted || stopped) return;
    stopped = true; ctl.abort();
    if (el) el.remove();
    if (D.onstop) D.onstop();
  }, true);
  D.stopped = () => stopped;
  D.sleep = (ms) => new Promise((ok, no) => {
    if (stopped) return no(new Error('stopped'));
    const t = setTimeout(ok, ms);
    ctl.signal.addEventListener('abort', () => { clearTimeout(t); no(new Error('stopped')); }, { once: true });
  });
  const finger = () => {
    if (el) return el;
    el = document.createElement('div');
    el.className = 'gc-ghost';
    el.style.cssText = 'position:absolute;z-index:90;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;'
      + 'background:rgba(251,251,251,.28);box-shadow:0 0 0 1px rgba(251,251,251,.55);pointer-events:none;opacity:0;'
      + 'transition:opacity .2s linear,transform .14s ease-out';
    (document.querySelector('.gc-screen') || document.body).append(el);
    return el;
  };
  D.at = (x, y) => { const f = finger(); f.style.transition = f.style.transition.replace(/,left[^,]*,top[^,]*/, ''); f.style.left = x + 'px'; f.style.top = y + 'px'; f.style.opacity = 1; };
  D.move = async (x, y, ms = 300, each) => {
    const f = finger(), x0 = parseFloat(f.style.left) || x, y0 = parseFloat(f.style.top) || y, t0 = performance.now();
    while (true) {
      const k = Math.min(1, (performance.now() - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const nx = x0 + (x - x0) * e, ny = y0 + (y - y0) * e;
      f.style.left = nx + 'px'; f.style.top = ny + 'px';
      if (each) each(nx, ny);
      if (k >= 1) break;
      await D.sleep(16);
    }
  };
  D.down = () => { finger().style.transform = 'scale(.82)'; };
  D.up = () => { finger().style.transform = ''; };
  D.hide = () => { if (el) el.style.opacity = 0; };
  D.tap = async (x, y, fn) => { D.at(x, y); await D.sleep(260); D.down(); await D.sleep(110); if (fn) fn(); D.up(); await D.sleep(160); D.hide(); };
  // how far through a run it is, for the showcase's bar: the run's length is measured once it has played, kept for the
  // visit, and guessed (len) before that
  let runT0 = null, playing = false;
  const KEY = 'gc-run:' + location.pathname + location.search;
  const known = () => +(sessionStorage.getItem(KEY) || 0);
  D.loop = async (fn, gap = 1600, len = 9000) => {
    if (new URLSearchParams(location.search).get('demo') === '0') return;
    D.len = len; playing = true;
    try {
      await D.sleep(1000);
      for (;;) { runT0 = performance.now(); await fn(); await D.sleep(gap); try { sessionStorage.setItem(KEY, Math.round(performance.now() - runT0)); } catch (_) {} }
    } catch (e) { /* a hand took over */ playing = false; }
  };
  // The showcase plays a live page through window.LIVE (on, p, hold(), play()). A hand stops the ghost; once the hand
  // is done, play() starts the page again from the top, fading it out first, since the hand has changed what's on it.
  if (!window.LIVE) window.LIVE = {
    get on() { return playing && !stopped; },
    get p() { return runT0 === null ? 0 : Math.min(1, (performance.now() - runT0) / (known() || D.len || 9000)); },
    hold() { if (!stopped) { stopped = true; ctl.abort(); if (el) el.remove(); if (D.onstop) D.onstop(); } },
    play() {
      const b = document.body; b.style.transition = 'opacity .3s linear'; b.style.opacity = 0;
      setTimeout(() => location.reload(), 320);
    },
  };
})();
