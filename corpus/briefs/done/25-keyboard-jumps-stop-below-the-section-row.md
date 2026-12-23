# Task 25: Keyboard jumps stop below the section row

**Depends on:** none. Task 24 edits the card list and the pictures, no file of this brief.

**Builder:** Sonnet: scroll margins in one stylesheet and two components.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

A visitor who uses the keyboard loses sight of where they are. The skip link and Shift+Tab bring titles and buttons to
the top of the window, where the section row covers them.

Measured in headless Chromium on the built page, in all three looks:

- **The skip link** ("Skip to the cards") puts the first section's title 28 px from the top (12 px in Ninety-six on a
  phone). The row covers the first 129 px in Profile, 104 in Terminal and 120 in Ninety-six at 1280 px, and 66 to 80
  px at 390 px. The title is hidden each time.
- **Shift+Tab from the footer** passes 82 links and buttons in the cards. At 390 px, 31 to 34 of them get the focus
  while the row hides them completely. At 1280 px it is 28 in Ninety-six, 2 in Profile and none in Terminal.

The sections already have a `scroll-margin-top` that clears the row, so a click on a section link lands right. `<main
id="cards">` (`web/src/features/cards/CardListing.tsx:57`), where the skip link points, has none. Neither have the
links and buttons in the cards. WCAG 2.2 asks for this at level AA (2.4.11, Focus Not Obscured).

## Decisions

All settled. None is open.

- **`main` gets the same scroll margin as the sections:** 80 px below 640 px, 60 up to 900 px, then 104 in Profile, 95
  in Terminal and 108 in Ninety-six.
- **The links and buttons inside `main` get 32 px more than that.** A section has 28 px of padding above its title, so
  the section's own number would leave 24 to 26 of the 82 half covered on a desktop. With 32 px more, none is covered
  at 1280 or 390 px in any look.
- **No `scroll-padding-top` on the page.** It was tried. It fixes both faults, but then the page jumps about 400 px
  when a filter or link in the stuck row gets the focus.
- **The numbers live in one place,** a variable in `web/src/styles/index.css` set by width and look. The sections,
  `main` and the controls read it.
- **Nothing moves on the screen** until someone jumps or tabs.

## Files you OWN

- `web/src/features/cards/CardListing.tsx`, `web/src/features/cards/CardSection.tsx`, `web/src/styles/index.css`
- `corpus/wiki/page.md` and `DESIGN.md`, the sentences about `scroll-margin-top`

## Files you must NOT touch

- `web/src/features/cards/SectionNav.tsx`, `web/src/components/NameBar.tsx`, `content/`, `server/`

## What to do

1. Move the sections' four numbers into the variable. Check that a section link still stops where it did.
2. Give `main` the variable, and its links and buttons the variable plus 32 px.
3. Walk the built page in a headless browser at 1280 x 800 and 390 x 844, in the three looks: the skip link, then
   Shift+Tab from the footer's first link up to the first card. For each step compare the focused element's top with
   the bottom of the stuck row.
4. Update the two docs.

## Acceptance

- After the skip link, the first section's title is whole and below the row, in the three looks at both sizes.
- Shift+Tab through the cards never focuses a link or button that the row covers, fully or in part.
- With the page scrolled to 2500 px, focusing a section link or a View option in the stuck row leaves it at 2500 px.
- A section link stops at the same height as before.
- `npm run check` exits 0. Deploy step: web only, the owner's.

## Outcome (2026-12-24)

Built as written. The four numbers are `--jump-margin` in `web/src/styles/index.css`; the sections and `main` read it,
and the links and buttons in `main` read it plus 32 px. No unit test: the behaviour is layout, which the test DOM does
not do. It was checked with a headless Chromium walk of the built page, in the three looks at 1280 x 800 and
390 x 844, run on the build before the change (every skip link hid the title, and 10 to 39 of the 88 stops were
covered in five of the six cases) and after it (title whole below the row, no stop covered). With the 32 px taken out
again, 23 to 25 stops were covered at 1280 px. A section link stops at the same height as before. At 2500 px a focused
section link does not move the page, nor does a View option at 1280 px; at 390 px the View control is not in the stuck
row (it scrolls away, as before), so focusing it scrolls to it, the same as before.

Commit: the one ending in `(brief 25)`. Deploy: the page only.
