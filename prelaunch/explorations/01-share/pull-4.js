// 01, Share, where it goes, v4: the pullover, from v3 B, search first, chosen by Noah on Dec 11, on the desk: "search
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
// you message most. Everyone after them is an example, and so are "Search connections", "Sent" and "More".
(function () {
  const PULL = (window.PULL = {});
  const scr = () => document.querySelector('.gc-screen');
  const P = () => GC.people;
  const TOP = () => [P().kyle, P().sw, P().mason];
  const ini = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const REST = ['Ada Lin', 'Felix Okafor', 'Ines Duarte', 'Jonah Reyes', 'Lena Park', 'Mira Sol', 'Omar Haddad', 'Priya Nair', 'Ruth Achebe', 'Sam Ito', 'Theo Brandt', 'Wen Zhao'].map((name) => ({ name, initials: ini(name) }));
  const CHECK = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square"><path d="m2.8 7.3 2.7 2.7 5.7-5.7"/></svg>';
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
        <div class="pl-send"><label class="gc-search pl-note"><input placeholder="Enter Message" autocomplete="off"></label><button class="pl-go" disabled>Send</button></div></div>`;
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
      if (e.target.closest('.pl-go') && !go.disabled) { go.textContent = 'Sent'; setTimeout(() => PULL.close(), 650); }
    });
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
