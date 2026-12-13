// The upload's loading, v4, for the loading on three phones v4 (loading-phones-4.html). loading-3.js stays as it was
// for v3, loading-2.js for v2 and the upload page v5, loading.js for v1 and the upload page v4.
// Noah, Dec 13, on the desk, on the loading v3: "Looks good though, and this is the kind of one I want to push." And:
// "Could there be more padding almost? Kind of like buffer between them so that it's not as rigid but a little bit
// more, you know, fluid. Maybe even the work beneath could slide a little bit before the box is made with a cleaner
// ease in and out."
//   slot(work, { next, buffer }): while it loads, the post beneath sits a buffer further down (24 pt), so the two
//   aren't pressed together. When the bar is full, the post beneath starts moving first, a little (about 15 pt),
//   260 ms before the box; then the box drops, and the post beneath keeps ahead of it the whole way, the buffer
//   between them swelling by up to 40 pt and closing again, until both land together where the feed has them, with
//   nothing extra.
//   Both move on one cleaner curve, cubic-bezier(.45, 0, .35, 1), slow in and slow out, and both land at rest: in c
//   the outline now draws down both sides on that curve, so the box lands softly, and then closes across the foot on
//   its own (v3's single curve over the whole outline landed the box at full speed). The work fades in as before.
//   Nothing here slides but what Noah asked to: the post beneath.
// v3, as it was:
// The upload's loading, v3, for the loading on three phones v3 (loading-phones-3.html). loading-2.js stays as it was
// for the loading v2 and the upload page v5; loading.js for v1 and the upload page v4.
// Noah, Dec 13, on the desk, on the loading v2: "I honestly really like this. It's just that, it shouldn't be taking
// space until it's fully made. Like, there shouldn't be that gray area with nothing in it until the loading is done and
// then the box drops down. So if we could just animate that, that would be good."
//   While it loads, the work takes no room: only the thin bar under your name and title, the next post right under it.
//   When the bar is full, the box drops down, and the feed makes room as it goes: the work's height grows from the line
//   to its own, and what's below moves down with it. In c the outline draws down both sides as the box drops, its
//   ends at the box's foot all the way, then closes across the foot; then the work fades in. In a, b and d the frame
//   drops the same way, and the work starts coming in a third of the way down, as in v2.
//   slot(work, { keep: true }) still holds the place, as v2 did, for any page that wants it.
// v2, as it was:
// The upload's loading, v2, for the upload page v5 (upload-5.html) and the loading on three phones (loading-phones.html).
// loading.js (v1) stays as it was for the loading v1 and the upload page v4.
// From Noah's notes of Dec 13, on the desk, on the upload page v4 A: "I think we could start fading in as the gray box
// slides down, maybe a more subtler ease in/out?" And on the loading v1 C: "this one is really cool, can I see it with
// the actual phone? With different sized media too, maybe 3 phones side by side".
//   In a, b and d the work now starts coming in while the frame is still opening, a third of the way down, inside the
//   frame's edge, so nothing shows below it; and the frame opens on a gentler curve, a little longer (900 ms, 720 in
//   v1). c is as in v1.
//   slot(work, { keep: true }) keeps the work's own height while it loads, the line at its top and nothing under it,
//   so on a feed with posts below, nothing moves when the frame takes form.
// v1, as it was:
// From Noah's notes of Dec 13 on the upload page v3, on the desk:
//   "Maybe the rectangle takes form and then it fades into the actual artwork instead of having the artwork be the
//    thing that slides under."
//   "Let's try some iterations with this, just this alone. So loop this, this is something interesting that I want to
//    pursue."
// While it uploads there's no picture, only the thin green bar on its grey track, filling unevenly, no number. When
// it's full, the frame takes form from the line, and the work comes in where it is; nothing slides.
//   a  The frame, grey: the line opens downward into the work's frame, in the Upload Media box's grey; the work
//      fades in over it and the line goes with the grey.
//   b  The frame, green: the full green line opens into a green frame, and the green fades into the work.
//   c  Drawn: the green line draws on down both sides and meets itself across the foot, a 2 pt outline of the frame;
//      the work fades in inside it, and the outline goes.
//   d  Out of focus: the grey frame as in a, and the work comes in out of focus and settles sharp, as the cards and
//      the dot's places arrive (Dec 6).
// LOADING.slot(work) makes a post's work into the slot; LOADING.fill(line, {from, delay, duration}) runs the bar;
// LOADING.form(work, kind) plays the ending and resolves when the work is in.
(() => {
  const GREY = '#2C2C2C', GREEN = '#C8FF8A', TRACK = '#313131';
  const OPEN = 'cubic-bezier(.65, 0, .25, 1)', SOFT = 'cubic-bezier(.42, 0, .38, 1)'; // SOFT: the gentler curve, v2
  const S = 1 / (+new URLSearchParams(location.search).get('speed') || 1);
  const bez = (x1, y1, x2, y2) => (x) => { let t = x; for (let i = 0; i < 8; i++) { const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x; const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - cx / d)); } return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3; };
  // v4: one cleaner curve for the box and the post beneath, slow in and slow out
  const CLEAN = 'cubic-bezier(.45, 0, .35, 1)', clean = bez(.45, 0, .35, 1), FOOT = 'cubic-bezier(.3, 0, .2, 1)';
  const LEAD = 260, DROP = 1000, CLOSE = 360; // the post beneath goes first; the box's drop; the foot closing across
  const SWELL = 40; // how much further the buffer opens while they move, at most
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ms = (t) => t * S;
  // the box and the post beneath, on one clock. The box's height follows its drop; the post beneath moves with it, and
  // a buffer between them besides: the 24 pt it had while loading, which closes as they go, and a swell that opens
  // and closes again, slow at both ends, so the post beneath sets off first (about 15 pt before the box) and lands
  // with it. The buffer is the post's transform, as the box's height already moves it the rest of the way. Both are
  // sampled on one grid, so between samples they stay in step.
  const room = (s, T) => {
    const { work, next, B, H } = s, len = LEAD + T, n = 90;
    const hAt = (tb) => (tb <= 0 ? 2 : Math.max(2, H * clean(clamp(tb / T))));
    // on a short box the swell would close faster than the box grows and pull the post beneath back up; so it's as
    // large as it can be, up to SWELL, with the post beneath only ever moving down
    let A = SWELL;
    const buf = (u) => B * (1 - clean(u)) + A * Math.sin(Math.PI * u) ** 2;
    const down = () => { let y0 = -1; for (let i = 0; i <= 400; i++) { const tau = (i / 400) * len, y = hAt(tau - LEAD) + buf(i / 400); if (y < y0 - .01) return false; y0 = y; } return true; };
    while (A > 0 && !down()) A -= 2;
    const hk = [], nk = [];
    for (let i = 0; i <= n; i++) {
      const tau = (i / n) * len;
      hk.push({ offset: i / n, height: hAt(tau - LEAD) + 'px' });
      nk.push({ offset: i / n, transform: `translateY(${buf(i / n).toFixed(2)}px)` });
    }
    const a = work.animate(hk, { duration: ms(len), easing: 'linear', fill: 'forwards' });
    const b = next ? next.animate(nk, { duration: ms(len), easing: 'linear', fill: 'forwards' }) : null;
    const done = Promise.all([a.finished, b && b.finished]).then(() => {
      work.style.height = H + 'px'; a.cancel();
      if (next) { next.style.transform = ''; b.cancel(); }
    });
    return { done, lead: LEAD, a, b };
  };

  const css = document.createElement('style');
  css.textContent = `
    .ld-work { overflow: hidden; background: none !important; }
    .ld-work img { opacity: 0; position: relative; z-index: 2; } /* over the frame, under the line */
    .ld-line { position: absolute; left: 0; right: 0; top: 0; height: 2px; background: ${TRACK}; z-index: 3; }
    .ld-line i { display: block; height: 100%; width: 0; background: ${GREEN}; }
    .ld-form { position: absolute; left: 0; right: 0; top: 0; height: 100%; z-index: 1; transform-origin: 50% 0; }
    .ld-draw { position: absolute; left: 0; top: 0; z-index: 3; overflow: visible; pointer-events: none; }`;
  document.head.append(css);

  // the work becomes the slot: no picture, 2 pt tall, the track on it
  // v4: next, the post beneath, sits buffer pt further down while it loads
  const slot = (work, { keep = false, next = null, buffer = 24 } = {}) => {
    const img = work.querySelector('img');
    const H = +img.getAttribute('height');
    work.classList.add('ld-work');
    work.style.height = keep ? H + 'px' : '2px';
    work.insertAdjacentHTML('afterbegin', '<div class="ld-line"><i></i></div>');
    const B = keep || !next ? 0 : buffer;
    if (next && B) next.style.transform = `translateY(${B}px)`;
    return { work, img, H, line: work.querySelector('.ld-line'), grow: !keep, next: keep ? null : next, B };
  };

  // the progress: uneven, as an upload is
  const STEPS = [0, .06, .16, .34, .46, .8, 1];
  const AT = [0, .12, .26, .44, .6, .82, 1];
  const fill = (i, { from = 0, delay = 0, duration = 3400 } = {}) => {
    const ks = STEPS.map((v, n) => ({ offset: AT[n], width: (from + (1 - from) * v) * 100 + '%' }));
    return i.animate(ks, { duration: ms(duration), delay: ms(delay), easing: 'linear', fill: 'both' });
  };

  const fade = (el, a, b, duration, delay = 0, extra = {}) =>
    el.animate([{ opacity: a, ...(extra.from || {}) }, { opacity: b, ...(extra.to || {}) }], { duration: ms(duration), delay: ms(delay), easing: extra.easing || 'linear', fill: 'forwards' });

  // the frame opens from the line: a box the work's size, scaled from 2 pt to whole, its top on the line
  const open = (s, colour, T = 900) => {
    const f = document.createElement('div'); f.className = 'ld-form'; f.style.background = colour;
    s.work.insertBefore(f, s.line);
    if (s.grow) {
      // v4: the post beneath goes first, then the box drops on the cleaner curve, the post beneath ahead of it
      const r = room(s, T);
      return { f, done: r.done, T, lead: r.lead };
    }
    s.work.style.height = s.H + 'px';
    const a = f.animate([{ transform: `scaleY(${2 / s.H})` }, { transform: 'scaleY(1)' }], { duration: ms(T), easing: SOFT, fill: 'forwards' });
    // the work, cut at the frame's foot all the way down, so it only ever shows inside the frame
    s.img.animate([{ clipPath: `inset(0 0 ${s.H - 2}px 0)` }, { clipPath: 'inset(0 0 0px 0)' }], { duration: ms(T), easing: SOFT, fill: 'forwards' });
    return { f, done: a.finished, T };
  };

  const form = async (s, kind = 'a') => {
    const { work, img, line, H } = s, W = work.offsetWidth;
    if (kind === 'c') {
      // the line draws on down both sides and across the foot, meeting in the middle
      const half = H + W / 2;
      if (!s.grow) work.style.height = H + 'px';
      work.insertAdjacentHTML('beforeend', `<svg class="ld-draw" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" stroke="${GREEN}" stroke-width="2" aria-hidden="true">
        <path d="M1 0V${H - 1}H${W / 2}" stroke-dasharray="${half} ${half}" stroke-dashoffset="${half}"/>
        <path d="M${W - 1} 0V${H - 1}H${W / 2}" stroke-dasharray="${half} ${half}" stroke-dashoffset="${half}"/></svg>`);
      const svg = work.querySelector('.ld-draw');
      // v4: the sides draw down on the cleaner curve, the box's foot with them, and land at rest; then the foot closes
      // across. The post beneath has set off LEAD before (room).
      const lead = s.grow ? LEAD : 0, P1 = DROP / (DROP + CLOSE);
      const draws = [...svg.querySelectorAll('path')].map((p) => p.animate([
        { strokeDashoffset: half, easing: CLEAN }, { strokeDashoffset: W / 2, offset: P1, easing: FOOT }, { strokeDashoffset: 0 },
      ], { duration: ms(DROP + CLOSE), delay: ms(lead), easing: 'linear', fill: 'both' }));
      if (s.grow) room(s, DROP);
      await draws[0].finished;
      await fade(img, 0, 1, 620, 60).finished;
      await Promise.all([fade(svg, 1, 0, 380).finished, fade(line, 1, 0, 380).finished]);
      svg.remove();
    } else {
      const { f, done, T, lead = 0 } = open(s, kind === 'b' ? GREEN : GREY);
      if (kind === 'b') fade(line, 1, 0, 1, lead); // the line is the frame's own top edge now
      // the work starts coming in a third of the way down, and is in a little after the frame lands
      const at = lead + T * .33, len = T * .67 + 360;
      const comes = kind === 'd'
        ? fade(img, 0, 1, len + 200, at, { from: { filter: 'blur(14px)' }, to: { filter: 'blur(0px)' }, easing: SOFT })
        : fade(img, 0, 1, len, at, { easing: SOFT });
      await done; await comes.finished;
      await fade(line, getComputedStyle(line).opacity, 0, 300).finished;
      f.remove();
    }
    line.remove();
    work.classList.remove('ld-work'); work.style.background = 'none'; // no grey under the work once it's in
    img.getAnimations().forEach((a) => a.commitStyles && a.commitStyles()); img.getAnimations().forEach((a) => a.cancel());
    img.style.opacity = 1; img.style.filter = ''; img.style.clipPath = '';
  };

  window.LOADING = { slot, fill, form, ms };
})();
