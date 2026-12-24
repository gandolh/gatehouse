# Task 28: A link to Gatehouse shows a title and a picture in a chat

**Drawing:** design/28-a-link-to-gatehouse-shows-a-title-and-a-picture/, approved 2026-12-23. Where a number here and
the drawing differ, the drawing wins.

**Depends on:** none.

**Builder:** Sonnet: a handful of tags written by the build step that is already there, one picture and a test.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

The page is made for people who arrive from a link. A link to it pasted into a chat gets no picture: the built page's
head has a title and a description (`head()` in `web/src/entry-server.tsx:13-15`, written in by
`web/scripts/prerender.ts`) and no `og:` tags. Chat apps build their preview card from those tags. Without them some
show the bare address and others a small card of text. That is how the Open Graph tags work, and it was not run
against a chat app.

The owner's calls of 2026-12-23: yes to a preview, drawn first, and then yes to the drawing.

**Drawn:** the picture itself at 1200 by 630 (`share.jpg` in the drawing's folder), and a chat message with the link as
it looks today and with the card. A chat app can't be run in a copy, so the message is rebuilt.

## Decisions

All settled. None is open.

- **The card repeats the page's own words.** `og:title` is the page's title and `og:description` is its description,
  the two strings `head()` already writes. No new sentence is written, so the card can't drift from the page.
- **`head()` writes the two tags that repeat its words** (`web/src/entry-server.tsx:13-15`). **The build step
  `gatehouse-head` writes the rest** (`transformIndexHtml`, `web/vite.config.ts:115`): `og:type` (`website`),
  `og:url` (the origin and `/`, where the page answers), `og:image`, `og:image:width` (1200), `og:image:height` (630),
  `og:image:alt` ("The Gatehouse page: one card for each app, in sections") and `twitter:card`
  (`summary_large_image`). Chat apps need the picture's address whole, with the origin, so the step reads the origin
  with `gatehouseOrigin`, as the card step beside it does (`web/vite.config.ts:19-31`, `:50`).
- **The picture is one file in the repo, `content/share.jpg`,** 1200 by 630: the top of the page in the Profile look,
  light, with the cards of `content/cards.json`. A JPEG at quality 85, because not every chat app takes WebP and the
  same picture as a PNG is too heavy: measured on 2026-12-23 from a build of this repo, 396 KB as PNG and 127 KB as
  JPEG.
- **It stays under 300 KB,** because some chat apps show a large picture only below about that size. That limit is
  from their documentation, not from a run.
- **The build step emits it, as it emits the favicon** (`this.emitFile` in `generateBundle`,
  `web/vite.config.ts:113`). The repo has no `public/` folder on purpose (`corpus/wiki/architecture.md`, "Addresses"):
  every file is fingerprinted under `/gatehouse/assets/`. So `og:image` is the origin, the base and the emitted file's
  name, and a retaken picture gets a new address, which a chat app's cache needs.
- **The path check reads `og:image` too** (`web/scripts/check-paths.ts`): the address must be the origin followed by
  `/gatehouse/`, and name a file in `web/dist/`. The origin is the one exception to "each reference starts with
  `/gatehouse/`", and only for this tag.
- **It is taken the way the README's pictures are** (`docs/images/shots.md`), with Playwright's JPEG output in place
  of the WebP step, and gets a row in that table. It is retaken when the top of the page changes.
- **One picture for all three looks.** A link carries no look for the chat app to read.
- **In the dev server no tags are added,** as the step does today when there is no bundle.

## Files you OWN

- `web/vite.config.ts`, `web/src/entry-server.tsx` (`head()` only), `content/share.jpg` (new)
- `web/scripts/check-paths.ts`, `web/scripts/check-paths.test.ts`
- `docs/images/shots.md` (one row)
- `corpus/wiki/page.md` (the head's tags), `corpus/wiki/architecture.md` (the path check's new line)

## Files you must NOT touch

- `web/index.html`, `web/scripts/prerender.ts`, the three looks, `content/cards.json`, `content/images/`

## What to do

1. Write the failing tests in `web/scripts/check-paths.test.ts`: a built page with no `og:image` fails the check, one
   whose `og:image` doesn't start with the origin and `/gatehouse/` fails, one that names a file missing from the
   build fails, and a file that isn't 1200 by 630 or is over 300 KB fails (a JPEG's size is in its frame header, the
   segment that starts with `FF C0` or `FF C2`).
2. Add the two tags to `head()`, the others and the emitted picture to the build step, and the `og:image` rule to the
   path check. The check gets the origin the same way the build does.
3. Take the picture as `docs/images/shots.md` says, at 1200 by 630 and a device scale of 1, and add its row.
4. Build with a made-up origin and read the head.

## Acceptance

- A build with `GATEHOUSE_ORIGIN=https://example.org` has `og:image` as `https://example.org/gatehouse/assets/` and
  the emitted file's name, the file is in `web/dist/`, each tag of the list is in the head once, and the build's path
  check passes.
- `og:title` and `og:description` hold the same text as the page's title and description.
- The picture is the one in the drawing, retaken if the top of the page changed since.
- After the deploy the owner pastes the link into one chat and sees the card. No test can ask a chat app.
- `npm run check` exits 0. Deploy step: the page's, the owner's.

## Outcome (2026-12-24)

Built as drawn, in the commit ending "(brief 28)".

- The head of a build with `GATEHOUSE_ORIGIN=https://example.org` holds each tag once, and the path check passes.
  `content/share.jpg`, retaken from that build, is byte for byte the drawing's picture: 127,252 bytes.
- `gatehouseOrigin` moved from `web/vite.config.ts` to `web/scripts/origin.ts`, a file this task did not list, so the
  build and the path check read the origin the same way. `checkPaths` now takes the origin as its second argument.
- "Under 300 KB" is checked as at most 300,000 bytes.
- The path check's tests cover `og:image`. No unit test covers the tags `head()` and the build step write; they were
  read in the built page.
- Not run: any chat app. After the deploy (the page only) the owner pastes the link into one chat and sees the card.

