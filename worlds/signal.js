// The signal (see signal.css): a chip with a glyph, set on the thing that needs you. Shared by the cards and Backing.
//   SIG.make(glyph, know)  a new chip element; glyph is 'parcel', 'out' or 'note'; know makes it the quiet one.
//   SIG.ping(el, k)        k from 0 to 1 is the ping's progress; outside that range the ring is off.
//   SIG.at(t, t0)          the ping's progress at time t (ms) for a ping that starts at t0 (ms): 900 ms, eased out.
(() => {
  const G = {
    parcel: '<path d="M2.5 5.2h9v6.3h-9z M2 2.8h10v2.4H2z M7 5.2v6.3"/>',
    out: '<path d="M2.5 7h8.4 M7.9 3.8 11.1 7 7.9 10.2"/>',
    note: '<path d="M2.5 2.8h9v6.4H7l-2.6 2.2V9.2H2.5z"/>',
  };
  const svg = (g) => `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${G[g] || ''}</svg>`;
  window.SIG = {
    svg,
    make(glyph, know) { const el = document.createElement('i'); el.className = 'sig' + (know ? ' know' : ''); el.innerHTML = svg(glyph); return el; },
    ping(el, k) {
      const on = k > 0 && k < 1;
      el.style.setProperty('--on', on ? 1 : 0);
      el.style.setProperty('--pk', on ? k.toFixed(3) : 1);
    },
    at(t, t0) { if (t0 == null) return -1; const u = (t - t0) / 900; return u <= 0 || u >= 1 ? -1 : 1 - Math.pow(1 - u, 3); },
  };
})();
