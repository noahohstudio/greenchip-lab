# greenchip lab

Pre-launch work for the greenchip team, by Noah: the finals of Share inside greenchip and Save, from the TestFlight call
with Kyle and Stan on Dec 11.

Four pieces, each a working prototype on the app as it is on TestFlight, that plays on its own with a ghost finger and
that you can take over: Holding a post, Where it goes, In your inbox (with its edge case, long names) and Save. A hand on
a phone holds it; two seconds after the hand is done, it starts again from the top. The icon at the top right opens the
comments: a rail from the right, or a shelf from the bottom on a phone.

The pictures are stand-ins: free photos for Mason Webb's two paintings and initials for the profile photos
(`prelaunch/kit/img/CREDITS.md`). Every word is the app's, and the names after Kyle, Stan and Mason in Where it goes are
examples.

Everything shown before is kept at git tags and on Noah's machine, off the published site (see `.gitignore`): New worlds
as it stood on Dec 8 (the cards, Backing, the dot and Dialog) at `new-worlds-dec8`, the Dec 5 set at `new-worlds-dec5`,
and the flows against Mason's screens, the library of motion and the splashes at `full-library-dec6`.

## Hosting

Live on GitHub Pages from this repo's `main` branch. The pages are static; comments live in a Google Sheet through a
small Google Apps Script web app (`lab/hosting/comments-sheet.gs` in Noah's working folder, not in this repo). Its
address goes in `commentsApi` in `library.js`. Until it's set, the comment window says comments can't be saved yet.

Locally: `node lab/showcase/server.mjs 5205` from the greenchip folder (the `showcase` launch config), then
http://127.0.0.1:5205. With `commentsApi` empty, the local server keeps comments in `.data/comments.json`, which stays
out of git.

The password page keeps the pages out of casual view. It isn't encryption: anyone with a file's address can open it.

## Adding to the hub

1. Put the new work in its own folder, as `prelaunch/` is.
2. Add it to `library.js`: a line in a section's `items`, and an entry in `pieces` with its title, a line, the date
   it was done, its kind (`flow`, `page`, `phones` or `set`) and where it lives. A `set` plays its `beats` one after
   another, each on one phone or on one per case in `cols` (some, none yet, many); `live: true` lets the phones take
   touches. A flow can also have Mason's screens before
   it (`before`, with `focus` positions for the dots).
3. It shows up in the menu, with its date.

## What's where

- `library.js`: what's in the library, the dates, every caption, and the notes on where a piece departs from Mason's
  guidelines and what's still open (kept here; not shown).
- `prelaunch/`: the pre-launch finals. They're written in Noah's working folder (`prelaunch/` there) and copied here by
  `prelaunch/finals/ship.mjs`, which swaps in the stand-ins, so change them there.
- `kit/`: Mason's tokens and the Inter Tight files the site and the sketches use.
- `img/CREDITS.md`: every photo, all CC0.
- `voice/`: voiceovers, one file per piece, when there are any.
- Kept on Noah's machine only, from before Dec 6: `flows/` (a live flow per concept on the screen kit), `before/`
  (Mason's screens), `motion.html` (the library of motion) and `identity/` (the splashes); and, from Dec 5 to Dec 8,
  `worlds/` (New worlds).

The pre-launch pieces are drawn on the app as it is on TestFlight, measured off Noah's screenshots of Dec 11, not on
Mason's guidelines. The app is set in PP Neue Montreal, which isn't loaded here: Helvetica Neue stands in where it's
installed.
