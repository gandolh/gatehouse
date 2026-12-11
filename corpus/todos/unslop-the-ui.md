---
title: Unslop Gatehouse's UI text and look
created: 2026-12-01
status: promoted
---

Promoted 2026-12-11 to [brief 15](../briefs/todo/15-unslop-the-ui-text.md); the owner said "Go with recommended for all of them" on 2026-12-09. One row is skipped: its card is gone.

The findings and the reasons are in [the wiki page](../wiki/ai-tells.md). This todo waits for the owner's go on it
and on its two owner calls. Every row quotes the source as it is on 2026-12-01.

## The words

### Owner part (the footer's line)

Approved as built on 2026-11-24, so only the punctuation changes; the wording stays.

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `web/src/features/owner/words.ts:28` | ``Signed in as the owner: ${count} ${count === 1 ? "card" : "cards"} added to ${section}.`` | ``Signed in as the owner. ${count} ${count === 1 ? "card" : "cards"} added to ${section}.`` (reads "Signed in as the owner. 3 cards added to Behind the scenes.") | 14 |
| `web/src/features/owner/words.ts:30` | `"You're signed in, but not as the owner: the cards behind this sign-in are only for the owner."` | `"You're signed in, but not as the owner. The cards behind this sign-in are only for the owner."` | 14 |

### Card texts: Games and toys, Apps for home

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `content/cards.json:78` | `"A math roguelike: answer the sum and your knight lands the hit."` | `"A math roguelike. Answer the sum and your knight lands the hit."` | 14 |
| `content/cards.json:91` | `the light falls where it really would.` | `the light falls where the sun would put it.` | 30 |
| `content/cards.json:217` | `"A flat hunt in Timișoara: nine listing sites in one table."` | `"A flat hunt in Timișoara. Nine listing sites in one table."` | 14 |
| `content/cards.json:230` | `The PDF and PowerPoint files are made on demand.` | `Gazette makes the PDF and PowerPoint files on demand.` | 29 |

### Card texts: Sites for other people, Behind the scenes

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `content/cards.json:321` | `The same blog, rendered fourteen times, from Minimalism and Swiss Design to Brutalism, to compare how type, colour and layout change one page.` | `The same blog, rendered fourteen times in styles such as Minimalism, Swiss Design and Brutalism, to compare how type, colour and layout change one page.` | 12 |
| `content/cards.json:333` | `A proof of concept: the places are real and the events are made up.` | `A proof of concept. The places are real and the events are made up.` | 14 |
| `content/cards.json:449` | `This is where the accounts and domains are set up.` | `This is where I set up the accounts and domains.` | 29 |

### Found while reading (no pattern number)

The page's intro line says everything below runs on this server, and the last section says the opposite. The line is
also the page's meta description (`web/src/entry-server.tsx:13`).

| File and line | Today | Proposed | Why |
|---|---|---|---|
| `content/cards.json:4` | `Everything below runs on this server.` | `Everything outside the On GitHub section runs on this server.` | `content/cards.json:458` says the On GitHub section holds "Projects that don't run on this server." |

## The look

No Change findings. The detector found 0 hits, with and without the repo's design record, and all 14 judged
findings are Keep, each with its reason on the wiki page. Nothing in the look is waiting on the owner's go.

| File and line | What is there today | Fix | Rule |
|---|---|---|---|
| none | none | none | none |
