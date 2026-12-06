/* v2 sketches: ?s=<state> picks a state (patronage: some, none, many); ?t=<seconds> stops every loop at that moment,
   for stills and review. */
(function () {
  const q = new URLSearchParams(location.search);
  document.documentElement.dataset.s = q.get('s') || 'some';
  const t = q.get('t');
  if (t !== null) addEventListener('load', () => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = parseFloat(t) * 1000; }));
})();
