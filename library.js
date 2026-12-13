/* The showcase's library: what's in it, in what order, when each was done, and what each piece says as it plays.
   Noah, Nov 30, in chat: "I want it to be a repo, like a website that's password protected, and have like a library of
   things I'm working on and then the date or something like that, like when I've completed it."
   From Dec 6 it holds New worlds v2 alone (Noah, Dec 6, in chat: "on the sharing website for mason, the new worlds v2
   should replace everything prior, nothing from prior should still be there"). Everything before it, the flows, the
   motion library and the splashes, is kept at the git tag full-library-dec6 and on Noah's machine, off the published
   site. The concepts are Claude's, built from Noah's notes; words and figures on the screens are Mason's wherever his
   file has them.
   From Dec 7 the wallet, patronage and the dot are the directions Noah picked on Dec 6, pushed on since: the cards
   v13, Backing v14 and the dot v10, working prototypes you can touch (Noah, Dec 7, in chat: "lets push to the main
   sharing website"). The dialog room is as it was on Dec 5. The Dec 5 set is kept at the git tag new-worlds-dec5.
   From Dec 11 it holds the pre-launch work alone, the finals of Share inside greenchip and Save from the call with
   Kyle and Stan (Noah, Dec 11, in chat: "Put in the showcase repo, replacing everything that we were talking about").
   New worlds as it stood on Dec 8 (the cards v14, Backing v14, the dot v10, Dialog v2) is kept at the git tag
   new-worlds-dec8 and on Noah's machine. The finals are copied from prelaunch/ by prelaunch/finals/ship.mjs, with
   stand-ins for the pictures (Noah chose stand-ins for the public repo, Dec 11): every word is the app's.
   From Dec 12 (dated so, though some came in after midnight), each fix from the pre-launch desk sits on its own, above
   the Dec 11 finals, which stay as they were. No captions: Noah explains them (Noah, Dec 13, in chat: "Keep whatever we
   had there, but date it so that you know this is the newest stuff on the 12th"; "No captions at all. I'll do all the
   explaining."). */

