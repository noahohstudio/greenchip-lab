// 01, Share, where it goes, v8: as v7, the click slower and softer, with a slight bump. Noah, Dec 12, on the desk, on
// v7: "i feel as though the click could be a little more fluid and satisfying. could it bump very slightly? And move a
// little slower?" So the circle gives under the finger (to .95) and, let go, comes back a touch past its size (1.03)
// and settles, one smooth curve, no spring; the turn takes 760 ms (v7: 520) on a curve that starts gently and takes
// its time to land, and the colours cross in the same middle half. The sheet waits for it: it closes 1.25 s after.
// 01, Share, where it goes, v7: as v6, and the circle inverts as it turns. Noah, Dec 12, on the desk, on v6:
// "the morph could be a little more clear, as the icon spins. Perhaps it inverts, with the pill becoming the regular gray color, and the check becomes the white?"
// So in the same 520 ms turn, the circle goes from off-white to the chat's grey (#454745, the circle before anyone's
// chosen) and the mark from the near-black to off-white. The colours cross in the middle of the turn, from a quarter in
// to three quarters, so the chevron leaves dark on light and the check lands light on grey.
// 01, Share, where it goes, v6: v4's pullover with Send as a circle. Noah, Dec 12, in chat:
// "send could just be a circle pill, with an arrow, which spins morphs into a check mark when clicked, with a slight haptic. There are similar arrows for sending in the current app, take that and mimic".
// The arrow is the build's own, the chevron on the send pill in a chat (IMG_0164, the kit's 'send' icon, 1.5 stroke,
// round ends), at its own size, on a 40 pt circle that answers More at the other end of the foot. Tap it once someone's
// chosen: a light haptic, and in one 520 ms turn the chevron's three points move to a check's, the same check the
// chosen rows carry. It holds a moment, then the sheet empties and closes. `[?]` The haptic: a phone's browser can't
// tap the iPhone's engine (iOS has no navigator.vibrate), so it's felt only where the browser allows; in the app it's
// Stan's call, a light impact.
// v4, the pullover, from v3 B, search first, chosen by Noah on Dec 11, on the desk: "search
// is just so strong". From the notes on v3 the same night:
//   on v3 B: "I actually really like the way that the search connection is the very top. That's very helpful. And then
//   having the names right there. I think having the name be in the send is not as important. Just enter message and
//   send with no naming of the actual work or art piece is fine. We also need to find some real estate here where at
//   the bottom we could include a more so that, you know, people could share not just within the app but on iOS"
//   on v3 A: "The [To] is redundant. I don't think we need it. And I like the lines. ... let's try an iteration with the
//   profile pictures and then without. ... let's have this pullover not be a rounded edge."
// So: the search at the very top, then the names, no To; the lines stay; square corners; Enter Message and Send; More,
// to iOS's own sheet, at the foot. The people you've chosen stay in the list when the search is cleared.
//   PULL.open(post, {faces})   faces: true puts each person's picture beside their name
//   PULL.close(), PULL.isUp(), PULL.el
// The top three are the people Noah messages in the build on Dec 11. `[?]` How the top three are picked: here, whoever
// you message most. Everyone after them is an example, and so are "Search connections" and "More".
(function () {
  const PULL = (window.PULL = {});
  const scr = () => document.querySelector('.gc-screen');
  const P = () => GC.people;
  const TOP = () => [P().kyle, P().sw, P().mason];
  const ini = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const REST = ['Ada Lin', 'Felix Okafor', 'Ines Duarte', 'Jonah Reyes', 'Lena Park', 'Mira Sol', 'Omar Haddad', 'Priya Nair', 'Ruth Achebe', 'Sam Ito', 'Theo Brandt', 'Wen Zhao'].map((name) => ({ name, initials: ini(name) }));
  const CHECK = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square"><path d="m2.8 7.3 2.7 2.7 5.7-5.7"/></svg>';
  // Send: the build's chevron, and the check it turns into, as three points each in one 14 pt box
  const ARROW = [[5.25, 3.2], [8.75, 7], [5.25, 10.8]], TICK = [[2.8, 7.3], [5.5, 10], [11.2, 4.3]];
  const pts = (p) => 'M' + p.map((q) => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join(' L');
  const GO = `<svg class="pl-go__ico" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${pts(ARROW)}"/></svg>`;
  // the turn's curve, cubic-bezier(.45, 0, .2, 1): in gently, a long landing
  const bez = (x1, y1, x2, y2) => (x) => { let t = x; for (let i = 0; i < 8; i++) { const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x; const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - cx / d)); } return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3; };
  const ease = bez(.45, 0, .2, 1);
  // the press, and the bump when it's let go
  let pressing = null;
  const press = (go) => { if (go.disabled || go.classList.contains('is-sent') || pressing) return; pressing = go.animate([{ transform: 'scale(1)' }, { transform: 'scale(.95)' }], { duration: 110, easing: 'cubic-bezier(.3, 0, .4, 1)', fill: 'forwards' }); };
  const unpress = () => { if (pressing) { pressing.reverse(); pressing = null; } };
  const bump = (go) => { const from = pressing ? .95 : 1; if (pressing) { pressing.cancel(); pressing = null; }
    go.animate([{ transform: `scale(${from})` }, { transform: 'scale(1.03)', offset: .38 }, { transform: 'scale(1)' }], { duration: 620, easing: 'cubic-bezier(.35, 0, .25, 1)' }); };
  // one turn, and the chevron becomes the check as it goes round
  const mix = (a, b, t) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(',') + ')';
  const WHITE = [251, 251, 251], BLACK = [26, 26, 26], GREY = [69, 71, 69];
  const cross = (e) => { const t = Math.min(1, Math.max(0, (e - .25) / .5)); return t * t * (3 - 2 * t); };
  const sent = (go) => {
    go.classList.add('is-sent');
    go.style.transition = 'none';
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.isActive) navigator.vibrate(10);
    bump(go);
    const ico = go.querySelector('.pl-go__ico'), path = ico.querySelector('path'), T = 760, t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / T), e = ease(k);
      path.setAttribute('d', pts(ARROW.map((a, i) => [a[0] + (TICK[i][0] - a[0]) * e, a[1] + (TICK[i][1] - a[1]) * e])));
      path.setAttribute('stroke-width', (1.5 + .2 * e).toFixed(2));
      ico.style.transform = `rotate(${360 * e}deg)`;
      const c = cross(e); go.style.background = mix(WHITE, GREY, c); go.style.color = mix(BLACK, WHITE, c);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const MORE = '<svg width="20" height="6" viewBox="0 0 22 6" fill="currentColor" aria-hidden="true"><circle cx="3" cy="3" r="2"/><circle cx="11" cy="3" r="2"/><circle cx="19" cy="3" r="2"/></svg>';
  const FULL = 806;
  let up = null;

  PULL.open = (post, o = {}) => {
    if (up) return;
    const faces = !!o.faces, RH = faces ? 60 : 52;
    const SMALL = 28 + 40 + 9 + 3 * RH + 8 + 104;
    const row = (f) => `<button class="pl-row" data-n="${f.name}">${faces ? GC.face(f, 40) : ''}<span>${f.name}</span><i>${CHECK}</i></button>`;
    const back = document.createElement('div'); back.className = 'pl-back';
    const sh = document.createElement('div'); sh.className = 'pl' + (faces ? ' pl--faces' : ''); sh.style.height = SMALL + 'px';
    sh.innerHTML = `<div class="pl-grab"></div><div class="pl-in">
        <label class="gc-search pl-search">${GC.icon('find')}<input placeholder="Search connections" autocomplete="off"></label>
        <div class="pl-list" data-list>${TOP().map(row).join('')}</div></div>
      <div class="pl-foot"><button class="pl-more" data-out aria-label="More">${MORE}</button>
        <div class="pl-send"><label class="gc-search pl-note"><input placeholder="Enter Message" autocomplete="off"></label><button class="pl-go" disabled aria-label="Send">${GO}</button></div></div>`;
    scr().append(back, sh);
    const chosen = new Map(), go = sh.querySelector('.pl-go'), L = sh.querySelector('[data-list]'), inp = sh.querySelector('.pl-search input');
    const all = () => [...TOP(), ...REST];
    const sync = () => {
      L.querySelectorAll('[data-n]').forEach((b) => b.classList.toggle('on', chosen.has(b.dataset.n)));
      go.disabled = !chosen.size; sh.classList.toggle('is-picked', !!chosen.size);
    };
    // the list: what the search finds, or with nothing typed, your top three and anyone you've chosen
    const fill = () => {
      const n = inp.value.trim().toLowerCase();
      const list = n ? all().filter((f) => f.name.toLowerCase().includes(n)) : [...TOP(), ...[...chosen.values()].filter((f) => !TOP().some((t) => t.name === f.name))];
      L.innerHTML = list.map(row).join(''); sync();
    };
    // the sheet empties, rises to its full height the first time you type, then fills
    const grow = (then) => {
      if (sh.classList.contains('is-full')) return then();
      sh.classList.add('is-busy');
      setTimeout(() => { sh.classList.add('is-full'); sh.style.height = FULL + 'px'; then(); }, 150);
      setTimeout(() => sh.classList.remove('is-busy'), 520);
    };
    inp.addEventListener('input', () => (inp.value.trim() ? grow(fill) : fill()));
    sh.addEventListener('click', (e) => {
      const b = e.target.closest('[data-n]');
      if (b) { const f = all().find((x) => x.name === b.dataset.n); chosen.has(f.name) ? chosen.delete(f.name) : chosen.set(f.name, f); return sync(); }
      if (e.target.closest('[data-out]')) { PULL.close(true); return window.SH && SH.ios(); }
      if (e.target.closest('.pl-go') && !go.disabled && !go.classList.contains('is-sent')) { sent(go); setTimeout(() => PULL.close(), 1250); }
    });
    go.addEventListener('pointerdown', () => press(go)); go.addEventListener('pointerleave', unpress);
    back.onclick = () => PULL.close();
    requestAnimationFrame(() => requestAnimationFrame(() => { back.classList.add('is-in'); sh.classList.add('is-in'); }));
    setTimeout(() => sh.classList.add('is-filled'), 220);
    up = { back, sh };
    PULL.el = sh;
    return sh;
  };
  PULL.isUp = () => !!up;
  // a sheet empties before it closes
  PULL.close = (now) => {
    if (!up) return;
    const { back, sh } = up; up = null; PULL.el = null;
    if (now) { back.remove(); sh.remove(); return; }
    sh.classList.remove('is-filled');
    setTimeout(() => { back.classList.remove('is-in'); sh.classList.remove('is-in'); }, 150);
    setTimeout(() => { back.remove(); sh.remove(); }, 480);
  };
})();
