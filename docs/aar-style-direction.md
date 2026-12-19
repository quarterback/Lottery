# After action record: applying the signed-off style direction

Date: December 18, 2026. Branch: `svelte-rebuild`.

## What was planned

Apply the style direction in `DESIGN.md` to Cap Buffet and Lottery Lab without changing layout or navigation, except where the direction named a change (starting points become chips). Refresh each site's share card and description to match.

## What shipped

Shared design system (`src/lib/ds`, version 4, identical in both repos):

- Barlow Condensed (OFL) for verdict numerals and team codes, served from `static/fonts`, with tabular figures.
- `TeamTile`: the team code on the team's color, or a logo when `static/logos/index.json` lists one. Text on the tile is white or ink, whichever reads better.
- `FormulaCard`: hover after 300ms, focus or tap at once, Escape closes, a term inside a card opens its own card.
- `identity.ts` loads team colors, display codes and logos. Colors come from jimniels/teamcolors and record their source and date in `static/data/team-colors.json`.
- Shared `.verdict`, `.verdict-num` and `.chips` styles, so both sites draw the band and chips from one place.
- `Scrub` marks draggable numbers with the accent color and a dashed underline.

Cap Buffet:

- Verdict bar with the count of teams breaking the rules and a strip of team tiles for each rule.
- Cap system choices and the starting points on the Expansion draft and Cup format screens are chips, with an "All" chip that opens the full list.
- Team table: team tile on each row, state as a colored mark with a word, sticky sortable header with a tinted sorted column, payroll bar with floor and cap marks, formula cards on computed cells.
- Expansion and cup stats use the same band. "≤" became "Up to"; the shared pool sentence says "Both" for two teams and spells out counts under 10.
- Load errors offer a Reload button.

Lottery Lab:

- Verdict band on each screen: tanking per season for each system on the Simulator, the chip leader with its tile on Chip window, and the No. 1 pick winner with its odds under each system on Real seasons.
- Formula cards on each measure in the comparison table, written from `src/engine/metrics.ts`.
- Team tiles in the standings, chip and odds tables. Team colors are matched to Lottery Lab's team names; teams under former names show no color.
- The worst teams count now follows the league (the worst fifth, never fewer than two). Copy had said six for every league, which was only true for 30 and 32 team leagues.
- Table rows tightened to the shared row height. "Difference" became "Spots moved" with shorter values so the Real seasons table fits without sideways scrolling.

Both sites: new share images (`static/og-image.png`, 2400 by 1260) in the signed-off style, built from real figures on each site. The source for each card is `docs/og/card.html`. Page titles, descriptions and Open Graph and Twitter tags are updated, with absolute image URLs and alt text.

## Checks run

- `svelte-check`: no errors or warnings in either repo.
- Vitest: 65 tests pass in Cap Buffet, 8 in Lottery Lab.
- `node src/lib/ds/ui-text-check.mjs src`: no pattern problems in either repo.
- Builds succeed. Every screen was loaded in a browser at 1440 and 390 pixels wide: no console errors and no sideways scrolling. A formula card opens on hover.

## Left for later

- Real team logos go in `static/logos` with an entry in `index.json`; the tiles pick them up with no code change.
- Some team colors come out differently from a team's best known color because the data lists colors in its own order (the Phillies show blue). Each color should be checked against the team's published colors.
- Lottery Lab tables keep a fixed order because the order is the result (standings, pick order), so they don't sort.
- Barlow Condensed is a stand-in until a Fontshare condensed face is picked.
