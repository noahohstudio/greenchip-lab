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
   sharing website"). The dialog room is as it was on Dec 5. The Dec 5 set is kept at the git tag new-worlds-dec5. */
window.LIB = {
  title: 'greenchip lab',
  // Where comments live once hosted: the Google Sheet's web app address (lab/hosting/comments-sheet.gs), ending in /exec.
  // Empty here means the local server's api/comments (Noah, Dec 1, chose GitHub Pages + Google Sheet).
  commentsApi: 'https://script.google.com/macros/s/AKfycbxRR41Nba_80ZUZLQdtpoiSQLo3OqdhstVCCzaSvualmTkkT1gBn3CXBRlDpO97K_p6/exec',  // deployed Dec 1 from Noah's Google account
  lede: 'Concepts for Mason: new worlds for the wallet, patronage, Dialog and a way around. Each is a working prototype: it plays on its own, and you can take over.',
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
        { name: 'The cards', cap: 'Roll the pile, tap a card to pick it up and see what\'s linked to it, swipe one aside to file it. Green means it needs you. Hold the pill to withdraw.', srcs: ['worlds/cards-14.html', 'worlds/cards-14.html?view=all'], dur: 0 }
      ],
      open: ['Mason\'s own figures stay as he has them. The other grants, the two banks and their dates are examples.'],
      breaks: ['These phones take touches: the cards are a working prototype.']
    },
    'nw-backing': {
      title: 'Backing', line: 'Everyone you back on one dial, one artist at a time, their work on the wheel.',
      date: 'Dec 7', kind: 'set', live: true, cols: ['Some', 'None yet', 'Many'],
      beats: [
        { name: 'Backing', cap: 'Turn the dial to go from artist to artist. A chip by a name means they need you. What you pay opens Pause, Change and End; the pie opens the total and the list, with one next charge for everyone.', srcs: ['worlds/backing-14.html?s=some', 'worlds/backing-14.html?s=none', 'worlds/backing-14.html?s=many'], dur: 0 }
      ],
      breaks: ['These phones take touches: Backing is a working prototype.'],
      open: ['Every name but Mason Webb, Dana Mehta and Kai O. is an example, and so is the next charge, Dec 12.']
    },
    // Dialog, from Dec 7 (Noah, Dec 7, in chat: "For the dialogue room, let's have placeholder text. And the pins, I
    // think they should be toggleable, and you should be able to tell who's talking about what. So maybe when you click
    // on a pin, it just fast forwards to whichever comment was made about it." ... "For now, let's remove version
    // history. I don't think we need that, just the pins and the voice memos"). One live screen in place of Dec 5's five
    // loops, which are at the git tag new-worlds-dec5.
    'nw-dialog': {
      title: 'Dialog', line: 'Pins on the work, and voice in the room. Tap a pin to go to what was said about it.',
      date: 'Dec 7', kind: 'set', live: true, cols: [''],
      beats: [
        { name: 'Dialog', cap: 'Tap Pins to see who pointed at what: each pin carries the initial of whoever left it, and so does their note. Tap a pin and the room goes to what was said about it; a voice note plays from that moment. Hold the mic to speak.', srcs: ['worlds/dialog-2.html'], dur: 0 }
      ],
      open: ['The painting is a photo from Pexels. Every name but Mason Webb, Dana Mehta and Kai O. is an example, and so is every word in the room. The voice notes have no sound.'],
      breaks: ['This phone takes touches: Dialog is a working prototype.',
        'The pin you choose and its note turn green, the screen\'s one green; the dot is the noted exception.']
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
