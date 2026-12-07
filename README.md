# greenchip lab

Concepts for Mason, by Noah: new worlds for the wallet, patronage, the dialog room and a way around the app.

From Dec 7 the site holds the directions Noah picked, pushed on since: the wallet as cards, Backing (on three phones:
some, none yet, many) and the dot, each a working prototype that plays on its own with a ghost finger and that you can
take over; and the dialog room as it was on Dec 5, five directions that loop on one phone. In the dialog room space
pauses, the arrow keys skip 5 s, and the timeline at the very bottom can be dragged. The icon at the top right opens the
comments: a rail from the right, or a shelf from the bottom on a phone.

Everything shown before, the flows against Mason's screens, the library of motion and the splashes, is kept at the git
tag `full-library-dec6` and on Noah's machine, off the published site (see `.gitignore`). The Dec 5 set of New worlds
(five ways each for the wallet and patronage, three dots) is at the tag `new-worlds-dec5`.

## Hosting

Live on GitHub Pages from this repo's `main` branch. The pages are static; comments live in a Google Sheet through a
small Google Apps Script web app (`lab/hosting/comments-sheet.gs` in Noah's working folder, not in this repo). Its
address goes in `commentsApi` in `library.js`. Until it's set, the comment window says comments can't be saved yet.

Locally: `node lab/showcase/server.mjs 5205` from the greenchip folder (the `showcase` launch config), then
http://127.0.0.1:5205. With `commentsApi` empty, the local server keeps comments in `.data/comments.json`, which stays
out of git.

The password page keeps the pages out of casual view. It isn't encryption: anyone with a file's address can open it.

## Adding to the hub

1. Put the new work in its own folder, as `worlds/` is.
2. Add it to `library.js`: a line in a section's `items`, and an entry in `pieces` with its title, a line, the date
   it was done, its kind (`flow`, `page`, `phones` or `set`) and where it lives. A `set` plays its `beats` one after
   another, each on one phone or on one per case in `cols` (some, none yet, many); `live: true` lets the phones take
   touches. A flow can also have Mason's screens before
   it (`before`, with `focus` positions for the dots).
3. It shows up in the menu, with its date.

## What's where

- `library.js`: what's in the library, the dates, every caption, and the notes on where a piece departs from Mason's
  guidelines and what's still open (kept here; not shown).
- `worlds/`: New worlds: the cards, Backing and the dot (Dec 7), and the dialog room (Dec 5). They're written in Noah's
  working folder (`lab/explorations/07-worlds/s2`) and copied here by its `ship.mjs`, which lists what ships, so change
  them there.
- `kit/`: Mason's tokens and the Inter Tight files the site and the sketches use.
- `img/CREDITS.md`: every photo, all CC0.
- `voice/`: voiceovers, one file per piece, when there are any.
- Kept on Noah's machine only, from before Dec 6: `flows/` (a live flow per concept on the screen kit), `before/`
  (Mason's screens), `motion.html` (the library of motion) and `identity/` (the splashes).

Where it departs from Mason's guidelines: everything is pure black (#000), not his #1A1A1A; the large sizes, a 40 key
figure and a 26 line, sit above his four, both regular weight; the status bar is the clock alone; the dot stands in for
the five-icon bottom bar.
