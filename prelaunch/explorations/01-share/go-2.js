// Send, a circle, as one piece, v2: the newest Send, Where it goes v8's (pull-8.js), to the value, for every page where
// a send turns into a check. go.js (v1, Where it goes v6's) stays as it was for the versions built on it.
// Noah, Dec 13, in chat: "Can we make sure for all instances where there's like the send button and then the check
// mark, we have the updated send that morphs into the check a little bit, you know, slower, and then inverts the
// colors? I know we worked on that and built it, but it's showing for not, it's not showing for some of the screens
// such as, you know, v7 for connect. Let's just make sure those types of things are taken care of."
// From here on, a page with a send that turns into a check uses this file, so it doesn't drift again.
// What it does, as pull-8.js:
//   the press: under the finger the circle gives to .95 (110 ms);
//   the bump: let go, it comes back a touch past its size (1.03) and settles, one smooth curve, 620 ms, no spring;
//   the turn: 760 ms on cubic-bezier(.45, 0, .2, 1), the chevron's three points moving to the check's as it goes round;
//   the invert (v7): the circle off-white to the chat's grey (#454745), the mark near-black to off-white, crossing in
//   the middle half of the turn, so the chevron leaves dark on light and the check lands light on grey;
//   a light haptic where the browser allows one.
// Give the sheet 1.25 s after the tap before it closes, as Where it goes v8 does, so the turn lands first.
//   GO.html()       the button's insides
//   GO.wire(btn)    the press and its release; call once on the button
//   GO.sent(btn)    the bump, the turn and the invert; adds .is-sent to the button
//   GO.reset(btn)   back to the chevron, for a loop
// Style it with .go (the circle) and .go.is-ready (someone or something to send), as pull-7.css styles .pl-go.
(() => {
  const ARROW = [[5.25, 3.2], [8.75, 7], [5.25, 10.8]], TICK = [[2.8, 7.3], [5.5, 10], [11.2, 4.3]];
  const pts = (p) => 'M' + p.map((q) => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join(' L');
  // the turn's curve, cubic-bezier(.45, 0, .2, 1): in gently, a long landing
  const bez = (x1, y1, x2, y2) => (x) => { let t = x; for (let i = 0; i < 8; i++) { const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x; const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - cx / d)); } return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3; };
  const ease = bez(.45, 0, .2, 1);
  const mix = (a, b, t) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(',') + ')';
  const WHITE = [251, 251, 251], BLACK = [26, 26, 26], GREY = [69, 71, 69];
  const cross = (e) => { const t = Math.min(1, Math.max(0, (e - .25) / .5)); return t * t * (3 - 2 * t); };
  const pressing = new WeakMap();
  const press = (btn) => { if (btn.disabled || btn.classList.contains('is-sent') || pressing.get(btn)) return;
    pressing.set(btn, btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(.95)' }], { duration: 110, easing: 'cubic-bezier(.3, 0, .4, 1)', fill: 'forwards' })); };
  const unpress = (btn) => { const a = pressing.get(btn); if (a) { a.reverse(); pressing.delete(btn); } };
  const bump = (btn) => { const a = pressing.get(btn), from = a ? .95 : 1; if (a) { a.cancel(); pressing.delete(btn); }
    btn.animate([{ transform: `scale(${from})` }, { transform: 'scale(1.03)', offset: .38 }, { transform: 'scale(1)' }], { duration: 620, easing: 'cubic-bezier(.35, 0, .25, 1)' }); };
  window.GO = {
    html: () => `<svg class="go__ico" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${pts(ARROW)}"/></svg>`,
    wire(btn) { btn.addEventListener('pointerdown', () => press(btn)); btn.addEventListener('pointerleave', () => unpress(btn)); },
    sent(btn) {
      btn.classList.add('is-sent');
      btn.style.transition = 'none';
      if (navigator.vibrate && navigator.userActivation && navigator.userActivation.isActive) navigator.vibrate(10);
      bump(btn);
      const ico = btn.querySelector('.go__ico'), path = ico.querySelector('path'), T = 760, t0 = performance.now();
      const step = (now) => {
        if (!btn.classList.contains('is-sent')) return; // reset mid-turn
        const k = Math.min(1, (now - t0) / T), e = ease(k);
        path.setAttribute('d', pts(ARROW.map((a, i) => [a[0] + (TICK[i][0] - a[0]) * e, a[1] + (TICK[i][1] - a[1]) * e])));
        path.setAttribute('stroke-width', (1.5 + .2 * e).toFixed(2));
        ico.style.transform = `rotate(${360 * e}deg)`;
        const c = cross(e); btn.style.background = mix(WHITE, GREY, c); btn.style.color = mix(BLACK, WHITE, c);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    reset(btn) {
      btn.getAnimations().forEach((a) => a.cancel()); pressing.delete(btn);
      btn.classList.remove('is-sent'); btn.style.background = ''; btn.style.color = ''; btn.style.transition = '';
      btn.innerHTML = GO.html();
    },
  };
})();
