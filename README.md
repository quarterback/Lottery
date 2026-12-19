# Lottery Lab

Lottery Lab tests draft lottery rules. Pick a league and up to two lottery systems, and it plays out many simulated seasons to show how much tanking each system invites and who ends up with the top picks. It lives at lottery.capbuffet.com and is a companion to Cap Buffet.

Three screens:

- **Simulator** (`/`) compares up to two systems on the same simulated league.
- **Chip window** (`/chip-window`) plays out the chip window proposal night by night.
- **Real seasons** (`/historical`) replays a system on the actual standings of an NBA season and compares its odds with the real lottery.

Settings live in the URL hash, so Copy link shares the exact run. Old links that used `#/chip-window` and `#/historical` redirect to the new pages.

## Run it

Needs Node 22.17 or newer.

```
npm install
npm run dev      # local server
npm test         # engine and format tests
npm run check    # type check
npm run build    # static site in dist/
```

## Deploy

Vercel builds with `npm run build` and serves `dist/` (see `vercel.json`). Set the project's Node.js version to 22.x in Vercel's settings. The site is a static single page app with an offline service worker, so it installs as an app on phones and desktops.

## How it's built

- `src/engine/` is the simulation engine, a TypeScript port of the original Python model in `artifacts/lottery-lab/`. The parity test checks it against that model. The UI rebuild did not change it.
- `src/data/historicalSeasons.ts` holds real NBA lottery standings from 2000-01 on.
- `src/lib/ds/` is the design system shared with Cap Buffet (quarterback/caponomics). Cap Buffet holds the source copy; this folder is copied from it unchanged. `src/lib/ds/VERSION` says which version this repo carries.
- `src/lib/sim/` runs the Simulator's season simulations in Web Workers, one per system, so the page stays responsive and a run in progress is cancelled when the settings change.
- `src/lib/charts/` draws the line and bar charts. Every chart can switch to a table.
- SvelteKit 3 with Svelte 5, built with the static adapter.
