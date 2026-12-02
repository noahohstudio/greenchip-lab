/* The loop: runs a flow's steps for the showcase player, and on its own.
   Noah, Nov 30, in chat: "I want the end thing to be looping videos or kind of looping visualizations of each flow".

   A flow calls GC.flow({ setup, steps }). The screen's first HTML is kept, so every loop starts clean: reset puts it
   back and calls setup(). Each step is { dur, cap, then, view, edge, run }:
     dur   how long the step holds, in ms (the player's clock)
     cap   the caption: what changed and why, a line
     then  the code of Mason's screen it answers (shown beside it), or null
     view  the viewer label over the phone (Mason's rule: every screen carries one)
     edge  marks the step as an edge case, in words
     run   async; moves the screen. Waits only with GC.sleep, so a jump can skip it.
   The player sends {gc:'step', i}; the flow answers {gcFlow:'ready', steps} once, and {gcFlow:'at', i} on each step.
   Opened alone it plays itself. ?step=n stops on step n, landed (for stills). */
(function () {
  const GC = window.GC;
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  // Brought into Figma (Noah's Lab file): only when the address carries Figma's capture tag does the page load Figma's
  // capture script, and the screen is shown bare, without the rounded preview frame.
  if (location.hash.includes('figmacapture=')) {
    root.classList.remove('solo');
    // A tab that isn't on screen never paints, so animation frames never come and the capture waits forever. In a
    // capture only, frames run on a timer instead.
    window.requestAnimationFrame = (cb) => setTimeout(() => cb(performance.now()), 16);
    window.cancelAnimationFrame = (h) => clearTimeout(h);
    const sc = document.createElement('script');
    sc.src = 'https://mcp.figma.com/mcp/html-to-design/capture.js'; sc.async = true;
    document.head.appendChild(sc);
  }
  const ABORT = 'gc-abort';
  let F, screen, first = '', cur = -1, token = 0, ff = false, speed = Number(q.get('speed')) || 1;

  // The only way a step waits: skipped while jumping, cut short when the player moves on.
  GC.sleep = (ms) => new Promise((res, rej) => {
    if (ff) return res();
    const t = token;
    setTimeout(() => (t === token ? res() : rej(ABORT)), ms / speed);
  });
  GC.fast = () => ff;

  // ---- the touch: a ring where a finger would be
  let ring;
  const center = (target) => {
    if (Array.isArray(target)) return { x: target[0], y: target[1] };
    const el = typeof target === 'string' ? screen.querySelector(target) : target;
    if (!el) return { x: 201, y: 437 };
    const a = el.getBoundingClientRect(), s = screen.getBoundingClientRect(), k = s.width / screen.offsetWidth || 1;
    return { x: (a.left - s.left + a.width / 2) / k, y: (a.top - s.top + a.height / 2) / k };
  };
  const place = (p) => { ring.style.left = p.x + 'px'; ring.style.top = p.y + 'px'; };
  // tap: press and let go. hold: ms the finger stays (the ring fills). to: a second point to drag to.
  GC.touch = async (target, { hold = 0, to = null, dur = 520 } = {}) => {
    if (ff) return;
    ring.className = 'touch';
    place(center(target));
    void ring.offsetWidth;
    ring.classList.add('on');
    await GC.sleep(160);
    ring.classList.add('down');
    if (hold) { ring.style.setProperty('--hold', hold / speed + 'ms'); ring.classList.add('hold'); await GC.sleep(hold); }
    if (to) { ring.classList.add('moving'); ring.style.setProperty('--move', dur / speed + 'ms'); place(center(to)); await GC.sleep(dur); }
    else await GC.sleep(140);
    ring.classList.remove('down', 'hold', 'moving');
    ring.classList.add('off');
  };
  // Scroll an element on the clock (the finger rides along).
  GC.scroll = async (el, to, ms = 700) => {
    el = typeof el === 'string' ? screen.querySelector(el) : el;
    if (ff) { el.scrollTop = to; el.dispatchEvent(new Event('scroll')); return; }
    const from = el.scrollTop, t0 = performance.now(), d = ms / speed, t = token;
    await new Promise((res) => {
      const tick = (now) => {
        if (t !== token) return res();
        const k = Math.min(1, (now - t0) / d), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        el.scrollTop = from + (to - from) * e;
        if (k < 1) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
  };

  // ---- the scroll fade: one value everywhere, --gc-fade (Noah, Nov 30: "Should have a consistent fade amount")
  GC.fades = (el) => {
    const set = () => {
      el.classList.toggle('fade-top', el.scrollTop > 2);
      el.classList.toggle('fade-bottom', el.scrollTop + el.clientHeight < el.scrollHeight - 2);
    };
    el.addEventListener('scroll', set, { passive: true });
    set();
    return set;
  };

  // ---- run
  const meta = () => F.steps.map((s) => ({ dur: s.dur, cap: s.cap || '', then: s.then || null, view: s.view || '', edge: s.edge || '', label: s.label || '', focus: !!s.focus }));
  const tell = (m) => { if (window.parent !== window) window.parent.postMessage(m, '*'); };

  function reset() {
    screen.innerHTML = first;
    screen.appendChild(ring);
    ring.className = 'touch';
    F.setup && F.setup();
    GC.$$('[data-status]', screen).forEach(GC.status);
    GC.$$('[data-nav]', screen).forEach((el) => GC.nav(el, el.dataset.nav));
    GC.$$('.fadey', screen).forEach(GC.fades);
  }

  async function runStep(i) {
    try { await F.steps[i].run?.(); } catch (e) { if (e !== ABORT) console.error('step', i, e); }
  }
  // What a step is about (Noah, Nov 30: "fade everything out a little bit darker and just keep what's important ...
  // and then have a dot kind of help with that"). The flow only says where; the player darkens and places the dot.
  const rectsOf = (sel) => [].concat(sel).flatMap((x) => {
    if (Array.isArray(x) && typeof x[0] === 'number') return [x];
    return [...screen.querySelectorAll(x)].map((el) => {
      const a = el.getBoundingClientRect(), s = screen.getBoundingClientRect();
      return [a.left - s.left, a.top - s.top, a.width, a.height].map((v) => Math.round(v));
    }).filter((r) => r[2] > 0 && r[3] > 0);
  });
  const focusOf = (i) => { const f = F.steps[i] && F.steps[i].focus; return f ? rectsOf(f) : []; };

  async function go(i) {
    const my = ++token;
    if (i < 0) { ff = true; root.classList.add('still'); reset(); cur = -1; ff = false; await GC.frame(); root.classList.remove('still'); return; }
    if (i !== cur + 1) {
      ff = true; root.classList.add('still');
      reset();
      for (let k = 0; k < i; k++) await runStep(k);
      document.getAnimations().forEach((a) => { try { a.finish(); } catch (_) {} });
      ff = false;
      await GC.frame();
      if (my !== token) return;
      root.classList.remove('still');
      await GC.frame();
    }
    cur = i;
    tell({ gcFlow: 'at', i });
    if (my === token) await runStep(i);
    if (my === token && F.steps[i].focus) { await new Promise((r) => setTimeout(r, 120)); if (my === token) tell({ gcFlow: 'focus', i, rects: focusOf(i) }); }
  }
  GC.go = go;
  GC.focusOf = focusOf; // read-only: where step i points, for stills (the Figma column's dots)

  GC.flow = (f) => {
    F = f;
    const start = () => {
      screen = document.querySelector('.screen');
      ring = document.createElement('i');
      ring.className = 'touch';
      first = screen.innerHTML;
      reset();
      tell({ gcFlow: 'ready', steps: meta(), title: document.title });
      if (q.has('step')) { go(Number(q.get('step'))); return; }
      if (q.has('land')) { land(Number(q.get('land'))); return; }
      if (window.parent === window || q.has('play')) solo();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  };

  // ?land=n: every step through n, landed, nothing left moving (for stills and checks).
  async function land(n) {
    ff = true; root.classList.add('still'); reset();
    for (let k = 0; k <= n && k < F.steps.length; k++) await runStep(k);
    document.getAnimations().forEach((a) => { try { a.finish(); } catch (_) {} });
    ff = false; cur = n;
  }

  // Opened alone: play every step on its own clock, then again.
  async function solo() {
    for (;;) {
      for (let i = 0; i < F.steps.length; i++) {
        go(i);
        await new Promise((r) => setTimeout(r, F.steps[i].dur / speed));
      }
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  addEventListener('message', (e) => {
    const m = e.data || {};
    if (!F || !screen) return;
    if (m.gc === 'step') go(m.i);
    if (m.gc === 'reset') go(-1);
    if (m.gc === 'speed') speed = m.v || 1;
  });
})();
