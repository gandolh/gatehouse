---
summary: What an unslop pass would change in Gatehouse's UI text and look, researched 2026-12-01 (brief 14, nothing changed). The words are nearly clean (9 Change, 2 Owner, 15 Keep of 26 findings; no AI vocabulary, no em dash, no curly quote, no exclamation mark, no emoji; one intro claim the page contradicts is listed apart). The look is clean (detector 0 hits on 41 files, with and without the design record; 14 judged findings, all Keep). The Change rows wait in the todo for the owner's go.
updated: 2026-12-01
---

# AI tells in Gatehouse's text and look

Research for [brief 14](../briefs/done/14-find-the-ai-tells-in-the-ui-text.md). Nothing outside `corpus/` changed. The nine
Change findings and one found while reading are in [the todo](../todos/unslop-the-ui.md), which waits for the owner's go.
Quoted strings are copied from the source as of 2026-12-01.

How card text was sorted: the brief settles only a card's title (Keep), and the card texts are not estate-board copy, so
each blurb, "See more" text, section line and site line was judged on the patterns. The three sketches did carry the
same words, which is why `design/README.md` says the sketches' words are the ones in `content/cards.json`; that is not a
Keep reason. The owner part's lines (`web/src/features/owner/words.ts`) were approved as built on 2026-11-24
([log](../log.md)), so there a mechanical fix is a Change and a rewording is an Owner call.

## Summary

