// What's on the screens of the TestFlight build on Dec 11, word for word, with the photos cropped from Noah's
// screenshots (prelaunch/kit/img/). Nothing here is invented: where a screenshot cuts off, so does this.
(function () {
  const GC = window.GC, img = (f) => GC.kit + 'img/' + f;
  GC.people = {
    mason: { name: 'Mason Webb', img: img('face-mw.svg') },
    noah: { name: 'Noah Oh', img: img('face-no.svg') },
    kyle: { name: 'Kyle Morais', img: img('face-km.svg') },
    km: { name: 'Kyle Morais', initials: 'KM' },     // on The Dance, by the actions
    sw: { name: 'Stan Wiechers', initials: 'SW' },   // on Tarantula
    green: { name: '[?] who', img: img('face-blank.svg') }, // on Tarantula; whose face it is isn't in the screenshots
  };
  const P = GC.people;
  GC.posts = {
    // IMG_0166 and IMG_0167; the bar says 1 of 4 photos, and only the first is in the screenshots
    dance: { id: 'dance', who: 'Mason Webb', face: P.mason, href: 'profile.html', title: 'The Dance', time: '1d ago',
      work: img('stand-in-1.jpg'), w: 1086, h: 1449, of: 4,
      caption: ['Looking for feedback on this new painting that I’ve been', 'working on. Wondering if the colors are balanced enough,…'],
      faces: [P.km] },
    // IMG_0168; 1 of 10
    tarantula: { id: 'tarantula', who: 'Mason Webb', face: P.mason, href: 'profile.html', title: 'Tarantula', time: '2d ago',
      work: img('stand-in-2.jpg'), w: 1086, h: 723, of: 10,
      caption: ['1/3 of a triptych based around terrorism that was included', 'in a group show at 41 Cooper Gallery. The first time that m…'],
      faces: [P.noah, P.sw, P.green] },
  };
})();
