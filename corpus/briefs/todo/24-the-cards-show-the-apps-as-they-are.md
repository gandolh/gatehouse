# Task 24: The cards show the apps as they are

**Depends on:** my-personal-skills 111, which takes a picture of every app as it is now. Wait for its pictures instead of
starting every app a second time. Not beside 23, which changes the same docs.
**Runs before:** the next `node cli.ts gatehouse deploy`.
**Builder:** Sonnet: the list, the pictures and the counts.
**Before you start:** run `brief-board guide`.

Filed 2026-12-23, when the owner asked for Gatehouse to be refreshed. It takes in
[task 18](../blocked/18-an-orangery-card.md), the Orangery card, whose condition is met: Orangery went out on 2026-12-22
and its art is in.

## Context

The card list has 33 cards. Most of their pictures were taken on 2026-11-23, and the apps have had a month of work since.
Two apps the server answers have no card: Orangery, and Lectern, which vps-deploy's card check warns about at every run.

## Decisions

All settled. None is open.

- **Two new cards, each with a picture:**
  - `orangery` after `almanac` in Apps for home, as task 18 describes it: `/orangery/`, `sign-in`, `public`.
  - `lectern` at the end of Games and toys: `host:lectern`, `open`, `public`, no `source` because its repo is private.
    Blurb: "Learn Python by doing: short lessons, and exercises checked in your browser." The section's line becomes "Play or
    learn in the browser, no account needed."
- **`oriel` joins On GitHub,** as a `repo` card: a terminal in the browser for sessions that keep running. It runs on the
  owner's computer, and its repo is public.
- **No card for** Prism Rust, which has no window yet, nor for the ImbatranimOS page until vps-deploy 81 puts it online.
- **The archived repos stay** (SocialEvents, hackathons, mini-projects). Their pages still open, and the cards say what they
  are.
- **Every picture is looked at against the app as it is now.** One that shows an older screen is retaken: the main screen,
  light, 1280 x 800, scaled to 800 x 500, WebP at quality 82, the app's own demo data and no real name. One that still
  matches stays, so the diff shows what changed.
- **Every blurb and See more text is read against the app's README.** A sentence that is no longer true is corrected with the
  `unslop` skill. A true one stays as it is.
- **The words "Games and toys" stay.**

## Files you OWN

- `content/cards.json`, `content/images/`, the tests that count cards
- `docs/images/` and its `shots.md`, `README.md` (alt texts, the status line)
- `corpus/wiki/card-list.md`, `corpus/wiki/status.md`, `corpus/log.md`, and the move of task 18 to `superseded/` with a line
  that names this one

## Files you must NOT touch

- `web/src/`, `server/`, `shared/src/`, `design/`, `DESIGN.md`. Any other repo.

## Steps

1. Lay each picture beside the app's current main screen, from my-personal-skills 111's run, and list which differ. For an
   app that run didn't cover, take the shot yourself, the way `card-list.md` says.
2. Replace those, add the two cards and the repo card, and correct the texts.
3. The counts in the tests, `card-list.md`, `status.md` (its owner step still says three owner cards) and the README
   ("Lists 39 cards"; added 2026-12-23 by the third improvements sweep).
4. Retake the five README pictures by `shots.md`.
5. Open each public card once, logged out, and correct the live check's table and its date.

## Acceptance

- [ ] 36 cards, 35 of them public. vps-deploy's card check passes with no warning about Lectern.
- [ ] A table in the outcome note: every picture, kept or retaken, with the reason in three words.
- [ ] No picture shows a real person's name, an address or a domain. Each new one was looked at in full size.
- [ ] The three looks at 1280 and 390, Cards and Compact: no card is cut off by the new texts.
- [ ] `npm run check` exits 0, and `npm run build` passes the owner-part guard. `bash corpus/lint.sh` passes.

## Owner steps

- `node cli.ts gatehouse all` from vps-deploy.

## Owner decisions

- Settled 2026-12-23 (owner): refresh Gatehouse. Which cards join and where they go are the planner's calls. Moving a card
  is one line in `content/cards.json`.
