# Gatehouse

The front page of a domain that holds some thirty apps, sites and docs pages. Someone who followed a link here can see
what there is, and what they may open.

<p align="center">
  <img src="docs/images/hero.webp" width="100%" alt="The page in its Profile look: a short introduction, links to five sections, filters for open and sign-in cards, a Cards or Compact switch, and the first section, Games and toys, as cards with a picture and Open, Docs and See more">
</p>

**Status:** Personal project, live. The [status page](corpus/wiki/status.md) says what was built when, and what still
waits for a deploy.

A gatehouse is the small building at the entrance of a large one.

## What it does

- Every card says what you get when you open it: anyone can use it, it asks you to sign in, or it's the owner's own.
- Five sections, a filter for open or sign-in cards, and a compact view without pictures. The page remembers your view.
- Three looks, Profile, Terminal and Ninety-six, each in light and dark.
- It works with scripting turned off, because every public card is in the page itself.
- When the owner signs in, a few more cards appear. They come from a small API and are never in the public page. Visitors
  don't call that API at all.

It shows nothing live. There's no up or down mark, and no dates.

## Screenshots

| Ninety-six | Terminal, on a phone |
|---|---|
| ![The same page as a nineties desktop: teal ground, grey bevelled panels and a navy bar over the section](docs/images/ninety-six-light.webp) | <img src="docs/images/terminal-dark-phone.webp" width="260" alt="The Terminal look on a phone: amber text on black, with the section written as a shell command"> |

| The compact view | With the owner signed in |
|---|---|
| ![The same cards without pictures, three to a row](docs/images/compact.webp) | ![Behind the scenes with a fifth card, brief-board, labelled Owner only](docs/images/owner-part.webp) |

The signed-in picture comes from a fake API. [docs/images/shots.md](docs/images/shots.md) has the recipe.

## How it works

[`content/cards.json`](content/cards.json) is the only list of cards. The build renders it to plain HTML with React, and
the browser takes over from there. The same file feeds the API and a check on the deploy's side, so the three can't
drift apart. The API is a small Fastify server that signs the owner in with Ward and answers nobody else. More in
[docs/architecture.md](docs/architecture.md).

## Run it locally

You need Node 26 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:5182/>. Add `?look=terminal` or `?look=ninety-six`, and `?mode=dark`, for the other looks. To see
the owner's part without Ward, run `npm run dev:fake -w @gatehouse/web` instead.
[docs/getting-started.md](docs/getting-started.md) covers the settings, the checks and adding a card.

## Project layout

| Path | What lives there |
|---|---|
| `content/` | The cards and their pictures |
| `web/` | The page, its build and the step that renders it to HTML |
| `server/` | The API for the owner's cards |
| `shared/` | The card list's schema and the code that turns a card into a link |
| `design/` | The approved design, read only |
| `infrastructure/` | The API's Dockerfile and compose file |
| `docs/` | Setup, architecture, and the images used here |
| `corpus/` | The project's wiki and the briefs that built it |

## Docs

- [docs/](docs/README.md): getting started, architecture, the three looks, the deploy steps
- [DESIGN.md](DESIGN.md): every look's colours and type
- [corpus/](corpus/index.md): decisions, and where things stand

## License

No license yet; all rights reserved.