| Part | Measure | Count |
|---|---|---|
| Words | UI strings read (hand count; each ternary branch and template literal once; each card's name, blurb and See more text once) | 189 (139 in `content/cards.json`, 50 in `web/`) |
| Words | Files read | 22 in `web/src/` plus `web/index.html` and `content/cards.json`; 11 server and shared files read or grepped at their message sites |
| Words | Findings | 26: 9 Change, 2 Owner, 15 Keep. One more, found while reading, has no pattern number |
| Words | Change and Owner, by pattern | 14 (colon as connector): 5. 29 (passive): 2. 12 (false range): 1. 30 (adverb): 1. 11 (synonyms): 2, both Owner |
| Look | Files given to the detector, all of kinds it scans | 41 (19 `.tsx`, 20 `.ts`, 1 `.css`, 1 `.html`) |
| Look | Detector hits, by rule | 0 (none in any rule), with the default run and with `--no-config --no-design-system --no-inline-ignores` |
| Look | Judged findings | 14: 0 Change, 0 Owner, 14 Keep |

Gatehouse has little slop. The sentences are short and plain, and the mechanical tells are absent: no em or en dash,
no curly quote, no exclamation mark, no emoji, none of the AI vocabulary or chatbot phrases. What is left clusters in two
places: colons used as connectors (5 of the 9 Change rows, in the owner part's two lines and three card texts) and a
few card sentences with a passive, a stretched range or a padding adverb. The one finding that matters more than style is
a factual clash in the intro line. The look matches the approved design and its critique; the detector found nothing.

## What was searched

- **Words.** `web/src/`, `web/index.html`, `content/cards.json`, and the server's error sites
  (`server/src/plugins/errors.ts`, `server/src/lib/api-error.ts`, `server/src/features/owner-cards/routes.ts`; the rest
  of `server/src/` and `shared/src/` grepped). The page never shows a server message: `web/src/lib/api.ts:42` copies
  `parsed.data.message`, but the only fields the page reads are `status` and `reason`
  (`web/src/features/owner/api.ts:28`, `web/src/features/owner/owner.ts:56`). The web manifest does not exist, and the
  only meta tag is the description `web/src/entry-server.tsx:13` builds from the intro line. Not searched: tests,
  comments, the corpus, `design/`, log lines and config errors.
- **Greps.** Over those paths: `—`, `–`, `…`, curly quotes, `!` inside strings, the HTML entities for them (`&hellip;`
  and the rest, with `-e` this time), the non-ASCII characters of every file (only `…` and the Romanian letters turned
  up, so no emoji), the AI vocabulary (the skill's lists plus additionally, crucial, delve, enhance, seamless, robust,
  leverage, utilize, empower, elevate, unlock, journey, vibrant, effortless, powerful and more), the UI phrases (`Oops`,
  `Whoops`, `Uh oh`, `Successfully`, `Something went wrong`, `Please `, `Welcome to`, `Get started`, `Let's`,
  `Click here`), passives in `blurb`, `more`, `line`, `sub` and `footer`, adverbs, -ing lead phrases, and
  two-capital strings for title case. Everything matched nothing except the rows below. Then every UI file was read.
- **Look.** On 2026-12-01, from the repo root:
  `node <run folder>/impeccable/scripts/detect.mjs --json web/src web/index.html`. Stderr was empty, so it did not run
  degraded. Result `[]`. Again with `--no-config --no-design-system --no-inline-ignores`: `[]`. The repo has no
  `.impeccable` config and no inline ignores, and a root `DESIGN.md` the default run could load, so the second run
  adds nothing. Files: 41, all of kinds the detector scans (it reads `.html`, `.css`, `.tsx`, `.ts`; 2 of the 41
  are tests). The repo has no PHP or other template. Then the stylesheet, `RadioGroup.tsx`, `looks.ts` and the screens'
  components were read against the product slop test, with `DESIGN.md`, `design/critique.md`, `corpus/wiki/looks.md` and
  brief 06's outcome. The JSON stayed in the session scratchpad.
- **Left out.** Rendered checks (contrast at real sizes, overflow, motion) need a running app.

## The words, before and after

Change findings (all in the todo):

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `web/src/features/owner/words.ts:28` | ``Signed in as the owner: ${count}`` | ``Signed in as the owner. ${count}`` (then " cards added to Behind the scenes.") | 14 |
| `web/src/features/owner/words.ts:30` | `"You're signed in, but not as the owner: the cards behind this sign-in are only for the owner."` | `"You're signed in, but not as the owner. The cards behind this sign-in are only for the owner."` | 14 |
| `content/cards.json:78` | `"A math roguelike: answer the sum and your knight lands the hit."` | `"A math roguelike. Answer the sum and your knight lands the hit."` | 14 |
| `content/cards.json:217` | `"A flat hunt in Timișoara: nine listing sites in one table."` | `"A flat hunt in Timișoara. Nine listing sites in one table."` | 14 |
| `content/cards.json:333` | `A proof of concept: the places are real and the events are made up.` | `A proof of concept. The places are real and the events are made up.` | 14 |
| `content/cards.json:230` | `The PDF and PowerPoint files are made on demand.` | `Gazette makes the PDF and PowerPoint files on demand.` | 29 |
| `content/cards.json:449` | `This is where the accounts and domains are set up.` | `This is where I set up the accounts and domains.` | 29 |
| `content/cards.json:321` | `rendered fourteen times, from Minimalism and Swiss Design to Brutalism, to compare` | `rendered fourteen times in styles such as Minimalism, Swiss Design and Brutalism, to compare` | 12 |
| `content/cards.json:91` | `the light falls where it really would.` | `the light falls where the sun would put it.` | 30 |

Found while reading, with no pattern number:

| File and line | Today | Proposed | Why |
|---|---|---|---|
| `content/cards.json:4` | `Everything below runs on this server.` | `Everything outside the On GitHub section runs on this server.` | `content/cards.json:458` says that section holds "Projects that don't run on this server." |

Why each one:

- **Colons (14).** A colon is fine before a list, so six card lines stay (Keep below). These five put a full clause or a
  restatement after the colon, which a period does as well. The two owner lines are approved text, so only the
  punctuation moves.
- **Passives (29).** The Gazette's files are made by Gazette, and the Mail card's accounts are set up by the owner, who
  already speaks as "me" in the section line ("Most of it is for me only."). The kept passives name no actor on purpose.
- **False range (12).** "from Minimalism and Swiss Design to Brutalism" is two ends of fourteen styles, with no scale
  between them. The proposal lists three and says "such as".
- **Adverb (30).** "really" props up "where it would". The blurb already says "the real sun".
- **The intro line.** "Everything below" includes the On GitHub section, whose line says its projects do not run
  here. The line is also the page's meta description (`web/src/entry-server.tsx:13`), where "below" points at nothing.
  The sketches carried the sentence; it was wrong there too.

Keep rows (each with its reason):

| File and line | Text | Reason |
|---|---|---|
| `web/src/features/owner/words.ts:5,7,26` | `Opening Ward…`, `Signing out…`, `Checking the owner sign-in…` | Busy states that name a real wait; the ellipsis is the standard sign |
| `content/cards.json:54,229,260,424,480,516` | Colons in Citadel, Gazette, Ana Saloon, just-a-bot, my-personal-skills and mini-projects | Each introduces a list of nouns or actions, which the skill allows |
| `content/cards.json:133,345` | "it is listed" (Shelfmark), "payments are simulated" (Mercatus); also "the events are made up" at line 333 | The actor is the app or does not matter; the passive reads naturally |
| `content/cards.json:31,42,8` | "replays exactly", "you mostly watch", "mostly a React client" | Each adverb carries a fact (a deterministic replay, a watching game, a qualified claim) |
| `web/src/features/owner/words.ts:9,10,14,15,16,17,18,32` | Waking, refused, cancelled, unreachable, signed out, sign-out failed and "didn't load" lines | Plain, each names the cause or the next step; approved on 2026-11-24 |
| `web/src/features/owner/words.ts:4,6,8` | `Owner sign-in`, `Sign out`, `Try again` | Short labels, one name each; `Ward` is the provider's name |
| `content/cards.json:8` | `Every app is TypeScript, mostly a React client on a Fastify and SQLite API, deployed from one repo.` | Names the stack and the deploy; nothing could be swapped into another site |
| `content/cards.json:20,21,99,100,238,239,365,366,457,458` | The five section titles and lines (the intro clash is above) | Sentence case, plain, each says what the section holds |
| `content/cards.json` (117 blurbs and See more texts) | All the rest | Read in full: concrete nouns, numbers and places; no puffery, no AI vocabulary, no feeling in place of a fact |
| `web/src/features/cards/Card.tsx:16,17` and `:108` | `Read the docs`, `View on GitHub`, `See more` | Glossary terms; "View on GitHub" opens a repo, "Source on GitHub" (`:133`) opens a project's source, a different target |
| `web/src/App.tsx:18`, `web/src/features/cards/SectionNav.tsx:32,52` | `Skip to the cards`, `Sections and filters`, `Show` | Plain accessibility labels; "Sections and filters" is in sketches A and C |
| `web/src/features/cards/CardListing.tsx:44` | `Showing` + a count + `cards` | A live-region announcement with the real count |
| `content/cards.json:315,255,351` | `Fourteen Renderings`, `Ana Saloon`, `Tavi Ceasornicaru` | A card's title is a proper name (brief 14's rulings); Romanian names stay |
| `web/src/entry-server.tsx:13` | The built `<title>` (the wordmark) and the meta description (the intro line) | Both drawn that way in sketch A; the description inherits the intro finding |
| `web/src/lib/api.ts:37,41,49` and the server's messages | `The API can't be reached.` and the like | Never reach the page: nothing reads an error's message (see What was searched) |
| 18 lines: `web/src/features/owner/words.ts` (7) and `content/cards.json` (11) | Apostrophes | All straight (0 curly), as pattern 19 asks: no call to make |

## The look, before and after

The detector had nothing to rule on, so these are the hand-read findings. Every one is Keep.

| File and line | What is there | Verdict | Rule or test point |
|---|---|---|---|
| `web/src/features/cards/Card.tsx:46`, `web/src/styles/index.css:170` | Cards with a 1 px border and `shadow-card` (`0 1px 2px`, `0 2px 8px`) | Keep: `DESIGN.md`'s Profile shadow line; approved Profile; the blur is small | Thin border with a wide soft shadow |
| `web/src/components/Header.tsx:17`, `web/src/features/cards/CardSection.tsx:30`, `web/src/styles/index.css:226` | Terminal's amber text glow, dark mode only, on the wordmark and section titles | Keep: `design/critique.md` ruled `dark-glow` allowed (wordmark and section titles only) | Glows |
| `web/src/components/Header.tsx:21` | A block cursor after the wordmark, Terminal only, static (no animation anywhere in `web/src`) | Keep: `DESIGN.md` lists the cursor in Terminal's markup | Gratuitous motion |
| `web/src/features/cards/CardSection.tsx:37` | `ls ~/{section.id}` after a `$` prompt, and a count, over each section heading, `aria-hidden` | Keep: drawn in sketch B; the critique named it that look's risk and the owner shipped it | Invented affordance |
| `web/src/components/ui/RadioGroup.tsx:23-28` | Three group looks (track for mode, chips for filters and View, row for look) | Keep: three different controls, all radio groups drawn as buttons (`DESIGN.md`, Controls) | One control styled three ways |
| `web/src/components/ui/RadioGroup.tsx:35` | `terminal:not-first:border-l-edge` | Keep: a divider between segments, not a stripe on a card | Side border |
| `web/src/features/cards/Card.tsx:46` | 39 cards in the same shape, three to a row | Keep: a listing of 39 apps; the critique says keep the pictures as each card's hero | Identical card grid |
| `web/src/features/cards/AccessLabel.tsx:8-14`, `web/src/components/ui/icons.tsx` | A custom SVG icon beside each access word | Keep: `DESIGN.md` rule 6, words and an icon, never colour alone; no emoji | Emoji as icons |
| `web/src/features/owner/OwnerNote.tsx:8-14` | A dashed note with an hourglass where the owner's cards will arrive | Keep: an approved state; "Nothing moves" (`DESIGN.md`) | Cards in cards |
| `web/src/styles/index.css:229,279` | Plex Mono as Terminal's UI face; Pixelify Sans on Ninety-six's wordmark and section bars only | Keep: `DESIGN.md` Fonts; display face on headings, not labels | Display font in labels |
| `web/src/styles/index.css:244` | Ninety-six's teal and navy ground | Keep: not the purple-to-blue palette; the owner picked it and the slate ground was not taken (`design/README.md`) | AI palette |
| `web/src/components/Header.tsx:25`, `web/src/components/Footer.tsx:23` | A GitHub link in the header and again in the footer | Keep: sketch A draws both | Repeated container text |
| `web/src/features/cards/Card.tsx:109`, `web/src/components/ui/looks.ts:6` | A 150 ms chevron turn and a 120 ms colour fade, both `motion-safe` | Keep: ease only; no bounce, pulse or keyframes | Bounce easing, pulsing dots |
| `web/src/features/cards/AccessLabel.tsx:22` | Terminal's labels in lower case | Keep: set in CSS (`lowercase`), not typed | All-caps body text |

Searched and not found: gradient text, eyebrow chips, numbered section labels (the numbers beside section links are
counts), icon tiles stacked over headings, nested cards, a decorative illustration, and emoji used as icons.

## Owner calls

1. **Terminal's "items".** `web/src/features/cards/CardSection.tsx:40` shows `{shown === 1 ? "item" : "items"}` in
   Terminal's section head (`aria-hidden`, drawn as `6 items` in `DESIGN.md`), and the [glossary](glossary.md)'s `_Avoid_`
   line for Card says "tile, item". One thing, two names (pattern 11).
   - Keep "items": it is the output of the faked `ls` line above it.
   - Change to "cards": the glossary's word, and the filters and live region say cards.
   - Recommendation: keep. The line is Terminal's costume, hidden from screen readers, and the approved look draws it.
2. **Filters and labels.** The filters read "Open to anyone" and "Needs sign-in" (`content/cards.json:7`) where the
   labels they filter read "Public" and "Sign-in" (`content/cards.json:11,12`). `DESIGN.md` names the filters and
   [page.md](page.md) pairs them (pattern 11).
   - Keep: the filter is a plain-words question, the label a short tag.
   - Rename the filters "Public" and "Sign-in" to match the labels.
   - Recommendation: keep. Visitors read "Open to anyone" without learning a term, and renaming also touches the sketches' pairing.

## What the pass would do

- **Files.** `content/cards.json` (seven lines in seven cards, plus the intro line), `web/src/features/owner/words.ts`
  (two lines), and `web/src/page.test.tsx`. Owner call 1, if taken, adds `web/src/features/cards/CardSection.tsx`.
- **Tests and selectors that move.** `web/src/page.test.tsx:289` asserts `Signed in as the owner: 2 cards added to
  Behind the scenes.` and must take the period. The owner part's other test lines (297, 317, 331, 309, 321, 355) assert
  strings this pass keeps. No test asserts a card text, and `shared/src/cards.test.ts` uses its own fixtures. Text that
  quotes the owner lines and moves with them: `DESIGN.md` (owner states, "The line"), `corpus/wiki/owner-part.md:63`
  and `corpus/wiki/sign-in.md:158`. A grep of `docs/` and `README.md` for the changed card texts found none.
- **Deploy.** The card list is read by the page build and, once at start, by the API (it serves the three owner-part
  cards, one of them the Mail card changed here), so both phases: `node cli.ts gatehouse all` from vps-deploy
  (`docs/owner-setup.md` says a changed list needs `server` as well as `deploy`). If the first deploy has not run, the
  rollout carries it.
- **Size.** Sonnet, one commit for the nine Change rows and the test line, one for the doc lines that quote the owner
  states, and the one found-while-reading row if the owner agrees. `npm run check` once at the end.
