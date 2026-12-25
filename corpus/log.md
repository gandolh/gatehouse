# Log

## [2026-11-23] decision | The page at the root, grilled and sketched

The owner asked for a page at the root of the domain listing every app as grouped cards, "something
similar to my GitHub profile", "dev-ish, or maybe something retro 80-90s". A grill settled the
scope (what the server answers, plus five repos On GitHub), the sections, See more inside the card,
nothing live, English only, the access labels, and that the owner's four hosts show only after Sign
in with Ward, from an API. That split made the page a repo of its own, named Gatehouse. Three
directions were sketched (Profile, Terminal, Ninety-six), critiqued and fixed; the owner chose to
ship all three, Profile by default. See [wiki/decisions.md](wiki/decisions.md).

## [2026-11-24] start | Repo, corpus and briefs 01-09

The plan of 2026-11-24 checked the facts against vps-deploy (every card's link matches a served
route; showcase is gone; the Mercatus card takes its new name) and made the technical calls: a
static Astro page, the page at exactly `/` with its files under `/gatehouse/`, one card list, a
Fastify API on 8815 behind Sablier, visitors never calling it, and a build guard against owner
cards in the HTML. The repo was started with the cleaned design references in `design/`, the card
list in `content/cards.json` with its pictures, this corpus, and briefs 01 to 09. vps-deploy's
brief 34 covers the deploy side. Nothing built.

## [2026-11-24] decision | A first visit opens in light

