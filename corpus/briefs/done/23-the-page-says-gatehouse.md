# Task 23: The page says Gatehouse

**Depends on:** nothing. Not beside 24, which changes the same docs.
**Runs before:** the next `node cli.ts gatehouse deploy`.
**Builder:** Sonnet. The drawing (step 1) is made and approved.
**Before you start:** run `brief-board guide`.

Filed 2026-12-23. The owner asked for the app's name on the page, as "some kind of this bar at the top, sticky with the
name of the app", with a picture of a thin green line across the top of a page and a small tag hanging from its right end
that says "staging". How it looks here is ours to choose. The same day the owner asked that a change to an interface is
drawn on the estate redesign board first (my-personal-skills, brief 112). This is the first one done that way.

## Context

Nothing on the page says what it is called. The header shows the wordmark, which is the owner's name, and the built
page's title is the wordmark too (`web/src/entry-server.tsx:13`). "Gatehouse" is only in the repo, on the board and in
Ward.

Three things already stick to the top: the section row (`top-3` in Profile, `top-2` in Ninety-six, `top-0` in Terminal)
and on a phone the row of section links (`top-0`), in `web/src/features/cards/SectionNav.tsx`.

## Decisions

All settled. The owner said yes to the drawing on 2026-12-23. It is in `design/23-the-page-says-gatehouse/`, with its
styles in `bar.css`. Where a number here and the drawing differ, the drawing wins.

- **A line and a tag.** A 3 px line across the whole width at the top of the window, always there, and a tag that hangs from
  its right end with the word Gatehouse. The tag is 18 px high, in the look's control font, 12 px, medium weight.
- **On a phone it is a slim bar,** 20 px high and full width, with the name at its right end. A hanging tag would cover the
  section links there, which stick to the top. The bar is in the page's flow and sticks (`position: sticky`), so the header
  starts below it.
- **Each look draws it from its own tokens:**

  | Look | Line and tag | Text | Shape |
  | --- | --- | --- | --- |
  | Profile | `accent` | `ground` | the tag's two lower corners 6 px |
  | Terminal | `button` (ink or amber) | `on-button` | square |
  | Ninety-six | `bar` (navy) | `on-bar`, Arimo bold | square, with the raised bevel |

- **It moves with nothing and does nothing.** No link, no animation, and `pointer-events: none`, so a click under it works.
- **What sticks makes room for it.** The section row's `top` becomes 24 px in Profile and in Ninety-six, because at 12 and 8
  px the tag covered the row's corner. It becomes 3 px in Terminal, whose row is as wide as the window and has nothing under
  the tag. On a phone the section links stick at 20 px. The sections' `scroll-margin-top` grows by the same amounts, so a
  jump still clears the row. In Terminal the header's top padding grows by 8 px to 24 px, because the tag touched the mode
  buttons; the other two looks keep theirs. At 1280 x 800 the first row of cards still shows.
- **It is text for everyone.** The name is a real `<p>` before the header, in the prerendered HTML, so it is there with
  scripting off and a screen reader reads it once. The wordmark stays the page's `<h1>`.
- **The page's title becomes `Gatehouse | <wordmark>`.** The browser bar's colour stays the look's ground.
- **The word is in the component,** not in `content/cards.json`: the list is content, and vps-deploy and the API read it.

## Files you OWN

- A new `web/src/components/NameBar.tsx`, `web/src/App.tsx`, `web/src/components/Header.tsx` (the padding),
  `web/src/features/cards/SectionNav.tsx` (the offsets), `web/src/styles/index.css`, `web/src/entry-server.tsx`
- `web/src/page.test.tsx`
- `design/23-the-page-says-gatehouse/` (the approved drawing), `DESIGN.md`, `corpus/wiki/page.md`,
  `corpus/wiki/looks.md`, `corpus/wiki/glossary.md` (**Name bar**), `corpus/wiki/status.md`, `corpus/log.md`

## Files you must NOT touch

- `content/`, `server/`, `shared/`, and everything else in `design/`

## Steps

1. Done 2026-12-23: the drawing, the owner's yes, and its copy in `design/23-the-page-says-gatehouse/`.
2. Build the bar and the offsets, one look after another.
3. The title and the tests, then the docs.

## Acceptance

- [x] The owner said yes to the drawing, and its copy is in the repo.
- [x] Shots of the three looks at 1280 x 800 light and 390 x 844 dark, at the top and scrolled to the third section, beside
      the drawing. Nothing overlaps the tag, and no link in the section row is covered.
- [x] The tag's text has at least 4.5:1 in the three looks, light and dark. Quote the six numbers.
- [x] With scripting off the name is there. A test finds it once in the prerendered HTML, before the `<h1>`.
- [x] `npm run check` exits 0, and so does `npm run build` with `GATEHOUSE_ORIGIN` set. `bash corpus/lint.sh` passes.

## Owner steps

- Done 2026-12-23: the yes to the drawing on the board.
- `node cli.ts gatehouse deploy` from vps-deploy (the page only; the API doesn't change).

## Owner decisions

- Settled 2026-12-23 (owner): the name on the page, in a bar at the top that stays; the style is ours to fit to the page.
  The same day they said yes to the drawing.
- The line with a tag, the slim bar on a phone, the title and the colours are the planner's.

## Outcome

Done 2026-12-23, the commit ending in "(brief 23)". `web/src/components/NameBar.tsx` draws the bar; the title is
`Gatehouse | <wordmark>`. `npm run check` and the build with a made-up `GATEHOUSE_ORIGIN` exit 0.

- **Contrast** of the name on the built page, light and dark: Profile 5.26 and 8.73, Terminal 17.12 and 10.98,
  Ninety-six 15.09 and 6.97: the drawing's numbers.
- **Shots:** headless Chromium on the preview, twelve (three looks, both sizes, top and third section), compared with
  the drawing and kept out of the repo. No control sits under the tag at the top; the section row's links are all
  uncovered. On a phone the cards scroll under the slim bar, as they do under any bar that stays.
- **Differences from the drawing:** the bar's layer is 15, not 60, so the focused skip link stays above it. The offsets
  apply where the row sticks (from 900 px) rather than from 768, and Terminal's header room from 640. In the Terminal
  picture the first section starts 24 px lower than on the built page, which keeps the distance the page had before,
  plus the header's 8 px.
- **Outside the files listed:** `web/src/features/cards/CardSection.tsx`, where the sections' scroll margin lives.
- The title has no test: `head()` reads the card module, which the test run can't load. It was read in the built HTML.
