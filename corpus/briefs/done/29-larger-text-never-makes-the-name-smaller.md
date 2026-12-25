# Task 29: Larger text never makes the name smaller

**Drawing:** design/29-larger-text-never-makes-the-name-smaller/, approved 2026-12-25. The owner chose A: the name
grows with the text. Where a number here and the drawing differ, the drawing wins.

**Depends on:** none.

**Builder:** Sonnet: one length in one rule, then a walk over widths and text sizes.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

A person who makes the text larger on a phone gets a smaller name at the top of the page. It happens in the Ninety-six
look
only; in the other two the name grows with the text. Nothing overlaps and no button is cut, so this is about how it
looks.

Measured by the builder of brief 26 at 390 px wide: the name is 40 px high at the normal text size, 26 px at 130%, 30
px at
150% and 40 px again at 200%. The size is `clamp(1.25rem, min(26vw - 3.8rem, max(2.5rem, 6vw)), 3.75rem)`
(`web/src/styles/index.css:305`). The part `3.8rem` is the room kept for the buttons. It grows with the text and is
taken
away, so the name shrinks until the lowest size, `1.25rem`, takes over. By the same formula a phone 412 px wide has it
too,
28 px at 130%, and a window of 640 px only at 200%.

Since brief 26 the header's first line and its group of buttons may wrap (`web/src/components/Header.tsx:16` and line
24),
so the name no longer has to make room: the buttons can go under it.

## To draw first

The top of the page in Ninety-six at 390 px, with the text at 100%, 130%, 150% and 200%, and at 360 px with 100% and
130%. Today
stands beside two answers, and the owner picks one:

- **The name grows with the text,** as in the other two looks, and the buttons go under it sooner. By the formula: 52
  px at
  130%, 60 at 150% and 80 at 200%, on a phone of 390 px.
- **The name keeps its size** while the text around it grows: about 40 px at every text size on a phone of 390 px.

In both the header may get taller with large text, because the buttons go under the name where today's small name
leaves
them beside it. The drawing gives the header's height for each case, today's too. The recommended answer is the first:
whoever asks for larger text gets a larger name. If the owner keeps today's, this brief is closed.

## Decisions

All settled. None is open.

- **At the normal text size nothing changes,** at any width and in any look.
- **Only the length that is taken away changes.** For a name that grows it is `26vw - 100.8px + 2.5rem`, for one that
  keeps its
  size `26vw - 60.8px`. Both give today's size when `1rem` is 16 px. The lowest and the highest size stay.
- **The header's markup stays.** The wrapping of brief 26 already moves the buttons.
- **Profile and Terminal stay as they are:** their name's size is a plain `rem` value.

## Files you OWN

