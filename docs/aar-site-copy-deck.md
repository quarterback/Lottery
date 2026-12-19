# After action record: compare view, recompute motion and the site copy deck

Date: December 19, 2026. Branch: `svelte-rebuild`.

## What was asked

From the Cap Buffet direction memo: scenario chips with a compare mode, motion when a rule change recomputes the league, and logos and team colors. The memo's scoreboard numerals, count-up motion, offender strip and cream palette were left out. Separately, apply the site copy deck to the About sheets and meta descriptions of all three products.

## What shipped

- A union counter scenario (`static/data/systems/mlb-union-counter-2026.json`): the 2022 luxury tax system with the MLBPA's $300 million threshold. MLB's chips now read owners' proposal, union counter and the 2022 deal. The owners' proposal's union counter note points to it.
- `src/lib/cap/Compare.svelte`, below the payroll chart: chips for every other system written for the league, a table of teams breaking the rules, hard cap and floor breaks, teams paying tax, tax paid and all money owed, then the teams that break the rules under one system and not the other, with team tiles.
- Team table rows slide to their new order (200ms), and status words and payroll bars change color and length (200ms). Reduced motion turns this off. The chart tokens already moved this way.
- Team colors already show on table rows, chart tokens and the compare lists. Logos appear wherever a file is listed in `static/logos/index.json`; none are listed yet.
- About sheets for Cap Buffet, Lottery Lab and Ballot Buffet, and the three meta descriptions, from the site copy deck, which supersedes the About and meta deck applied earlier today.

## Judgment calls

- The union counter's draft pick penalty is set $40 million over its threshold ($340 million), the same gap as the 2022 deal. The reporting does not give this figure; the file says so.
- The compare view measures hard cap and floor breaks from each team's rule errors, since the summary's over-cap count tracks a soft cap line and read zero under a hard cap.
- The compare choice is not saved in the shared link yet.

## Checks

Type checks, UI text checks, tests (65, 8 and 29), builds and the slop check pass. The compare view was loaded at 1440 and 390 pixels wide with no console errors and no sideways scrolling.
