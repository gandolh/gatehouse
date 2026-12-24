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
