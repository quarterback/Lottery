# After action record: site themes, wordmarks and share images

Date: December 19, 2026. Branch: `svelte-rebuild`.

## What was asked

Give Cap Buffet, Lottery Lab and Ballot Buffet each a color theme and a wordmark, and put the cropped pixel art share images on the sites.

## What shipped

- A theme file per site (`src/lib/theme.css`), loaded after the shared tokens: violet and mustard for Cap Buffet, cobalt and hot orange for Lottery Lab, magenta and teal for Ballot Buffet. Values and contrast are in `DESIGN.md`.
- `static/wordmark.svg` per site: a mark and the name in Unbounded, outlined. The shared header draws it (design system version 7).
- New app icons from the same marks on each site's ink, and the browser theme color set to that ink. Ballot Buffet gained a home screen icon.
- Share images: the cash coin pusher for Cap Buffet, the claw machine for Lottery Lab, the chips and ballots coin pusher for Ballot Buffet, each 2400 by 1260 with alt text in the Open Graph and Twitter tags.
- The type-set share card source from December 18 (`docs/og/card.html`) was removed, since the pixel art replaces it.

## Judgment calls

- Each theme replaces only brand roles. State colors (over the cap, under the floor, inside the rules, elected) stay shared so they mean the same thing on every site.
- Cap Buffet's mark color, mustard, is under 3:1 on white, so it appears only in the wordmark and icon, never on its own as meaning.
- On phones the wordmark drops to 20px tall so the wordmark, Copy link and More stay on one row.

## Checks

Type checks, UI text checks, unit tests (65, 8 and 29) and builds pass. All seven screens load at 1440 and 390 pixels wide with no console errors and no sideways page scrolling.
