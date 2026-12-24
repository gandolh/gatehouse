# Task 27: The rows level again after a look switch

**Depends on:** none. Task 24 edits the card list and the pictures, no file of this brief.

**Builder:** Sonnet: one hook and its first test.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

After a visitor switches the look, the cards keep the heights of the look before. Rows come out uneven or with empty
space in every card, until the page is loaded again.

`useLevelRows` gives the heads, blurbs and buttons of the cards in one row the same height, written on each element.
It measures again when the filter, the window's width or the view changes. It doesn't watch the look:
`web/src/features/cards/useLevelRows.ts:49` observes `data-view` only, and the switcher sets `data-look`. Every look
has its own fonts, sizes and padding, so the old heights are wrong.

Measured in headless Chromium, the page's height after the switch against a fresh load of the same look:

| Window | Switch | After the switch | Fresh |
| --- | --- | --- | --- |
| 1280 px | Terminal to Ninety-six | 5339 px | 5002 px |
| 1280 px | Ninety-six to Terminal | 5447 px, 2 uneven rows | 5442 px |
| 1100 px | Profile to Ninety-six | 5541 px | 4836 px |
| 800 px | Profile to Ninety-six | 7578 px | 6657 px |
| 800 px | Profile to Terminal | 7785 px | 7341 px |

At 1280 px a switch from or to Profile comes out right by luck: Profile's page is wider than the others', so the width
check fires. A phone has one card in a row and isn't affected.

## Decisions

All settled. None is open.

- **The hook watches `data-look` beside `data-view`,** in the same observer.
- **It also measures again when fonts finish loading** (the `loadingdone` event of `document.fonts`). A look's fonts
  are fetched at the switch, long after `document.fonts.ready`, which the hook reads once. With fonts that take a
  second, the first change alone leaves the page 22 px too tall at 800 px. With both, every switch gives the height of
  a fresh load.
- **The hook stays.** CSS subgrid was considered and doesn't fit: an opened See more would stretch its whole row, and
  the design says that an opened card grows alone.

## Files you OWN

- `web/src/features/cards/useLevelRows.ts` and a new `web/src/features/cards/useLevelRows.test.tsx`
- `corpus/wiki/page.md`, the "Levelled rows" sentence

## Files you must NOT touch

- `web/src/features/look/`, `web/src/features/view/`, `web/src/features/cards/Card.tsx`, `content/`, `server/`

## What to do

1. Write the test first, in jsdom with made-up heights per look: two cards in a row, then `data-look` changes. Today
   the second card keeps the old height.
2. Add a test with a stand-in for `document.fonts` that fires `loadingdone` after the heights change.
3. Change the hook. Remove the font listener in the cleanup, beside the two observers.
4. Switch between the three looks on the built page at 1280 and 800 px, with the font files delayed by a second, and
   compare each page height with a reload.

## Acceptance

- Both tests fail on today's hook and pass on the new one.
- For the six switches at 1280 and 800 px, the page's height after the switch equals the height after a reload, and no
  row is uneven.
- A filter, a view change and a resize still level the rows.
- `npm run check` exits 0. Deploy step: web only, the owner's.

## Outcome (2026-12-24)

Built as written. `useLevelRows.test.tsx` holds the two tests; both failed on the old hook. Taking out `data-look`,
the font listener or its removal each makes one of them fail. A headless Chromium walk of the built page, with every
font file held for a second, compared the six switches at 1280 and 800 px with a reload. Before the change, 7 of the
12 differed in height or had a stale row; after it, all 12 match with no uneven row. A filter, a view change and a
resize still level the rows.

Commit: the one ending in `(brief 27)`. Deploy: the page only.
