<!-- Simulator: pick a league and up to two lottery systems, and see how each one
     shapes tanking, effort and who gets the top picks. -->
<script lang="ts">
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import Header from '../lib/ds/Header.svelte'
  import Scrub from '../lib/ds/Scrub.svelte'
  import Sheet from '../lib/ds/Sheet.svelte'
  import Figure from '../lib/charts/Figure.svelte'
  import LineChart from '../lib/charts/LineChart.svelte'
  import BarChart from '../lib/charts/BarChart.svelte'
  import Key from '../lib/charts/Key.svelte'
  import About from '../lib/About.svelte'
  import FormulaCard from '../lib/ds/FormulaCard.svelte'
  import TeamTile from '../lib/ds/TeamTile.svelte'
  import { loadIdentity, type Identity } from '../lib/ds/identity'
  import { spell } from '../lib/format'
  import { BRAND, TABS } from '../lib/site'
  import { LEAGUE_LIST, getLeague, type LeagueConfig } from '../engine/leagues'
  import type { MetricsBundle } from '../engine/types'
  import { SYSTEM_INFO, systemLabel } from '../lib/systems'
  import { startSim, type Job } from '../lib/sim/run'
  import { one, pct, pctOf } from '../lib/format'
  import { copyLink, numParam, readHash, writeHash } from '../lib/hash'
  import type { MenuItem } from '../lib/ds/types'

  const MAX_SYSTEMS = 2

  let systems = $state<string[]>(['Current NBA', 'Flat Bottom'])
  let leagueId = $state('nba')
  let runs = $state(30)
  let seasons = $state(15)
  let seed = $state(42)

  type Shown = { league: LeagueConfig; runs: number; seasons: number; seed: number; results: { system: string; m: MetricsBundle }[] }
  let shown = $state.raw<Shown | null>(null)
  let progress = $state<{ done: number; total: number } | null>(null)
  let failed = $state('')
  let ready = $state(false)
  let copied = $state(false)
  let aboutOpen = $state(false)
  let standingsFor = $state(0)

  const league = $derived(getLeague(leagueId))
  let identity = $state.raw<Identity | null>(null)

  onMount(() => {
    loadIdentity().then((id) => (identity = id))
    const h = location.hash
    if (h.startsWith('#/chip-window')) return void goto('/chip-window', { replaceState: true })
    if (h.startsWith('#/historical')) return void goto('/historical', { replaceState: true })
    const q = readHash()
    const ids = (q.get('s') ?? '').split(',').filter((id) => SYSTEM_INFO.some((s) => s.id === id))
    if (ids.length) systems = ids.slice(0, MAX_SYSTEMS)
    const l = q.get('l')
    if (l && LEAGUE_LIST.some((x) => x.id === l)) leagueId = l
    runs = numParam(q, 'r', runs, 1, 500)
    seasons = numParam(q, 'n', seasons, 3, 40)
    seed = numParam(q, 'seed', seed, 0, 999_999)
    ready = true
  })

  // Rerun shortly after any setting changes, cancelling a run still in progress.
  let jobs: Job[] = []
  $effect(() => {
    if (!ready) return
    const req = { systems: [...systems], league: leagueId, runs, seasons, seed }
    writeHash({ s: req.systems.join(','), l: req.league, r: req.runs, n: req.seasons, seed: req.seed })
    if (!req.systems.length) {
      jobs.forEach((j) => j.cancel())
      progress = null
      return
    }
    const timer = setTimeout(() => run(req), 300)
    return () => clearTimeout(timer)
  })

  function run(req: { systems: string[]; league: string; runs: number; seasons: number; seed: number }) {
    jobs.forEach((j) => j.cancel())
    failed = ''
    const done = req.systems.map(() => 0)
    const total = req.systems.length * req.runs
    progress = { done: 0, total }
    jobs = req.systems.map((system, i) =>
      startSim({ system, league: req.league, runs: req.runs, seasons: req.seasons, seed: req.seed }, (d) => {
        done[i] = d
        progress = { done: done.reduce((a, b) => a + b, 0), total }
      }),
    )
    const mine = jobs
    Promise.all(mine.map((j) => j.result))
      .then((ms) => {
        if (mine !== jobs) return
        shown = { league: getLeague(req.league), runs: req.runs, seasons: req.seasons, seed: req.seed, results: ms.map((m, i) => ({ system: req.systems[i]!, m })) }
        if (standingsFor >= ms.length) standingsFor = 0
        progress = null
      })
      .catch((e: Error) => {
        if (e.message === 'cancelled' || mine !== jobs) return
        failed = `The simulation stopped with an error: ${e.message}`
        progress = null
      })
  }

  function toggle(id: string, on: boolean) {
    systems = on ? [...systems, id].slice(0, MAX_SYSTEMS) : systems.filter((s) => s !== id)
  }

  async function share() {
    copied = await copyLink()
    if (copied) setTimeout(() => (copied = false), 2000)
  }

  const menu: MenuItem[] = [
    { label: 'About Lottery Lab', onselect: () => (aboutOpen = true) },
    { separator: true },
    { label: 'Cap Buffet', href: 'https://capbuffet.com' },
  ]

  // ---- copy built from results ----

  const tankCount = (v: number) => Math.round(v * 10) / 10
  const lede = $derived.by(() => {
    if (!shown) return ''
    const [a, b] = shown.results
    if (!a) return ''
    const ta = tankCount(a.m.tankCycles)
    const first = ta === 0 ? `Under ${systemLabel(a.system)}, no team tanks late in a typical season.` : `Under ${systemLabel(a.system)}, about ${ta === 1 ? 'one team' : `${one(ta)} teams`} a season tank late.`
    if (!b) return first
    const tb = tankCount(b.m.tankCycles)
    const second = tb === 0 ? `Under ${systemLabel(b.system)}, none do.` : `Under ${systemLabel(b.system)}, about ${tb === 1 ? 'one does' : `${one(tb)} do`}.`
    return `${first} ${second}`
  })

  /** The engine tracks the worst fifth of the league, and never fewer than two teams. */
  const worstN = (lg: LeagueConfig) => Math.max(2, Math.floor(lg.numTeams / 5))

  const worstWord = $derived(spell(worstN(shown?.league ?? league)))

  type Measure = { key: keyof MetricsBundle; label: string; note: string; how: string; better: 'lower' | 'higher' | 'neither'; fmt: (v: number) => string }
  const MEASURES = $derived.by((): Measure[] => {
    const lg = shown?.league ?? league
    const worst = spell(worstN(lg))
    const weeks = lg.weeksPerSeason
    return [
      { key: 'tankCycles', label: 'Teams tanking per season', note: 'Teams that stop trying late in the season to improve their pick.', how: 'A team counts once in a season if its effort drops below 0.70 in any of the last 8 weeks. The figure is the average across every simulated season.', better: 'lower', fmt: one },
      { key: 'lateSeasonEffort', label: 'Late-season effort', note: `How hard the ${worst} worst teams play at the end of the season compared with the start. 1.00 is full effort.`, how: `Average effort of the ${worst} worst teams in the last 8 weeks, divided by their average effort in the first ${Math.max(1, weeks - 12)} weeks.`, better: 'higher', fmt: (v) => v.toFixed(2) },
      { key: 'repeatTop1Frequency', label: 'Repeat No. 1 picks', note: 'How often a team that won the No. 1 pick wins it again within five years.', how: 'Drafts where the No. 1 pick went to a team that also had it in one of the four drafts before, divided by all drafts.', better: 'lower', fmt: pct },
      { key: 'giniTop5', label: 'How concentrated the top 5 picks are', note: '0 means the picks spread evenly across teams. 1 means one team gets them all.', how: 'Count the top 5 picks each team gets across all seasons, then take the Gini coefficient of those counts.', better: 'lower', fmt: (v) => v.toFixed(2) },
      { key: 'competitiveBalance', label: 'Spread of team wins', note: 'The standard deviation of wins in a season. Lower means a tighter league.', how: 'The standard deviation of team wins in each season, averaged across every simulated season.', better: 'lower', fmt: one },
      { key: 'avgWinsTop3Recipients', label: 'Wins of teams that land a top 3 pick', note: 'Lower means the worst teams get the best picks.', how: 'Average wins, in the season before the draft, of each team that gets one of the first three picks.', better: 'neither', fmt: one },
    ]
  })
  const BETTER = { lower: 'Lower', higher: 'Higher', neither: 'Your call' }
  function best(m: Measure, i: number): boolean {
    if (!shown || shown.results.length < 2 || m.better === 'neither') return false
    const vals = shown.results.map((r) => r.m[m.key] as number)
    const mine = vals[i]!
    const other = vals[1 - i]!
    return m.better === 'lower' ? mine < other : mine > other
  }

  const tone = (i: number) => (i === 0 ? '1' : '2') as '1' | '2'
  const keyItems = $derived(shown?.results.map((r, i) => ({ label: systemLabel(r.system), tone: tone(i) })) ?? [])

  const effortSeries = $derived(shown?.results.map((r, i) => ({ key: r.system, label: systemLabel(r.system), values: r.m.effortByWeek, tone: tone(i), labelled: true })) ?? [])
  const effortMin = $derived(Math.min(0.9, Math.floor(Math.min(1, ...effortSeries.flatMap((s) => s.values)) * 10) / 10))
  const winSeries = $derived(shown?.results.map((r, i) => ({ key: r.system, label: systemLabel(r.system), values: r.m.avgWinsByRank, tone: tone(i) })) ?? [])
  const winMax = $derived(Math.ceil(Math.max(10, ...winSeries.flatMap((s) => s.values)) / 10) * 10)

  const standings = $derived.by(() => {
    const r = shown?.results[standingsFor]
    if (!r || !shown) return []
    const m = r.m
    const lg = shown.league
    return [...m.avgWinsByTeam.keys()]
      .sort((a, b) => (m.avgWinsByTeam.get(b) ?? 0) - (m.avgWinsByTeam.get(a) ?? 0))
      .map((id) => ({
        id,
        name: lg.teamNames[id] ?? `Team ${id + 1}`,
        code: identity?.code(lg.id, lg.teamNames[id] ?? '') ?? String(id + 1),
        color: identity?.color(lg.id, lg.teamNames[id] ?? '') ?? null,
        logo: identity?.logo(lg.id, lg.teamNames[id] ?? '') ?? null,
        wins: m.avgWinsByTeam.get(id) ?? 0,
        pick1: m.pick1ByTeam.get(id) ?? 0,
        top5: (m.pickDistribution.get(id) ?? []).reduce((s, v) => s + v, 0),
      }))
  })