- `web/src/styles/index.css` (Ninety-six's `--text-wordmark`)
- `corpus/wiki/looks.md` (the line about Ninety-six below 390 px)

## Files you must NOT touch

- `web/src/components/Header.tsx`, `web/src/features/mode/`, `content/`, `design/`

## What to do

1. Measure the built page before the change in the three looks at 320, 340, 360, 375, 390, 412, 640, 900 and 1280 px:
   the
   name's size, the header's height, and the gap between the name and the buttons. Do it at a root size of 100%, 115%,
130%,
   150% and 200%.
2. Change the length by the answer the owner picked.
3. Measure again and compare.

## Acceptance

- The built page or window is captured beside the pictures in `design/29-larger-text-never-makes-the-name-smaller/`,
  and the outcome names every difference.
- At every width the name in Ninety-six is at no text size smaller than at 100%.
- At 100% the name's size and the header's height are the same as before at every width, in the three looks.
- In every case of step 1 the name and the buttons don't overlap, no button is cut at the window's edge, and the page
  doesn't
  scroll sideways. The case to look at first is 320 px at 200%.
- Captures at 390 px with 100%, 130% and 200% lie beside the drawing's in the outcome.
- `npm run check` exits 0. Deploy step: web only, the owner's.

## Outcome (2026-12-25)

Built as answer A: the length is `26vw - 100.8px + 2.5rem`, in the one rule. The room kept for the buttons is in `px`, so
it no longer grows with the text.

**Measured** on the built page in headless Chromium, by one script before and after: the three looks, light, at the nine
widths and five text sizes, 135 cases. Before, the name was smaller than at 100% in 14 of them; after, in none. In no
case does the name touch a button, is a button or the name cut, or does the page scroll sideways. At 320 px and 200% the
name is 243 px wide in the 256 px it has. These rows changed, all in Ninety-six. The rest is the same: Profile and
Terminal, every look at 100%, 900 and 1280 px.

The name's size in px:

| Width | 115% | 130% | 150% | 200% |
| --- | --- | --- | --- | --- |
| 320 px | 23 → 28.4 | 26 → 34.4 | 30 → 42.4 | 40 → 62.4 |
| 340 px | 23 → 33.6 | 26 → 39.6 | 30 → 47.6 | 40 → 67.6 |
| 360 px | 23.7 → 38.8 | 26 → 44.8 | 30 → 52.8 | 40 → 72.8 |
| 375 px | 27.6 → 42.7 | 26 → 48.7 | 30 → 56.7 | 40 → 76.7 |
| 390 px | 31.5 → 46 | 26 → 52 | 30 → 60 | 40 → 80 |
| 412 px | 37.2 → 46 | 28.1 → 52 | 30 → 60 | 40 → 80 |
| 640 px | the same | the same | the same | 44.8 → 80 |

The header's height in px:

| Width | 115% | 130% | 150% | 200% |
| --- | --- | --- | --- | --- |
| 320 px | 319.2 → 324.7 | 390.7 → 399.1 | 554.5 → 566.9 | 919 → 941.4 |
| 340 px | 295.1 → 305.7 | 360.9 → 374.5 | 451 → 468.6 | 877 → 904.6 |
| 360 px | 236.6 → 284.5 | 360.9 → 379.7 | 451 → 473.8 | 877 → 909.8 |
| 375 px | 236.6 → 288.4 | 333.6 → 356.3 | 451 → 477.7 | 831.1 → 867.8 |
| 390 px | 236.6 → 291.7 | 303.8 → 329.8 | 416.6 → 446.6 | 785.2 → 825.2 |
| 412 px | 236.6 → 291.7 | 267.4 → 329.8 | 416.6 → 446.6 | 785.2 → 825.2 |
| 640 px | the same | the same | the same | 643.8 → 679 |

The gap between the name and the first button in px, beside each other or with the buttons under the name:

| Width | 115% | 130% | 150% | 200% |
| --- | --- | --- | --- | --- |
| 320 px | 7.2 under → 6.6 under | 8.4 under → 6.8 under | 9 under → 8.4 under | 12 under → 10.4 under |
| 340 px | 7.2 under → 6.8 under | 8.4 under → 7 under | 9 under → 7.6 under | 12 under → 9.6 under |
| 360 px | 17.1 beside → 6 under | 8.4 under → 6.2 under | 9 under → 6.8 under | 12 under → 9.8 under |
| 375 px | 15.1 beside → 5.9 under | 8.4 under → 6.1 under | 9 under → 6.7 under | 12 under → 8.7 under |
| 390 px | 16.1 beside → 5.2 under | 8.4 under → 5.4 under | 9 under → 6 under | 12 under → 8 under |
| 412 px | 18.1 beside → 5.2 under | 19.1 beside → 5.4 under | 9 under → 6 under | 12 under → 8 under |
| 640 px | the same | the same | the same | 19.8 under → 16 under |

At 115% the buttons now go under the name at 360 to 412 px, and at 130% at 412 px, where the small name left them beside
it. That is the "sooner" of the approved answer: at 390 px and 115% the header is 55 px taller.

**A second walk** set the browser's own font size, which also moves the breakpoints: the same rows changed, and
Ninety-six passed every case. One case fails there before and after: at 640 px and 115% Terminal's name goes from 24 to
23.4 px, because the page takes the phone's layout. Terminal stays as it is by this task's decision.

**Beside the drawing**, at 390 px and the drawing's size and scale: 130% and 200% differ only by the pictures' own
compression, in no place and no size. At 100% the captures at 320, 360, 390 and 1280 px are pixel for pixel the page
before the change. The drawing holds no picture at 100%, 115% or 150%, nor at another width.

**Tests:** `web/src/styles/index.test.ts`, a file this task did not list, works the size out from the real stylesheet at
the nine widths and five text sizes. Ten of its 21 tests failed on the old rule. A wrong `px` length, answer B's length
and a highest size in `px` each make some fail. The header's height, the gap and the wrapping are layout, which the test
DOM doesn't do: only the walk covers them.

Not run: a real phone, dark mode.

Commit: the one ending in `(brief 29)`. Deploy: the page only.
