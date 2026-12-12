// 01 share inside greenchip: what the renditions share.
//   SH.press(el, {hold, move, up})   a hold on el (380 ms, the finger still), then the finger's moves and its lift
//   SH.send(post)                    the send sheet: the work's card, a note, the people you message
//   SH.ios()                         Share, out of greenchip: iOS's own sheet, as today, drawn as lines
//   SH.close()                       whatever sheet is up
//   SH.at(el)                        the middle of el, in the screen's points
// The people are the ones Noah talks to in the build on Dec 11 (Messages, IMG_0163; Mason, connected, IMG_0170).
// "Share", "More", "Send" and "Sent" are example words.
(function () {
  const SH = (window.SH = {});
  const scr = () => document.querySelector('.gc-screen');
  let layer = null;
  SH.layer = () => { if (!layer) { layer = document.createElement('div'); layer.className = 'sh-layer'; scr().append(layer); } return layer; };
  SH.pt = (e) => { const r = scr().getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  SH.at = (el) => { const r = el.getBoundingClientRect(), s = scr().getBoundingClientRect(); return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 }; };
  SH.wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  SH.icons = {
    plane: '<svg width="21" height="21" viewBox="0 0 21 21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M19.4 1.6 1.6 8.7l7.3 3.4 3.4 7.3Z"/><path d="m19.4 1.6-10.5 10.5"/></svg>',
    bookmark: '<svg width="17" height="21" viewBox="0 0 13.4 16.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M.8 2.3A1.5 1.5 0 0 1 2.3.8h8.8a1.5 1.5 0 0 1 1.5 1.5V16L6.7 13.1.8 16Z"/></svg>',
    more: '<svg width="22" height="6" viewBox="0 0 22 6" fill="currentColor" aria-hidden="true"><circle cx="3" cy="3" r="2"/><circle cx="11" cy="3" r="2"/><circle cx="19" cy="3" r="2"/></svg>',
    share: '<svg width="18" height="22" viewBox="0 0 14.4 17.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.2 1.2v10M3.6 4.8 7.2 1.2l3.6 3.6M.8 9.6v5.9a1.5 1.5 0 0 0 1.5 1.5h9.8a1.5 1.5 0 0 0 1.5-1.5V9.6"/></svg>',
  };

  // ── a hold: the finger still for 380 ms. Once held, the page won't scroll under it
  SH.press = (el, h) => {
    let timer = null, start = null, held = false, pid = null;
    el.style.touchAction = 'pan-y';
    el.querySelectorAll('img').forEach((i) => { i.style.webkitTouchCallout = 'none'; });
    el.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      start = SH.pt(e); held = false; pid = e.pointerId;
      timer = setTimeout(() => { held = true; try { el.setPointerCapture(pid); } catch (x) { /* */ } h.hold(start.x, start.y); }, h.ms || 380);
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pid) return;
      const p = SH.pt(e);
      if (!held) { if (start && Math.hypot(p.x - start.x, p.y - start.y) > 8) { clearTimeout(timer); start = null; pid = null; } return; }
      h.move(p.x, p.y);
    });
    const end = (e) => {
      if (e.pointerId !== pid) return;
      clearTimeout(timer);
      if (held) { const p = SH.pt(e); h.up(p.x, p.y, e.type === 'pointercancel'); }
      held = false; start = null; pid = null;
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('touchmove', (e) => { if (held) e.preventDefault(); }, { passive: false });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('click', (e) => { if (el.dataset.justHeld) { e.preventDefault(); e.stopPropagation(); } }, true);
  };

  // ── the sheets. Share: your connections as faces, as Pinterest and Instagram send; choose one or more, a note if
  // you like, then Send, the sheet's one green
  let up = null;
  const PEOPLE = () => [GC.people.kyle, GC.people.sw, GC.people.mason];
  SH.send = (post) => {
    SH.close(true);
    const L = SH.layer();
    const back = document.createElement('div'); back.className = 'sh-back';
    const sheet = document.createElement('div'); sheet.className = 'sh-sheet';
    sheet.innerHTML = `<div class="sh-sheet__in"><div class="sh-grab"></div>
      <div class="sh-head"><img src="${post.work}" alt=""><div><b>${post.title}</b><span>${post.who}</span></div></div>
      <div class="sh-faces">${PEOPLE().map((f, i) => `<button class="sh-pick" data-pick="${i}"><span class="sh-pick__face">${GC.face(f, 56)}<i>${CHECK}</i></span><span class="sh-pick__name">${f.name.replace(' ', '<br>')}</span></button>`).join('')}
        <button class="sh-pick" data-out><span class="sh-pick__face sh-pick__more">${SH.icons.more}</span><span class="sh-pick__name">More</span></button></div>
      <div class="sh-foot"><label class="gc-search sh-note"><input placeholder="Enter Message" autocomplete="off"></label><button class="sh-go" disabled>Send</button></div></div>`;
    L.append(back, sheet);
    back.onclick = () => SH.close();
    const go = sheet.querySelector('.sh-go');
    sheet.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pick]');
      if (b) { b.classList.toggle('is-on'); go.disabled = !sheet.querySelector('.sh-pick.is-on'); sheet.classList.toggle('is-picked', !go.disabled); return; }
      if (e.target.closest('[data-out]')) { SH.ios(); return; }
      if (e.target.closest('.sh-go') && !go.disabled) { go.textContent = 'Sent'; go.classList.add('is-sent'); setTimeout(() => SH.close(), 650); }
    });
    requestAnimationFrame(() => requestAnimationFrame(() => { back.classList.add('is-in'); sheet.classList.add('is-in'); }));
    setTimeout(() => sheet.classList.add('is-full'), 200);
    up = { back, sheet };
    return sheet;
  };
  const CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><path d="m2.6 6.2 2.3 2.3 4.6-4.6"/></svg>';
  SH.ios = () => {
    SH.close(true);
    const L = SH.layer();
    const back = document.createElement('div'); back.className = 'sh-back';
    const sheet = document.createElement('div'); sheet.className = 'sh-ios';
    sheet.innerHTML = '<i style="width:120px;height:14px"></i><div class="sh-ios__apps"><i></i><i></i><i></i><i></i><i></i></div><i style="height:46px;margin-bottom:10px"></i><i style="height:46px;margin-bottom:10px"></i><i style="height:46px"></i>';
    L.append(back, sheet);
    back.onclick = () => SH.close();
    requestAnimationFrame(() => requestAnimationFrame(() => { back.classList.add('is-in'); sheet.classList.add('is-in'); }));
    up = { back, sheet };
  };
  SH.isUp = () => !!up;
  // a sheet empties before it closes
  SH.close = (now) => {
    if (!up) return;
    const { back, sheet } = up; up = null;
    if (now) { back.remove(); sheet.remove(); return; }
    sheet.classList.remove('is-full');
    setTimeout(() => { back.classList.remove('is-in'); sheet.classList.remove('is-in'); }, sheet.classList.contains('sh-sheet') ? 150 : 0);
    setTimeout(() => { back.remove(); sheet.remove(); }, 480);
  };
})();
