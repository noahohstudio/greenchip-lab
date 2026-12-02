/* Small parts the flows share, drawn at Mason's spec (tokens.css). Strings, so a flow builds its screen once and
   the loop can put it back the same way every time. */
(function () {
  const GC = window.GC;
  GC.head = (title, back = '&lt;', act = '') =>
    `<header class="head"><span class="head__back">${back}</span><div class="head__title">${title}</div><span class="head__act">${act}</span></header>`;
  GC.row = (name, sub, amt = '', attrs = '') =>
    `<div class="row" ${attrs}><div><div class="row__name">${name}</div>${sub ? `<div class="row__sub">${sub}</div>` : ''}</div><div class="row__amt num">${amt}</div></div>`;
  GC.mh = (t, r = '', attrs = '') => `<div class="mh" ${attrs}><span>${t}</span><span class="mute num">${r}</span></div>`;
  GC.trk = (at, labels) =>
    `<div class="trk">${[1, 2, 3].map((i) => `<i class="${i < at ? 'd' : i === at ? 'c' : ''}"></i>`).join('')}</div>` +
    (labels ? `<div class="trk-l">${labels.map((l, i) => `<span class="${i + 1 === at ? 'c' : ''}">${l}</span>`).join('')}</div>` : '');
  GC.seg = (on) => `<div class="seg"><button aria-pressed="${on === 'r'}">Received</button><button aria-pressed="${on === 'g'}">Given</button></div>`;
  GC.chips = (list, on) => `<div class="chips">${list.map((c) => `<button class="chip" aria-pressed="${c === on}">${c}</button>`).join('')}</div>`;
  GC.img = (src, h, attrs = '') => `<div class="art" style="height:${h}px;background-image:url('${src}')" ${attrs}></div>`;
  GC.icons = {
    grid: '<svg viewBox="0 0 16 16"><rect x="2" y="2" width="5" height="5"/><rect x="9" y="2" width="5" height="5"/><rect x="2" y="9" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/></svg>',
    list: '<svg viewBox="0 0 16 16"><path d="M2 4h12M2 8h12M2 12h12"/></svg>',
    lock: '<svg viewBox="0 0 12 12"><rect x="2.5" y="5.5" width="7" height="5" rx="1"/><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5"/></svg>'
  };
  // The ending, on one baseline (concept 09). With a thing, the square opens into its frame (07 A).
  // { img, what, means, next, more, rows } — rows replace the button when the next step is a choice.
  GC.ending = ({ id = 'end', img = '', what, means, next = '', more = '', rows = null, top = 0 }) =>
    `<div class="end" id="${id}">`
    + (img ? `<div class="end__thing"><div class="art" style="background-image:url('${img}')"></div><i class="tok"></i></div>` : `<div style="height:${top || 200}px"></div>`)
    + `<div class="end__what rise1">${what}</div><div class="end__means rise2">${means}</div>`
    + (rows ? `<div class="end__rows rise3">${rows.map((r) => `<div class="row"><div class="row__name">${r}</div><div></div></div>`).join('')}</div>` : '')
    + `<div class="end__next rise3">${next ? `<button class="btn">${next}</button>` : ''}${more ? `<span class="end__more">${more}</span>` : ''}</div></div>`;
  // greenchip.art, opened from the app: a sheet with the browser's bar (flow.css, .web).
  GC.web = (id, body, title = 'greenchip.art') =>
    `<div class="web" id="${id}"><div class="web__top"><span>Done</span><span style="display:flex;gap:6px;align-items:center">${GC.icons.lock}${title}</span><span style="width:30px"></span></div><div class="web__body">${body}</div></div>`;
  GC.toWeb = (app, web) => { app.classList.add('sunk'); web.classList.add('is-on'); };
  GC.fromWeb = (app, web) => { app.classList.remove('sunk'); web.classList.remove('is-on'); };
  // The view toggle, top right, remembered per screen (Noah, Nov 30, on 02).
  GC.vt = (key, a, b, on) => `<span class="vt" data-vt="${key}"><button aria-pressed="${on === a}" data-v="${a}" aria-label="${a}">${GC.icons[a]}</button><button aria-pressed="${on === b}" data-v="${b}" aria-label="${b}">${GC.icons[b]}</button></span>`;
  GC.vtSet = (el, v) => { el.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v))); try { localStorage.setItem('gc-vt-' + el.dataset.vt, v); } catch (_) {} };
})();
