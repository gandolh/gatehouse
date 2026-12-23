# README images

How each image was made, so the next refresh is a re-run. Re-take an image when the screen it shows changes.

| File | Shows | How to reach that state | Viewport | Data | Taken |
|---|---|---|---|---|---|
| hero.webp | Profile, light, the top of the page | `npm run dev:fake -w @gatehouse/web`, open `/?look=profile&mode=light` | 1280 x 800 @2x | `content/cards.json` | 2026-12-23 |
| terminal-dark-phone.webp | Terminal, dark, on a phone | `/?look=terminal&mode=dark` | 390 x 844 @2x | `content/cards.json` | 2026-12-23 |
| ninety-six-light.webp | Ninety-six, light | `/?look=ninety-six&mode=light` | 1280 x 800 @2x | `content/cards.json` | 2026-12-23 |
| compact.webp | Profile, light, in the Compact view | `/?look=profile&mode=light`, with `localStorage.setItem('gatehouse.view', 'compact')` before a reload (or press Compact) | 1280 x 800 @2x | `content/cards.json` | 2026-12-23 |
| owner-part.webp | The owner signed in: Behind the scenes with brief-board as the one owner card | Same page with the fake API's default scenario; run `localStorage.setItem('gatehouse.owner', '1')` in the console, reload, scroll the section `#estate` into view | 1280 x 800 @2x | fake API (`owner`) | 2026-12-23 |

The wordmark in the header is the one in `content/cards.json`, the repo's accepted exception to the no-account-names rule.
Host links show a placeholder domain in dev. The real local Ward was not used.

Capture method: on 2026-12-07 and 2026-12-23, Playwright's Chromium, a fresh context per image at the viewport in the table (the
phone one with `isMobile` and `hasTouch`), wait for network idle and `document.fonts.ready`, then three seconds,
and a viewport screenshot (not full-page). On 2026-11-24 it was `agent-browser`, one session, `set viewport <w> <h> 2`,
wait three seconds, `screenshot`. Then `ffmpeg -i shot.png -c:v libwebp -quality 80 shot.webp`.
