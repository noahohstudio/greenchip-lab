/* The showcase's library: what's in it, in what order, when each was done, and what each piece says as it plays.
   Noah, Nov 30, in chat: "I want it to be a repo, like a website that's password protected, and have like a library of
   things I'm working on and then the date or something like that, like when I've completed it."
   A piece plays in two parts: Mason's screens as they are (before), then the new flow (Noah, Dec 1: "just show the
   final, nothing else"), live, with Mason's matching screen beside it. Captions are short talking
   points (Noah, Nov 30: "Write each of these as concise talking points ... so that every flow and screen we know what
   we've changed and why"). The concepts are Claude's, built from Noah's notes; words and figures on the screens are
   Mason's wherever his file has them. */
window.LIB = {
  title: 'greenchip lab',
  // Where comments live once hosted: the Google Sheet's web app address (lab/hosting/comments-sheet.gs), ending in /exec.
  // Empty here means the local server's api/comments (Noah, Dec 1, chose GitHub Pages + Google Sheet).
  // Mason's screens taller than the phone with nothing new below the fold: they stay at the top, no scroll (Noah, Dec 1:
  // "some pages that currently scroll up don't need it"). OD1.1 and Q1.3 still scroll: their button and their list run on.
  still: { 'R1.10': true, 'Q2.1': true, 'Q3.1': true, 'Q3.5': true, 'O1.2': true, 'O1.8': true },
  commentsApi: 'https://script.google.com/macros/s/AKfycbxRR41Nba_80ZUZLQdtpoiSQLo3OqdhstVCCzaSvualmTkkT1gBn3CXBRlDpO97K_p6/exec',  // deployed Dec 1 from Noah's Google account
  lede: 'Concepts for Mason: wallet, patronage, and the identity and motion they share. Each flow plays as a loop: your screens as they are, then the new flow beside the screen it answers.',
  // Each of Mason's screens' height in points (all are 402 wide). Taller than 874 scrolls in the phone; shorter sits at
  // the top. Read from the exports in before/.
  heights: {"J2.5": 874, "O1.2": 960, "O1.8": 1000, "OD1.1": 950, "OD1.2": 728, "Q1.3": 1206, "Q1.5": 874, "Q1.6": 874, "Q1.7": 874, "Q1.9": 874, "Q2.1": 1000, "Q2.2": 874, "Q2.3": 874, "Q3.1": 1000, "Q3.2": 874, "Q3.3": 874, "Q3.5": 1000, "R1.10": 1060, "R1.12": 874, "R1.15": 874, "R2.7": 874, "Z3.1": 874},
  // Mason's screens whose floating nav is pinned to the bottom of the phone while the page scrolls under it (Noah, Dec 1:
  // "nav should always be sticky to the bottom, not something you have to scroll through"). Each nav is before/<code>.nav.png.
  navs: {"Q2.1": true, "Q3.1": true, "R1.10": true},
  sections: [
    // New worlds leads: it's the newest, and it's what Mason asked for on Dec 4 (by text: "more explorations of your
    // interpretations of the wallet and patronage and kind of like a new UI").
    { key: 'worlds', name: 'New worlds', items: ['nw-wallet', 'nw-patronage', 'nw-dialog', 'nw-dot'] },
    { key: 'wallet', name: 'Wallet', items: ['01', '02', '03'] },
    { key: 'patronage', name: 'Patronage', items: ['04', '05', '06', '07', '08'] },
    { key: 'both', name: 'Across both', items: ['09', '10'] },
    { key: 'identity', name: 'Identity', items: ['splash'] }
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
    },
    '01': {
      title: 'One wallet, with the money you can read', line: 'The balance, then what\'s held, then every row by month. Withdraw is a pill you hold.',
      date: 'Nov 30', kind: 'flow', src: 'flows/01.html',
      before: [
        { focus: [[312, 76, 74, 28], [16, 231, 330, 20]], code: 'R1.10', cap: 'Problem: every row looks the same, and Withdraw hides in the corner.' },
        { focus: [[16, 204, 370, 104]], code: 'R1.12', cap: 'Problem: withdrawing takes a whole extra screen.' }
      ],
      breaks: [],
      open: ['$20.33 of the $140.33 held has no row in R1.10 [?].', 'Who marks a sale arrived: the buyer, the artist or the carrier [?].', 'Prints 5 to 7 in the edge case are samples.']
    },
    '02': {
      title: 'The month, in squares', line: 'Each kind of money as grey squares, greenchip\'s share outlined. Tap one and it turns green.',
      date: 'Nov 30', kind: 'flow', src: 'flows/02.html',
      before: [
        { focus: [[16, 124, 370, 214]], code: 'R1.15', cap: 'Problem: the month reads like a spreadsheet of percentages.' },
        { focus: [[16, 192, 370, 236]], code: 'Q2.2', cap: 'Problem: where each dollar went takes reading line by line.' }
      ],
      breaks: ['The squares are new to Mason\'s system. They use only its grey and its green, and green marks the one kind you opened.'],
      open: ['September\'s single rows aren\'t in the file: the two shown are November\'s patrons on September\'s charge day.', 'One square is about $20 for the artist and $1 for the supporter: one scale for both, or not [?].']
    },
    '03': {
      title: 'Given, as a list or a gallery', line: 'What goes out each month and what went once, apart. Rows slide open as shelves of the work.',
      date: 'Nov 30', kind: 'flow', src: 'flows/03.html',
      before: [
        { focus: [[16, 180, 200, 26], [16, 420, 370, 50]], code: 'Q2.1', cap: 'Problem: monthly and one-time giving sit mixed, and the work never shows.' }
      ],
      breaks: [],
      open: ['The long name in the edge case is a sample.']
    },
    '04': {
      title: 'Offers as wall labels', line: 'The thing first, then its name, a line and the price. The 8% lives only in payment details.',
      date: 'Nov 30', kind: 'flow', src: 'flows/04.html',
      before: [
        { focus: [[16, 162, 370, 34], [16, 220, 370, 202]], code: 'Q1.3', cap: 'Problem: the offers read as a price list, with the 8% on top.' },
        { focus: [[20, 122, 362, 366], [306, 594, 80, 26], [16, 712, 240, 24]], code: 'OD1.1', cap: 'Problem: a generated photo, a green price and a public count.' }
      ],
      breaks: ['The price on the offer page is off-white, not green: green marks one thing per screen, and the price isn\'t the live thing.'],
      open: ['Q1: How the 8% is charged: on the whole pledge, as Q2.2\'s figures do, or only above the floor. The window\'s $34.04 waits on it.',
        'Q5: The shirt is $37 a month for three shirts a year. Can someone cancel after the first shirt? How is that fair to people who join late, and how do they know when one drops? A one-time price might read clearer. It\'s Mason\'s offer, so it\'s Mason\'s call.',
        'Spots left wait on Q2.', 'The photos are CC0 stand-ins until Mason\'s own are in.']
    },
    '05': {
      title: 'Backed since, in every thread', line: 'Under a backer\'s name in any thread, how long, never how much, if they choose.',
      date: 'Nov 30', kind: 'flow', src: 'flows/05.html',
      before: [
        { focus: [[16, 205, 370, 236]], code: 'Q3.5', cap: 'Problem: threads never show who has stood behind the work.' }
      ],
      breaks: [],
      open: ['Replies other than Priya\'s aren\'t in the file, so they\'re drawn as lines, not words.']
    },
    '06': {
      title: 'Open to patrons first', line: 'An artist opens a new offer to patrons first, then to everyone on a day they set.',
      date: 'Nov 30', kind: 'flow', src: 'flows/06.html',
      before: [
        { focus: [[20, 562, 362, 44]], code: 'O1.2', cap: 'Problem: patrons get no first look at a new offer.' },
        { focus: [[20, 122, 362, 244], [306, 384, 80, 26], [16, 490, 300, 22]], code: 'OD1.2', cap: 'Problem: two greens and a generated photo.' }
      ],
      breaks: ['The viewer label sits over the phone, not in the screen: Mason\'s rule asks for one on every screen, and Noah asked that the screens not spell it out.'],
      open: ['Spots left wait on Q2.', 'If a backed class never starts [?].', 'The mark\'s icon waits on an icon library.', 'The day it opens to everyone (Dec 6) is a sample.']
    },
    '07': {
      title: 'The moment you back someone', line: 'The square spins once, opens into the work\'s frame, and the work comes in. Nothing lands on it.',
      date: 'Nov 30', kind: 'flow', src: 'flows/07.html',
      before: [
        { focus: [[20, 458, 362, 46]], code: 'Q1.7', cap: 'Problem: backing someone ends on plain text, and Open wallet leads.' }
      ],
      breaks: [],
      open: ['Q4: Whether the app can show this after paying on the web.']
    },
    '08': {
      title: 'There and back, without the noise', line: 'Only what applies, a list that scrolls with the button fixed, and the web told apart.',
      date: 'Nov 30', kind: 'flow', src: 'flows/08.html',
      before: [
        { focus: [[16, 370, 370, 24]], code: 'Q1.5', cap: 'Problem: a greenchip fee of $0.00, a line about nothing.' },
        { focus: [[20, 70, 362, 40]], code: 'Q1.6', cap: 'Problem: the web checkout looks like part of the app.' }
      ],
      breaks: ['The browser bar and the rise from below are iOS\'s, not Mason\'s system: it\'s how a page opened from an app looks, so you know you\'ve left.'],
      open: ['Q4: Why every payment is on the web, and Apple\'s rules for the link out.', 'Whether Back to greenchip can open the app on the result [?].', 'The long list is a sample: someone backing many of Mason\'s offers.']
    },
    '09': {
      title: 'Real endings, on one baseline', line: 'Six endings, each tailored, all in one order: the thing, what happened, what it means, the next thing.',
      date: 'Nov 30', kind: 'flow', src: 'flows/09.html',
      before: [
        { focus: [[16, 292, 370, 170]], code: 'Z3.1', cap: 'Problem: 56 taps from 35 screens all end on one "Done."' },
        { focus: [[20, 130, 362, 66], [20, 250, 362, 150]], code: 'Q2.3', cap: 'Already right: what happened, what it means, what\'s next.' }
      ],
      breaks: [],
      open: ['The critique seat\'s date and place [?].']
    },
    '10': {
      title: 'The library of motion', line: 'Every move the flows use, with its curve, its values and a slow-motion switch.',
      date: 'Nov 30', kind: 'page', src: 'motion.html'
    },
    'splash': {
      title: 'Splash, three endings', line: 'The cut, the slam and the etched square, each ending on the lockup.',
      date: 'Nov 29', kind: 'phones', phones: [
        { src: 'identity/01-splash/v4.html?m=halves&wait', label: 'The cut' },
        { src: 'identity/01-splash/v4.html?m=one&wait', label: 'The slam' },
        { src: 'identity/01-splash/v4.html?m=square&wait', label: 'The etched square' }
      ]
    }
  }
};
