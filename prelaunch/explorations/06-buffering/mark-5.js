// The mark's shapes, v5, the final: the icon alone v5 (morph-5.html), Pull to refresh v4 (pull-4.html) and the load
// screen (load.html) draw from it. mark.js stays as it was for the icon alone v4 and Pull to refresh v3.
// Noah, Dec 13, on the desk, on the icon alone v4: "Almost there. Instead of having the circle be the center of the
// icon, when we transform into the icon itself from the circle, let's have no bounce on the circle and instead have
// the circle kind of become where the head of the icon is, where the dot is. And then, you know, it grows this
// extension almost. That's the morph we're taking right now. And then as that morphs, we have that circle within the
// hole within the icon kind of appear and then pulsate. Right now the pulsating is a little bit strong, which is fine.
// I just think it could be a little bit, you know, slightly slower. But yeah, looks really good. Let's have very little
// bounce with the circle. So like it can be there, but it should be part of the, you know, the curve of the square
// turning into the circle, not a separate action, because when it's a separate action, it feels a little bit sudden.
// So if we can integrate that into the actual transformation, that would be good just to keep it fluid throughout."
//   The square sits where the head will be, round the eye. Its corners round into the circle, the same size, and the
//   little give is in that same move: it swells a touch as it rounds and settles as it becomes the circle. No bounce
//   of its own.
//   The circle is the head. The rest grows out of it to the right as a round front, a circle round the eye widening
//   to the tail, meeting the mark's outer shape (its convex hull) softly: every point moves along its own line from
//   the eye, so nothing can cross. Then the dip under the mark pinches in along lines from the mark's centre, and the
//   slit in the tail is cut in last. As
//   the whole grows, it eases left, so the mark ends centred where the square was.
//   As the morph ends the eye appears, and goes straight on into its pulse: 16% either way, as in v4, but slower,
//   once every 1.3 s (0.9 s in v4), for as long as the loading lasts.
// Every shape comes back in the frame's units, centred: the square and the circle on 0 0, the mark on 0 0 at the end.
// The file's units, 534 x 400 for the mark; the square is 310 across.
//   MARK.load(url)     reads the outline from logo/logomark.svg; resolves when it's ready
//   MARK.sq(u)         the square (0) rounding to the circle (1), with its give: { pts, eye }
//   MARK.grow(k)       the circle (0) becoming the mark (1), the eye appearing at the end: { pts, eye }
//   MARK.rest(r)       the mark, its eye at radius r: { pts, eye }
//   MARK.back(k)       the mark (0), its eye shut, back into the circle and on to the square (1): { pts, eye }
//   MARK.pulse(t)      the eye's radius t ms into the loading
//   MARK.d(pts)        a path for the outline
(() => {
  const N = 240, CX = 277.49, CY = 187.25, H = 155;
  const E = [121.05 - CX, 276.17 - CY], ER = 61.4; // the eye, from the mark's centre of mass
  const P1 = .72, P2 = [.6, 1], CUT = [.74, 1], KE = .7, BK = .56, GIVE = .035;
  const PULSE = { a: .16, ms: 1300 };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const inout = (t) => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const lerp = (a, b, k) => a + (b - a) * k;
  const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; };
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const ang = (p, c = [0, 0]) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  let IT = [], M = 0, JA = 0, JB = 0, SL = [], SG = 1, HULL = [], RHO = 0, ready = null;
  const SOFT = 60; // how softly the front meets the edge

  // from c, along the angle th, to the edge of a square with rounded corners, of half-side H; rho the corners' radius
  const rsq = (th, rho) => {
    const c = Math.abs(Math.cos(th)), s = Math.abs(Math.sin(th)), t1 = H / Math.max(c, s), k = H - rho;
    if (t1 * c <= k || t1 * s <= k) return t1;
    const dc = (c + s) * k; return dc + Math.sqrt(Math.max(0, dc * dc - 2 * k * k + rho * rho));
  };
  // the convex hull of the outline, and how far its edge is from the mark's centre along the angle th
  const hull = (pts) => {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), lo = [], up = [];
    const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    for (const q of p) { while (lo.length > 1 && turn(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (up.length > 1 && turn(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };
  const hullR = (th) => {
    const d = [Math.cos(th), Math.sin(th)]; let best = Infinity;
    for (let i = 0; i < HULL.length; i++) {
      const a = HULL[i], b = HULL[(i + 1) % HULL.length], e = [b[0] - a[0], b[1] - a[1]], den = cross(d, e);
      if (Math.abs(den) < 1e-9) continue;
      const t = cross(a, e) / den, u = cross(a, d) / den;
      if (t > 0 && u >= -1e-9 && u <= 1 + 1e-9) best = Math.min(best, t);
    }
    return best;
  };

  const load = (url) => ready || (ready = fetch(url).then((r) => r.text()).then((t) => {
    const d = /\sd="([^"]+)"/.exec(t)[1], outer = d.slice(0, d.indexOf('Z') + 1);
    const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.style.cssText = 'position:absolute;width:0;height:0'; p.setAttribute('d', outer); s.append(p); document.body.append(s);
    const L = p.getTotalLength(), P = [];
    for (let i = 0; i < N; i++) { const q = p.getPointAtLength((i / N) * L); P.push([q.x - CX, q.y - CY]); }
    s.remove();
    HULL = hull(P);
    // the slit in the tail, from where the dip meets it (ia), round its end, to where the curl leaves it (ib)
    const near = (x, y) => P.reduce((b, q, i) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(P[b][0] - x, P[b][1] - y) ? i : b), 0);
    const ia = near(283.7 - CX, 277 - CY), ib = near(316.3 - CX, 337.3 - CY), tip = near(373 - CX, 299 - CY);
    const A = P[ia], B = P[ib], ab = [B[0] - A[0], B[1] - A[1]], AB = Math.hypot(ab[0], ab[1]), ex = [ab[0] / AB, ab[1] / AB];
    SG = ((P[tip][0] - A[0]) * -ex[1] + (P[tip][1] - A[1]) * ex[0]) > 0 ? 1 : -1;
    const ey = [-ex[1] * SG, ex[0] * SG];
    let run = 0; const lens = [0];
    for (let i = ia; i < ib; i++) { run += Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); lens.push(run); }
    const body = (i) => i <= ia || i >= ib;
    // a point: where it ends on the mark (at), its angle and distance from the mark's centre (th, r), where it is on
    // the hull at that angle (hp), and its angle from the eye there (ph), which is where it sits on the square
    const item = (th, at) => { const hr = hullR(th), hp = [hr * Math.cos(th), hr * Math.sin(th)]; return { th, r: Math.hypot(at[0], at[1]), at, hr, hp, ph: ang(hp, E) }; };
    // the square's corners, seen from the eye, go in as points of their own, so the square is sharp
    const CORN = [Math.PI / 4, 3 * Math.PI / 4, -Math.PI / 4, -3 * Math.PI / 4];
    IT = [];
    for (let i = 0; i < N; i++) {
      const q = P[i];
      if (!body(i)) {
        const w = [q[0] - A[0], q[1] - A[1]];
        IT.push({ s: 1, u: (w[0] * ex[0] + w[1] * ex[1]) / AB, v: (w[0] * ey[0] + w[1] * ey[1]) / AB, u0: lens[i - ia] / run, at: q });
        continue;
      }
      const it = item(ang(q), q); IT.push(it);
      if (i === ia) JA = IT.length - 1; if (i === ib) JB = IT.length - 1;
      const n = (i + 1) % N; if (!body(n)) continue;
      const nx = item(ang(P[n]), P[n]), dph = wrap(nx.ph - it.ph);
      for (const c of CORN) {
        const f = wrap(c - it.ph);
        if (!((dph < 0 && f < 0 && f > dph) || (dph > 0 && f > 0 && f < dph))) continue;
        // find the angle from the centre whose hull point is seen from the eye at the corner's angle
        let a = it.th, b = it.th + wrap(nx.th - it.th);
        for (let k = 0; k < 40; k++) { const m = (a + b) / 2, hr = hullR(m), g = wrap(ang([hr * Math.cos(m), hr * Math.sin(m)], E) - c); if ((g < 0) === (dph < 0)) b = m; else a = m; }
        const th = (a + b) / 2, e = [P[n][0] - q[0], P[n][1] - q[1]], dir = [Math.cos(th), Math.sin(th)], r = cross(q, e) / cross(dir, e);
        const ci = item(th, [r * dir[0], r * dir[1]]); ci.ph = c; IT.push(ci);
      }
    }
    M = IT.length; SL = IT.map((it, j) => (it.s ? j : -1)).filter((j) => j >= 0);
    // each point's hull place, as far from the eye; the furthest is how far the front has to go
    IT.forEach((it) => { if (!it.s) it.rho = Math.hypot(it.hp[0] - E[0], it.hp[1] - E[1]); });
    RHO = Math.max(...IT.filter((it) => !it.s).map((it) => it.rho));
  }));

  // the outline: each point where pos(it) puts it; the slit cut to depth c (0 shut) in the frame of its two ends; then
  // the whole moved by off
  const shape = (pos, c, off) => {
    const out = new Array(M);
    for (let j = 0; j < M; j++) { const it = IT[j]; if (!it.s) out[j] = pos(it); }
    const A = out[JA], B = out[JB], ab = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(ab[0], ab[1]) || 1e-6;
    const ex = [ab[0] / L, ab[1] / L], ey = [-ex[1] * SG, ex[0] * SG];
    for (const j of SL) { const it = IT[j], u = lerp(it.u0, it.u, c), v = it.v * c; out[j] = [A[0] + L * (u * ex[0] + v * ey[0]), A[1] + L * (u * ex[1] + v * ey[1])]; }
    return out.map(([x, y]) => [x + off[0], y + off[1]]);
  };
  const fromEye = (ph, r) => [E[0] + r * Math.cos(ph), E[1] + r * Math.sin(ph)];
  const shut = (off) => ({ x: E[0] + off[0], y: E[1] + off[1], r: 0 });
  const HEAD = [-E[0], -E[1]]; // the square and the circle sit on the head, in the middle of the frame

  // the square, its corners rounding (u 0 to 1); its give, a touch wider as it rounds, settled as it's the circle
  const sq = (u) => {
    u = clamp(u); const g = GIVE * Math.sin(Math.PI * u) ** 2;
    return { pts: shape((it) => { const p = fromEye(it.ph, rsq(it.ph, H * inout(u))); return [E[0] + (p[0] - E[0]) * (1 + g), E[1] + (p[1] - E[1]) * (1 - g)]; }, 0, HEAD), eye: shut(HEAD) };
  };
  // the circle on the head, growing out to the mark
  const grow = (k) => {
    k = clamp(k);
    const u = k / P1, e2 = inout((k - P2[0]) / (P2[1] - P2[0])), m = inout(u), off = [-E[0] * (1 - m), -E[1] * (1 - m)];
    // the front: a circle round the eye, widening from the head's own to the tail's, and each point goes out to it
    // until it meets the mark's outer shape, softly (a smooth minimum), so the front is round and meets the edge
    // without a corner; what's nearer the eye than the head's circle draws in gently
    const R = H + (RHO + SOFT - H) * inout(u), w = inout(u / .3);
    const pos = (it) => {
      const rho = it.rho;
      let r, done;
      if (rho <= H) { const e = inout(u / .8); r = lerp(H, rho, e); done = e >= 1; }
      else { const h = Math.max(SOFT - Math.abs(rho - R), 0) / SOFT, sm = Math.min(rho, R) - SOFT * h * h / 4; r = H + (sm - H) * w; done = w >= 1 && R >= rho + SOFT; }
      if (!done || e2 <= 0) return fromEye(it.ph, r);
      const rr = lerp(it.hr, it.r, e2); return [rr * Math.cos(it.th), rr * Math.sin(it.th)];
    };
    return { pts: shape(pos, inout((k - CUT[0]) / (CUT[1] - CUT[0])), off), eye: { x: E[0] + off[0], y: E[1] + off[1], r: ER * inout((k - KE) / (1 - KE)) } };
  };
  const REST = () => grow(1).pts;
  const rest = (r = ER) => ({ pts: REST(), eye: { x: E[0], y: E[1], r } });
  const back = (k) => {
    k = clamp(k);
    if (k < BK) { const g = grow(1 - k / BK); return { pts: g.pts, eye: { ...g.eye, r: 0 } }; }
    return sq(1 - (k - BK) / (1 - BK));
  };
  const pulse = (t) => ER * (1 + PULSE.a * Math.sin((2 * Math.PI * t) / PULSE.ms));
  const d = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';

  window.MARK = { load, sq, grow, rest, back, pulse, d, ER, H, PULSE, inout, clamp };
})();