The sketches draw the mode control with System pressed, and the planner left the first visit's
mode open. The owner's estate-wide answer of 2026-11-10 already settles it: every app with a
Light / Dark / System switch opens a first visit in light (the `base-ui` skill's rule 14), with
3D-sandbox and the client sites as the only exceptions. Brief 03 now builds light first, and the
question left `open-questions.md`. Found in the controller's design read of briefs 03 to 06.

## [2026-11-24] decision | The page stack moves from Astro to React (owner, 2026-11-24)

The owner asked for React instead of Astro. Brief 01's first run, written for Astro, was stopped
before its first commit; its uncommitted work stays in the tree for the next run. The page is now
React 19.2.8 on Vite 8.3.5 with Base UI 1.9.0 and Tailwind 4.3.5, the estate's pins, rendered to
HTML at build time (client build, SSR build, a prerender script) and hydrated, so every public card
and its See more text still work with scripting off. What changed:

- `wiki/decisions.md`: "A static Astro page, no React" is superseded by "A React page on Vite,
  rendered at build time". A new entry: `data-theme` holds the mode, as the `base-ui` skill's rule
  14 names it, and the word stays mode. The glossary's mode entry says so.
- `wiki/architecture.md`: Vite's `base` (build only) in place of Astro's `assetsPrefix`; the build
  steps and hydration; a public-only card module, so the owner cards can't reach the scripts; the
  path check's scope; the build guard reading scripts as well as HTML; the owner part rendered by
  the same Card component after mount, in place of the `<template>`.
- `wiki/open-questions.md`: Vite's base and the prerender (brief 01), and See more with scripting
  off under Base UI (brief 03). `routing.md`: the `base-ui` skill, the house-style shape for React.
- Briefs: 01 (React on Vite, the pins, the path check, strict `check-base-ui`, nothing Astro left,
  the root `CLAUDE.md` rewritten), 02 (a browser-safe barrel, and formatting `content/cards.json`),
  03 (React components on Base UI, the card module, hydration, See more, the guard over every
  built file), 04 and 05 (radio groups and look variants), 06 (the owner cards through the Card
  component, the answer's schema in `shared`), 07 (no Ward React hooks; the answer's schema). 08
  and 09 were checked and needed nothing.
- vps-deploy's brief 34 now names the page as a React page rendered at build time.

## [2026-11-24] done | Brief 01: the skeleton and the house-style harness

Built for the React page after the stack change: the three workspaces with the house-style 1.3.0
harness (`check-base-ui` strict from the start), the API's settings, error plugin and
`GET /v1/health`, and a placeholder page in React on Vite, prerendered into `web/dist/index.html`
and hydrated. Step 1 settled the open question on a scratch app: `base: "/gatehouse/"` puts every
file the page loads under `/gatehouse/`, the SSR render names the client build's files, and no
`public/` folder is needed. The preview needs the base too, so it applies to the build and the
preview, and the preview shows the page at `/gatehouse/`. The build ends with a path check that
fails on any URL outside the prefix. Node 24.2 is the floor, for `import.meta.main`. Open: the
vendored house-style LICENSE holds the account name, asked on the board. Findings in
[wiki/architecture.md](wiki/architecture.md) and [wiki/open-questions.md](wiki/open-questions.md).

## [2026-11-24] done | Brief 02: the card list's schema, links, pictures and live check

Added the zod schema, `loadCards` (behind `@gatehouse/shared/load`, so the barrel stays free of
`node:`), `publicCards` / `ownerCards`, `resolveLink` and `displayAddress` to `shared`, with tests for
every rule in [wiki/card-list.md](wiki/card-list.md). `cards.json` was formatted with Prettier (only the filter
labels changed layout) and left `.prettierignore`. The Mercatus picture was retaken logged out, cropped above the
page's cookie notice. All 33 non-GitHub access labels were read live and held, so none changed; the
table is in the card-list page.

## [2026-11-24] done | Brief 03: the public page in Profile

Built the page in Profile from sketch A: `DESIGN.md` as the locked system for all three looks; a Vite plugin that
gives the page the public cards only (links resolved, pictures fingerprinted with their sizes); the header, section
row, sections, cards and footer on Base UI radio groups and Tailwind tokens, with Terminal's and Ninety-six's
elements in the markup, hidden; the head script with `data-look`, `data-theme` and `data-scripted`; hydration that
reads them only after mount, tested in jsdom with the real head script; and a build guard over every built file.
The open question is answered: Base UI's Collapsible can't show its text without scripts, so See more is a
hand-built disclosure. Geist comes from the variable Fontsource packages, so headings draw at 650 where the renders
drew 700. Findings in [wiki/page.md](wiki/page.md).


## [2026-11-24] change | The Grafana card leaves the card list

The owner took monitoring (Prometheus, Grafana and the exporters) off the box on 2026-11-24, until a
stronger machine exists (vps-deploy's briefs 35 and 36). The `grafana` card, one of the four
owner-part cards, would point at a host the box no longer serves, and vps-deploy's card check would
flag it. It is gone from `content/cards.json`: 37 cards, and the owner part is brief-board, the vault
and the mail admin. The tests, card-list.md, overview, decisions, glossary and brief 06 follow.

## [2026-11-24] build | Brief 04: the look switcher and Terminal

The footer's look switcher (a Base UI `RadioGroup`, the pick kept as `gatehouse.look`) and the Terminal look:
tokens under `data-look="terminal"`, the skin as the `terminal:` variant on the components, IBM Plex Mono and Sans
from `@fontsource` (latin and latin-ext only). Ahead of it, brief 03's design-critic fixes: headings at 700 with
DESIGN.md's weight line corrected, the switch pressed from the first frame (`pressed` variants and a
`data-hydrated` mark), a Geist preload and a favicon. The preload is an inline script that adds the link only in
Profile, so Terminal never fetches Geist. Findings in [wiki/page.md](wiki/page.md).

## [2026-11-24] build | Brief 05: Ninety-six

The third look: tokens under `data-look="ninety-six"`, the skin as the `ninety-six:` variant, bevels as theme shadows
over colour tokens, Pixelify Sans, Arimo and Cousine from `@fontsource` (latin and latin-ext), a 3 px focus ring.
Only its own fonts download in it. sloplint clean in light and dark. Findings in [wiki/page.md](wiki/page.md).

## [2026-11-24] build | Brief 06: Owner sign-in and the owner part, against a fake API

The page's side of the owner part: Owner sign-in in the footer (the look's quiet button), the owner's cards in Behind
the scenes from the API's answer (drawn by the same Card, counted by the section, the filters and Terminal's item
count), and the states (waking, signed in, refused, Ward unreachable, not the owner, failed, signed out again). The
answer's schema and `ownerCardsAnswer` live in `shared` for brief 07's route. The calls load on demand, so a visitor
downloads neither them nor zod, and a visitor's page makes no API request. A dev-only fake API answers the four
routes (`GATEHOUSE_FAKE`, `npm run dev:fake -w @gatehouse/web`). Ahead of it, briefs 04 and 05's design-critic fixes
(Ninety-six's inline label and bold primary, Terminal's full-bleed row and spacing, compact sections). The brief is in
done/ while its ticket waits at Ready for test for the owner's judgement and a question on the footer's layout.
Findings in [wiki/owner-part.md](wiki/owner-part.md) and [wiki/looks.md](wiki/looks.md).

