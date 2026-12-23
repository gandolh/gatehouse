# Task 23: The page says Gatehouse

**Blocked by:** the owner's yes to its drawing on the design board

**Depends on:** nothing. Not beside 24, which changes the same docs.
**Runs before:** the next `node cli.ts gatehouse deploy`.
**Builder:** the session that runs it makes the drawing (step 1), because a builder can't reach the board. Then Sonnet.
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

All settled. The drawing is what the owner says yes to.

- **A line and a tag.** A 3 px line across the whole width at the top of the window, always there, and a tag that hangs from
  its right end with the word Gatehouse. The tag is 18 px high, in the look's control font, 12 px, medium weight.
- **On a phone it is a slim bar,** 20 px high and full width, with the name at its right end. A hanging tag would cover the
  section links there, which stick to the top.
- **Each look draws it from its own tokens:**

  | Look | Line and tag | Text | Shape |
  | --- | --- | --- | --- |
  | Profile | `accent` | `ground` | the tag's two lower corners 6 px |
  | Terminal | `button` (ink or amber) | `on-button` | square |
  | Ninety-six | `bar` (navy) | `on-bar`, Arimo bold | square, with the raised bevel |

- **It moves with nothing and does nothing.** No link, no animation, and `pointer-events: none`, so a click under it works.
- **What sticks makes room for it.** The section row's `top` grows by 3 px in Terminal, and the phone's by 20 px. So do the
  sections' `scroll-margin-top`, so a jump still clears the row. The tag never touches a control: the header's top padding
  grows by up to 8 px where it would. At 1280 x 800 the first row of cards still shows.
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

1. The drawing. On the board's Gatehouse page (make it if it isn't there): the top of the page in the three looks at 1280
   light, and in the three at 390 dark with the section links stuck under the bar. Show it to the owner. On their yes,
   copy it to `design/23-the-page-says-gatehouse/`, take the "Blocked by" line out and move this file to `todo/`.
2. Build the bar and the offsets, one look after another.
3. The title and the tests, then the docs.

## Acceptance

- [ ] The owner said yes to the drawing, and its copy is in the repo.
- [ ] Shots of the three looks at 1280 x 800 light and 390 x 844 dark, at the top and scrolled to the third section, beside
      the drawing. Nothing overlaps the tag, and no link in the section row is covered.
- [ ] The tag's text has at least 4.5:1 in the three looks, light and dark. Quote the six numbers.
- [ ] With scripting off the name is there. A test finds it once in the prerendered HTML, before the `<h1>`.
- [ ] `npm run check` exits 0, and so does `npm run build` with `GATEHOUSE_ORIGIN` set. `bash corpus/lint.sh` passes.

## Owner steps

- Say yes or no to the drawing on the board.
- `node cli.ts gatehouse deploy` from vps-deploy (the page only; the API doesn't change).

## Owner decisions

- Settled 2026-12-23 (owner): the name on the page, in a bar at the top that stays; the style is ours to fit to the page.
- The line with a tag, the slim bar on a phone, the title and the colours are the planner's.
