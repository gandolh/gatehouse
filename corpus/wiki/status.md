---
summary: Where Gatehouse stands, per area, as of 2026-11-26. The skeleton (brief 01), the card list with its schema and live check (brief 02) and the public page in Profile with DESIGN.md, the card module and the build guard (brief 03), Terminal with the look switcher (brief 04) and Ninety-six (brief 05) are built, and the View control (Cards or Compact) joined the section row on 2026-11-26 (brief 13); the owner part's page side, built against a fake API, was approved by the owner (brief 06); the owner API with Sign in with Ward only, the owner route, its container and docs/owner-setup.md are built (brief 07); the page and the API were walked together against the local Ward, every state matching, and wait at Ready for deploy (brief 08); the README and docs are written (brief 09). Each area with the brief that builds it; what waits outside the repo (vps-deploy's brief 34 for the first deploy); the owner's steps in order.
updated: 2026-12-25
---

# Status

_2026-11-24._ **The public page is built in Profile** (brief 03), on the skeleton (brief 01) and the card list
(brief 02). Beside it the repo holds the approved design (`design/`), `DESIGN.md`, the card list
(`content/cards.json` and 25 pictures), this corpus, and briefs 04 to 09. It is public on GitHub since 2026-11-25.

## By area

- **Skeleton and harness**: done 2026-11-24 (brief 01). Three workspaces and the house-style 1.3.0
  harness (`npm run check` green, `check-base-ui` strict); the API's settings and `GET /v1/health`;
  a placeholder React page, prerendered at build time, whose files the path check holds under
  `/gatehouse/`. One question on the board: the vendored house-style LICENSE holds the account
  name.
- **The card list**: done 2026-11-24 (brief 02). 36 cards in 5 sections since brief 24 (Orangery, Lectern and Oriel added; the pictures and texts brought up to date on 2026-12-23), 1 in the owner part (brief-board),
  checked by a zod schema in `shared` (`loadCards` at `@gatehouse/shared/load`, `resolveLink`,
  `displayAddress`) and its tests. All 33 non-GitHub access labels were read live, logged out, and
  held; the Mercatus picture was retaken ([card-list.md](card-list.md)). Gazette added 2026-11-24 (brief 12), ready for deploy.
- **The cards' refresh**: done 2026-12-23 (brief 24), ready for deploy. Still to be done once the home server is back:
  open each public card once, logged out, and correct the live check's table and its date
  ([card-list.md](card-list.md)).
- **The page**: Profile done 2026-11-24 (brief 03): every public card in the prerendered HTML, hydrated; the mode
  control, filters, See more (which shows with scripting off), the phone's sticky section row, Geist self-hosted,
  and a build guard that fails on any owner card in `web/dist/`. `DESIGN.md` locks all three looks' tokens; the
  markup already carries Terminal's and Ninety-six's elements, hidden ([page.md](page.md)). Terminal and the footer
  look switcher done 2026-11-24 (brief 04). Ninety-six done 2026-11-24 (brief 05). The View control done 2026-11-26
  (brief 13): Cards or Compact after the filters, kept as `gatehouse.view` and set as `data-view` by the head script,
  every section drawn compact in Compact; the section row is two lines at every width now. A design-critic pass on
  its 12 shots comes before Ready for deploy (the page only).
- **Keyboard jumps**: done 2026-12-24 (brief 25): the skip link and keyboard focus stop below the section row in
  every look. Ready for deploy (the page only).
- **The header on a narrow phone**: done 2026-12-24 (brief 26): the wordmark and the buttons no longer overlap, at any
  width from 320 px or with large text. Ready for deploy (the page only).
- **The name with larger text**: done 2026-12-25 (brief 29): in Ninety-six it grows with the text instead of shrinking.
  Ready for deploy (the page only).
- **Level rows after a look switch**: done 2026-12-24 (brief 27): the cards' heights are measured again when the look
  or its fonts change. Ready for deploy (the page only).
- **A shared link's card**: done 2026-12-24 (brief 28): a title, the page's sentence and a picture, from tags in the
  built head. Ready for deploy (the page only); the owner then pastes the link into one chat.
- **The page's name**: done 2026-12-23 (brief 23): a name bar at the top that stays, in each look, and the title
  `Gatehouse | <wordmark>`. Ready for deploy (the page only); committed, not pushed.
- **The owner part**: the page's side built 2026-11-24 against a fake API (brief 06): Owner sign-in
  in the footer, the owner's cards in Behind the scenes, the states (waking, signed in, refused, Ward
  unreachable, not the owner, failed, signed out again), the contract in `shared`, and
  `npm run dev:fake -w @gatehouse/web` ([owner-part.md](owner-part.md)); the owner approved the screens and
  the stacked footer. The API's side built 2026-11-24 (brief 07): Sign in with
  Ward only (checked: no local sign-in, the grant's role copied at the first sign-in), `GET
  /v1/owner/cards` for `admin` with the owner card (brief-board alone since brief 17), the vendored ward-auth (1.4.0 since 2026-12-25), and the
  container (`docker compose ... config` parses; the image not built yet) ([sign-in.md](sign-in.md)).
  Walked end to end on 2026-11-24 (brief 08): the real API and the local Ward, an owner, a user with another grant
  and one with none, Ward down with and without a live session. Every state matched brief 06's screens; a 401 whose
  `reason` says Ward couldn't vouch for the session now reads as Ward unreachable with the hint kept
  ([sign-in.md](sign-in.md)). Ready for deploy, with vps-deploy's brief 34. A cancel at Ward reads as a cancel since
  2026-11-24 (brief 10): ward-auth 1.2.0 re-vendored, "Sign-in cancelled." as a quiet line
  ([owner-part.md](owner-part.md)).
- **README and docs**: done 2026-11-24 (brief 09): `README.md`, `docs/` (getting started, architecture, design, an index) and four shots in `docs/images/` taken from the page with the fake API.
- **AI tells in the UI**: researched 2026-12-01 (brief 14), nothing changed: [ai-tells.md](ai-tells.md) holds the findings (words 9 Change, 2 Owner, 15 Keep; look 0 Change, 14 Keep) and [the todo](../todos/unslop-the-ui.md) the Change rows, waiting for the owner's go.
- **Deploy**: vps-deploy's brief 34 serves the page at `/`, its files, the API and checks the card
  list against the stacks. Written 2026-11-24, not built; its spec is `docs/owner-setup.md` (brief 07).

## Waiting outside the repo

- vps-deploy's brief 34, for the first deploy.

## Owner steps, in order

1. After vps-deploy's brief 34: the rollout from vps-deploy, which registers the Ward
   client, grants the owner `admin`, builds the page with the origin and starts the API. Grant
   `admin` itself, never another role first: the role is copied once, at the first Owner sign-in
   (`docs/owner-setup.md`, section 6). Then open the root of the domain, press Owner sign-in in the
   footer, and check the owner card (brief-board) joins Behind the scenes.
