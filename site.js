/* The showcase: the gate, the nav, the player and the comments.
   Noah, Nov 30: "Let's go with the top nav, but let's make everything extremely simple." It never pauses; the
   timeline at the very bottom can be dragged. Captions sit right under the screens and can be turned off. Voice
   appears only when a file is in voice/. Clean is off for now (Noah, Nov 30: "take off clean for now"). Comments open
   from an icon, top right: a rail from the right, a shelf from the bottom on a phone. */
(function () {
  const L = window.LIB;
  // A version tag on every page the phones load, so a browser never keeps showing an old copy.
  const VER = '20261212f';
  const $ = (s, el = document) => el.querySelector(s);
  const root = document.documentElement;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mmss = (ms) => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  // ---- the gate. Only the password's SHA-256 is here, never the password itself. It keeps the pages out of casual
  // view; it isn't encryption, so anyone who opens the files directly can still read them.
  const HASH = 'efcbf61ebffd5ae62c01ac7160f530b63e4a6bec35e252223533cd37ec4a331d';
  const sha = async (s) => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); };
  if (store.get('gc-lab') === HASH) root.classList.remove('locked');
  $('#gateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (await sha($('#pw').value.trim()) === HASH) { store.set('gc-lab', HASH); root.classList.remove('locked'); route(); return; }
    const g = $('#gate'); $('#err').textContent = 'That isn\'t it.'; g.classList.remove('nudge'); void g.offsetWidth; g.classList.add('nudge'); $('#pw').select();
  });
  if (root.classList.contains('locked')) setTimeout(() => $('#pw').focus(), 50);

  // ---- the nav: one line at the top centre; the library, the name and the dates live inside it
  const all = L.sections.flatMap((s) => s.items.map((k) => ({ key: k, sec: s, p: L.pieces[k] })));
  const num = (k) => (/^\d+$/.test(k) ? k : '');
  const setMenu = (open) => { root.classList.toggle('menu-open', open); $('#where').setAttribute('aria-expanded', String(open)); };
  $('#where').addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  $('#scrim').addEventListener('click', () => setMenu(false));

  // ---- captions always show, under the phones; the toggle is gone (Noah, Nov 30: "remove the captions toggle").
  // Voice appears here only when a file is in voice/.
  $('#tgs').innerHTML = `<button id="tVoice" aria-pressed="false" hidden>Voice</button>`;

  let player = null, current = null;
  function route() {
    if (root.classList.contains('locked')) return;
    setMenu(false);
    if (player) { player.stop(); player = null; }
    const m = location.hash.match(/^#\/p\/([\w-]+)/);
    const key = m && L.pieces[m[1]] ? m[1] : all[0].key;
    current = key;
    $('#drop').innerHTML = `<div class="name"><b>greenchip</b> lab</div>` + L.sections.map((s) => `<h3>${s.name}</h3>` + s.items.map((k) => {
      const p = L.pieces[k];
      return `<a href="#/p/${k}" class="${k === key ? 'on' : ''}"><span class="n">${num(k)}</span><span>${p.title}</span><span class="d">${p.date || 'In progress'}</span></a>`;
    }).join('')).join('');
    $('#whereText').textContent = L.pieces[key].title;
    $('#tVoice').hidden = true;
    scrollTo(0, 0);
    piece(key);
    comments.load();
    fresh.paint(); fresh.check();
  }
  addEventListener('hashchange', route);

  // ---- the device: iPhone 17 Pro, around the screen's own 402 x 874 (see site.css). Antenna lines and buttons are
  // placed in the phone's points, from its top-left corner.
  const ANT = [['v', 'left:0;top:76'], ['v', 'right:0;top:76'], ['v', 'left:0;top:812'], ['v', 'right:0;top:812'], ['h', 'top:0;left:334'], ['h', 'bottom:0;left:86'], ['h', 'bottom:0;left:332']];
  const BTN = [['l', 148, 33], ['l', 212, 60], ['l', 286, 60], ['r', 242, 96], ['cc', 556, 70]];
  const pt = (css) => css.replace(/(\w+):(\d+)/g, (_, p, v) => `${p}:calc(${v}px * var(--k))`);
  const device = (inner, k) => `<div class="device" style="--k:${k}"><div class="phone">${inner}</div><i class="island"></i>`
    + ANT.map(([o, css]) => `<i class="ant ${o}" style="${pt(css)}"></i>`).join('')
    + BTN.map(([s, top, h]) => `<i class="btn ${s === 'cc' ? 'r cc' : s}" style="top:calc(${top}px * var(--k));height:calc(${h}px * var(--k))"></i>`).join('') + '</div>';

  // How big a device can be: n across, and the height left between the top line, the caption and the timeline.
  const small = () => innerWidth < 600;
  function fit(n) {
    // On a phone, one device takes the stage at a time (Noah, Nov 30: "make the phones bigger on mobile - maybe we
    // swipe them from left to right, one takes center stage at a time?"), so it's sized as if alone.
    if (small()) n = 1;
    const gap = small() ? 26 : Math.min(104, Math.max(36, innerWidth * .06));
    const kw = (innerWidth - (small() ? 24 : 64) - (n - 1) * gap - n * 36) / n / 426;
    // Everything between the top line and the timeline: padding, the name, the device, the caption's fixed box.
    const kh = (innerHeight - (small() ? 246 : 270)) / 893;
    return Math.max(.26, Math.min(kw, kh, .9)).toFixed(3);
  }

  // ---- whose screen it is, large, above each phone; it cross-fades when that changes (Noah, Nov 30: "make it
  // stunningly clear labeling "Mason's" at top, and "Noah's" when its mine. These should have an elegant fade in/out")
  const whoHTML = (text, hidden) => `<div class="who"><span class="${hidden ? 'out first' : ''}" data-t="${text}">${text}</span></div>`;
  function setWho(col, text) {
    const span = col.querySelector('.who span');
    if (!span || span.dataset.t === text) return;
    span.dataset.t = text;
    if (!span.textContent) { span.textContent = text; return; }
    span.classList.add('out');
    clearTimeout(span._t);
    span._t = setTimeout(() => { span.textContent = text; span.classList.remove('out'); }, 420);
  }

  // ---- on a phone, the stage is a row you swipe: one device in the middle, the next waiting at the side
  function swiper(stage, cols, onManual) {
    let on = 0, placed = false;
    const lay = () => {
      const isSmall = small();
      // The first placement is instant, so nothing slides in from the middle on load.
      if (!placed) { placed = true; cols.forEach((c) => { c.style.transition = 'none'; }); requestAnimationFrame(() => requestAnimationFrame(() => cols.forEach((c) => { c.style.transition = ''; }))); }
      stage.classList.toggle('swipe', isSmall);
      cols.forEach((c, i) => {
        if (!isSmall) { c.style.transform = ''; c.style.opacity = ''; c.classList.remove('side'); return; }
        // A plain slide, no change of size (Noah, Nov 30: "i dont want a size change, just a swipe ... just be hidden
        // to the left or right, mason left, noah right when hidden").
        const off = i - on;
        c.style.transform = `translateX(calc(-50% + ${off * innerWidth}px))`;
        c.style.opacity = '';
        c.classList.toggle('side', !!off);
      });
      if (isSmall) stage.style.height = Math.max(...cols.map((c) => c.offsetHeight)) + 'px'; else stage.style.height = '';
    };
    const set = (i) => { on = Math.max(0, Math.min(cols.length - 1, i)); lay(); };
    let x0 = null, y0 = 0;
    stage.addEventListener('pointerdown', (e) => { if (small()) { x0 = e.clientX; y0 = e.clientY; } });
    stage.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) { set(on + (dx < 0 ? 1 : -1)); onManual && onManual(on); return; }
      const col = e.target.closest('.col.side');
      if (col) { set(cols.indexOf(col)); onManual && onManual(on); }
    });
    stage.addEventListener('pointercancel', () => { x0 = null; });
    return { set, lay, get on() { return on; } };
  }

  function piece(key) {
    const p = L.pieces[key];
    $('#time').hidden = p.kind !== 'flow';
    if (p.kind === 'page') { $('#main').innerHTML = `<iframe class="frame-page" src="${p.src}" title="${p.title}"></iframe>`; player = { stop() {}, now: () => null }; return; }
    if (p.kind === 'phones') {
      $('#main').innerHTML = `<div class="stage" id="stage">${p.phones.map((ph) => `<div class="col">${device(`<iframe src="${ph.src}&r=${VER}" title="${ph.label}"></iframe>`, fit(p.phones.length))}<div class="pcap">${ph.label}</div></div>`).join('')}</div>`;
      const cols = [...document.querySelectorAll('#stage .col')];
      const frames = cols.map((c) => c.querySelector('iframe'));
      const sw = swiper($('#stage'), cols);
      const rs = () => { const v = fit(p.phones.length); document.querySelectorAll('#stage .device').forEach((d) => d.style.setProperty('--k', v)); sw.lay(); };
      addEventListener('resize', rs); requestAnimationFrame(rs);
      // One at a time: it plays, rests on the lockup, fades out, and comes back on its first frame while the next one
      // plays (Noah, Nov 30: "make them replay after a pause, fade them out"; "also have them play one at a time").
      let stopped = false, timer = 0;
      const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });
      const splash = (f) => { try { return f.contentWindow.SPLASH4; } catch (_) { return null; } };
      (async () => {
        while (!stopped && !frames.every((f) => splash(f) && splash(f).ready)) await wait(120);
        for (let i = 0; !stopped; i = (i + 1) % frames.length) {
          const f = frames[i], S = splash(f);
          cols.forEach((c, j) => c.classList.toggle('quiet', j !== i));
          sw.set(i);
          await wait(small() ? 900 : 500);
          if (stopped) return;
          S.play();
          await wait(S.end() + 1400);
          if (stopped) return;
          f.style.opacity = 0;
          await wait(900);
          if (stopped) return;
          S.render(0);
          f.style.opacity = 1;
        }
      })();
      player = { stop() { stopped = true; clearTimeout(timer); removeEventListener('resize', rs); }, now: () => null };
      return;
    }
    if (p.kind === 'set') { player = SetPlayer(key, p); return; }
    $('#main').innerHTML = `<div class="stage" id="stage"><div class="col then" id="colThen"></div><div class="col now" id="colNow"></div></div>
      <div class="cap" id="cap"><span class="tag" id="tag"></span><span id="capText"></span></div>`;
    player = Player(key, p);
  }

  // ---- a set: New worlds (Dec 5). Its directions play one after another, each loop once, on one phone, or on one
  // phone per case side by side (some, none yet, many). A soft fade between them, the caption under them. The timeline
  // drags, space pauses and the arrows skip 5 s, as in the flows. A live set (the dot) takes touches and runs on its own.
  function SetPlayer(key, p) {
    const n = p.cols.length, live = !!p.live;
    let t0 = 0;
    const beats = p.beats.map((b) => { const x = { ...b, t0 }; t0 += b.dur; return x; });
    const total = live ? 0 : t0;
    $('#main').innerHTML = `<div class="stage set" id="stage">${p.cols.map((c) => `<div class="col">${device('', fit(n))}${n > 1 ? `<div class="pcap">${esc(c)}</div>` : ''}</div>`).join('')}</div>`
      + (n > 1 ? `<div class="picks" id="picks">${p.cols.map((c, i) => `<button data-i="${i}" class="${i ? '' : 'on'}">${esc(c)}</button>`).join('')}</div>` : '')
      + `<div class="cap" id="cap"><span class="tag" id="tag"></span><span id="capText"></span></div>`;
    $('#time').hidden = !total;
    const cols = [...document.querySelectorAll('#stage .col')];
    const phones = cols.map((c) => c.querySelector('.phone'));
    // On a phone the cases are a swipe, and their names sit under it as words you can tap (the dot's phones take the
    // touch themselves, so a swipe over them wouldn't reach the row).
    const picks = $('#picks');
    const mark = (i) => picks && picks.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === i));
    const sw = swiper($('#stage'), cols, mark);
    if (picks) picks.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { sw.set(+b.dataset.i); mark(+b.dataset.i); } });
    const rs = () => { const v = fit(n); document.querySelectorAll('#stage .device').forEach((d) => d.style.setProperty('--k', v)); sw.lay(); };
    addEventListener('resize', rs); requestAnimationFrame(rs);

    let t = 0, last = performance.now(), at = -1, raf = 0, paused = false, dragging = false, z = 1, capT = 0;
    const anims = (f) => { try { return f._ok ? f.contentDocument.getAnimations() : []; } catch (_) { return []; } };
    // Keep a direction's loop in step with the clock: it starts when its turn does.
    const sync = (f) => anims(f).forEach((a) => { if (at === f._j) { a.currentTime = live ? a.currentTime : Math.max(0, t - beats[at].t0); if (paused) a.pause(); else a.play(); } else a.pause(); });
    // One frame per direction per phone, made when first needed and kept; only the one showing runs.
    const frames = phones.map(() => []);
    let onLoad = null;   // a live set watches each page as it loads (below)
    const frame = (i, j) => {
      if (frames[i][j]) return frames[i][j];
      const f = document.createElement('iframe');
      f.title = beats[j].name + (p.cols[i] ? ', ' + p.cols[i] : '');
      f.style.opacity = 0; f._j = j; f._ok = false;
      if (live) f.style.pointerEvents = 'auto';
      f.addEventListener('load', () => { f._ok = true; sync(f); if (onLoad) onLoad(f, i); });
      const s = beats[j].srcs[i];
      f.src = s + (s.includes('?') ? '&' : '?') + 'r=' + VER;
      phones[i].appendChild(f);
      return (frames[i][j] = f);
    };
    function show(j, instant) {
      const first = at < 0;
      at = j;
      const b = beats[j];
      phones.forEach((ph, i) => {
        const f = frame(i, j);
        f.style.transition = instant || first ? 'none' : '';
        f.style.zIndex = ++z; f.style.opacity = 1;
        sync(f);
        if (instant || first) requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = ''; }));
        // The one before stays under it while it fades in, then stops.
        frames[i].forEach((g, k) => { if (g && k !== j) { clearTimeout(g._h); g._h = setTimeout(() => { if (at !== k) { g.style.opacity = 0; sync(g); } }, instant ? 0 : 700); } });
        // The next one loads while this one plays.
        if (beats.length > 1) frame(i, (j + 1) % beats.length);
      });
      // The caption alone, no eyebrow over it (Noah, Dec 13, in chat, on Save's name over its caption: "No need for the
      // eyebrow."). The beat's name still titles its phones and places its comments.
      const cap = $('#cap'), put = () => { $('#tag').textContent = ''; $('#capText').textContent = b.cap; cap.classList.remove('swap'); };
      clearTimeout(capT);
      if (first || instant) put(); else { cap.classList.add('swap'); capT = setTimeout(put, 380); }
      comments.where(b.t0, b.name);
    }
    const idx = (ms) => Math.max(0, beats.findIndex((b) => ms >= b.t0 && ms < b.t0 + b.dur));
    function tick(now) {
      const dt = Math.min(100, now - last); last = now;
      if (!dragging && !paused) { t += dt; if (t >= total) t = 0; }
      const j = idx(t);
      if (j !== at) show(j, false);
      $('#fill').style.width = (t / total * 100) + '%';
      raf = requestAnimationFrame(tick);
    }
    function seek(ms) {
      if (!total) return;
      t = Math.max(0, Math.min(total - 1, ms));
      const j = idx(t);
      if (j !== at) show(j, true); else phones.forEach((ph, i) => sync(frames[i][j]));
      $('#fill').style.width = (t / total * 100) + '%';
    }
    show(0, true);
    // ---- a live set: the bar is one run of what plays on the phone in play (the last one touched; on a phone, the one
    // showing). A hand on a phone turns the bar grey and holds it, and the phone stays held for as long as they're
    // playing with it: a touch, a click, a scroll, a key, the pointer moving over a phone already in hand, a note being
    // typed. Two seconds after the last of it, the phone plays on and the bar turns green again (Noah, Dec 7, in chat:
    // "When he is touching them, can we make it possible that the progress bar goes gray for a bit and then resumes like
    // a second after he's done?"; then: "make sure that the video pauses when someone's interacting with it so that they
    // can keep interacting and it only resumes after they're done playing with it ... 2 seconds or so after they're
    // done"). The cards, Backing and the dot start their run again from the top, since the hand has changed what's on
    // them. A phone the hand has taken to another page goes back to its own after the same two seconds. Each page says
    // how it plays through window.LIVE: on, p (0 to 1), hold() and play().
    if (live) {
      const IDLE = 2000;
      const bar = $('#time'), fill = $('#fill');
      bar.hidden = false; bar.classList.add('live'); fill.style.width = '0%';
      const hands = phones.map(() => ({ down: new Set(), timer: 0, busy: false }));
      let fi = 0, wasOn = true, lastP = 0, raf2 = 0;
      const L = (f) => { try { return f && f._ok ? f.contentWindow.LIVE || null : null; } catch (_) { return null; } };
      const home = (f) => { try { return new URL(f.src, location.href).pathname === f.contentWindow.location.pathname; } catch (_) { return true; } };
      const resume = (i) => {
        const h = hands[i], f = frames[i][at];
        if (h.down.size || !f) return;
        if (typing(f)) { later(i); return; }
        h.busy = false;
        if (!home(f)) {
          f.style.opacity = 0;
          setTimeout(() => { f._ok = false; f.addEventListener('load', () => { f.style.opacity = 1; }, { once: true }); try { f.contentWindow.location.replace(f.src); } catch (_) { f.src = f.src; } }, 450);
          return;
        }
        const l = L(f); if (l) l.play();
      };
      // a field on the phone (or a screen inside it) that still has the cursor: they're writing, so it stays held
      const typing = (f) => { try { const d = f.contentDocument; if (!d || !d.hasFocus()) return false; const a = d.activeElement;
        if (a && a.tagName === 'IFRAME') return typing(a); return !!(a && a.matches && a.matches('input, textarea, [contenteditable]')); } catch (_) { return false; } };
      const later = (i) => { clearTimeout(hands[i].timer); hands[i].timer = setTimeout(() => resume(i), IDLE); };
      // every pointer on the phone's page, and on the screens inside it (the dot's Wallet and Backing)
      const watch = (win, i) => {
        if (!win || win.__gcHand) return;
        try { win.__gcHand = 1; } catch (_) { return; }
        const h = hands[i];
        const hold = () => { fi = i; h.busy = true; clearTimeout(h.timer); const l = L(frames[i][at]); if (l) l.hold(); };
        const nudge = () => { hold(); if (!h.down.size) later(i); };
        // only a real hand counts: a page presses its own buttons with made-up pointer events, and taking one of those for a
        // hand held the loop for good, its bar grey (Noah, Dec 13, in chat: "some of the loops just stop on their own near the
        // end of them. The bars turn gray for them and they don't have a replay.")
        win.addEventListener('pointerdown', (e) => { if (!e.isTrusted) return; h.down.add(e.pointerId); hold(); }, true);
        const up = (e) => { if (!e.isTrusted) return; if (h.down.delete(e.pointerId) && !h.down.size) later(i); };
        win.addEventListener('pointerup', up, true); win.addEventListener('pointercancel', up, true);
        // a scroll (a trackpad, a wheel) and a key are a hand too
        win.addEventListener('wheel', (e) => { if (e.isTrusted) nudge(); }, { capture: true, passive: true });
        win.addEventListener('keydown', (e) => { if (e.isTrusted) nudge(); }, true);
        // the pointer moving over a phone already in hand keeps it held: they may be reading what they opened
        win.addEventListener('pointermove', (e) => { if (e.isTrusted && h.busy && !h.down.size) later(i); }, { capture: true, passive: true });
        // a note being written (Dialog): held for as long as the field has the cursor
        win.addEventListener('focusin', (e) => { if (!e.isTrusted) return; const t = e.target; if (t && t.matches && t.matches('input, textarea, [contenteditable]')) { h.down.add('field'); hold(); } }, true);
        const off = () => { if (h.down.delete('field') && !h.down.size) later(i); };
        win.addEventListener('focusout', off, true); win.addEventListener('blur', off);
        try {
          win.document.querySelectorAll('iframe').forEach((x) => { try { watch(x.contentWindow, i); } catch (_) {} });
          win.document.addEventListener('load', (e) => { if (e.target.tagName === 'IFRAME') { try { watch(e.target.contentWindow, i); } catch (_) {} } }, true);
        } catch (_) {}
      };
      onLoad = (f, i) => { try { watch(f.contentWindow, i); } catch (_) {} };
      frames.forEach((fs, i) => { if (fs[at] && fs[at]._ok) onLoad(fs[at], i); });
      // a hand let go off the phone, over the page around it
      const upTop = () => hands.forEach((h, i) => { if (h.down.size && !h.down.has('field')) { h.down.clear(); later(i); } });
      addEventListener('pointerup', upTop);
      const lt = () => {
        const i = small() ? sw.on : fi, l = L(frames[i] && frames[i][at]);
        const on = !!(l && l.on) && !hands[i].down.size;
        if (on) {
          const p = Math.max(0, Math.min(1, l.p || 0));
          // a run starting again, or another phone in play: the fill fades in where it now is, never sliding back
          if (Math.abs(p - lastP) > .05) { fill.style.transition = 'none'; fill.style.opacity = 0; void fill.offsetWidth; fill.style.transition = ''; fill.style.opacity = ''; }
          fill.style.width = (p * 100) + '%'; lastP = p;
        }
        if (on !== wasOn) bar.classList.toggle('held', !on);
        wasOn = on;
        raf2 = requestAnimationFrame(lt);
      };
      raf2 = requestAnimationFrame(lt);
      return { now: () => ({ t: 0, tag: beats[0].name }), beats: () => [], seek() {}, relayout() {},
        stop() { cancelAnimationFrame(raf2); hands.forEach((h) => clearTimeout(h.timer)); removeEventListener('pointerup', upTop); removeEventListener('resize', rs);
          bar.classList.remove('live', 'held'); fill.style.opacity = ''; fill.style.transition = ''; } };
    }
    if (!total) return { now: () => ({ t: 0, tag: beats[0].name }), beats: () => [], seek() {}, relayout() {}, stop() { removeEventListener('resize', rs); } };

    // ---- the timeline, space and the arrows, as in the flows
    const bar = $('#time');
    const pos = (e) => { const r = bar.getBoundingClientRect(); return (e.clientX - r.left) / r.width * total; };
    const down = (e) => { dragging = true; bar.classList.add('drag'); try { bar.setPointerCapture(e.pointerId); } catch (_) {} seek(pos(e)); };
    const move = (e) => { if (dragging) seek(pos(e)); };
    const up = () => { if (!dragging) return; dragging = false; bar.classList.remove('drag'); last = performance.now(); };
    bar.addEventListener('pointerdown', down); bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
    const pausedNote = document.createElement('div'); pausedNote.className = 'paused'; pausedNote.textContent = 'Paused'; document.body.appendChild(pausedNote);
    const setPaused = (v) => { paused = v; pausedNote.classList.toggle('on', v); last = performance.now(); phones.forEach((ph, i) => frames[i].forEach((f) => f && sync(f))); };
    const keys = (e) => {
      if (e.target && e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
      if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); setPaused(!paused); }
      if (e.key === 'ArrowRight') { e.preventDefault(); seek((t + 5000) % total); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); seek(Math.max(0, t - 5000)); }
    };
    addEventListener('keydown', keys);
    raf = requestAnimationFrame(tick);
    return {
      now: () => ({ t, tag: beats[at] ? beats[at].name : '' }),
      beats: () => beats.map((b) => ({ kind: 'now', t0: b.t0, dur: b.dur, code: null })),
      seek: (ms) => seek(ms),
      relayout() {},
      stop() { cancelAnimationFrame(raf); clearTimeout(capT); pausedNote.remove(); removeEventListener('keydown', keys); removeEventListener('resize', rs);
        bar.removeEventListener('pointerdown', down); bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); }
    };
  }

  function Player(key, p) {
    let steps = null, beats = [], total = 0, t = 0, last = 0, at = -1, raf = 0, audio = null, voiceOn = false, dragging = false;
    const colThen = $('#colThen'), colNow = $('#colNow');
    colThen.innerHTML = whoHTML('Mason\'s', true) + device(`<img alt="" class="ti" id="thenImgA"><img alt="" class="ti" id="thenImgB" style="opacity:0"><div class="pinlayer"><img alt="" class="pin" id="thenPin" style="opacity:0"></div><i class="topfade" id="thenFade"></i><iframe id="thenIter" title="sketch" style="opacity:0"></iframe><div class="blank" id="thenBlank" style="opacity:0">New. Mason's file has nothing here yet.</div>`, fit(2));
    // Both names always show on the comparison (Noah, Nov 30: "Where is my name on the comparative screens? Always have
    // on comparative screens"). They start hidden: Mason's fades in first, on its own, then Noah's.
    colNow.innerHTML = whoHTML('Noah\'s', true) + device(`<iframe id="flow" src="${p.src}?v=${VER}" title="${p.title}"></iframe>`, fit(2));
    // Noah's phone is dimmed from the first frame, before anything loads (Noah, Nov 30: "why don't my screens start
    // dimmed on startup?").
    colNow.classList.add('quiet');
    const flow = $('#flow'), iter = $('#thenIter');
    const send = (m) => { try { flow.contentWindow.postMessage(m, '*'); } catch (_) {} };
    let manual = false, names = 0, paused = false;
    const sw = swiper($('#stage'), [colThen, colNow], () => { manual = true; });
    const resize = () => { const v = fit(2); document.querySelectorAll('#stage .device').forEach((d) => d.style.setProperty('--k', v)); sw.lay(); placeDots(); comments.fitShift(); };
    requestAnimationFrame(resize);
    addEventListener('resize', resize);

    // ---- the dots. Only the dots point now; nothing on the screen is darkened (Noah, Nov 30: "remove highlight area
    // in total, let the dots show"). A dot comes in a moment after its screen, so the screen is seen whole first.
    const dots = { then: [], now: [] };
    const focus = { then: null, now: null };
    const pending = { then: 0, now: 0 };
    // Mason's screens show at full width, at his own spacing, like Noah's (Noah, Dec 1: "why is the spacing so off on
    // masons screens?"). One taller than the phone starts at its top and, after a moment, scrolls down to its end, so
    // nothing is cut off; the dots ride up with it. Positions are in his own points.
    const HGT = L.heights || {};
    const isTall = (code) => (HGT[code] || 874) > 874;
    // A tall screen scrolls only when something new sits below the fold; the rest stay at the top (Noah, Dec 1: "some
    // pages that currently scroll up don't need it - nothing new is introduced"). The list is LIB.still.
    const rolls = (code) => isTall(code) && !(L.still || {})[code];
    function setFocus(side, rects, delay = 0) {
      clearTimeout(pending[side]);
      const go = () => { focus[side] = rects && rects.length ? rects : null; placeDots(); };
      if (delay) pending[side] = setTimeout(go, delay); else go();
    }
    let rollTimer = 0;
    function roll(code, rects) {
      const im = [...colThen.querySelectorAll('img.ti')].find((x) => x.classList.contains('on') && (x.dataset.src || '').endsWith(`/${code}.png`));
      if (!im) return;
      const off = HGT[code] - 874;
      im.classList.add('rolling'); im.style.objectPosition = '50% 100%';
      $('#thenFade').classList.add('on');
      colThen.classList.add('slide'); setTimeout(() => colThen.classList.remove('slide'), 2800);
      if (rects) setFocus('then', rects.map(([x, y, w, h]) => [x, y - off, w, h]));
    }
    function placeDots() {
      ['then', 'now'].forEach((side) => {
        const col = side === 'then' ? colThen : colNow, dev = $('.device', col);
        const rects = focus[side] || [];
        while (dots[side].length < rects.length) { const d = document.createElement('i'); d.className = 'dot'; col.appendChild(d); dots[side].push(d); }
        const kk = Number(dev.style.getPropertyValue('--k')) || 1, pad = 9.5 * kk;
        dots[side].forEach((d, i) => {
          const r = rects[i];
          if (!r) { d.classList.remove('on'); return; }
          const cy = r[1] + r[3] / 2;
          if (cy < 50 || cy > 870) { d.style.top = (dev.offsetTop + pad + Math.max(0, Math.min(874, cy)) * kk) + 'px'; d.classList.remove('on'); return; }
          d.style.left = (side === 'then' ? dev.offsetLeft - 18 : dev.offsetLeft + dev.offsetWidth + 18) + 'px';
          d.style.top = (dev.offsetTop + pad + (r[1] + r[3] / 2) * kk) + 'px';
          requestAnimationFrame(() => d.classList.add('on'));
        });
      });
    }

    const words = (s) => (s || '').split(/\s+/).length;
    function build() {
      // A second of the screens as they are, whole, before anything is pointed at (Noah, Nov 30).
      const B = [{ kind: 'intro', cap: '', tag: '', dur: 2600 }];
      (p.before || []).forEach((b) => B.push({ kind: 'before', code: b.code, focus: b.focus || null, cap: b.cap, tag: 'Mason\'s file', dur: Math.max(4600, 1800 + words(b.cap) * 240) + (rolls(b.code) ? 3000 : 0) }));
      // No sketches: Mason's screens, then the final, nothing else (Noah, Dec 1: "just show the final, nothing else").
      steps.forEach((s, i) => B.push({ kind: 'now', i, code: s.then, cap: s.cap, edge: s.edge, view: s.view, tag: s.view ? s.view[0].toUpperCase() + s.view.slice(1) : 'Noah\'s', dur: Math.max(s.dur, 1400 + words(s.cap) * 230) + (i === 0 ? LAND : 0) }));
      let acc = 0; B.forEach((b) => { b.t0 = acc; acc += b.dur; });
      beats = B; total = acc; at = -1;
    }

    const iterRects = {};
    // How long the swipe (on a phone) or the brightening (on desktop) takes to land, before Noah's first step plays
    // (Noah, Dec 1: "why does the swipe to my screens come a screen late sometimes?").
    const LAND = 950;
    let stepTimer = 0;
    function apply(j, jumped) {
      const b = beats[j], prevB = beats[at];
      at = j;
      // Captions are a problem and its solution, nothing more (Noah, Dec 1: "make them as simple as can be - mention
      // Problem: then, Solution:"). The label is grey so the line itself leads.
      const setCap = (t) => { const ct = $('#capText'), m = /^(Problem|Solution|Already right):\s*/.exec(t || ''); ct.textContent = '';
        if (!m) { ct.textContent = t || ''; return; } const l = document.createElement('span'); l.className = 'lbl'; l.textContent = m[1] + ': '; ct.append(l, t.slice(m[0].length)); };
      const cap = $('#cap');
      cap.classList.add('swap');
      setTimeout(() => { $('#tag').textContent = b.edge ? b.tag + ', ' + b.edge[0].toLowerCase() + b.edge.slice(1) : b.tag; setCap(b.cap); cap.classList.remove('swap'); }, 420);
      // the screen beside it: Mason's, a sketch, or nothing yet
      // Mason's screens are stills: one gives way to the next with a slow, subtle crossfade (Noah, Nov 30: "for masons
      // screens that dont have animation, just have a subtle crossfade"). Two images take turns.
      const imgs = [$('#thenImgA'), $('#thenImgB')], blank = $('#thenBlank');
      imgs.forEach((x) => { if (!x._guard) { x._guard = true; x.addEventListener('error', () => x.classList.add('broken')); x.addEventListener('load', () => x.classList.remove('broken')); } });
      const img = { style: { set opacity(v) { if (!v) imgs.forEach((x) => { x.style.opacity = 0; }); else { const on = imgs.find((x) => x.classList.contains('on')) || imgs[0]; on.style.opacity = 1; } } } };
      const showImg = (src, code) => {
        $('#thenFade').classList.remove('on');
        const on = imgs.find((x) => x.classList.contains('on'));
        if (on && on.dataset.src === src) { on.style.opacity = 1; on.classList.remove('rolling'); on.style.objectPosition = '50% 0%'; if ((L.navs || {})[code]) $('#thenPin').style.opacity = 1; return; }
        const next = on === imgs[0] ? imgs[1] : imgs[0];
        next.dataset.src = src;
        next.classList.remove('rolling'); next.style.objectPosition = '50% 0%';
        next.classList.toggle('short', (HGT[code] || 874) < 874);
        // A screen with Mason's floating nav keeps it pinned at the bottom while the page scrolls under it.
        const pin = $('#thenPin');
        pin.style.opacity = 0;
        const swap = () => { if ((L.navs || {})[code]) { pin.src = `before/${code}.nav.png`; pin.style.opacity = 1; } next.classList.add('on'); next.style.opacity = 1; if (on) { on.classList.remove('on'); on.style.opacity = 0; setTimeout(() => { if (!on.classList.contains('on')) { on.classList.remove('rolling'); on.style.objectPosition = '50% 0%'; } }, 1200); } };
        if (next.getAttribute('src') === src && next.complete) swap(); else { next.onload = swap; next.src = src; }
      };
      const first = beats.find((x) => x.kind === 'before' || x.kind === 'iter');
      const shown = b.kind === 'intro' ? first : b;
      if (shown && shown.kind === 'iter') {
        const src = `iter/?v=${shown.it.v}&c=${shown.it.c}&f=${shown.it.f}&r=${VER}`;
        if (!iter.src.endsWith(src)) iter.src = src;
        iter.style.opacity = 1; img.style.opacity = 0; blank.style.opacity = 0;
      } else if (shown && shown.code) {
        showImg(`before/${shown.code}.png`, shown.code); iter.style.opacity = 0; blank.style.opacity = 0;
      } else { blank.style.opacity = 1; img.style.opacity = 0; iter.style.opacity = 0; $('#thenPin').style.opacity = 0; }
      // whose it is, and which one is in play
      setWho(colThen, shown && shown.kind === 'iter' ? 'Noah\'s' : 'Mason\'s');
      const live = b.kind === 'now' ? 'now' : 'then';
      // Noah's screens begin dimmed (Noah, Nov 30: "make sure my screens begin dimmed out, and have the fade in of
      // masons name have a moment to itself").
      colThen.classList.toggle('quiet', live !== 'then');
      colNow.classList.toggle('quiet', live !== 'now');
      if (b.kind === 'intro') {
        const mn = colThen.querySelector('.who span'), nn = colNow.querySelector('.who span');
        if (mn.classList.contains('out')) { clearTimeout(names); names = setTimeout(() => { mn.classList.remove('out'); names = setTimeout(() => { nn.classList.remove('out'); setTimeout(() => { mn.classList.remove('first'); nn.classList.remove('first'); }, 1300); }, 1300); }, 250); }
      }
      manual = false; sw.set(live === 'now' ? 1 : 0);
      // the dots, the scroll, and Noah's steps
      clearTimeout(rollTimer); clearTimeout(stepTimer);
      if (b.kind === 'intro') { setFocus('then', null); setFocus('now', null); }
      if (b.kind === 'before') {
        setFocus('then', b.focus || null, 600); setFocus('now', [], 300);
        if (rolls(b.code)) rollTimer = setTimeout(() => roll(b.code, b.focus), 2300);
      }
      if (b.kind === 'iter') { setFocus('then', iterRects[iter.src.split('iter/')[1].replace(/^/, '')] || null, 500); setFocus('now', [], 300); }
      if (b.kind === 'now') {
        setFocus('then', [], 300); setFocus('now', null);
        // Coming over from Mason's side, the first step waits for the phone to arrive.
        if (!jumped && prevB && prevB.kind !== 'now') stepTimer = setTimeout(() => send({ gc: 'step', i: b.i }), LAND);
        else send({ gc: 'step', i: b.i });
      }
      else if (!prevB || prevB.kind === 'now' || jumped) send({ gc: 'reset' });
      comments.where(b.kind === 'intro' ? 0 : b.t0, b.tag);
    }

    function tick(now) {
      const dt = Math.min(100, now - last); last = now;
      if (total && !dragging && !paused) { t += dt; if (t >= total) { t = 0; if (audio && voiceOn) audio.currentTime = 0; } }
      if (total) {
        let j = beats.findIndex((b) => t >= b.t0 && t < b.t0 + b.dur);
        if (j < 0) j = 0;
        if (j !== at) apply(j, dragging);
        $('#fill').style.width = (t / total * 100) + '%';
      }
      raf = requestAnimationFrame(tick);
    }
    function seek(ms, jumped = true) {
      t = Math.max(0, Math.min(total - 1, ms));
      const j = beats.findIndex((b) => t >= b.t0 && t < b.t0 + b.dur);
      apply(j < 0 ? 0 : j, jumped);
      $('#fill').style.width = (t / total * 100) + '%';
      if (audio && voiceOn) audio.currentTime = t / 1000;
    }

    // ---- drag the timeline to go back or ahead; let go and it carries on
    const bar = $('#time');
    const pos = (e) => { const r = bar.getBoundingClientRect(); return (e.clientX - r.left) / r.width * total; };
    const down = (e) => { if (!total) return; dragging = true; bar.classList.add('drag'); try { bar.setPointerCapture(e.pointerId); } catch (_) {} seek(pos(e)); };
    const move = (e) => { if (dragging) seek(pos(e)); };
    const up = () => { if (!dragging) return; dragging = false; bar.classList.remove('drag'); last = performance.now(); };
    bar.addEventListener('pointerdown', down); bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
    // Space pauses and plays; the arrows skip 5 s (Noah, Nov 30: "space bar to pause, arrow keys to skip forward a few
    // seconds each"). Nothing on the page but a quiet word says it's paused.
    const pausedNote = document.createElement('div'); pausedNote.className = 'paused'; pausedNote.textContent = 'Paused'; document.body.appendChild(pausedNote);
    const setPaused = (v) => {
      paused = v; pausedNote.classList.toggle('on', v); last = performance.now();
      try { flow.contentDocument.getAnimations().forEach((a) => (v ? a.pause() : a.play())); } catch (_) {}
      if (audio && voiceOn) { if (v) audio.pause(); else audio.play().catch(() => {}); }
    };
    const keys = (e) => {
      if (e.target && e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
      if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); setPaused(!paused); }
      if (e.key === 'ArrowRight') { e.preventDefault(); seek((t + 5000) % total); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); seek(Math.max(0, t - 5000)); }
    };
    addEventListener('keydown', keys);

    // ---- the voiceover: voice/<key>.m4a, .mp3 or .webm, over the loop from its start
    const vbtn = $('#tVoice');
    function toggleVoice(on) { voiceOn = on; vbtn.setAttribute('aria-pressed', String(on)); if (on) { seek(0); audio.currentTime = 0; audio.play().catch(() => {}); } else audio.pause(); }
    (async () => {
      for (const ext of ['m4a', 'mp3', 'webm']) {
        try { const r = await fetch(`voice/${key}.${ext}`, { method: 'HEAD' }); if (r.ok) { audio = new Audio(`voice/${key}.${ext}`); vbtn.hidden = false; vbtn.onclick = () => toggleVoice(!voiceOn); break; } } catch (_) {}
      }
    })();

    // The flow says its steps once it's loaded, and where each step's focus is as it lands; a sketch says where its marks were.
    const onMsg = (e) => {
      const d = e.data || {};
      if (e.source === flow.contentWindow) {
        if (d.gcFlow === 'ready') { steps = d.steps; build(); last = performance.now(); seek(0); if (!raf) raf = requestAnimationFrame(tick); }
        if (d.gcFlow === 'focus' && beats[at] && beats[at].kind === 'now' && beats[at].i === d.i) setFocus('now', d.rects);
      }
      if (e.source === iter.contentWindow && d.gcIter) {
        iterRects[d.gcIter] = d.rects;
        if (beats[at] && beats[at].kind === 'iter') setFocus('then', d.rects, 300);
      }
    };
    addEventListener('message', onMsg);

    return {
      now: () => ({ t, tag: beats[at] ? beats[at].tag : '' }),
      beats: () => beats.map((x) => ({ kind: x.kind, t0: x.t0, dur: x.dur, code: x.code || null })),
      seek: (ms) => seek(ms),
      relayout: () => { placeDots(); },
      stop() { cancelAnimationFrame(raf); clearTimeout(names); clearTimeout(rollTimer); clearTimeout(stepTimer); pausedNote.remove(); removeEventListener('message', onMsg); removeEventListener('keydown', keys); removeEventListener('resize', resize);
        bar.removeEventListener('pointerdown', down); bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up);
        if (audio) audio.pause(); }
    };
  }

  // ---- comments: Mason leaves them in a window that slides in; each is kept with its date and time, and the moment
  // in the loop it was written at. Saved through LIB.commentsApi (the local server for now).
  const comments = (() => {
    const API = L.commentsApi || 'api/comments';
    const rail = $('#rail'), list = $('#cmList'), name = $('#cmName'), text = $('#cmText'), post = $('#cmPost'), note = $('#cmNote');
    let open = false, items = [], whereAt = 0, whereTag = '';
    name.value = store.get('gc-name') || '';
    const stamp = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    const render = () => {
      list.innerHTML = items.length ? items.map((c) => `<div class="cm"><div class="who"><b>${esc(c.name || 'Someone')}</b><span>${esc(stamp(c.date))}</span></div><div class="txt">${esc(c.text)}</div>${c.where ? `<button class="at" data-at="${Number(c.at) || 0}">at ${mmss(c.at || 0)}, ${esc(c.where)}</button>` : ''}</div>`).join('')
        : '<div class="empty">No comments on this one yet.</div>';
      list.scrollTop = list.scrollHeight;
      $('#talk').classList.toggle('has', items.length > 0);
    };
    async function load() {
      if (!current) return;
      $('#railFor').textContent = L.pieces[current].title;
      try { const r = await fetch(`${API}?piece=${encodeURIComponent(current)}`, { cache: 'no-store' }); if (!r.ok) throw 0; const list = await r.json(); if (!Array.isArray(list)) throw 0; items = list; note.textContent = ''; }
      catch (_) { items = []; note.textContent = 'Comments can\'t be saved from this copy yet.'; }
      render();
    }
    // Make room for the rail: the work moves over by half its width, and shrinks only if it has to.
    function fitShift() {
      const stage = $('#stage');
      const avail = innerWidth - parseFloat(getComputedStyle(root).getPropertyValue('--rail')) - 40;
      const w = stage ? stage.scrollWidth : avail;
      root.style.setProperty('--shrink', innerWidth > 760 ? Math.min(1, avail / Math.max(1, w)).toFixed(3) : 1);
    }
    function setOpen(v) {
      open = v;
      if (v) fitShift();
      root.classList.toggle('rail-open', v);
      rail.setAttribute('aria-hidden', String(!v));
      $('#talk').setAttribute('aria-expanded', String(v));
      $('#talk').setAttribute('aria-label', v ? 'Close comments' : 'Comments');
      if (v) { const k = current; load().then(() => { if (open && current === k) fresh.markSeen(k, items); }); setTimeout(() => (name.value ? text : name).focus({ preventScroll: true }), 500); }
      setTimeout(() => player && player.relayout && player.relayout(), 750);
    }
    $('#talk').onclick = () => setOpen(!open);
    $('#railClose').onclick = () => setOpen(false);
    $('#railScrim').onclick = () => setOpen(false);
    addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); if (open) setOpen(false); } });
    const ready = () => { post.disabled = !text.value.trim(); };
    text.addEventListener('input', ready);
    text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) $('#cmForm').requestSubmit(); });
    list.addEventListener('click', (e) => { const b = e.target.closest('.at'); if (b && player && player.seek) player.seek(Number(b.dataset.at)); });
    $('#cmForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!text.value.trim()) return;
      store.set('gc-name', name.value.trim());
      post.disabled = true;
      const body = { piece: current, name: name.value.trim(), text: text.value, at: whereAt, where: whereTag };
      try {
        // Sent as plain text so a hosted store on another site (the Google Sheet, LIB.commentsApi) takes it without a
        // preflight; both stores read the body as JSON.
        const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
        if (!r.ok) throw 0;
        const saved = await r.json(); if (!saved || !saved.id) throw 0;
        items.push(saved); render(); text.value = ''; note.textContent = ''; fresh.markSeen(current, items);
      } catch (_) { note.textContent = 'That didn\'t save. Comments can\'t be saved from this copy yet.'; ready(); }
    });
    return {
      load: () => { load(); },
      where: (ms, tag) => { whereAt = ms; whereTag = tag; $('#cmWhere').textContent = tag ? `at ${mmss(ms)}, ${tag}` : ''; },
      fitShift
    };
  })();

  // Read-only, for checking the timing from the console.
  window.SHOWCASE = { player: () => player };
  // ---- new comments: a green dot beside a piece in the library, and beside the top line, while it has comments you
  // haven't opened (Noah, Dec 1: "add an indicator on my end when a comment is added to a flow in nav - maybe just a
  // dot"). Opening that piece's comments clears it. What you've seen is kept in this browser only.
  const fresh = (() => {
    const API = L.commentsApi || 'api/comments';
    let latest = {};
    const seen = () => { try { return JSON.parse(store.get('gc-seen') || '{}'); } catch (_) { return {}; } };
    const isNew = (k) => !!latest[k] && latest[k] > (seen()[k] || '');
    function paint() {
      document.querySelectorAll('#drop a[href^="#/p/"]').forEach((a) => a.classList.toggle('new', isNew(a.getAttribute('href').slice(4))));
      $('#where').classList.toggle('new', Object.keys(latest).some(isNew));
    }
    async function check() {
      if (root.classList.contains('locked') || document.hidden) return;
      try {
        const r = await fetch(API, { cache: 'no-store' }); if (!r.ok) return;
        const all = await r.json(); if (!Array.isArray(all)) return;
        const next = {};
        all.forEach((c) => { if (c.piece && L.pieces[c.piece] && (!next[c.piece] || c.date > next[c.piece])) next[c.piece] = c.date; });
        latest = next; paint();
      } catch (_) {}
    }
    function markSeen(k, list) {
      const newest = (list || []).reduce((m, c) => (c.date > m ? c.date : m), latest[k] || '');
      if (!newest) return;
      const s = seen(); if (!s[k] || newest > s[k]) { s[k] = newest; store.set('gc-seen', JSON.stringify(s)); }
      paint();
    }
    setInterval(check, 90000);
    addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    return { check, paint, markSeen };
  })();

  route();
})();
