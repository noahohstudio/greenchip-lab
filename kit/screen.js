/* The screen runtime, shared by every iteration. Small on purpose: status bar, nav, sheets,
   pushes, rolling numbers, drags, and the one haptic (no sound, vibration only). */
(function () {
  const GC = (window.GC = window.GC || {});
  const root = document.documentElement;
  if (window.self === window.top) root.classList.add('solo');

  /* The flows board opens a screen at a named state (?s=name) or as it opens (?still). Either way the motion
     is stilled, so the frame shows where things land. Opened alone, the first touch makes it live again. */
  const query = new URLSearchParams(location.search);
  if (query.has('s') || query.has('still')) {
    root.classList.add('still');
    const live = (e) => { if (e.isTrusted) { root.classList.remove('still'); removeEventListener('pointerdown', live, true); } };
    if (root.classList.contains('solo')) addEventListener('pointerdown', live, true);
  }

  /* The 24 works from greenchip.art, used as the art in every screen. */
  const ART = ['3qDof6pAhVC45E3LDfjupnmQxzw', '4npLYdjzjWTskJS1hNb0uHUTEs', '6cuU0rWvioVFV8QNsh76i5PNU', 'EbdRBtvyMLJLTtkV7TepMteIVaE',
    'Eg6Nv1IVs0w2gpijn2HtHecc5Vw', 'G4aK25hXnfar9TAnSc34mAbBFg', 'ICIFBA4tKQBE9UI5NFDsemhZFc', 'IGwKFP2jSst4Wy2P6qcHPTUiFnQ',
    'JE7ckRu2zflNCCW2rIUGIH4gk', 'PGBO5IuHutTFFbMCuDGuKuWpItg', 'QSGvhq3V4mqNfjYctjvhwT1l3BE', 'TAiKUNlmTDebByZevUBkQIhHo',
    'aGr7Yl9LrGcqryaOdyzKvg80', 'bgLpsamhhqn7sxFOkPxEJs08E', 'eTr4xZCmPgOa9QrKXCyynjBifGM', 'i8tXHmOFoxHyAwkEOKGrSLWTY',
    'kiNwGj1whuduTgE6FAz7QG3L0GQ', 'mI4NxYdmBpideDmZtg8EP9twY', 'nb3YuN9agimUi7z5ikSoeXH2p9Y', 'rOiSxn0koaiBsorFkvlfmUJDY',
    'sCN7yyKPkXUKUGCNQ1ocM9A1x4', 'xdE3Dwo9jKVscFxzowyIeuH07g', 'yk0L3oKV9292CZKXrWsIXWtY', 'zC2Y1eSl2G1C0BthBVzCuDEClo'];
  GC.art = (i) => '../art/' + ART[((i % ART.length) + ART.length) % ART.length] + '.jpg';

  GC.$ = (s, el = document) => el.querySelector(s);
  GC.$$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Money, always with cents unless told otherwise */
  GC.money = (n, dec = 2) => {
    const s = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return (n < 0 ? '−$' : '$') + s;
  };

  /* Count a number from where it is to where it's going */
  GC.roll = (el, to, { dur = 700, fmt = (v) => GC.money(v) } = {}) => {
    const from = Number(el.dataset.v ?? to);
    el.dataset.v = to;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('still') || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    cancelAnimationFrame(el._raf);
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1) el._raf = requestAnimationFrame(tick);
    };
    el._raf = requestAnimationFrame(tick);
  };

  /* No sound, vibration only. In the browser the frame nudges a pixel instead. */
  GC.haptic = () => {
    try { if (navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(8); } catch (e) {}
    const s = document.querySelector('.screen');
    if (!s) return;
    s.classList.remove('nudge'); void s.offsetWidth; s.classList.add('nudge');
  };

  /* Status clock and battery */
  GC.status = (el) => { el.classList.add('status'); el.innerHTML = '<span class="status__clock">19:19</span><span class="status__batt"></span>'; };

  /* The floating nav: Feed, Search, New, Activity, Profile */
  const ICONS = {
    feed: '<path d="M4 11.5 12 5l8 6.5V20H4z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
    new: '<path d="M12 4v16M4 12h16"/>',
    activity: '<rect x="4" y="4" width="11" height="11" rx="1"/><rect x="9" y="9" width="11" height="11" rx="1"/>'
  };
  GC.nav = (el, on) => {
    el.classList.add('nav');
    el.innerHTML = Object.entries(ICONS).map(([k, p]) => `<svg viewBox="0 0 24 24" class="${k === on ? 'on' : ''}" aria-label="${k}">${p}</svg>`).join('') +
      '<span class="avatar" aria-label="profile"></span>';
  };

  /* Sheets: open, close, and drag down on the handle to collapse */
  GC.sheet = (sheet) => {
    const screen = sheet.closest('.screen');
    let scrim = screen.querySelector(':scope > .scrim');
    if (!scrim) { scrim = document.createElement('div'); scrim.className = 'scrim'; screen.appendChild(scrim); }
    const api = {
      open() { scrim.classList.add('is-on'); sheet.classList.add('is-on'); sheet.style.transform = ''; scrim.onclick = api.close; },
      close() { scrim.classList.remove('is-on'); sheet.classList.remove('is-on'); sheet.style.transform = ''; sheet.dispatchEvent(new Event('close')); },
      get open_() { return sheet.classList.contains('is-on'); }
    };
    GC.drag(sheet, {
      start: (e) => !e.target.closest('button, input, .no-drag'),
      move: (d) => { if (d.dy > 0) { sheet.style.transition = 'none'; sheet.style.transform = `translateY(${d.dy}px)`; } },
      end: (d) => { sheet.style.transition = ''; if (d.dy > 90 || d.vy > .5) api.close(); else sheet.style.transform = ''; }
    });
    return api;
  };

  /* One pointer drag, with velocity */
  GC.drag = (el, { start = () => true, move = () => {}, end = () => {} }) => {
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || start(e) === false) return;
      const x0 = e.clientX, y0 = e.clientY;
      let last = { x: x0, y: y0, t: performance.now() }, vx = 0, vy = 0, moved = false;
      const mv = (ev) => {
        const now = performance.now(), dt = Math.max(1, now - last.t);
        vx = (ev.clientX - last.x) / dt; vy = (ev.clientY - last.y) / dt;
        last = { x: ev.clientX, y: ev.clientY, t: now };
        const d = { dx: ev.clientX - x0, dy: ev.clientY - y0, vx, vy, x: ev.clientX, y: ev.clientY, e: ev };
        if (!moved && Math.hypot(d.dx, d.dy) < 4) return;
        if (!moved) { moved = true; try { el.setPointerCapture(e.pointerId); } catch (_) {} }
        move(d);
      };
      const up = (ev) => {
        el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        end({ dx: ev.clientX - x0, dy: ev.clientY - y0, vx, vy, moved, x: ev.clientX, y: ev.clientY, e: ev });
      };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  };

  /* Push a layer over the screen, and back */
  GC.push = (layer, under) => { layer.classList.add('is-on'); under && under.classList.add('is-back'); };
  GC.pop = (layer, under) => { layer.classList.remove('is-on'); under && under.classList.remove('is-back'); };

  /* Fill the standard chrome on load */
  document.addEventListener('DOMContentLoaded', () => {
    GC.$$('[data-status]').forEach(GC.status);
    GC.$$('[data-nav]').forEach((el) => GC.nav(el, el.dataset.nav));
    if (!root.classList.contains('solo') || root.classList.contains('still')) GC.$$('.try').forEach((el) => el.remove());
  });

  /* States for the flows board. Each screen names its states, map = { name: fn }, and reaches each one with its
     own functions and its own elements. ?s=name runs that one after the page's setup, lands every animation,
     and tells the board it's there. Without ?s, nothing happens. */
  GC.wait = (ms) => new Promise((r) => setTimeout(r, ms));
  GC.frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  GC.state = (map) => {
    const name = query.get('s');
    if (!name) return;
    const run = async () => {
      await GC.wait(0);
      let ok = !!map[name];
      try { if (ok) await map[name](); } catch (e) { ok = false; console.error('GC.state', name, e); }
      document.getAnimations().forEach((a) => { try { a.finish(); } catch (_) {} });
      if (window.parent !== window) window.parent.postMessage({ gcState: name, ready: ok }, '/');
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  };
})();
