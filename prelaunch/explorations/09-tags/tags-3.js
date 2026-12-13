// 09, Tags, v3: tags-2.js with Series among the presets. Noah, Dec 12, in chat: "we could add "series" to tags."
// `[?]` Whether a Series tag names its series (say, Series: Plaster): here it's the word alone.
// v2: tags.js (v1, which the upload page v1 uses) with a More pill for an artist who uses many tags.
// Noah, Dec 12, on the desk, on Tags v1: "for the edge case that there are multiple tag filters, more than say 4, lets
// have a "more" pill for more filters. Maybe this is a simple overlay?"
// The rest as v1. Noah, Dec 12, on the upload page: "We want presets for "Wip" "Research" "Talk" etc tags that apply to
// material an artist may upload - this narrows down what a supporter may want to see on an artists page, and allows
// users to know what might need feedback on."
// Wip, Research, Talk and Series are Noah's; every other tag is an example (Study, Sketch and Finished from v1; Process,
// Show, Print and Archive from v2), and so is which tags ask for feedback.
//   TAGS.picker(el, chosen, onChange)   every preset (or `only`) as a pill; tap to put one on or take it off
//   TAGS.show(tags, style)              markup for a work: 'a' pills under the caption, 'b' on the work, 'c' words
//   TAGS.filter(el, tags, onPick, { words, host, max })
//                                       All and the tags an artist uses; past `max` (4), or what fits, More takes the
//                                       rest and opens every tag on a sheet in `host`. Returns { pick, el, more, sheet }
//   TAGS.feedback(tags)                  whether these tags ask for feedback
(() => {
  const T = (window.TAGS = {});
  T.presets = [
    { k: 'wip', label: 'Wip', fb: true },
    { k: 'research', label: 'Research' },
    { k: 'talk', label: 'Talk', fb: true },
    { k: 'series', label: 'Series' },      // Noah, Dec 12, v3
    { k: 'study', label: 'Study' },        // example
    { k: 'sketch', label: 'Sketch' },      // example
    { k: 'finished', label: 'Finished' },  // example
    { k: 'process', label: 'Process' },    // example, v2
    { k: 'show', label: 'Show' },          // example, v2
    { k: 'print', label: 'Print' },        // example, v2
    { k: 'archive', label: 'Archive' },    // example, v2
  ];
  const by = (k) => T.presets.find((p) => p.k === k);
  T.label = (k) => by(k).label;
  T.feedback = (tags) => tags.some((k) => by(k) && by(k).fb);
  const pill = (k, on) => `<button type="button" class="tg${on ? ' is-on' : ''}" data-tag="${k}" aria-pressed="${!!on}">${k ? by(k).label : 'All'}</button>`;
  const press = (b, on) => { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); };
  const listen = (el, fn) => { if (el._tg) el.removeEventListener('click', el._tg); el._tg = fn; el.addEventListener('click', fn); };
  const tick = () => navigator.vibrate && navigator.userActivation && navigator.userActivation.isActive && navigator.vibrate(6);

  T.picker = (el, chosen = [], onChange, only) => {
    el.classList.add('tg-pick');
    el.innerHTML = (only || T.presets.map((p) => p.k)).map((k) => pill(k, chosen.includes(k))).join('');
    const value = () => [...el.querySelectorAll('.tg.is-on')].map((b) => b.dataset.tag);
    listen(el, (e) => {
      const b = e.target.closest('.tg'); if (!b) return;
      press(b, !b.classList.contains('is-on')); tick();
      if (onChange) onChange(value());
    });
    return { value, el: (k) => el.querySelector(`[data-tag="${k}"]`) };
  };

  T.show = (tags, style = 'a') => {
    if (!tags || !tags.length) return '';
    if (style === 'c') return tags.map((k) => `<span class="tg-on-c" data-tag="${k}">${by(k).label}</span>`).join('');
    return `<div class="tg-on-${style}">${tags.map((k) => `<span data-tag="${k}">${by(k).label}</span>`).join('')}</div>`;
  };

  // ── a sheet from the foot of `host`: it fills once it's up and empties before it goes
  T.sheet = (host, title, fill) => {
    const back = document.createElement('div'); back.className = 'tg-back';
    const sh = document.createElement('div'); sh.className = 'tg-sheet';
    sh.innerHTML = `<div class="grab"></div><div class="inner"><h2>${title}</h2><div class="body"></div></div>`;
    host.append(back, sh);
    fill(sh.querySelector('.body'));
    let open = true;
    const filled = () => { if (open) sh.classList.add('is-filled'); };
    sh.addEventListener('transitionend', (e) => { if (e.target === sh && e.propertyName === 'opacity' && sh.classList.contains('is-in')) filled(); });
    setTimeout(filled, 700);
    requestAnimationFrame(() => requestAnimationFrame(() => { back.classList.add('is-in'); sh.classList.add('is-in'); }));
    const close = (now) => {
      if (!open) return; open = false;
      if (now) { back.remove(); sh.remove(); return; }
      sh.classList.remove('is-filled');
      setTimeout(() => { back.classList.remove('is-in'); sh.classList.remove('is-in'); }, 170);
      setTimeout(() => { back.remove(); sh.remove(); }, 520);
    };
    back.onclick = () => close();
    return { sh, close, isOpen: () => open };
  };

  const CHEV = '<svg width="9" height="6" viewBox="0 0 9 6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1 1 3.5 3.5L8 1"/></svg>';

  T.filter = (el, tags, onPick, opts = {}) => {
    const { words = false, host = document.body, max = 4 } = typeof opts === 'boolean' ? { words: opts } : opts;
    el.className = 'tg-filter' + (words ? ' tg-filter--words' : '');
    el.innerHTML = pill('', true) + tags.map((k) => pill(k, false)).join('') +
      `<button type="button" class="tg tg-more" data-more="1" aria-haspopup="dialog"><span>More</span>${CHEV}</button>`;
    const more = el.querySelector('.tg-more'), label = more.querySelector('span');
    let current = null, inRow = tags.slice(), sheet = null;
    const row = (k) => el.querySelector(`.tg[data-tag="${k || ''}"]`);

    // All and as many tags as fit, four at most; More only when some are left over
    const fit = () => {
      inRow = tags.slice(0, max);
      const lay = () => tags.forEach((k) => { row(k).hidden = !inRow.includes(k); });
      more.hidden = tags.length <= inRow.length; lay();
      if (tags.length > max) {
        more.hidden = false;
        const edge = () => { const r = el.getBoundingClientRect(), pad = parseFloat(getComputedStyle(el).paddingRight) || 0; return more.getBoundingClientRect().right > r.right - pad + .5; };
        while (inRow.length > 1 && edge()) { inRow.pop(); lay(); }
      }
    };
    // what More says: More, or the tag chosen from its sheet, on
    const say = (k) => {
      const text = k ? by(k).label : 'More';
      press(more, !!k); // at once, so one thing is always on
      if (label.textContent === text) return;
      more.classList.add('is-swap');
      setTimeout(() => { label.textContent = text; fit(); more.classList.remove('is-swap'); }, 140);
    };
    const choose = (k) => {
      if (k === current) return;
      current = k;
      el.querySelectorAll('.tg[data-tag]').forEach((x) => press(x, x.dataset.tag === (k || '')));
      say(k && !inRow.includes(k) ? k : null);
      onPick(k);
    };
    const openMore = () => {
      if (sheet && sheet.isOpen()) return;
      sheet = T.sheet(host, 'Tags', (body) => {
        const p = T.picker(body, [current || ''], null, [''].concat(tags));
        listen(body, (e) => {
          const b = e.target.closest('.tg'); if (!b) return;
          tick();
          body.querySelectorAll('.tg').forEach((x) => press(x, x === b));
          const k = b.dataset.tag || null;
          sheet.close();
          setTimeout(() => choose(k), 200);
        });
        return p;
      });
    };
    listen(el, (e) => {
      const b = e.target.closest('.tg'); if (!b) return;
      if (b === more) { openMore(); return; }
      if (b.classList.contains('is-on')) return;
      tick(); choose(b.dataset.tag || null);
    });
    fit();
    return {
      pick: (k) => choose(k || null),
      el: (k) => row(k),
      more: () => more,
      sheet: () => (sheet && sheet.isOpen() ? sheet : null),
      inRow: () => inRow.slice(),
      reset: () => { if (sheet) sheet.close(true); current = null; el.querySelectorAll('.tg[data-tag]').forEach((x) => press(x, !x.dataset.tag)); label.textContent = 'More'; press(more, false); fit(); },
    };
  };
})();
