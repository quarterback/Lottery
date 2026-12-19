# Lottery Lab

Change who gets the first pick in a sports draft and see how the season plays out. [Lottery Lab](https://lottery.capbuffet.com) lets you compare two sets of rules in the same league. It's a companion to [Cap Buffet](https://capbuffet.com).

Each system makes two choices. One determines who gets the picks. The other estimates how willing teams are to lose games for a better pick, a practice known as tanking.

The **Equal Odds** system gives every team that misses the playoffs the same chance at the first pick. It also assumes teams have little reason to lose. You can [inspect those assumptions](src/engine/systems.ts) separately from [how the game calculates effort](src/engine/simulate.ts).

## Try it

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

## How much does the assumption about tanking matter?

In a 25-season test with the NBA settings and seed 42, both runs used the Equal Odds draw. With its usual assumptions, no team fell below 70% effort in the last eight weeks of a season. Substituting only the Current NBA assumption raised that average to 3.44 teams per season.

To repeat the test in the engine, run `simulateRun` with Equal Odds, then run it again with the same settings and only `tankIncentive` borrowed from Current NBA. Compare [`tankCycles`](src/engine/metrics.ts). Each team counts once per season, even if it falls below the threshold several times. These figures describe simulated teams.

## How it's built

- `src/engine/` is the simulation engine, a TypeScript port of the original Python model in `artifacts/lottery-lab/`. The parity test checks it against that model. The UI rebuild did not change it.
- `src/data/historicalSeasons.ts` holds real NBA lottery standings from 2000-01 on.
- `src/lib/ds/` is the design system shared with Cap Buffet (quarterback/caponomics). Cap Buffet holds the source copy; this folder is copied from it unchanged. `src/lib/ds/VERSION` says which version this repo carries.
- `src/lib/sim/` runs the Simulator's season simulations in Web Workers, one per system, so the page stays responsive and a run in progress is cancelled when the settings change.
- `src/lib/charts/` draws the line and bar charts. Every chart can switch to a table.
- SvelteKit 3 with Svelte 5, built with the static adapter.
