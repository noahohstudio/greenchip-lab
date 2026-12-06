# greenchip lab

Concepts for Mason, by Noah: wallet, patronage, and the identity and motion they share. A hub that keeps growing.

Each flow plays as a loop on iPhone 17 Pro mockups: Mason's screens as they are, then the new flow beside them. It
never stops on its own; space pauses, the arrow keys skip 5 s, and the timeline at the very bottom can be dragged.
Captions sit under the phones. A green dot beside a screen shows what a moment is about. The icon at the top right
opens the comments: a rail from the right, or a shelf from the bottom on a phone.

## Hosting

Live on GitHub Pages from this repo's `main` branch. The pages are static; comments live in a Google Sheet through a
small Google Apps Script web app (`lab/hosting/comments-sheet.gs` in Noah's working folder, not in this repo). Its
address goes in `commentsApi` in `library.js`. Until it's set, the comment window says comments can't be saved yet.

Locally: `node lab/showcase/server.mjs 5205` from the greenchip folder (the `showcase` launch config), then
http://127.0.0.1:5205. With `commentsApi` empty, the local server keeps comments in `.data/comments.json`, which stays
out of git.

The password page keeps the pages out of casual view. It isn't encryption: anyone with a file's address can open it.

## Adding to the hub

1. Put the new work in its own folder: a flow in `flows/`, a page anywhere under this folder.
2. Add it to `library.js`: a line in a section's `items`, and an entry in `pieces` with its title, a line, the date
   it was done, its kind (`flow`, `page`, `phones` or `set`) and where it lives. A `set` plays its `beats` one after
   another, each on one phone or on one per case in `cols` (some, none yet, many); `live: true` lets the phones take
   touches. A flow can also have Mason's screens before
   it (`before`, with `focus` positions for the dots).
3. It shows up in the menu, with its date.

## What's where

- `library.js`: what's in the library, the dates, every caption, and the notes on where a piece departs from Mason's
  guidelines and what's still open (kept here; not shown).
- `flows/`: one live flow per concept, 402 x 874, on `kit/` (Mason's tokens, the screen kit, the loop).
- `before/`: Mason's screens, exported from his Figma file (Nov 25 and 27), shown whole at their own proportions.
  His #1A1A1A ground is shifted to pure black, as every screen here is, and the battery bar is painted out.
- `worlds/`: New worlds (Dec 5), the sketches for the wallet, patronage, the dialog room and the dot. They're written
  in Noah's working folder (`lab/explorations/07-worlds/s2`) and copied here by its `ship.mjs`, so change them there.
- `motion.html`: the library of motion. `identity/`: the splashes.
- `img/CREDITS.md`: every photo, all CC0.
- `voice/`: voiceovers, one file per piece, when there are any.

Where it departs from Mason's guidelines: everything is pure black (#000), not his #1A1A1A; Noah's finals add two
sizes above his four for hierarchy (a 40 key figure and a 26 headline, both regular weight); the battery bar is gone
from every status bar. Each is written beside the value it changes.