## [2026-11-24] build | Brief 07: the owner API and its container

Sign in with Ward as the only way in, checked first: with no local account the API starts and local sign-in fails
for any name, and a first Ward sign-in makes the user with the grant's role, copied once (Ward refuses a user with
no grant, so the stuck case is a first sign-in under another role). ward-auth 1.1.0 vendored in `server/vendor/ward/`
(sums checked); the session guard and the library's routes under `/auth`; `GET /v1/owner/cards` answers `admin` the
three owner cards with their links resolved against `PUBLIC_ORIGIN`. The container (`gatehouse-api` on 127.0.0.1:8815,
data at `/data`), not built here; `docs/owner-setup.md` is vps-deploy's spec. The open question on Ward-only
sign-in is closed. Findings in [wiki/sign-in.md](wiki/sign-in.md).

## [2026-11-24] decision | The owner approved the design; vendored Ward joins the naming exceptions

The owner approved brief 06's screens: the look switcher, the Owner sign-in entry, the owner part's states and the
stacked footer stay as built ([open-questions.md](wiki/open-questions.md)). Brief 07's board question answered by
the controller: `server/vendor/ward/` joins `CLAUDE.md`'s exceptions to the no-account-names rule, because its
banners and LICENSE name the library's source repo and its SHA256SUMS keep the copy byte-identical, as in every
other app that vendors it.

## [2026-11-24] build | Brief 08: the owner part walked end to end against the local Ward

The page and the real API (`npm run dev`) against the local Ward, with three throwaway Ward users: the owner
(`admin`), a user with another grant, and one with none. Every state brief 06 drew matched in Profile at 1280 x 800:
signed in with the three owner cards, a reload (the session held; a reload past 30 s made the first real Ward check),
sign-out, not the owner (403), the no-grant refusal (Ward calls back with `access_denied`), Ward unreachable on a
fresh sign-in, and no request to `/gatehouse-api` without the hint, even with a session cookie. One difference, fixed:
with a live session and Ward down, the owner route answers 401 with `reason: ward_unavailable` and keeps the session;
the page now shows the Ward unreachable words with Try again and Sign out and keeps the hint, where it used to drop
it without a word. A cancel at Ward reads as the refusal (both arrive as `access_denied`). Ready for deploy with
vps-deploy's brief 34. Findings in [wiki/sign-in.md](wiki/sign-in.md).

## [2026-11-24] build | Brief 09: the README and docs

Wrote `README.md` and `docs/` (an index, getting-started, architecture with a Mermaid flow, design) to the readme-docs
standard, linking `docs/owner-setup.md` and the walk on `wiki/sign-in.md`. Four webp shots in `docs/images/` (Profile
light as the hero, Terminal dark on a phone, Ninety-six light, the owner signed in), taken from the dev page with the
fake API, with `shots.md` for retaking them. The header's wordmark shows in the shots: it is `content/cards.json`'s
accepted exception. Done on the board: nothing deploys before vps-deploy's brief 34.

## [2026-11-24] todo | Briefs 10 and 11 from the owner's grill

The owner chose to tell a cancel at Ward from a refusal (brief 10: Ward's library maps its cancel to `cancelled`,
version 1.2.0, re-vendored here, a quiet line on the page) and to give Tavi's new site a card in "Sites for other
people" with its first deploy (brief 11). The owner also kept the stacked footer and the Ward-down state as built.

## [2026-11-24] build | Brief 10: a cancel at Ward reads as a cancel

Back to Gatehouse on Ward's login page used to land as a refusal, because both arrive as `access_denied`. Ward's
library is now 1.2.0. It compares Ward's description of a cancel with a constant from Ward's own source and answers
`cancelled`, so Ward's routes stay as they were and its server needs no deploy. Ward has two local commits, not
pushed. The copy here is re-vendored and its sums check. The footer says "Sign-in cancelled." in the muted style,
without focus, and drops the hint. Walked against the local Ward: a cancel from the form and from the chooser showed
the quiet line, a user with no grant still got the refusal, and the owner still signed in. Other apps see a cancel as
`access_denied` until each re-vendors. The 1.2.0 sums sit with the staged copy, not in a repo, because Ward ignores
its build folder. Done on the board. Findings in [wiki/owner-part.md](wiki/owner-part.md).


