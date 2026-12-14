# Task 17: The CivicMap, Vault, sports-app and ro-housing cards go, and the text stops naming the mail admin and the VPS

**Depends on:** nothing.
**Runs before:** the next `node cli.ts gatehouse deploy`, and brief 18.
**Builder:** Sonnet: a card-list edit, the tests that pin it, and text.
**Before you start:** run `brief-board guide`.

Filed 2026-12-12. Since the estate moved to the home server on 2026-12-10, two cards point at
services that no longer run there: CivicMap (`/prm/`) and the vault (`host:vault`). Asked on
2026-12-11, the owner chose to remove both rather than reword the site line or add an "off for now"
marker. On 2026-12-14 the owner archived the sports-app and ro-housing repos, paused them and had
vps-deploy switch both off, so their cards (`/sports-app/`, `/ro-housing/`) go the same way. Bringing
any of the four back later is one entry in `content/cards.json`.

## Context

`content/cards.json` is the one card list for the page, the API and vps-deploy's check
([decisions.md](../../wiki/decisions.md), "One card list"). With the four cards gone, the site line
("Everything outside the On GitHub section runs on this server") is true again, so it stays as it
is. The mail admin card went earlier, but the README and the wiki still name it, and a few pages
still say "the VPS".

## Files you OWN

- `content/cards.json` (the `prm`, `vault`, `sports-app` and `ro-housing` entries), the CivicMap
  picture if nothing else uses it, and `content/images/sports-app.webp` and
  `content/images/ro-housing.webp`
- The tests that pin the list: `shared/src/cards.test.ts`, `shared/src/api.test.ts`,
  `server/src/features/owner-cards/routes.test.ts`, `web/scripts/check-owner-part.test.ts` (keep
  its own fixture card if it only tests the checker), and any other test that counts cards
- `README.md`, `docs/README.md`, `docs/owner-setup.md`
- `corpus/wiki/overview.md`, `corpus/wiki/card-list.md`, `corpus/wiki/sign-in.md`,
  `corpus/wiki/decisions.md` (a dated line only, see step 4), `corpus/wiki/status.md`,
  `corpus/log.md`

## Files you must NOT touch

- The looks, the page's components, the API's code (the owner part already copes with any number
  of cards)

## Steps

1. Remove the `prm` (CivicMap), `vault`, `sports-app` and `ro-housing` entries from
   `content/cards.json`, the CivicMap picture if no card uses it any more, and the sports-app and
   ro-housing pictures.
2. Update the tests to the new list: 33 cards, 32 public, the owner part only `brief-board`. Where
   a test needs a `host:` owner card to exercise `host:` links, give it its own fixture instead of
   the real list.
3. Text: the README's owner-card line, `overview.md`'s "The owner part", `card-list.md`'s rows for
   `vault`, `mail`, `sports-app` and `ro-housing` (keep its dated history paragraphs as they are), and `sign-in.md`'s walk notes name only brief-board, with one line saying
   the vault and the mail admin left with the move on 2026-12-10. "The VPS" becomes "the server"
   in the README, `docs/` and the wiki, except where a sentence is about the old VPS as history.
4. `decisions.md`: leave the entry "The owner's hosts show only after Sign in with Ward" as it is
   and add one dated line under it: 2026-12-12, the vault and the mail admin are gone, the rule
   holds for brief-board and any owner card that comes back.

## Acceptance

- `npm run check` passes.
- `grep -rn -i "civicmap\|mail admin" content README.md docs corpus/wiki` finds only the dated
  history lines; `grep -rn "VPS" README.md docs` finds nothing that describes today.
- A browser walk of the built page: CivicMap, sports-app and ro-housing aren't listed; signed in as the owner, Behind the
  scenes gains brief-board alone and the footer counts one card.

## Owner steps

- Deploy gatehouse; the API restarts with the new list.

## Owner decisions

- Settled 2026-12-11: remove both cards (rejected: rewording the site line, an "off for now" marker).
- Settled 2026-12-14: sports-app and ro-housing are paused and switched off; their cards go too.

## Outcome (2026-12-14)

Built as written. `content/cards.json` holds 33 cards (32 public); the owner part is `brief-board` alone. The
`prm`, `vault`, `sports-app` and `ro-housing` entries and their three pictures (CivicMap's, sports-app's, ro-housing's)
are gone. The four tests that counted the list now expect 33, 32 and one owner card. The two tests that exercised a
`host:` owner link (`shared/src/api.test.ts`, `server/src/features/owner-cards/routes.test.ts`) build their own
fixture: the real list with brief-board's link changed to `host:board`. `web/scripts/check-owner-part.test.ts` already
used its own fixture cards and is unchanged. Text: the README, `docs/`, and the wiki pages named in the brief; the
live-check table in `card-list.md` lost the rows of all five removed cards (the brief named four; `prm` went too).

Checks: `npm run check` exit 0 (12 test files, 84 tests, Node 24.22.1). `npm run build` with an example origin: exit 0,
the built page holds 32 cards and none of the four, the owner-part guard passes. The page on the dev server with the
fake owner API: 33 cards, brief-board added alone, footer "Signed in as the owner. 1 card added to Behind the scenes."
Not done: a walk against the real Ward (no test credential). The README's `owner-part.webp` still shows the 2026-12-07
state with the vault and the mail card (no image retakes in this brief); its alt text describes that picture.
The design sketches under `design/` still link the three deleted pictures (read only).

Deploy: from vps-deploy, `node cli.ts gatehouse all` (the page prerenders the list, the API reads it).