</script>

<Header brand={BRAND} tabs={TABS} active="simulator" onshare={share} {copied} items={menu} />

<main class="page">
  <div class="cols">
    <section class="settings" aria-labelledby="setup">
      <h2 id="setup">Set up a run</h2>

      <div class="field">
        <label class="label" for="league">League</label>
        <select id="league" class="select" bind:value={leagueId}>
          {#each LEAGUE_LIST as l (l.id)}<option value={l.id}>{l.name}</option>{/each}
        </select>
        <p class="help">The {league.name} has {league.numTeams} teams, {league.gamesPerSeason} games a season and {league.playoffSpots} playoff spots.</p>
      </div>


      <div class="field">
        <p class="sentence">
          Run <Scrub kind="number" label="Simulated runs" value={runs} min={1} max={500} onchange={(v) => (runs = v)} />
          simulations of <Scrub kind="number" label="Seasons per run" value={seasons} min={3} max={40} onchange={(v) => (seasons = v)} />
          seasons each, from seed <Scrub kind="number" label="Seed" value={seed} min={0} max={999999} onchange={(v) => (seed = v)} />.
        </p>
        <p class="help">More runs give steadier averages and take longer. The same seed gives the same results every time.</p>
        <div><button type="button" class="btn" onclick={() => (seed = Math.floor(Math.random() * 1_000_000))}>Pick a new seed</button></div>
      </div>
      <fieldset class="field">
        <legend>Lottery systems</legend>
        <p class="help">Select up to two to compare. Clear one to select another.</p>
        <div class="choices">
          {#each SYSTEM_INFO as s (s.id)}
            {@const i = systems.indexOf(s.id)}
            {@const off = i < 0 && systems.length >= MAX_SYSTEMS}
            <label class="choice" class:off>
              <input type="checkbox" checked={i >= 0} disabled={off} onchange={(e) => toggle(s.id, e.currentTarget.checked)} />
              <span class="name">{s.label}{#if i >= 0}<span class="mark-{i + 1}" aria-hidden="true"></span>{/if}</span>
              <span class="blurb">{s.blurb}</span>
            </label>
          {/each}
        </div>
      </fieldset>
    </section>

    <div class="results" aria-busy={progress ? 'true' : 'false'}>
      <div class="lede verdict">
        {#if !systems.length}
          <h1 class="vline">Select a lottery system to start.</h1>
        {:else if shown}
          <h1 class="sr-only">{lede}</h1>
          <ul class="vsys dim" aria-hidden="true">
            {#each shown.results as r, i (r.system)}
              {@const t = tankCount(r.m.tankCycles)}
              <li>
                <p class="vname"><span class="mark-{i + 1}"></span>{systemLabel(r.system)}</p>
                <p class="vline"><span class="verdict-num">{t === 0 ? '0' : one(t)}</span> <span>{t === 1 ? 'team a season tanks late' : 'teams a season tank late'}</span></p>
              </li>
            {/each}
          </ul>
        {:else}
          <h1 class="vline">Simulating seasons.</h1>
        {/if}
        <div class="status" role="status">
          {#if progress}
            <progress max={progress.total} value={progress.done}></progress>
            <span>Simulating: {progress.done} of {progress.total} runs done</span>
          {:else if failed}
            <span>{failed}</span>
          {:else if shown && systems.length}
            <span>{shown.league.name}: {shown.runs} simulated runs of {shown.seasons} seasons each, seed {shown.seed}.</span>
          {/if}
        </div>
        {#if shown && systems.length}<a class="jump" href="#setup">Change the league, systems or runs</a>{/if}
      </div>

      {#if shown && systems.length}
        <div class="scroll dim" role="region" aria-label="How the systems compare" tabindex="-1">
          <table class="data stack">
            <caption>How the systems compare</caption>
            <thead>
              <tr>
                <th scope="col">Measure</th>
                {#each shown.results as r, i (r.system)}
                  <th scope="col" class="n"><span class="mark-{i + 1}" aria-hidden="true"></span> {systemLabel(r.system)}</th>
                {/each}
                <th scope="col">Better when</th>
              </tr>
            </thead>
            <tbody>
              {#each MEASURES as m (m.key)}
                <tr>
                  <th scope="row">
                    <FormulaCard title={m.label} variant="term">
                      {m.label}
                      {#snippet card()}<p>{m.how}</p>{/snippet}
                    </FormulaCard>
                    <span class="sub">{m.note}</span>
                  </th>
                  {#each shown.results as r, i (r.system)}
                    <td class="n" class:best={best(m, i)} data-label={systemLabel(r.system)}>{m.fmt(r.m[m.key] as number)}{#if best(m, i)}<span class="sr-only"> (better)</span>{/if}</td>
                  {/each}
                  <td data-label="Better when">{BETTER[m.better]}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>

        <div class="dim">
          <Figure title="How hard the worst teams play, week by week" note="Average effort of the {worstWord} worst teams in each week of the season. A line that drops near the end means teams are giving up games for a better pick.">
            {#snippet chart()}
              <LineChart series={effortSeries} yMin={effortMin} yMax={1} yTicks={Math.max(2, Math.round((1 - effortMin) / 0.1))} xLabel={(i) => String(i + 1)} yFormat={(v) => v.toFixed(2)} label="Effort of the {worstWord} worst teams by week, one line per system" />
              <p class="axis">Week of the season</p>
            {/snippet}
            {#snippet table()}
              <table class="data">
                <thead><tr><th scope="col">Week</th>{#each effortSeries as s (s.key)}<th scope="col" class="n">{s.label}</th>{/each}</tr></thead>
                <tbody>
                  {#each effortSeries[0]?.values ?? [] as _, w (w)}
                    <tr><td>{w + 1}</td>{#each effortSeries as s (s.key)}<td class="n">{s.values[w]?.toFixed(2)}</td>{/each}</tr>
                  {/each}
                </tbody>
              </table>
            {/snippet}
          </Figure>
        </div>

        <div class="dim">
          <Figure title="Average wins by place in the standings" note="Each bar is the average wins of the team that finished in that place. The dashed line marks the last playoff spot.">
            {#snippet chart()}
              <Key items={keyItems} bars />
              <BarChart series={winSeries} yMax={winMax} xLabel={(i) => String(i + 1)} cut={{ index: shown!.league.playoffSpots, label: 'Playoff line' }} label="Average wins for each place in the standings, grouped by system" />
              <p class="axis">Place in the standings, best to worst</p>
            {/snippet}
            {#snippet table()}
              <table class="data">
                <thead><tr><th scope="col">Place</th>{#each winSeries as s (s.key)}<th scope="col" class="n">{s.label}</th>{/each}</tr></thead>
                <tbody>
                  {#each winSeries[0]?.values ?? [] as _, p (p)}
                    {#if p === shown!.league.playoffSpots}<tr class="line"><td colspan={winSeries.length + 1}>Playoff line</td></tr>{/if}
                    <tr><td>{p + 1}</td>{#each winSeries as s (s.key)}<td class="n">{one(s.values[p] ?? 0)}</td>{/each}</tr>
                  {/each}
                </tbody>
              </table>
            {/snippet}
          </Figure>
        </div>

        <section class="dim standings" aria-labelledby="std-h">
          <div class="std-head">
            <h2 id="std-h">Simulated standings</h2>
            {#if shown.results.length > 1}
              <div class="segmented" role="group" aria-label="Show standings for">
                {#each shown.results as r, i (r.system)}
                  <button type="button" aria-pressed={standingsFor === i} onclick={() => (standingsFor = i)}>{systemLabel(r.system)}</button>
                {/each}
              </div>
            {/if}
          </div>
          <p class="help">Teams in order of average wins under {systemLabel(shown.results[standingsFor]?.system ?? '')}, with each team's chance at the top picks.</p>
          <div class="scroll" role="region" aria-label="Simulated standings" tabindex="-1">
            <table class="data">
              <thead>
                <tr><th scope="col" class="n">Place</th><th scope="col">Team</th><th scope="col" class="n">Average wins</th><th scope="col" class="n">Chance of No. 1 pick</th><th scope="col" class="n">Chance of a top 5 pick</th></tr>
              </thead>
              <tbody>
                {#each standings as t, i (t.id)}
                  {#if i === shown.league.playoffSpots}<tr class="line"><td colspan="5">Playoff line: teams above it make the playoffs</td></tr>{/if}
                  <tr>
                    <td class="n">{i + 1}</td>
                    <td><span class="tname"><TeamTile code={t.code} color={t.color} logo={t.logo} size="sm" />{t.name}</span></td>
                    <td class="n">{one(t.wins)}</td>
                    <td class="n">{pctOf(t.pick1)}</td>
                    <td class="n">{pctOf(t.top5, 0)}</td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </section>
      {/if}
    </div>
  </div>
</main>

<Sheet bind:open={aboutOpen} title="About Lottery Lab" side>
  <About />
</Sheet>

<style>
  .standings { display: grid; gap: 8px; }
  .std-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; }
  .std-head h2 { margin: 0; font-size: var(--t-lg); font-weight: 600; }
  .verdict { padding: 16px 20px 14px; border-radius: 6px; }
  .vline { margin: 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; font-size: var(--t-lg); font-weight: 500; line-height: 1.2; }
  .vsys { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 12px 40px; }
  .vname { margin: 0 0 4px; display: flex; align-items: center; gap: 8px; font-size: var(--t-sm); font-weight: 600; }
  .vname .mark-1 { border-top-color: #ffffff; }
  .vname .mark-2 { border-top-color: #ffb27a; }
  .verdict .status, .verdict p { color: var(--score-ink); }
  .verdict .jump { color: #ffffff; }
  .tname { display: inline-flex; align-items: center; gap: 8px; }
  @media (max-width: 640px) { .vline { font-size: var(--t-md, 1rem); } }
</style>
