# greenchip lab

Concepts for Mason, by Noah: new worlds for the wallet, patronage, the dialog room and a way around the app.

From Dec 6 the site holds New worlds v2 alone. Each direction loops on an iPhone 17 Pro mockup with what it does under
it; patronage plays on three phones (some, none yet, many), and the dot's three ways are live to try. Space pauses,
the arrow keys skip 5 s, and the timeline at the very bottom can be dragged. The icon at the top right opens the
comments: a rail from the right, or a shelf from the bottom on a phone.

Everything shown before, the flows against Mason's screens, the library of motion and the splashes, is kept at the git
tag `full-library-dec6` and on Noah's machine, off the published site (see `.gitignore`).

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
- `worlds/`: New worlds (Dec 5), the sketches for the wallet, patronage, the dialog room and the dot. They're written
  in Noah's working folder (`lab/explorations/07-worlds/s2`) and copied here by its `ship.mjs`, so change them there.
- `kit/`: Mason's tokens and the Inter Tight files the site and the sketches use.
- `img/CREDITS.md`: every photo, all CC0.
- `voice/`: voiceovers, one file per piece, when there are any.
- Kept on Noah's machine only, from before Dec 6: `flows/` (a live flow per concept on the screen kit), `before/`
  (Mason's screens), `motion.html` (the library of motion) and `identity/` (the splashes).

Where it departs from Mason's guidelines: everything is pure black (#000), not his #1A1A1A; the large sizes, a 40 key
figure and a 26 line, sit above his four, both regular weight; the status bar is the clock alone; the dot stands in for
the five-icon bottom bar.
