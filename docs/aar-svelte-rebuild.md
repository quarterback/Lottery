# After action record: Lottery Lab rebuild in SvelteKit

Date: December 19, 2026. Branch: `svelte-rebuild`.

## Goal

Rebuild Lottery Lab the same way as Cap Buffet: SvelteKit, the shared design system, the engine untouched, plain language copy, a responsive layout and offline support.

## What changed

- Removed the React app (`src/App.tsx`, `src/main.tsx`, `src/pages/`, `src/ui/`, `index.html`, the React and zustand packages). `public/` moved to `static/`.
- Added SvelteKit 3, Svelte 5, Vite 8, Vitest 5 and TypeScript 6, matching Cap Buffet's versions. Node 22.17 or newer is required.
- Copied the design system from Cap Buffet into `src/lib/ds/` at version 2. Version 2 adds chart series colors to `tokens.css`; Cap Buffet carries the same version.
- Simulator: settings on the left (league, the run sentence, systems with one-line descriptions), results on the right. On phones the results come first with a link down to the settings. The seven metric tiles became one comparison table with a plain description of each measure and a "Better when" column; the better value is bold when two systems are compared. The effort chart labels each line at its end, and the second system is dashed or hatched so color is never the only cue. Both charts switch to tables. Standings show one system at a time with a switch between them, and a marked playoff line.
- Simulations now run in Web Workers with a progress bar, rerun about a third of a second after any setting changes, and cancel a run in progress. The default run (two systems, 30 runs of 15 NBA seasons) took about 2.6 seconds per system on the main thread before, which froze the page.
- Chip window: a Play button steps through the window game by game; a slider picks any game. The pick column counts lottery teams only, ties are ordered the same way the engine orders them, and the "doubled its bet" note shows on the game it happens. The chart names the two leaders and greys the rest.
- Real seasons (was Historical): season list newest first, defaulting to the latest season with a drawn lottery. Season notes are shown in AP style (No. 1, spelled ordinals, "26 wins") by `seasonNote()` in `src/lib/format.ts`; the data file stays verbatim. The arrow glyphs in the difference column became words ("2 spots earlier").
- Copy: sentence case throughout, no dashes as punctuation, no arrow on buttons, AP numbers. System names display in sentence case (`src/lib/systems.ts`); the engine names stay as they were because shared links and tests use them.
- PWA: manifest, icons, a cache first service worker and a reload prompt when a new version is ready.
- `vercel.json` now uses no framework preset, builds to `dist/` and caches built files for a year.

## Checks run

- `svelte-check`: 0 errors, 0 warnings.
- `vitest`: 8 tests pass, including the engine parity test.
- `vite build` succeeds.
- In Chrome at 1360 and 390 pixels wide: all three screens render with no console errors and no sideways scrolling on phones. Changing the league reruns the simulation; a third system cannot be checked until one is cleared; a copied link reopens the same run; old `#/chip-window` and `#/historical` links redirect; Play steps through games; Next changes season; the pages load offline after one visit.

## Not done

- Styling beyond the shared tokens. The site uses Cap Buffet's palette and type for now.
- Dark mode. The React site had a theme toggle; the shared tokens have no dark set yet.
- The Simulator's per-team standings average over runs in which each team's strength is drawn fresh, so the chances are close to even across teams. That is how the engine reports them and was left as is.