window.LIB = {
  title: 'greenchip lab',
  // Where comments live once hosted: the Google Sheet's web app address (lab/hosting/comments-sheet.gs), ending in /exec.
  // Empty here means the local server's api/comments (Noah, Dec 1, chose GitHub Pages + Google Sheet).
  commentsApi: 'https://script.google.com/macros/s/AKfycbxRR41Nba_80ZUZLQdtpoiSQLo3OqdhstVCCzaSvualmTkkT1gBn3CXBRlDpO97K_p6/exec',  // deployed Dec 1 from Noah's Google account
  lede: 'Pre-launch, from the TestFlight call with Kyle and Stan on Dec 11: the fixes of Dec 12, then share inside greenchip and save. Each is a working prototype: it plays on its own, and you can take over.',
  sections: [
    { key: 'dec12', name: 'Pre-launch fixes, Dec 12', items: ['d12-hold', 'd12-send', 'd12-connect', 'd12-typing', 'd12-tags', 'd12-faces', 'd12-loading', 'd12-pull', 'd12-icon'] },
    { key: 'share', name: 'Share inside greenchip', items: ['pl-hold', 'pl-send', 'pl-inbox'] },
    { key: 'save', name: 'Save', items: ['pl-save'] }
  ],
  pieces: {
    // ---- Pre-launch, Dec 12: each fix on its own, the version approved on the pre-launch desk, live, no captions
    'd12-hold': { title: 'Holding a post', line: 'Hold a work, then share it.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/01-share/hold-8.html'], dur: 0 }] },
    'd12-send': { title: 'Where it goes', line: 'Choose who a work goes to, and send.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/01-share/send-8.html?r=a'], dur: 0 }] },
    'd12-connect': { title: 'Connect', line: 'Connect on an artist\'s profile.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/03-connect/connect-8.html'], dur: 0 }] },
    // Chats is folded into Typing, which plays the same arrival and the dots (Noah, Dec 13, in chat: "it seems that chats
    // and typing are basically the same thing, so let's just merge the two or just remove chats and keep typing.")
    'd12-typing': { title: 'Typing', line: 'How a message arrives, and when the other person is typing.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/05-chats/typing.html?r=b'], dur: 0 }] },
    'd12-tags': { title: 'Tags', line: 'Tags on a work, and its series.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/09-tags/tags-3.html?r=a'], dur: 0 }] },
    'd12-faces': { title: 'Faces on a work', line: 'Faces go grey while you look at a work.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/07-faces/feed-2.html?r=b'], dur: 0 }] },
    'd12-loading': { title: 'Posting', line: 'A work loading onto the feed.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/08-upload/loading-feed-4.html?r=c&w=tall'], dur: 0 }] },
    'd12-pull': { title: 'Pull to refresh', line: 'Pull the feed down, and the mark comes in.', date: 'Dec 12', kind: 'set', live: true, cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/06-buffering/pull-4.html'], dur: 0 }] },
    // the mark on its own, on its own 6.3 s clock (no ghost finger, so not live)
    'd12-icon': { title: 'The mark, loading', line: 'The mark as it loads.', date: 'Dec 12', kind: 'set', cols: [''],
      beats: [{ name: '', cap: '', srcs: ['prelaunch/explorations/06-buffering/morph-5.html'], dur: 6300 }] },

    // ---- Pre-launch, Dec 11: the finals Noah settled on the pre-launch desk, on the app as it is on TestFlight. Each is
    // the live page, playing with a ghost finger until someone touches it (live: true).
    'pl-hold': {
      title: 'Holding a post', line: 'Hold a work for Save, Share and More, round your finger.',
      date: 'Dec 11', kind: 'set', live: true, cols: [''],
      beats: [
        { name: 'Holding a post', cap: 'Hold a work: it zooms a touch inside its frame, and Save, Share and More come up round your finger. Slide to one and let go. Share opens who it goes to.', srcs: ['prelaunch/explorations/01-share/hold-4.html'], dur: 0 }
      ],
      open: ['Save, Share and More are example words.'],
      breaks: ['This phone takes touches: it is a working prototype.']
    },
    'pl-send': {
      title: 'Where it goes', line: 'Share pulls up your people, no pictures, and a search that reaches everyone.',
      date: 'Dec 11', kind: 'set', live: true, cols: [''],
      beats: [
        { name: 'Where it goes', cap: 'Share pulls up your top three under a search that reaches all your connections. Choose as many as you like, add a message, send. More goes out of greenchip.', srcs: ['prelaunch/explorations/01-share/send-4.html?r=a'], dur: 0 }
      ],
      open: ['Kyle Morais, Stan Wiechers and Mason Webb are as the app shows them; every name after them is an example.'],
      breaks: ['This phone takes touches: it is a working prototype.',
        'No profile pictures, on purpose (Noah, Dec 11: "having no profile pictures means that users really need to understand who they\'re sending it to").']
    },
    'pl-inbox': {
      title: 'In your inbox', line: 'A work sent to you, as it is on the feed, in your messages.',
      date: 'Dec 11', kind: 'set', live: true, cols: ['Final', 'Edge case, long names'],
      beats: [
        { name: 'In your inbox', cap: 'The work as it is on the feed, square, its title and the artist on one line, then the note. A long title and a long name each take a line, cut short if they still don\'t fit.', srcs: ['prelaunch/explorations/01-share/inbox.html?r=v3', 'prelaunch/explorations/01-share/inbox.html?r=v3&long=1'], dur: 0 }
      ],
      open: ['The note and the long title and name are examples.'],
      breaks: ['These phones take touches: they are working prototypes.']
    },
    'pl-save': {
      title: 'Save', line: 'Save a work, and its corner turns green.',
      date: 'Dec 11', kind: 'set', live: true, cols: [''],
      beats: [
        { name: 'Save', cap: 'Tap save: the faintest press, the bookmark green for a moment, and the work\'s corner turns green. Tap again and the corner fades.', srcs: ['prelaunch/explorations/04-save/save-4.html'], dur: 0 }
      ],
      breaks: ['This phone takes touches: it is a working prototype.']
    }
  }
};
