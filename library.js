/* The showcase's library: what's in it, in what order, when each was done, and what each piece says as it plays.
   Noah, Nov 30, in chat: "I want it to be a repo, like a website that's password protected, and have like a library of
   things I'm working on and then the date or something like that, like when I've completed it."
   From Dec 6 it holds New worlds v2 alone (Noah, Dec 6, in chat: "on the sharing website for mason, the new worlds v2
   should replace everything prior, nothing from prior should still be there"). Everything before it, the flows, the
   motion library and the splashes, is kept at the git tag full-library-dec6 and on Noah's machine, off the published
   site. The concepts are Claude's, built from Noah's notes; words and figures on the screens are Mason's wherever his
   file has them.
   From Dec 7 the wallet, patronage and the dot are the directions Noah picked on Dec 6, pushed on since: the cards
   v13, Backing v13 and the dot v10, working prototypes you can touch (Noah, Dec 7, in chat: "lets push to the main
   sharing website"). The dialog room is as it was on Dec 5. The Dec 5 set is kept at the git tag new-worlds-dec5. */
window.LIB = {
  title: 'greenchip lab',
  // Where comments live once hosted: the Google Sheet's web app address (lab/hosting/comments-sheet.gs), ending in /exec.
  // Empty here means the local server's api/comments (Noah, Dec 1, chose GitHub Pages + Google Sheet).
  commentsApi: 'https://script.google.com/macros/s/AKfycbxRR41Nba_80ZUZLQdtpoiSQLo3OqdhstVCCzaSvualmTkkT1gBn3CXBRlDpO97K_p6/exec',  // deployed Dec 1 from Noah's Google account
  lede: 'Concepts for Mason: new worlds for the wallet, patronage, the dialog room and a way around. The wallet, Backing and the dot are working prototypes: they play on their own, and you can take over.',
  sections: [
    { key: 'worlds', name: 'New worlds', items: ['nw-cards', 'nw-backing', 'nw-dialog', 'nw-dot2'] }
  ],
  pieces: {
    // ---- New worlds, Dec 5: whole new ways to see the wallet and patronage, pulled back (Noah, Dec 5: "I want to be a
    // little bit more inferred and a little bit pulled back and restraint"), the dialog room and a way around. Each is
    // a 'set': its directions play one after another on the phone, each loop once, with its caption under it. The
    // sketches are copied from lab/explorations/07-worlds/s2 by its ship.mjs. Copy that isn't Mason's is drawn as bars.
    // ---- From Dec 7: the directions Noah picked on Dec 6, pushed on since. Each is the live page itself, playing on
    // its own with a ghost finger until someone touches it (live: true). Copied from lab/explorations/07-worlds/s2 by
    // its ship.mjs.
    'nw-cards': {
      title: 'The wallet, as cards', line: 'Each card is where your money is, and says what it\'s for. The cards are the way in.',
      date: 'Dec 7', kind: 'set', live: true, cols: ['The pile', 'All at once'],
      beats: [
        { name: 'The cards', cap: 'Roll the pile, tap a card to pick it up and see what\'s linked to it, swipe one aside to file it. Green means it needs you. Hold the pill to withdraw.', srcs: ['worlds/cards-13.html', 'worlds/cards-13.html?view=all'], dur: 0 }
      ],
      open: ['Mason\'s own figures stay as he has them. The other grants, the two banks and their dates are examples.'],
      breaks: ['These phones take touches: the cards are a working prototype.']
    },
    'nw-backing': {
      title: 'Backing', line: 'Everyone you back on one dial, one artist at a time, their work on the wheel.',
      date: 'Dec 7', kind: 'set', live: true, cols: ['Some', 'None yet', 'Many'],
      beats: [
        { name: 'Backing', cap: 'Turn the dial to go from artist to artist. A chip by a name means they need you. What you pay opens Pause, Change and End; the pie opens the total and the list, with one next charge for everyone.', srcs: ['worlds/backing-13.html?s=some', 'worlds/backing-13.html?s=none', 'worlds/backing-13.html?s=many'], dur: 0 }
      ],
      open: ['Every name but Mason Webb, Dana Mehta and Kai O. is an example, and so is the next charge, Dec 12.']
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
    'nw-dot2': {
      title: 'The dot, a way around', line: 'Four places in a circle that opens out of the dot. Tap it, or hold it and slide.',
      date: 'Dec 7', kind: 'set', live: true, cols: [''],
      beats: [
        { name: 'Try it', cap: 'Tap the dot and the circle opens; tap a place. Or hold the dot and slide: it goes with your finger to the place, and the place opens from there. The Wallet and Backing here are the live screens.', srcs: ['worlds/dot-10.html?bk=wallet&demo=1'], dur: 0 }
      ],
      open: ['The Wall, Dialog and the Studio are stand-ins until they have screens of their own.'],
      breaks: ['This phone takes touches: the dot is something to try.',
        'The dot stands in for the five-icon bottom bar (Noah, Dec 4: "Mason also wanted a re-imagined navigation, that differs from the standard 5 icon bottom bar").',
        'The place you\'re going to turns green as well as the screen\'s own green, a noted exception to Mason\'s one green per screen.']
    }
  }
};
