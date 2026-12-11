# Task 15: Unslop Gatehouse's UI text

**Depends on:** [14](../done/14-find-the-ai-tells-in-the-ui-text.md) (the findings).

**Runs before:** the next `node cli.ts gatehouse deploy`.

**Builder:** Sonnet. Ten string edits and one test line, each row already written.

**Before you start:** run `brief-board guide` (the repo's `CLAUDE.md` says so).

## Context

Brief 14 found the AI tells in the page's text; the findings are on [ai-tells.md](../../wiki/ai-tells.md) and the Change
rows in [the todo](../../todos/unslop-the-ui.md). The look has no Change findings. The todo is promoted whole.

The cards moved since 2026-12-01, so the rows were checked against today's source on 2026-12-11: the line numbers
shifted, nine rows still match, and one is gone (see Decisions).

## Decisions

All settled, none open.

- **Owner, 2026-12-09:** "Go with recommended for all of them." Every row takes the page's proposal.
- **Controller, 2026-12-11:** a row whose text changed is noted and skipped; a card that no longer exists is skipped.
  Cards that went stale for other reasons are left alone and reported.
- The owner part's two lines were approved as built on 2026-11-24, so only the punctuation changes; the wording stays.
- The intro line is also the meta description (`web/src/entry-server.tsx:13`), so the rendered HTML carries it.
- Row `This is where the accounts and domains are set up.` is skipped: the card is gone (the mail and Postern cards
  were removed).
- Commits carry no `Co-Authored-By` line (`CLAUDE.md`, owner 2026-11-25).

## Steps

1. `web/src/features/owner/words.ts`: "Signed in as the owner: N cards added to S." becomes "Signed in as the owner. N
   cards added to S."; "...not as the owner: the cards behind..." becomes "...not as the owner. The cards behind...".
   Move the pinned string in `web/src/page.test.tsx:289`. See the test fail on the old string first.
2. `content/cards.json`: the intro `line`, and the blurbs and `more` texts for the roguelike, Solstice, the flat hunt,
   Gazette, Design study and the proof of concept, as the todo's table proposes.
3. Update the wiki lines that quote the footer text (owner-part.md, sign-in.md).

## Files you OWN

`web/src/features/owner/words.ts`, `web/src/page.test.tsx`, `content/cards.json`, `corpus/wiki/owner-part.md`,
`corpus/wiki/sign-in.md`, `corpus/` bookkeeping.

## Acceptance

- [ ] The tests for the changed files pass; `npm run check` passes.
- [ ] After `npm run build`, `web/dist/index.html` holds the new intro line as text and as the meta description.
- [ ] `bash corpus/lint.sh` passes.

## Owner steps

Deploy: `node cli.ts gatehouse deploy` from the vps-deploy checkout.

## Outcome (2026-12-11)

Built. The owner footer's two lines, six card texts (roguelike, Solstice, flat hunt, Gazette, Design study, the proof of
concept) and the intro line, which now reads "Everything outside the On GitHub section runs on this server." and is the
rendered meta description (checked in `web/dist/index.html`). The one pinned string in `web/src/page.test.tsx` moved with
it; it failed on the old code first. Skipped: "This is where the accounts and domains are set up." (the card is gone).
`npm run check` and `npm run build` pass. For the owner: the cards for retired apps (mail, Postern) are gone, but the
home-server move may leave other card texts, such as the "this server" wording, worth a look.
