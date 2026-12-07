// The way around, v10 (nav-10.css): the dot as one piece every screen carries. From Noah's notes on the dot v9, Dec 7,
// on the desk: "Well, it should move with your finger to where it's going." and "Why are there 5 sections now? I
// thought there were 4. Let's simplify if possible."
//   NAV.mount({ here, go, onTouch, screen, bk })  puts the dot on the screen and returns its handle.
//     here     where you are: 'wall', 'room' (Dialog), 'studio' or 'wallet'
//     go(k, at)  what going to a place does; at is the spot the dot went to, [x, y]. By default it opens the dot v10 at
//              that place (dot-10.html?bk=...&p=k), where the Wallet is the newest cards
//     bk       where Backing lives: 'wallet' (A) or 'studio' (B); by default the page's own ?bk=, else 'wallet'
//     onTouch  called when a finger first touches the dot, so a screen can stop its own ghost finger
// Four places again, as in v8: the Wall, Dialog, the Studio and the Wallet, 45 degrees apart, 80 pt out. Backing is no
// longer a place on the circle; it lives inside the Wallet (A) or the Studio (B), and while you're on it the dot marks
// that place as where you are. Tapping that place then takes you back to its start.
// The dot follows the finger. Hold it and slide: it goes with you, one to one, as far as the icons and no further
// (and only a little way down, where there's nothing). On the way it passes under the place you're pointing to, which
// turns green, so the dot and the place meet. Let go and it settles onto the place, and the place opens from that
// spot. Flick, and it flies with the flick onto the place. Either way it then fades out there and fades back in at
// home, so it never slides back across the screen. Let go with nothing chosen and it springs back under the finger's
// release. A tap still opens the circle and leaves the dot where it is; tap an icon to go, as in v9.
(() => {
  const PLACES = [
    { k: 'wall', n: 'Wall', i: '<path d="M4 11.5 12 5l8 6.5V20H4z"/>' },                                   // Mason's feed icon
    { k: 'room', n: 'Dialog', i: '<path d="M4.5 5.5h15v10H12l-4 3.5v-3.5H4.5z"/>' },                      // ours
    { k: 'studio', n: 'Studio', i: '<rect x="6" y="3.5" width="12" height="10" rx="1"/><path d="M9.5 13.5 7 20.5M14.5 13.5 17 20.5M12 13.5v4"/>' },  // ours, for now: a canvas on its easel
    { k: 'wallet', n: 'Wallet', i: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M3.5 10.5h17"/>' } // ours
  ];
  const CX = 201, CY = 818;                         // the dot's center, and the circle's
  const R = 80, ANG = [157.5, 112.5, 67.5, 22.5];   // the icons: 80 pt out, 45 degrees apart, on the upper half (v8)
  const HOLD = 120, TAP_MS = 220, TAP_PX = 10, FLICK_MS = 220, FLICK_PX = 40, DEAD = 30;
  const LOW = 30;                                   // how far the dot follows downward: nothing is there
  const ARRIVE = 150, AWAY = 420, FADE = 170;       // onto the place; how long it rests there; its fade out
  const pt = (deg, r) => { const a = deg * Math.PI / 180; return [CX + r * Math.cos(a), CY - r * Math.sin(a)]; };

  function mount(o = {}) {
    const screen = o.screen || document.querySelector('.screen');
    const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BK = (o.bk || new URLSearchParams(location.search).get('bk')) === 'studio' ? 'studio' : 'wallet';
    const goTo = o.go || ((k) => { location.href = 'dot-10.html?bk=' + BK + '&p=' + k; });
    const root = document.createElement('div');
    root.className = 'nv';
    // the dot sits under the icons and the name, so when it reaches a place it goes in under it
    root.innerHTML = '<div class="nv-halo"></div><div class="nv-veil"></div><div class="nv-disc"></div><div class="nv-dot"></div>' +
      '<div class="nv-menu" aria-hidden="true"></div><div class="nv-lab" aria-hidden="true"></div>' +
      '<div class="nv-hit" role="button" aria-label="Places: tap to open the circle, or hold and slide to one"></div>';
    screen.appendChild(root);
    const $ = (s) => root.querySelector(s);
    const menu = $('.nv-menu'), lab = $('.nv-lab'), veil = $('.nv-veil'), dot = $('.nv-dot'), hit = $('.nv-hit');
    // a touch on the dot, the circle or the veil is the dot's alone: the screen under it never sees it
    root.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (o.onTouch) o.onTouch(); });

    const opts = {}, names = {};
    PLACES.forEach((p, i) => {
      const el = document.createElement('div');
      const [x, y] = pt(ANG[i], R);
      el.className = 'nv-opt';
      el.style.left = x + 'px'; el.style.top = y + 'px';
      el.style.setProperty('--i', Math.abs(i - (PLACES.length - 1) / 2));   // from the middle out
      el.innerHTML = `<span class="p" role="button" aria-label="${p.n}"><svg viewBox="0 0 24 24">${p.i}</svg></span>`;
      menu.appendChild(el);
      opts[p.k] = el;
      const s = document.createElement('span');
      s.textContent = p.n;
      lab.appendChild(s);
      names[p.k] = s;
    });
    const at = (k, r = R) => pt(ANG[PLACES.findIndex((p) => p.k === k)], r);

    let here = o.here || 'wall', deep = false;
    let g = null, pid = null, closeT = 0, echoT = 0, homeT = 0, sel = null;
    const now = () => performance.now();
    const has = (c) => root.classList.contains(c);
    const isOpen = () => has('open'), isStick = () => has('stick');
    const isHere = (k) => k === here && !deep;      // inside Backing, its place takes you back to its start
    const buzz = (real) => { if (real && navigator.userActivation?.hasBeenActive !== false) { try { navigator.vibrate?.(8); } catch (e) {} } };

    function label() {
      PLACES.forEach((p) => {
        names[p.k].classList.toggle('show', sel ? p.k === sel : p.k === here);
        names[p.k].classList.toggle('here', !sel && p.k === here);
      });
    }
    function markHere() { PLACES.forEach((p) => opts[p.k].classList.toggle('here', p.k === here)); }
    function choose(k, real) {
      if (isHere(k)) k = null;
      if (k === sel) return;
      sel = k;
      menu.classList.toggle('has', !!k);
      PLACES.forEach((p) => opts[p.k].classList.toggle('sel', p.k === k));
      label();
      if (k) buzz(real);
    }
    function show(stick) {
      clearTimeout(closeT); clearTimeout(echoT);
      root.classList.remove('closing', 'echo');
      if (!isOpen()) { choose(null); markHere(); label(); root.classList.add('open'); }
      if (stick) root.classList.add('stick');
    }
    function closeCircle() {
      if (!isOpen()) return;
      root.classList.remove('open', 'stick');
      root.classList.add('closing');
      clearTimeout(closeT);
      closeT = setTimeout(() => { root.classList.remove('closing'); choose(null); }, 320);
    }
    // which place the finger points to: each owns its whole direction from the dot
    function byAngle(dx, dy) {
      const a = Math.atan2(-dy, dx) * 180 / Math.PI;
      let best = -1, bd = 1e9;
      ANG.forEach((t, i) => { const d = Math.abs(((a - t + 540) % 360) - 180); if (d < bd) { bd = d; best = i; } });
      const k = bd <= 50 ? PLACES[best].k : null;
      return isHere(k) ? null : k;
    }
    function pick() { const dx = g.x - g.x0, dy = g.y - g.y0; return Math.hypot(dx, dy) < DEAD ? null : byAngle(dx, dy); }

    // the dot's own travel: with the finger, onto a place, and home again
    // the name over the dot steps back while the dot passes through it, so the words never sit on the green
    const clear = (x, y) => {
      const ex = Math.max(0, Math.abs(x) - 30), ey = Math.max(0, Math.abs(y + 33) - 9), d = Math.hypot(ex, ey) - 13;
      lab.style.setProperty('--lo', Math.max(0, Math.min(1, d / 10)).toFixed(3));
    };
    const off = (x, y) => { dot.style.setProperty('--nx', x.toFixed(2) + 'px'); dot.style.setProperty('--ny', y.toFixed(2) + 'px'); clear(x, y); };
    function follow(dx, dy) {
      dy = Math.min(dy, LOW);
      const d = Math.hypot(dx, dy), m = d > R ? R / d : 1;
      off(dx * m, dy * m);
    }
    function homeNow() {
      clearTimeout(homeT);
      dot.classList.add('snap'); dot.classList.remove('gone'); off(0, 0);
      void dot.offsetWidth; dot.classList.remove('snap');
    }
    function springBack() { root.classList.remove('drag'); off(0, 0); }
    // onto the place, then (once you're there) out where it is and back in at home
    function arrive(k, then) {
      root.classList.remove('drag');
      const [x, y] = at(k);
      off(x - CX, y - CY);
      clearTimeout(homeT);
      if (STILL) { then(); homeNow(); return; }
      setTimeout(then, ARRIVE);
      homeT = setTimeout(() => {
        dot.classList.add('gone');
        homeT = setTimeout(() => { dot.classList.add('snap'); off(0, 0); void dot.offsetWidth; dot.classList.remove('snap'); dot.classList.remove('gone'); }, FADE);
      }, ARRIVE + AWAY);
    }
    // after a flick: the circle shows for a moment, the place in green where it sits, no veil
    function echo(k) {
      clearTimeout(echoT); clearTimeout(closeT);
      root.classList.remove('closing');
      markHere();
      sel = k; PLACES.forEach((p) => opts[p.k].classList.toggle('sel', p.k === k)); label();
      root.classList.add('echo');
      echoT = setTimeout(() => { root.classList.remove('echo'); echoT = setTimeout(() => choose(null), 260); }, STILL ? 200 : 520);
    }
    function go(k) { if (k && !isHere(k)) goTo(k, at(k)); }
    // tapping an icon on the open circle: it turns green, then you're there (the dot stays home: no finger on it)
    function tapPlace(k, real) {
      if (!isOpen()) return;
      if (isHere(k)) { closeCircle(); return; }
      choose(k, real);
      setTimeout(() => { closeCircle(); go(k); }, STILL ? 0 : 110);
    }

    // the gesture on the dot, shared by a real pointer and a ghost finger; coordinates are the screen's own 402 x 874
    function down(x, y, real) {
      if (g) cancel();
      homeNow();
      const was = isStick();
      g = { real, x0: x, y0: y, t0: now(), x, y, was, shown: was, timers: [] };
      root.classList.add('press');
      if (was) return;
      const me = g;
      g.timers.push(setTimeout(() => {
        if (g !== me || g.shown) return;
        const open = () => { if (g === me) { g.shown = true; show(false); choose(pick(), real); } };
        if (Math.hypot(g.x - g.x0, g.y - g.y0) >= 6) g.timers.push(setTimeout(open, FLICK_MS - HOLD));
        else open();
      }, HOLD));
    }
    function move(x, y) {
      if (!g) return;
      g.x = x; g.y = y;
      const dx = x - g.x0, dy = y - g.y0;
      if (!has('drag') && Math.hypot(dx, dy) > 2) root.classList.add('drag');   // from here on it's under the finger
      if (has('drag')) follow(dx, dy);
      if (g.shown) choose(pick(), g.real);
    }
    function up(x, y) {
      if (!g) return;
      move(x, y);
      const s = g, dt = now() - s.t0, dx = s.x - s.x0, dy = s.y - s.y0, d = Math.hypot(dx, dy);
      s.timers.forEach(clearTimeout);
      g = null;
      root.classList.remove('press');
      if (d < TAP_PX && (dt <= TAP_MS || !sel)) { springBack(); if (s.was) closeCircle(); else show(true); return; }
      if (!s.shown && dt <= FLICK_MS + 40 && d > FLICK_PX) {
        const k = byAngle(dx, dy);
        if (k) { buzz(s.real); echo(k); arrive(k, () => go(k)); } else springBack();
        return;
      }
      const k = sel;
      if (k) arrive(k, () => { closeCircle(); go(k); });
      else { springBack(); if (!s.was) closeCircle(); }
    }
    function cancel() {
      if (!g) return;
      const was = g.was;
      g.timers.forEach(clearTimeout);
      g = null;
      root.classList.remove('press');
      springBack();
      if (!was) closeCircle();
    }

    const local = (e) => { const r = screen.getBoundingClientRect(), k = r.width / 402 || 1; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
    hit.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (pid !== null && g && g.real) return;
      e.preventDefault();
      pid = e.pointerId;
      try { hit.setPointerCapture(e.pointerId); } catch (err) {}
      down(...local(e), true);
    });
    addEventListener('pointermove', (e) => { if (e.pointerId === pid && g && g.real) move(...local(e)); });
    addEventListener('pointerup', (e) => { if (e.pointerId !== pid) return; pid = null; if (g && g.real) up(...local(e)); });
    addEventListener('pointercancel', (e) => { if (e.pointerId !== pid) return; pid = null; if (g && g.real) cancel(); });
    addEventListener('blur', () => { if (g && g.real) { pid = null; cancel(); } });
    PLACES.forEach((p) => {
      const el = opts[p.k].querySelector('.p');
      el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && isStick() && !g) choose(p.k, false); });
      el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && isStick() && !g && sel === p.k) choose(null); });
      el.addEventListener('click', () => tapPlace(p.k, true));
    });
    veil.addEventListener('click', () => { if (isStick()) closeCircle(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCircle(); });
    markHere(); label();

    return {
      root, PLACES, CX, CY, R, BK,
      get here() { return here; }, set here(k) { here = k; markHere(); label(); },
      get deep() { return deep; }, set deep(v) { deep = !!v; },
      get open() { return isOpen(); }, get sel() { return sel; },
      get off() { return [parseFloat(dot.style.getPropertyValue('--nx')) || 0, parseFloat(dot.style.getPropertyValue('--ny')) || 0]; },
      at, down, move, up, cancel, choose, tapPlace, close: closeCircle,
      still(k) { show(true); if (k) choose(k, false); }
    };
  }

  window.NAV = { PLACES, mount };
})();
