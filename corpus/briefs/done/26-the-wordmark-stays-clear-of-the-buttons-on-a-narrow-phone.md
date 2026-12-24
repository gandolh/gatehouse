# Task 26: The wordmark stays clear of the buttons on a narrow phone

**Depends on:** none. If 25 is built too, one after the other: both edit `web/src/styles/index.css`.

**Builder:** Sonnet: one size and two wrapping rows, then a walk over the widths.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

On a phone 360 px wide, the Ninety-six look draws the GitHub button over the last letter of the name in the header.
360 px is a common width for Android phones.

The header's first line holds the wordmark, the GitHub button and the three mode buttons
(`web/src/components/Header.tsx:16-34`). The wordmark may shrink (`min-w-0`) but its one word can't break, so it runs
under the button. Ninety-six sets it at 40 px on every phone (`--text-wordmark` in `web/src/styles/index.css:284`),
and that needs 375 px.

Measured in headless Chromium, the part of the wordmark under the button:

| Look | 320 px | 340 px | 360 px | 375 px | 390 px |
| --- | --- | --- | --- | --- | --- |
| Ninety-six | 54 px | 34 px | 14 px | none, 1 px left | none |
| Profile | 4 px | none | none | none | none |
| Terminal | none | none | none | none | none |

With the text at 200% on a 390 px phone, 145 to 283 px of it are covered in every look, and the last mode button is
cut off at the window's edge. The design was checked at 390 px and with another word.

## Decisions

All settled. None is open.

- **Below 390 px Ninety-six's wordmark takes the size that fits:** `clamp(1.25rem, min(26vw - 3.8rem, max(2.5rem,
  6vw)), 3.75rem)`. That is 32.8 px at 360 px and 22.4 px at 320 px. From 390 px up it is today's size at every width.
- **In Ninety-six the gap between the wordmark and the buttons is 8 px below 640 px,** in place of 12, so one line is
  enough down to 320 px.
- **The line and the group of buttons may wrap** (`flex-wrap`), in every look. This is for large text and for a longer
  word: the buttons go under the wordmark when there is no room beside it. At 320 px Profile and Terminal use it too,
  and their header grows by 41 and 33 px.
- **Nothing changes from 390 px up at the normal text size.** The approved header stays as it is there.

## Files you OWN

- `web/src/components/Header.tsx`, `web/src/styles/index.css` (Ninety-six's `--text-wordmark`)
- `corpus/wiki/looks.md`, one line about the size on narrow phones

## Files you must NOT touch

- `web/src/features/mode/`, `web/src/components/NameBar.tsx`, `content/`, `server/`

## What to do

1. Change the size, the gap and the wrapping.
2. Open the built page in a headless browser in the three looks at 320, 340, 360, 375, 384, 390, 412, 640, 900 and
   1280 px. Compare the right edge of the wordmark's text with the left edge of the GitHub button.
3. Do the same at 390 px with the root font size at 130%, 150% and 200%.
4. Compare the header's height at 390, 412, 640, 900 and 1280 px with the build before the change.

## Acceptance

- At every width of step 2 and every text size of step 3 the wordmark and the buttons don't overlap, and no button is
  cut off at the window's edge.
- At 360 px Ninety-six keeps the wordmark and the four buttons on one line.
- From 390 px up, at the normal text size, the header has the same height and the same wordmark size as before in the
  three looks.
- `npm run check` exits 0. Deploy step: web only, the owner's.

## Outcome (2026-12-24)

Built as written. A headless Chromium walk of the built page covered the three looks, light and dark, at the ten widths
and at 390 px with the root size at 130%, 150% and 200%. Before the change, the wordmark ran under a button in 26 of
the 78 cases; after it, in none, and no button is cut. At 360 px Ninety-six keeps the name and the four buttons on one
line. From 390 px up, header height and wordmark size are the same as before. At 320 px Profile's header grew by 41 px
and Terminal's by 33 px, as expected. Each wrap was taken out once in the running page: without the line's, 10 cases
overlapped, without the button group's, 6 cut a button; without the 8 px gap, Ninety-six broke onto two lines at 320 px.
No unit test: the behaviour is layout, which the test DOM does not do.

One thing to look at: with large text at 390 px, Ninety-six's wordmark is smaller than at the normal size (26 px at
130%, 40 px at 100%), because the middle term of the size subtracts a length in `rem`.

Commit: the one ending in `(brief 26)`. Deploy: the page only.
