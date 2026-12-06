/* The showcase's library: what's in it, in what order, when each was done, and what each piece says as it plays.
   Noah, Nov 30, in chat: "I want it to be a repo, like a website that's password protected, and have like a library of
   things I'm working on and then the date or something like that, like when I've completed it."
   From Dec 6 it holds New worlds v2 alone (Noah, Dec 6, in chat: "on the sharing website for mason, the new worlds v2
   should replace everything prior, nothing from prior should still be there"). Everything before it, the flows, the
   motion library and the splashes, is kept at the git tag full-library-dec6 and on Noah's machine, off the published
   site. The concepts are Claude's, built from Noah's notes; words and figures on the screens are Mason's wherever his
   file has them. */
window.LIB = {
  title: 'greenchip lab',
  // Where comments live once hosted: the Google Sheet's web app address (lab/hosting/comments-sheet.gs), ending in /exec.
  // Empty here means the local server's api/comments (Noah, Dec 1, chose GitHub Pages + Google Sheet).
  commentsApi: 'https://script.google.com/macros/s/AKfycbxRR41Nba_80ZUZLQdtpoiSQLo3OqdhstVCCzaSvualmTkkT1gBn3CXBRlDpO97K_p6/exec',  // deployed Dec 1 from Noah's Google account
  lede: 'Concepts for Mason: new worlds for the wallet, patronage, the dialog room and a way around. Each direction plays as a loop on the phone, with what it does under it.',
  sections: [
    { key: 'worlds', name: 'New worlds', items: ['nw-wallet', 'nw-patronage', 'nw-dialog', 'nw-dot'] }
  ],
  pieces: {
    // ---- New worlds, Dec 5: whole new ways to see the wallet and patronage, pulled back (Noah, Dec 5: "I want to be a
    // little bit more inferred and a little bit pulled back and restraint"), the dialog room and a way around. Each is
    // a 'set': its directions play one after another on the phone, each loop once, with its caption under it. The
    // sketches are copied from lab/explorations/07-worlds/s2 by its ship.mjs. Copy that isn't Mason's is drawn as bars.
    'nw-wallet': {
      title: 'The wallet, pulled back', line: 'Five ways: the cards, where it goes, the stipend, the paper, and what it\'s for.',
      date: 'Dec 5', kind: 'set', cols: [''],
      beats: [
        { name: 'The cards', cap: 'A few cards, as in a real wallet. Tap an edge to bring one up; hold the top one and it slides into Chase 4417.', srcs: ['worlds/W6.html'], dur: 10000 },
        { name: 'Where it goes', cap: 'For a supporter: what leaves this month, and who it reaches. Run a finger along the line; swipe a row to skip a month.', srcs: ['worlds/W7.html'], dur: 10000 },
        { name: 'The stipend', cap: 'For an artist: what you can count on comes first, month by month. The 12th is likely, never promised.', srcs: ['worlds/W8.html'], dur: 10000 },
        { name: 'Ephemera', cap: 'A plain ledger, with paper under each row. Pull a row down and its certificate slides out; let go and it tucks back.', srcs: ['worlds/W9.html'], dur: 10000 },
        { name: 'Set aside', cap: 'Say what the money is for before it\'s spent. Drag from what\'s yours onto a line, and it fills.', srcs: ['worlds/W10.html'], dur: 10000 }
      ],
      open: ['The lines in Set aside and their figures are examples.', 'Dana Mehta and Kai O. and their amounts are examples beside Mason\'s own figures.']
    },
    'nw-patronage': {
      title: 'Patronage, as a dashboard', line: 'Five ways to see everyone you back, each with some, none yet and many.',
      date: 'Dec 5', kind: 'set', cols: ['Some', 'None yet', 'Many'],
      beats: [
        { name: 'The roster', cap: 'Everyone you back in one table, the total at the top. Sort it, or swipe a row to pause, change or end it.', srcs: ['worlds/P6.html?s=some', 'worlds/P6.html?s=none', 'worlds/P6.html?s=many'], dur: 12000 },
        { name: 'Since you looked', cap: 'Ordered by what\'s new: artists who posted since you last looked lead, with their new work in a row.', srcs: ['worlds/P7.html?s=some', 'worlds/P7.html?s=none', 'worlds/P7.html?s=many'], dur: 12000 },
        { name: 'The token', cap: 'Each artist you back is a small square cut from their work, kept like a contact sheet. Tap one to open that artist.', srcs: ['worlds/P8.html?s=some', 'worlds/P8.html?s=none', 'worlds/P8.html?s=many'], dur: 10000 },
        { name: 'What\'s coming', cap: 'Grouped by what you get, not who you pay. What needs you, like saying a print arrived, sits at the top.', srcs: ['worlds/P9.html?s=some', 'worlds/P9.html?s=none', 'worlds/P9.html?s=many'], dur: 10000 },
        { name: 'Your patrons', cap: 'The artist\'s side: who backs you, the month, and each offer with its people. Swipe a name to thank them.', srcs: ['worlds/P10.html?s=some', 'worlds/P10.html?s=none', 'worlds/P10.html?s=many'], dur: 12000 }
      ],
      open: ['Figures differ from one direction to the next: each is an example of its own.', 'The count of people on each offer in Your patrons is an example.']
    },
    'nw-dialog': {
      title: 'The dialog room', line: 'Pins for patrons, voice in the room, and how people talk about a piece.',
      date: 'Dec 5', kind: 'set', cols: [''],
      beats: [
        { name: 'Pins, for patrons', cap: 'Pins are something patrons get. Tap Pins to show them; the artist picks who sees them.', srcs: ['worlds/D6.html'], dur: 12000 },
        { name: 'The room', cap: 'One conversation under the work, in writing and voice alike. Hold to speak; its words fill in as it plays.', srcs: ['worlds/D7.html'], dur: 10000 },
        { name: 'Point to it', cap: 'A note can point at the work: tap Point, touch the spot, and the note carries a crop of it.', srcs: ['worlds/D8.html'], dur: 12000 },
        { name: 'The ask', cap: 'The artist opens the room with what they want to know. Replies gather under it; the ones that helped are marked.', srcs: ['worlds/D9.html'], dur: 12000 },
        { name: 'Across versions', cap: 'Each version keeps its notes, and a note the artist acted on says so in the next.', srcs: ['worlds/D10.html'], dur: 12000 }
      ],
      open: ['Who sees pins is shown, not yet changed, in Pins, for patrons.']
    },
    'nw-dot': {
      title: 'The dot, a way around', line: 'Hold the dot and every place shows over a blur. Three ways, live to try.',
      date: 'Dec 5', kind: 'set', live: true, cols: ['The ring', 'The column', 'The flick'],
      beats: [
        { name: 'Try it', cap: 'Hold the dot, slide to a place, let go. Tap it for the wall.', srcs: ['worlds/dot.html?v=ring&demo=1', 'worlds/dot.html?v=column&demo=1', 'worlds/dot.html?v=flick&demo=1'], dur: 0 }
      ],
      breaks: ['These phones take touches while they play, unlike the rest of the showcase: the dot is something to try.',
        'The dot stands in for the five-icon bottom bar (Noah, Dec 4: "Mason also wanted a re-imagined navigation, that differs from the standard 5 icon bottom bar").']
    }
  }
};
