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
  const ms = (t) => t * S;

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
  const slot = (work, { keep = false } = {}) => {
    const img = work.querySelector('img');
    const H = +img.getAttribute('height');
    work.classList.add('ld-work');
    work.style.height = keep ? H + 'px' : '2px';
    work.insertAdjacentHTML('afterbegin', '<div class="ld-line"><i></i></div>');
    return { work, img, H, line: work.querySelector('.ld-line') };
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
    s.work.insertBefore(f, s.line); s.work.style.height = s.H + 'px';
    const a = f.animate([{ transform: `scaleY(${2 / s.H})` }, { transform: 'scaleY(1)' }], { duration: ms(T), easing: SOFT, fill: 'forwards' });
    // the work, cut at the frame's foot all the way down, so it only ever shows inside the frame
    s.img.animate([{ clipPath: `inset(0 0 ${s.H - 2}px 0)` }, { clipPath: 'inset(0 0 0px 0)' }], { duration: ms(T), easing: SOFT, fill: 'forwards' });
    return { f, done: a.finished, T };
  };

  const form = async (s, kind = 'a') => {
    const { work, img, line, H } = s, W = work.offsetWidth;
    if (kind === 'c') {
      // the line draws on down both sides and across the foot, meeting in the middle
      work.style.height = H + 'px';
      const half = H + W / 2;
      work.insertAdjacentHTML('beforeend', `<svg class="ld-draw" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" stroke="${GREEN}" stroke-width="2" aria-hidden="true">
        <path d="M1 0V${H - 1}H${W / 2}" stroke-dasharray="${half} ${half}" stroke-dashoffset="${half}"/>
        <path d="M${W - 1} 0V${H - 1}H${W / 2}" stroke-dasharray="${half} ${half}" stroke-dashoffset="${half}"/></svg>`);
      const svg = work.querySelector('.ld-draw');
      const draws = [...svg.querySelectorAll('path')].map((p) => p.animate([{ strokeDashoffset: half }, { strokeDashoffset: 0 }], { duration: ms(900), easing: OPEN, fill: 'forwards' }));
      await draws[0].finished;
      await fade(img, 0, 1, 620, 60).finished;
      await Promise.all([fade(svg, 1, 0, 380).finished, fade(line, 1, 0, 380).finished]);
      svg.remove();
    } else {
      const { f, done, T } = open(s, kind === 'b' ? GREEN : GREY);
      if (kind === 'b') fade(line, 1, 0, 1, 0); // the line is the frame's own top edge now
      // the work starts coming in a third of the way down, and is in a little after the frame lands
      const at = T * .33, len = T * .67 + 360;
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
