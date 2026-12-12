// greenchip, the TestFlight build as it is on Dec 11: the parts every screen shares, drawn the same way each time.
// Pages mark where a part goes and this fills it:
//   <div data-gc="status" data-time="5:48"></div>     the status bar, the clock alone
//   <nav data-gc="nav" data-on="home" data-dot="messages"></nav>   the floating bar; which place you're in, and the
//                                                       green dot on Activity when there's something new
//   <i data-gc-icon="bookmark"></i>                     an icon, at the size it is in the build
// GC.focusFeed(scroller) dims every post but the one in the middle of the screen, as the feed does.
// ?shot=IMG_0166 lays that screenshot over the page to check it; press o (or tap the top right corner) to go from
// half, to difference, to off.
(function () {
  const GC = (window.GC = window.GC || {});
  const KIT = new URL('.', document.currentScript.src).href; // prelaunch/kit/
  GC.kit = KIT;

  // ── icons, drawn to the build's sizes (pt), stroked in currentColor
  const S = (w, h, body, sw) => `<svg class="gc-ico" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${sw || 1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  GC.icons = {
    // the bar
    home: () => S(22, 22.4, '<path d="M1.6 9.6 11 1.4l9.4 8.2v9.6a1.8 1.8 0 0 1-1.8 1.8H3.4a1.8 1.8 0 0 1-1.8-1.8Z"/>', 1.6),
    search: () => S(22, 22, '<circle cx="9.2" cy="9.2" r="7.6"/><path d="m14.8 14.8 6.4 6.4"/>', 1.6),
    plus: () => S(22, 22, '<path d="M11 .6v20.8M.6 11h20.8"/>', 1.3),
    activity: () => S(20.6, 20.6, '<rect x=".8" y=".8" width="12.2" height="12.2" rx="2.4"/><rect x="7.6" y="7.6" width="12.2" height="12.2" rx="2.4"/>', 1.6),
    // a post
    bookmark: () => S(13.4, 16.8, '<path d="M.8 2.3A1.5 1.5 0 0 1 2.3.8h8.8a1.5 1.5 0 0 1 1.5 1.5V16L6.7 13.1.8 16Z"/>', 1.6),
    saved: () => `<svg class="gc-ico" width="13.4" height="16.8" viewBox="0 0 13.4 16.8" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M.8 2.3A1.5 1.5 0 0 1 2.3.8h8.8a1.5 1.5 0 0 1 1.5 1.5V16L6.7 13.1.8 16Z"/><path fill="none" stroke="#1A1A1A" stroke-width="1.7" stroke-linecap="square" d="m3.6 6.2 2.3 2.3 4.2-4.2"/></svg>`,
    share: () => S(14.4, 17.8, '<path d="M7.2 1.2v10M3.6 4.8 7.2 1.2l3.6 3.6M.8 9.6v5.9a1.5 1.5 0 0 0 1.5 1.5h9.8a1.5 1.5 0 0 0 1.5-1.5V9.6"/>', 1.6),
    // a screen's head, the chat's field
    back: () => S(6.8, 11.8, '<path d="M6 1 1 5.9 6 10.8"/>', 1.6),
    photo: () => S(16.8, 17, '<rect x=".8" y=".8" width="15.2" height="15.4" rx="1"/><circle cx="5.3" cy="5.4" r="1.4"/><path d="m1.3 15.8 9.5-9.4 5.2 5.2"/>', 1.6),
    send: () => S(5.2, 9.4, '<path d="m.9.9 3.5 3.8-3.5 3.8"/>', 1.5),
    find: () => S(12.4, 12.6, '<circle cx="5.4" cy="5.4" r="4.6"/><path d="m8.8 8.9 3 3"/>', 1.4),
  };
  GC.icon = (name) => (GC.icons[name] ? GC.icons[name]() : '');

  // ── the status bar: the clock alone
  GC.status = (el) => { el.className = 'gc-status'; el.innerHTML = `<span class="gc-clock">${el.dataset.time || '5:48'}</span>`; };

  // ── the floating bar. Where each place goes, for the pages built so far
  GC.places = { home: 'feed.html', search: null, add: null, activity: 'messages.html', me: null };
  GC.me = KIT + 'img/face-no.svg';
  GC.nav = (el) => {
    const on = el.dataset.on || '', dot = el.dataset.dot || '', base = el.dataset.base || '';
    const slot = (k, inner) => {
      const href = GC.places[k] ? base + GC.places[k] : null, cls = k === on ? ' class="on"' : '';
      const d = k === dot ? '<i class="gc-nav__dot"></i>' : '';
      return href ? `<a href="${href}"${cls} aria-label="${k}">${inner}${d}</a>` : `<span${cls} aria-label="${k}">${inner}${d}</span>`;
    };
    el.className = 'gc-nav';
    el.innerHTML = slot('home', GC.icon('home')) + slot('search', GC.icon('search')) + slot('add', GC.icon('plus'))
      + slot('activity', GC.icon('activity')) + slot('me', `<img class="gc-nav__me" src="${GC.me}" alt="">`);
  };

  // ── a face: a photo, or initials on the build's dark green-grey
  GC.face = (f, size) => (f.img
    ? `<img class="gc-face gc-face--${size}" src="${f.img}" alt="${f.name || ''}">`
    : `<span class="gc-face gc-face--${size}${f.blank ? ' gc-face--blank' : ''}" title="${f.name || ''}">${f.initials ? `<span class="gc-face__in">${f.initials}</span>` : ''}</span>`);

  // a line the build cuts short ends in three tight dots
  GC.cut = (line) => line.replace(/…$/, '<span class="gc-cut">...</span>');

  // ── a post. p: {who, face, href, title, time, work, w, h, of, caption: [line, line], faces: [face], saved}
  // The caption is the app's own two lines, cut where the app cuts them.
  GC.post = (p) => `<article class="gc-post" data-id="${p.id || ''}">
    <header class="gc-post__head">${p.href ? `<a href="${p.href}">${GC.face(p.face, 38)}</a>` : GC.face(p.face, 38)}
      <div class="gc-post__who">${p.href ? `<a class="gc-post__name" href="${p.href}">${p.who}</a>` : `<span class="gc-post__name">${p.who}</span>`}<span class="gc-post__title">${p.title}<span class="gc-post__time">${p.time}</span></span></div></header>
    <div class="gc-post__work"><img src="${p.work}" width="362" height="${Math.round(362 * p.h / p.w * 100) / 100}" alt="${p.title}" draggable="false"></div>
    <div class="gc-post__bar"><i style="width:${100 / (p.of || 1)}%"></i></div>
    <p class="gc-post__caption">${p.caption.map(GC.cut).join('<br>')}</p>
    <div class="gc-post__actions"><button class="gc-post__save" aria-pressed="${p.saved ? 'true' : 'false'}" aria-label="Save">${GC.icon(p.saved ? 'saved' : 'bookmark')}</button><button class="gc-post__share" aria-label="Share">${GC.icon('share')}</button>
      <div class="gc-faces">${(p.faces || []).map((f) => GC.face(f, 28)).join('')}</div></div>
  </article>`;

  // Save, as the build does it: the bookmark fills, with a check, at once
  GC.setSaved = (btn, on) => { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); btn.innerHTML = GC.icon(on ? 'saved' : 'bookmark'); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.gc-post__save');
    if (b && !b.dataset.own) GC.setSaved(b, b.getAttribute('aria-pressed') !== 'true');
  });

  // ── the feed as it is, into a screen: the status bar, the posts from y 117, the bar. Returns the scroller.
  GC.feed = (screen, posts, o = {}) => {
    screen.insertAdjacentHTML('afterbegin', `<div data-gc="status" data-time="${o.time || '5:48'}"></div>`
      + `<div class="gc-scroll" id="feed"><div style="height:${o.top || 117}px"></div>${posts.map(GC.post).join('')}<div style="height:320px"></div></div>`
      + `<nav data-gc="nav" data-on="home" data-base="${o.base || ''}"></nav>`);
    GC.status(screen.querySelector('[data-gc="status"]')); GC.nav(screen.querySelector('[data-gc="nav"]'));
    const sc = screen.querySelector('#feed');
    GC.focusFeed(sc);
    return sc;
  };

  // ── the feed dims every post but the one nearest the middle of the screen (IMG_0166, IMG_0168: 35%)
  GC.focusFeed = (scroller, posts) => {
    const mid = () => scroller.getBoundingClientRect().top + 437;
    const pick = () => {
      const list = posts || scroller.querySelectorAll('.gc-post');
      let best = null, d = Infinity;
      list.forEach((p) => { const r = p.getBoundingClientRect(), c = (r.top + r.bottom) / 2; if (Math.abs(c - mid()) < d) { d = Math.abs(c - mid()); best = p; } });
      list.forEach((p) => p.classList.toggle('is-dim', p !== best));
    };
    scroller.addEventListener('scroll', pick, { passive: true });
    pick();
    return pick;
  };

  // ── checking against a screenshot
  function shot() {
    const name = new URLSearchParams(location.search).get('shot');
    const screen = document.querySelector('.gc-screen');
    if (!name || !screen) return;
    const o = document.createElement('div');
    o.className = 'gc-shot';
    o.style.backgroundImage = `url(${KIT}../screens/${name}.PNG)`;
    screen.append(o);
    const modes = ['half', 'diff', 'off'];
    const step = () => { o.dataset.mode = modes[(modes.indexOf(o.dataset.mode || 'half') + 1) % 3]; };
    addEventListener('keydown', (e) => { if (e.key === 'o') step(); });
    const hit = document.createElement('button');
    hit.style.cssText = 'position:absolute;right:0;top:0;width:44px;height:44px;z-index:100';
    hit.setAttribute('aria-label', 'Screenshot over the page');
    hit.onclick = step; screen.append(hit);
  }

  function fill() {
    document.querySelectorAll('[data-gc="status"]').forEach(GC.status);
    document.querySelectorAll('[data-gc="nav"]').forEach(GC.nav);
    document.querySelectorAll('[data-gc-icon]').forEach((i) => { i.outerHTML = GC.icon(i.dataset.gcIcon); });
    shot();
  }
  // screen.js goes at the foot of the page, so what it fills is already there
  if (document.querySelector('.gc-screen')) fill(); else document.addEventListener('DOMContentLoaded', fill);
})();
