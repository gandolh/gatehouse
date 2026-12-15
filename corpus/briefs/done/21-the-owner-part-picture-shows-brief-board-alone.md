# Task 21: The README's owner-part picture shows brief-board alone

**Depends on:** nothing. Brief 17 is built, so `content/cards.json` already has the new owner part.
**Runs before:** nothing.
**Builder:** Sonnet: one retaken picture and the lines that describe it.
**Before you start:** run `brief-board guide`.

Filed 2026-12-15 from the todo
[the-owner-part-picture-shows-the-old-cards](../../todos/the-owner-part-picture-shows-the-old-cards.md).

## Context

The README's "The owner signed in" picture (`docs/images/owner-part.webp`, taken 2026-12-07) still shows seven
cards in Behind the scenes, Vault and Mail among them, and its alt text names them. Since
[brief 17](../done/17-the-civicmap-and-vault-cards-go.md) the owner part adds brief-board alone, and the footer
counts one card.

The picture comes from the fake owner API (`npm run dev:fake -w @gatehouse/web`), which reads
`content/cards.json` (`web/scripts/fake-owner-api.ts`), so a retake shows today's list. No Ward sign-in is needed.

The picture is taken the same way as before: the state, size and method in the `owner-part.webp` row of
`docs/images/shots.md` (Profile, light, 1280 x 800 @2x, the fake API's `owner` scenario,
`localStorage.setItem('gatehouse.owner', '1')`, reload, `#estate` scrolled into view, Playwright's Chromium, then
`ffmpeg -c:v libwebp -quality 80`).

## Files you OWN

- `docs/images/owner-part.webp`
- The picture's alt text in `README.md` (line 33 on 2026-12-15)
- The `owner-part.webp` row of `docs/images/shots.md`: its "Shows" cell ("the owner's three cards") and its "Taken"
  date
- `corpus/log.md`

## Files you must NOT touch

- `content/cards.json`, the page's code, the other four pictures, `design/`

## Steps

1. Start `npm run dev:fake -w @gatehouse/web` as a background task and take the picture as the `shots.md` row says.
2. Look at the picture: Behind the scenes shows brief-board as the only owner card, and nothing names Vault, Mail
   or CivicMap.
3. Rewrite the README's alt text to describe the new picture, and update the `shots.md` row's "Shows" cell and date.
4. Stop the dev server you started.

## Acceptance

- `docs/images/owner-part.webp` shows Behind the scenes with brief-board as the one owner card.
- `grep -n -i "vault\|mail" README.md docs/images/shots.md` finds nothing that describes today.
- `npm run check` passes.
- `bash corpus/lint.sh` is clean.

## Owner steps

- None. The README and its pictures aren't served, so nothing deploys; the end move is to done.

## Owner decisions

All settled. None is open.

- The sketches under `design/sketches/` stay as they are. They still name the three deleted card pictures, but they
  are a read-only record of the 2026-12 redesign (the todo's own call, 2026-12-14).

## Outcome (2026-12-15)

Retook `docs/images/owner-part.webp` (commit 47ec674) the way the `shots.md` row says: fake API `owner` scenario, Profile, light, 1280 x 800 @2x, Playwright's Chromium, `ffmpeg -c:v libwebp -quality 80`. Behind the scenes shows five cards, brief-board the only owner one; nothing names Vault, Mail or CivicMap. The README alt text and the `shots.md` row ("Shows" cell, date) now describe it. `npm run check` exit 0. Nothing deploys.
