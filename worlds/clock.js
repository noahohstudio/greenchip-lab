/* One clock for a looping sketch: every frame is a function of time. CLOCK(T, render) plays it; ?t=<s> holds one
   moment. The helpers are the lab's motion: words come in a line at a time, rising 3 pt at most, on a gentle curve;
   a figure only fades; nothing slides on its own (Noah, Dec 6). */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const soft = (u) => 1 - (1 - u) * (1 - u);
  const io = (u) => (u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const weight = (u) => { // the hold: starts slow, as if it has weight, and settles in; cubic-bezier(.6, 0, .2, 1)
    let lo = 0, hi = 1;
    for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2, x = 3 * .6 * m * (1 - m) ** 2 + 3 * .2 * m * m * (1 - m) + m ** 3; if (x < u) lo = m; else hi = m; }
    const m = (lo + hi) / 2; return 3 * m * m * (1 - m) + m ** 3;
  };
  // a line: in from a (after k earlier lines), out at b; returns [opacity, rise]
  const line = (t, a, b, k = 0) => { const u = soft(clamp((t - a - k * .07) / .33)); return [Math.min(u, 1 - clamp((t - b) / .2)), 3 * (1 - u)]; };
  const put = (el, [o, y], still) => { el.style.opacity = o; el.style.transform = !still && y > .01 ? `translateY(${y}px)` : ''; };
  // ink: written in, left to right, from a over d seconds; out at b
  const ink = (el, t, a, d = .35, b = 1e9) => {
    const u = clamp((t - a) / d);
    el.style.clipPath = u >= 1 ? 'none' : `inset(-4px ${(100 - u * 100).toFixed(2)}% -4px -4px)`;
    el.style.opacity = u > 0 ? 1 - clamp((t - b) / .2) : 0;
  };
  const swap = (a, b, t, at, d = .25) => { const u = clamp((t - at) / d); a.style.opacity = 1 - clamp(u * 2); b.style.opacity = clamp(u * 2 - 1); };
  // the ghost finger: taps [t, x, y] and holds [t0, t1, x, y]
  const finger = (el, t, taps = [], holds = []) => {
    if (!el) return;
    let f = null;
    for (const [t0, x, y] of taps) if (t >= t0 - .35 && t <= t0 + .45) { f = { x, y, o: Math.min(clamp((t - t0 + .35) / .2), 1 - clamp((t - t0 - .25) / .2)), s: t < t0 ? .6 + .4 * clamp((t - t0 + .35) / .2) : (t < t0 + .1 ? .86 : 1) }; break; }
    if (!f) for (const [t0, t1, x, y] of holds) if (t >= t0 - .35 && t <= t1 + .4) { f = { x, y, o: Math.min(clamp((t - t0 + .35) / .2), 1 - clamp((t - t1 - .2) / .2)), s: t >= t0 && t <= t1 ? .88 : 1 }; break; }
    el.style.opacity = f ? f.o : 0;
    if (f) { el.style.left = f.x + 'px'; el.style.top = f.y + 'px'; el.style.transform = `scale(${f.s})`; }
  };
  window.CLOCK = (T, render) => {
    const go = (s) => render(((s % T) + T) % T);
    window.SKETCH = { render: go, T };
    const fix = new URLSearchParams(location.search).get('t');
    if (fix !== null) { go(parseFloat(fix)); return; }
    const start = performance.now();
    const tick = (now) => { go((now - start) / 1000); requestAnimationFrame(tick); };
    go(0); requestAnimationFrame(tick);
  };
  Object.assign(window.CLOCK, { clamp, soft, io, weight, line, put, ink, swap, finger });
})();
