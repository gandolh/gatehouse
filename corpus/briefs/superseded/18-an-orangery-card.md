Superseded on 2026-12-23 by [task 24](../done/24-the-cards-show-the-apps-as-they-are.md), which added the Orangery card.

# Task 18: An Orangery card

**Blocked by:** Orangery is deployed (vps-deploy's `orangery` stack has gone out) and its plant
art is in (orangery brief 04), so the card's picture shows the real page.

**Depends on:** 17 (the card counts in the tests change there first).
**Runs before:** the next `node cli.ts gatehouse deploy` after Orangery's.
**Builder:** Sonnet: one card, one picture, the counts.
**Before you start:** run `brief-board guide`.

Filed 2026-12-12, when the orangery repo started.

## Context

Orangery is the owner's water tracker at `/orangery/`: four boxes a day and a plant that grows on
full days, signed in with Ward. It has Almanac's shape, so its card does too: a sign-in app in the
public part, with a picture, a blurb, a longer text and its GitHub link.

## Files you OWN

- `content/cards.json` (one `orangery` entry, beside Almanac's), its picture in the card images
- The tests that count cards
- `corpus/wiki/card-list.md`, `corpus/wiki/status.md`, `corpus/log.md`

## Files you must NOT touch

- Everything else

## Steps

1. Add the card: `id` `orangery`, name Orangery, `href` `/orangery/`, `access` `sign-in`, `part`
   `public`, `docs` none, `source` the orangery repo on GitHub. Blurb, one line: a water tracker
   where a plant grows on days with four bottles. More, one or two lines: four boxes a day, coins
   from the streak buy new plants, one evening reminder. Run them through the unslop skill.
2. The picture: the Today page logged in with seeded data, light, 1280 x 800, taken the way
   `card-list.md` says the others were, with no personal data in it.
3. Update the counts in the tests and the card table in `card-list.md`.

## Acceptance

- `npm run check` passes, and vps-deploy's card check passes against the live routes.
- A browser walk shows the card in its section with its picture, in all three looks.

## Owner steps

- Deploy gatehouse.

## Owner decisions

- None open. The card follows Almanac's (public part, sign-in), a controller's call made
  2026-12-12; the owner can move it to the owner part by changing one field.
