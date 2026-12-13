// 04, Save, as one piece: Save v4, the final, for any page with posts on it. With save.css.
//   SAVE.mount(post)       the corner on its work, and its bookmark plays Save
//   SAVE.tap(post)         save, or unsave, as the final does: the bump, the bookmark green then white, the corner drawn in
//   SAVE.set(post, on)     save or unsave quietly, no bump and no flash (a loop starting again); the corner fades
//   SAVE.on(post)          whether it's saved
// Noah, Dec 12, in chat: "Lets make sure bookmarking/saving a post through other methods (such as holding a post)
// reflect the interaction of the very subtle bump, the color change of the bookmark icon for a little, as well as the
// corner". Every value is save-4's.
(() => {
  const S = {};
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const btn = (post) => post.querySelector('.gc-post__save');
  const TRI = 'polygon(0 0, 100% 0, 100% 100%)', DOT = 'polygon(100% 0, 100% 0, 100% 0)';
  S.on = (post) => btn(post).getAttribute('aria-pressed') === 'true';
  S.set = (post, on) => { GC.setSaved(btn(post), on); post.classList.toggle('is-saved', on); };
  S.tap = async (post) => {
    const on = !S.on(post), b = btn(post);
    post.classList.add('sv-press');
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.isActive) navigator.vibrate(on ? 10 : 6);
    await wait(70);
    post.classList.remove('sv-press');
    GC.setSaved(b, on);
    if (!on) return post.classList.remove('is-saved');
    b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 240);
    // the corner, drawn in from its point
    post.classList.add('is-saved');
    post.querySelector('.sv-cn').animate([{ clipPath: DOT }, { clipPath: TRI }], { duration: 260, easing: 'cubic-bezier(.2, .9, .3, 1)' });
  };
  S.mount = (post) => {
    if (post.querySelector('.sv-cn')) return;
    post.querySelector('.gc-post__work').insertAdjacentHTML('beforeend', '<i class="sv-cn"></i>');
    const b = btn(post); b.dataset.own = 1;
    if (S.on(post)) post.classList.add('is-saved');
    b.addEventListener('click', () => S.tap(post));
  };
  window.SAVE = S;
})();
