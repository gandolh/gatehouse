# Task 28: A link to Gatehouse shows a title and a picture in a chat

**Blocked by:** the owner's yes to its drawing on the design board

**Depends on:** none.

**Builder:** Sonnet: a handful of tags written by the build step that is already there, one picture and a test.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

The page is made for people who arrive from a link. A link to it pasted into a chat shows the bare address and nothing
else: the page's head has a title and no description and no `og:` tags (`web/index.html:40`). Chat apps build their
preview card from those tags. That is how the Open Graph tags work, and it was not run against a chat app.

The owner's call of 2026-12-23: yes to a preview, drawn first.

**To draw:** the picture itself at 1200 by 630, and a chat message with the link as it looks today and with the card.
A chat app can't be run in a copy, so the message is rebuilt.

## Decisions

All settled. None is open.

All settled. None is open.

- **The build step `gatehouse-head` writes the tags** (`transformIndexHtml`, `web/vite.config.ts:115`). Chat apps need
  the picture's address whole, with the origin, so the step reads the origin with `gatehouseOrigin`, as the card step
  beside it does (`web/vite.config.ts:19-31`, `:50`).
- **The tags:** `description`, `og:type` (`website`), `og:title`, `og:description`, `og:url` (the origin and `/`,
  where the page answers), `og:image`, `og:image:width` (1200), `og:image:height` (630), `og:image:alt` and
  `twitter:card` (`summary_large_image`).
- **The title is "Gatehouse".** The sentence is "Every app, site and docs page on this server, as grouped cards."
- **The picture is one file in the repo, `content/share.png`,** 1200 by 630: the top of the page in the Profile look,
  light, with the cards of `content/cards.json`. PNG, because not every chat app takes WebP.
- **The build step emits it, as it emits the favicon** (`this.emitFile` in `generateBundle`,
  `web/vite.config.ts:113`). The repo has no `public/` folder on purpose (`corpus/wiki/architecture.md`, "Addresses"):
  every file is fingerprinted under `/gatehouse/assets/`. So `og:image` is the origin, the base and the emitted file's
  name, and a retaken picture gets a new address, which a chat app's cache needs.
- **The path check reads `og:image` too** (`web/scripts/check-paths.ts`): the address must be the origin followed by
  `/gatehouse/`, and name a file in `web/dist/`. The origin is the one exception to "each reference starts with
  `/gatehouse/`", and only for this tag. It stays under 300 KB, because some chat apps show a large picture only below
  about that size. That limit is from their documentation, not from a run.
- **It is taken the way the README's pictures are** (`docs/images/shots.md`), and gets a row in that table. It is
  retaken when the top of the page changes.
- **One picture for all three looks.** A link carries no look for the chat app to read.
- **In the dev server no tags are added,** as the step does today when there is no bundle.

## Files you OWN

- `web/vite.config.ts`, `content/share.png` (new)
- `web/scripts/check-paths.ts`, `web/scripts/check-paths.test.ts`
- `docs/images/shots.md` (one row)
- `corpus/wiki/page.md` (the head's tags), `corpus/wiki/architecture.md` (the path check's new line)

## Files you must NOT touch

- `web/index.html`, the three looks, `content/cards.json`, `content/images/`

## What to do

1. Write the failing tests in `web/scripts/check-paths.test.ts`: a built page with no `og:image` fails the check, one
   whose `og:image` doesn't start with the origin and `/gatehouse/` fails, one that names a file missing from the
   build fails, and a file that isn't 1200 by 630 or is over 300 KB fails (the PNG's size is in its first 24 bytes).
2. Add the tags and the emitted picture to the build step, and the `og:image` rule to the path check. The check gets
   the origin the same way the build does.
3. Take the picture as `docs/images/shots.md` says, at 1200 by 630, and add its row.
4. Build with a made-up origin and read the head.

## Acceptance

- A build with `GATEHOUSE_ORIGIN=https://example.org` has `og:image` as `https://example.org/gatehouse/assets/` and
  the emitted file's name, the file is in `web/dist/`, each tag of the list is in the head once, and the build's path
  check passes.
- The picture and the words are the ones in the drawing.
- After the deploy the owner pastes the link into one chat and sees the card. No test can ask a chat app.
- `npm run check` exits 0. Deploy step: the page's, the owner's.