## [2026-11-24] build | Brief 12: a card for Gazette

Gazette, the monthly social-media report app, is on the front page: a sign-in card in Apps for home at `/gazette/`,
with a picture cropped from the app's own README shots so no brand or person's name is readable. The card tests and
the counts in the card-list page moved by one (38 cards, 35 public). `npm run check`, the build guard and
vps-deploy's card check pass. Ready for deploy after the gazette stack.

## [2026-11-24] build | Brief 11: a card for Tavi's site

Tavi Ceasornicaru is on the front page: an open card in Sites for other people at `/tavi/`, with a picture from a
fresh shot of the site's hero. The card tests and the wiki counts moved by one (39 cards, 36 public). `npm run
check`, the build guard, the corpus lint and vps-deploy's card check pass. Ready for deploy.

## [2026-11-25] todo | Brief 13: a compact view for every section

Filed from the owner's ask for a gallery-style switch between the cards and a denser view. The owner picked compact
cards (every section drawn like Behind the scenes); the rest (View: Cards or Compact, Cards by default,
`gatehouse.view` read by the head script, the control after the filters) follows the look and the mode.

## [2026-11-25] maintenance | History rewritten without co-author lines; the repo goes public

The owner made the repo public on GitHub. Before the first push, every commit message lost its `Co-Authored-By`
line, so the owner is the only author shown. Only the messages changed: every commit keeps its files, its author,
committer and dates. All hashes changed; the three the done briefs cite were updated (04: d628cb8 → 2dea9f1, 06:
8297590 → 264884e, 08: 01ad87a → c5883df). Hashes quoted on brief-board tickets before this date are the old ones.
Checked first: no version of any file and no commit message holds the domain.

## [2026-11-26] build | Brief 13: a compact view for every section

A View control, Cards or Compact, now follows the filters in the section row. Compact draws every section the way
Behind the scenes and On GitHub are drawn: smaller cards, no pictures, the columns unchanged. The choice is kept as
`gatehouse.view`; the head script sets `data-view="compact"` before the first paint, and the stylesheet's new `compact`
variant (which replaced `group-data-compact/section`) draws the sections from it, so the HTML is the same for every
visitor and nothing reads storage in render. The section row is two lines at every width now: from 1240 px the links
and filters already filled one line, with 23 to 76 px left where View takes 206 to 231. The sections' desktop scroll
margin went to 92 px so a jump clears the row. `npm run check`, the build and the corpus lint pass; the preview was
walked in headless Chrome in both views, every look, light and dark, at 1280 and 390, and Cards' cards, header and
footer match the previous build pixel for pixel. The tab stop of a `RadioGroup` whose stored choice differs from the
HTML's stays on the HTML's option after hydration (View and the mode alike); noted, not changed. brief-board was not
updated: it was not available in this session. The controller's design-critic pass on the 12 shots comes before Ready
for deploy. Findings in [wiki/page.md](wiki/page.md) and [wiki/looks.md](wiki/looks.md).

## [2026-12-01] todo | Task 14: Find the AI tells in Gatehouse's UI text

Filed from the owner's ask of 2026-12-01 to unslop the UIs, one research brief per project with an interface. It reads the UI text against the unslop skill's patterns, presents the findings in `wiki/ui-text.md`, and puts the proposed changes in a todo for the owner's go. No code changes. See [briefs/done/14-find-the-ai-tells-in-the-ui-text.md](briefs/done/14-find-the-ai-tells-in-the-ui-text.md).

## [2026-12-01] todo | Task 14 widened to the look

The owner asked for the look as well as the words. The brief now also runs impeccable's detector over the UI source and reads the main screens against its product slop test; a change to an approved look is an Owner call. Its output moves to `wiki/ai-tells.md` and `todos/unslop-the-ui.md`. See [briefs/done/14-find-the-ai-tells-in-the-ui-text.md](briefs/done/14-find-the-ai-tells-in-the-ui-text.md).

## [2026-12-01] research | Task 14: the AI tells in Gatehouse's UI text and look

Read every UI string (139 in the card list, 50 in the page's code) against the unslop skill's 31 patterns, and ran the
impeccable detector over the page's source. Words: 26 findings, 9 Change, 2 Owner, 15 Keep, plus one intro claim the
page contradicts. Look: 0 detector hits on 41 files, 14 judged findings, all Keep. Card texts were judged on the
patterns; the owner part's lines take punctuation fixes only. Nothing changed outside the corpus. See
[wiki/ai-tells.md](wiki/ai-tells.md), [todos/unslop-the-ui.md](todos/unslop-the-ui.md) and
[briefs/done/14-find-the-ai-tells-in-the-ui-text.md](briefs/done/14-find-the-ai-tells-in-the-ui-text.md).

## 2026-12-11

Brief 15 built: the unslop findings from brief 14 applied to the owner footer, six card texts and the intro line (also the meta description). One row skipped, its card is gone. See [briefs/done/15-unslop-the-ui-text.md](briefs/done/15-unslop-the-ui-text.md).

## [2026-12-11] done | Task 16: dependency install scripts run only when approved

0ec4071. house-style 1.7.0: `npm ci` fails on an install script `package.json` has not reviewed. root: denied `better-sqlite3`, `esbuild`. See [the brief](briefs/done/16-house-style-1-7-0-install-scripts-run-only-when-approved.md).

## [2026-12-12] todo | Task 19 filed: security updates: Node 24.24.0, SQLite and the lint tools

The owner asked for an audit of every dependency, not only npm's, with upgrades where there is a known fault, the end of support or a fix we need. Gatehouse's image runs a Node two security releases old. [Task 19](briefs/done/19-security-updates-node-24-24-0-sqlite-and-the-lint-tools.md) has the versions, the reasons and the checks. The new versions were only resolved in a copy of the lockfile; nothing was installed or changed here.

## [2026-12-12] todo | Task 20 filed: Node 26.15.0 and npm 11.21.3

The owner asked to move every repo to Node 26, and npm with it. [Task 20](briefs/done/20-node-26-15-0-and-npm-11-21-3-in-the-image-and-locally.md) has the files and the versions; it comes after Task 19. npm 11.21.3 comes with Node 26, and npm 12 waits for Node 27. In a trial run in a container, 14 web tests failed over Node's own `localStorage`; the brief has the cure. No code or version changed here.

## [2026-12-14] done | Task 17: the CivicMap, Vault, sports-app and ro-housing cards go

fe7416e, 3bfd398. `content/cards.json` is 33 cards, 32 public, the owner part brief-board alone; three pictures deleted; tests and text updated, "the VPS" is "the server". Ready for deploy: `node cli.ts gatehouse all` from vps-deploy. See [the brief](briefs/done/17-the-civicmap-and-vault-cards-go.md).

## [2026-12-14] done | Task 19: security updates

House-style 1.9.0 (`eslint` 10.17.0, `typescript-eslint` 8.75.0), `better-sqlite3` 13.2.0, image on Node 24.24.0; `npm audit` 0, 84 tests. Ready for deploy with Task 20: `node cli.ts gatehouse server`. See [the brief](briefs/done/19-security-updates-node-24-24-0-sqlite-and-the-lint-tools.md).

## [2026-12-14] done | Task 20: Node 26.15.0 and npm 11.21.3

de5d31c. Image, `.nvmrc`, engines, `@types/node` 26.6.12, and Vitest's `execArgv` that turns off Node's own `localStorage`; 84 tests on Node 26.15.0. Ready for deploy with Task 19: `node cli.ts gatehouse server`. See [the brief](briefs/done/20-node-26-15-0-and-npm-11-21-3-in-the-image-and-locally.md).

## [2026-12-15] todo | Task 21 filed: the README's owner-part picture shows brief-board alone

Promoted from the todo of 2026-12-14: the README's owner picture still shows Vault and Mail, which brief 17 removed. The fake owner API reads `content/cards.json`, so a retake shows today's list. Nothing deploys. See [the brief](briefs/done/21-the-owner-part-picture-shows-brief-board-alone.md).

## [2026-12-15] done | Task 21: the README's owner-part picture shows brief-board alone

47ec674. The picture was retaken from the fake owner API: Behind the scenes counts five cards, brief-board the one owner card. README alt text and the `shots.md` row updated. Nothing deploys. See [the brief](briefs/done/21-the-owner-part-picture-shows-brief-board-alone.md).

## [2026-12-21] done | Task 22: house-style 1.10.0, the vendored check and fast check

d49351f. Synced house-style 1.10.0; `check` and `check:fast` call the vendored runners and the repo's own `scripts/check.mjs` and `scripts/check-fast.mjs` are gone. The step list and the gate's result are unchanged. Nothing deploys. See [the brief](briefs/done/22-house-style-1-10-0-the-vendored-check-and-fast-check.md).

## [2026-12-22] security | Vite 8.3.8

From 8.3.5. GHSA-p4f5-76q4-ffq7 (critical): a dev server reachable from the network could be made to run code. Only the dev server and the build use Vite, so nothing needs a deploy. `npm run check` and the build pass.

## [2026-12-22] maintenance | The guard reads the matched route

`guardedPath` in `server/src/plugins/auth.ts` answers with the route the server matched when that route is under `/v1` or `/auth`, and with the request's own path otherwise; the session guard asks it. 88 tests, up from 84. Owner step: `node cli.ts gatehouse server` from vps-deploy.

## [2026-12-23] todo | Tasks 23 and 24 filed: the page's name, and cards that show the apps as they are

The owner asked for Gatehouse to be refreshed and for its name on the page, in a bar at the top that stays. No code changed.

- [Task 23](briefs/done/23-the-page-says-gatehouse.md), The page says Gatehouse: a thin line across the top with a tag that
  carries the name, drawn in each look. It is in `blocked/` until the owner says yes to its drawing on the design board.
- [Task 24](briefs/done/24-the-cards-show-the-apps-as-they-are.md), The cards show the apps as they are: old pictures retaken,
  cards for Orangery, Lectern and Oriel, and the texts read against the apps. It takes in task 18, whose condition is met.

## [2026-12-23] decision | The name bar is approved as drawn (task 23)

The owner said yes to the drawing of the bar in the three looks, so [task 23](briefs/done/23-the-page-says-gatehouse.md) is
free to build. The drawing is in `design/23-the-page-says-gatehouse/`. It moved two numbers: the section row sticks at 24 px in
Profile and Ninety-six, and Terminal's header gets 8 px more room above.

## [2026-12-23] done | The page says Gatehouse (task 23)

A 3 px line across the top with a tag that says Gatehouse, drawn in each look as approved; on a phone a slim sticky bar.
The section row, the phone's section links, the sections' scroll margin and Terminal's header moved to make room. The
title is now `Gatehouse | <wordmark>`. Contrast on the built page, light and dark: Profile 5.26 and 8.73, Terminal 17.12
and 10.98, Ninety-six 15.09 and 6.97. [Brief](briefs/done/23-the-page-says-gatehouse.md). Committed, not pushed.

## [2026-12-23] todo | Tasks 25 to 27 filed: the third improvements sweep

This repo was read and run on made-up data, and each finding was checked again in the code before it became a brief.
Nothing was built.

- [Task 25](briefs/done/25-keyboard-jumps-stop-below-the-section-row.md), Keyboard jumps stop below the section row:
  the skip link and tabbing backwards no longer land behind the section row.
- [Task 26](briefs/done/26-the-wordmark-stays-clear-of-the-buttons-on-a-narrow-phone.md), The wordmark stays clear of
  the buttons on a narrow phone: on narrow phones and with large text, the GitHub button no longer covers the name in
  the header.
- [Task 27](briefs/done/27-the-rows-level-again-after-a-look-switch.md), The rows level again after a look switch:
  switching the look measures the card rows again, also after the new look's fonts arrive.

## [2026-12-23] todo | Task 24 gets two more counts

The same sweep found two counts that [task 24](briefs/done/24-the-cards-show-the-apps-as-they-are.md) didn't name: the
README says 39 cards and `status.md`'s owner step says three owner cards. Its step 3 now names both.

## [2026-12-23] done | The cards show the apps as they are (task 24)

Orangery, Lectern and Oriel have cards (36, 35 public), the pictures show the apps as they are, and the texts were read
against each README: Design study counts 19 styles, Mercatus no longer claims e-Factura invoices, Trips no longer says
every trip is a week or has a guide. Task 18 is superseded. The live check of each public card is still to be done once
the home server is back. [Brief](briefs/done/24-the-cards-show-the-apps-as-they-are.md). Committed, not pushed.

## [2026-12-23] todo | Task 28 filed: the third improvements sweep

The owner's yes of 2026-12-23 to a link preview, written as a brief. The page's head and the build step were read
in the checkout; no chat app was asked. Nothing was built. It waits in `blocked/` for the owner's yes to its drawing.

- [Task 28](briefs/done/28-a-link-to-gatehouse-shows-a-title-and-a-picture.md), waits for its drawing, A link to
  Gatehouse shows a title and a picture in a chat: a link to the page pasted into a chat shows the page's name, one
  sentence and a picture.

## [2026-12-23] unblocked | Task 28: the drawing is approved

The owner saw the card's picture and a chat message with and without the card on the design board and approved them
as drawn: the Profile look, light, with the page's own title and sentence. The pictures, the card's picture itself
(`share.jpg`) and their README are in `design/28-a-link-to-gatehouse-shows-a-title-and-a-picture/`.
[Task 28](briefs/done/28-a-link-to-gatehouse-shows-a-title-and-a-picture.md) moved from `blocked/` to `todo/` and
names the drawing.

## [2026-12-24] done | Task 25: keyboard jumps stop below the section row

The skip link and Shift+Tab no longer put a title or a button under the stuck section row, in any look at 1280 or
390 px. One variable, `--jump-margin`, holds the heights; `main` and its controls read it beside the sections.
[Task 25](briefs/done/25-keyboard-jumps-stop-below-the-section-row.md). Ready for deploy (the page only).

## [2026-12-24] done | Task 26: the wordmark stays clear of the buttons on a narrow phone

Below 390 px Ninety-six's wordmark takes the size that fits, and the header's first line and button group may wrap in
every look, so large text no longer puts a button over the name or off the window.
[Task 26](briefs/done/26-the-wordmark-stays-clear-of-the-buttons-on-a-narrow-phone.md). Ready for deploy (the page only).

## [2026-12-24] done | Task 27: the rows level again after a look switch

Cards no longer keep the heights of the look before: the hook measures again when the look changes and when its fonts
arrive. [Task 27](briefs/done/27-the-rows-level-again-after-a-look-switch.md). Ready for deploy (the page only).

## [2026-12-24] todo | The name gets smaller when text is made larger

At 390 px in Ninety-six the wordmark shrinks when text is enlarged, because its size subtracts a length in `rem`. Left as
task 26 was written. [Todo](todos/the-name-gets-smaller-when-text-is-made-larger.md).

## [2026-12-24] done | Task 28: a link to Gatehouse shows a title and a picture in a chat

The built page's head now carries the tags chat apps make a preview card from, with the page's own title and sentence
and `content/share.jpg`, the drawn picture. The path check fails a build whose `og:image` is missing, points elsewhere
or is the wrong size. No chat app was tried: the owner does that after the deploy.
[Task 28](briefs/done/28-a-link-to-gatehouse-shows-a-title-and-a-picture.md). Ready for deploy (the page only).

## [2026-12-24] todo | Task 29 filed: the open todos become briefs

The owner had the Backlog's open todos read on 2026-12-24 and asked for every item to be built, with two rules: stored
data stays as it is, and a person sees no difference without an approved drawing. Each item was checked again in the
code before it became a brief. Nothing was built.

- [Task 29](briefs/done/29-larger-text-never-makes-the-name-smaller.md), waits for its drawing, Larger text never
  makes the name smaller: on a phone with larger text, the Ninety-six look's name is never smaller than at the normal
  size.

## [2026-12-25] unblocked | Task 29: the owner's yes to the drawing

[Task 29](briefs/done/29-larger-text-never-makes-the-name-smaller.md) is free to build. The owner chose A: the name
grows with the text. The pictures and their README are in `design/29-larger-text-never-makes-the-name-smaller/`. Moved
from `blocked/` to `todo/`.

## [2026-12-25] done | Task 29: larger text never makes the name smaller

In Ninety-six the wordmark now grows with the text on a phone, as in the other two looks, and the header's buttons go
under it sooner. At the normal text size nothing changed. A new test works the size out from the stylesheet.
[Task 29](briefs/done/29-larger-text-never-makes-the-name-smaller.md). Ready for deploy (the page only).

## [2026-12-25] maintenance | ward-auth 1.4.0; the guard reads the matched route

`server/vendor/ward/` holds ward-auth 1.4.0, byte for byte the libraries repository's copy. `isPublic` decides on the
path the library hands it: the matched route, or the address without its query when no route matched. The same routes
are open and closed as before ([sign-in.md](wiki/sign-in.md)). Nothing changes for a visitor. It deploys with the next
change of the server.
