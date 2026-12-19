<!-- Chip window: plays out one draft proposal night by night. Teams outside the safe
     playoff spots bet chips on their late-season games, and lottery teams pick in
     order of chips, so a loss always costs something. -->
<script lang="ts">
  import { onMount } from 'svelte'
  import Header from '../../lib/ds/Header.svelte'
  import Scrub from '../../lib/ds/Scrub.svelte'
  import Sheet from '../../lib/ds/Sheet.svelte'
  import Figure from '../../lib/charts/Figure.svelte'
  import LineChart from '../../lib/charts/LineChart.svelte'
  import About from '../../lib/About.svelte'
  import TeamTile from '../../lib/ds/TeamTile.svelte'
  import { loadIdentity, type Identity } from '../../lib/ds/identity'
  import { BRAND, TABS } from '../../lib/site'
  import { LEAGUE_LIST, getLeague } from '../../engine/leagues'
  import { simulateChipWindowLeague, STATUS_LOTTERY, STATUS_PLAYIN, type CWTeam } from '../../engine/chipWindow'
  import { count } from '../../lib/format'
  import { copyLink, numParam, readHash, writeHash } from '../../lib/hash'
  import type { MenuItem } from '../../lib/ds/types'

  const STRATEGIES = [
    { id: 'standard', label: 'Standard', blurb: 'Teams bet more as their chip pile grows.' },
    { id: 'aggressive', label: 'Aggressive', blurb: 'Teams bet 30% to 60% of their chips each night.' },
    { id: 'conservative', label: 'Careful', blurb: 'Teams bet 10 to 20 chips a night and protect their pile.' },
  ] as const

  let leagueId = $state('nba')
  let strategy = $state<string>('standard')
  let seasonsN = $state(10)
  let seed = $state(42)
  let ready = $state(false)
  let copied = $state(false)
  let aboutOpen = $state(false)

  let identity = $state.raw<Identity | null>(null)
  const look = (name: string) => ({
    code: identity?.code(leagueId, name) ?? name.slice(0, 3).toUpperCase(),
    color: identity?.color(leagueId, name) ?? null,
    logo: identity?.logo(leagueId, name) ?? null,
  })

  onMount(() => {
    loadIdentity().then((id) => (identity = id))
    const q = readHash()
    const l = q.get('l')
    if (l && LEAGUE_LIST.some((x) => x.id === l)) leagueId = l
    const st = q.get('st')
    if (st && STRATEGIES.some((s) => s.id === st)) strategy = st
    seasonsN = numParam(q, 'n', seasonsN, 1, 20)
    seed = numParam(q, 'seed', seed, 0, 999_999)
    ready = true
  })

  $effect(() => {
    if (ready) writeHash({ l: leagueId, st: strategy, n: seasonsN, seed })
  })

  const league = $derived(getLeague(leagueId))
  const data = $derived(simulateChipWindowLeague({ seasons: seasonsN, seed, strategy, league }))
  const nights = $derived(data.chipWindowLength)

  let seasonIdx = $state(0)
  let night = $state(0)
  let playing = $state(false)

  // A new simulation starts at season 1 with the window finished.
  $effect(() => {
    void data
    seasonIdx = 0
    night = data.chipWindowLength - 1
    playing = false
  })

  $effect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      if (night >= nights - 1) playing = false
      else night += 1
    }, 450)
    return () => clearInterval(timer)
  })

  function play() {
    if (playing) return void (playing = false)
    if (night >= nights - 1) night = 0
    playing = true
  }

  function chooseSeason(i: number) {
    seasonIdx = Math.max(0, Math.min(data.seasons.length - 1, i))
    night = nights - 1
    playing = false
  }

  const season = $derived(data.seasons[seasonIdx]!)
  const chipsAt = (t: CWTeam) => t.chipTrajectory[night] ?? t.chipsStart

  const pool = $derived.by(() => {
    const teams = season.teams.filter((t) => t.status === STATUS_LOTTERY || t.status === STATUS_PLAYIN)
    const lottery = teams.filter((t) => t.status === STATUS_LOTTERY).sort((a, b) => chipsAt(b) - chipsAt(a) || a.wins60 - b.wins60 || a.id - b.id)
    const pick = new Map(lottery.map((t, i) => [t.id, i + 1]))
    return [...teams].sort((a, b) => chipsAt(b) - chipsAt(a) || a.wins60 - b.wins60 || a.id - b.id).map((t) => ({ t, chips: chipsAt(t), pick: pick.get(t.id) ?? null }))
  })
  const lead = $derived(pool.find((r) => r.pick === 1))
  const maxChips = $derived(Math.max(100, ...season.teams.flatMap((t) => [t.chipsStart, ...t.chipTrajectory])))
  const leaders = $derived(pool.slice(0, 2).map((r) => r.t.id))

  const series = $derived(
    pool.map(({ t }) => {
      const i = leaders.indexOf(t.id)
      return { key: String(t.id), label: t.name, values: t.chipTrajectory.slice(0, night + 1), tone: (i === 0 ? '1' : i === 1 ? '2' : 'muted') as '1' | '2' | 'muted', labelled: i >= 0 }
    }),
  )

  const gameNo = (i: number) => data.chipWindowStart + i
  const statusLabel = (s: string) => (s === STATUS_PLAYIN ? 'Play-in' : 'Lottery')

  async function share() {
    copied = await copyLink()
    if (copied) setTimeout(() => (copied = false), 2000)
  }
  const menu: MenuItem[] = [
    { label: 'About Lottery Lab', onselect: () => (aboutOpen = true) },
    { separator: true },
    { label: 'Cap Buffet', href: 'https://capbuffet.com' },
  ]
</script>

<Header brand={BRAND} tabs={TABS} active="chip-window" onshare={share} {copied} items={menu} />

<main class="page">
  <div class="cols">
    <section class="settings" aria-labelledby="setup">
      <h2 id="setup">Set up the window</h2>
      <p class="help intro">From game {data.chipWindowStart}, every team outside the safe playoff spots gets a pile of chips and bets some on each of its last {data.chipWindowLength} games. A win adds chips and a loss takes them away. Lottery teams pick in order of chips, so losing on purpose only costs a team.</p>

      <div class="field">
        <label class="label" for="league">League</label>
        <select id="league" class="select" bind:value={leagueId}>
          {#each LEAGUE_LIST as l (l.id)}<option value={l.id}>{l.name}</option>{/each}
        </select>
      </div>

      <fieldset class="field">
        <legend>How lottery teams bet</legend>
        <div class="segmented" role="group" aria-label="How lottery teams bet">
          {#each STRATEGIES as s (s.id)}
            <button type="button" aria-pressed={strategy === s.id} onclick={() => (strategy = s.id)}>{s.label}</button>
          {/each}
        </div>
        <p class="help">{STRATEGIES.find((s) => s.id === strategy)?.blurb}</p>
      </fieldset>

      <div class="field">
        <p class="sentence">
          Play <Scrub kind="number" label="Seasons" value={seasonsN} min={1} max={20} onchange={(v) => (seasonsN = v)} />
          seasons from seed <Scrub kind="number" label="Seed" value={seed} min={0} max={999999} onchange={(v) => (seed = v)} />.
        </p>
        <div><button type="button" class="btn" onclick={() => (seed = Math.floor(Math.random() * 1_000_000))}>Pick a new seed</button></div>
      </div>
    </section>

    <div class="results">
      <div class="lede verdict">
        <h1 class="vline">
          {#if lead}
            <span class="vtile" aria-hidden="true"><TeamTile {...look(lead.t.name)} size="lg" /></span>
            <span class="verdict-num">{Math.round(lead.chips)}</span>
            <span>chips for {lead.t.name}, {night === nights - 1 ? 'the most in the window and the No. 1 pick' : `the lead after game ${gameNo(night)}`}.</span>
          {:else}
            No team is in the window this season.
          {/if}
        </h1>
        <p>{data.leagueName}, season {season.seasonNum} of {data.seasons.length}. {season.championName} won the title.</p>
        <a class="jump" href="#setup">Change the league or betting style</a>
      </div>

      <div class="controls">
        <div class="season-step" role="group" aria-label="Season">
          <button type="button" class="btn" disabled={seasonIdx === 0} onclick={() => chooseSeason(seasonIdx - 1)}>Previous</button>
          <span class="num">Season {season.seasonNum} of {data.seasons.length}</span>
          <button type="button" class="btn" disabled={seasonIdx >= data.seasons.length - 1} onclick={() => chooseSeason(seasonIdx + 1)}>Next</button>
        </div>
        <div class="night">
          <button type="button" class="btn btn--primary" onclick={play}>{playing ? 'Pause' : night >= nights - 1 ? 'Replay the window' : 'Play'}</button>
          <label class="night-range">
            <span>Game {gameNo(night)} of {data.gamesPerSeason}</span>
            <input type="range" min="0" max={nights - 1} bind:value={night} oninput={() => (playing = false)} aria-valuetext="Game {gameNo(night)}, night {night + 1} of {nights} in the window" />
          </label>
        </div>
      </div>

      <section aria-labelledby="pool-h">
        <div class="scroll" role="region" aria-labelledby="pool-h" tabindex="-1">
          <table class="data">
            <caption id="pool-h">Chip standings after game {gameNo(night)}</caption>
            <thead>
              <tr>
                <th scope="col" class="n">Pick</th>
                <th scope="col">Team</th>
                <th scope="col" class="n">Chips</th>
                <th scope="col" class="bar-col"><span class="sr-only">Chips as a bar</span></th>
                <th scope="col">Status</th>
                <th scope="col" class="n">Record before the window</th>
              </tr>
            </thead>
            <tbody>
              {#each pool as r (r.t.id)}
                <tr>
                  <td class="n">{r.pick ?? ''}</td>
                  <td><span class="tname"><TeamTile {...look(r.t.name)} size="sm" />{r.t.name}</span>{#if r.t.doubled && r.t.doubleNight === night}<span class="sub">Doubled its bet this game</span>{/if}</td>
                  <td class="n">{Math.round(r.chips)}</td>
                  <td class="bar-col" aria-hidden="true"><span class="bar"><span style="width: {Math.min(100, (r.chips / maxChips) * 100)}%"></span></span></td>
                  <td>{statusLabel(r.t.status)}</td>
                  <td class="n">{r.t.wins60}-{r.t.losses60}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
        <p class="help">Play-in teams bet chips too. Only lottery teams get a pick number here.</p>
      </section>

      <Figure title="Chips through the window" note="Every team in the window, one line each. The two leaders are named.">
        {#snippet chart()}
          <LineChart {series} yMin={0} yMax={maxChips} domain={nights} xLabel={(i) => String(gameNo(i))} label="Chip totals for each team, game by game through the window" />
          <p class="axis">Game of the season</p>
        {/snippet}
        {#snippet table()}
          <table class="data">
            <thead><tr><th scope="col">Team</th><th scope="col" class="n">Chips at the start</th><th scope="col" class="n">After game {gameNo(night)}</th></tr></thead>
            <tbody>
              {#each pool as r (r.t.id)}<tr><td>{r.t.name}</td><td class="n">{Math.round(r.t.chipsStart)}</td><td class="n">{Math.round(r.chips)}</td></tr>{/each}
            </tbody>
          </table>
        {/snippet}
      </Figure>

      <section aria-labelledby="lb-h">
        <div class="scroll" role="region" aria-labelledby="lb-h" tabindex="-1">
          <table class="data">
            <caption id="lb-h">Across all {count(data.seasonsCount)} seasons</caption>
            <thead><tr><th scope="col">Team</th><th scope="col" class="n">Titles</th><th scope="col" class="n">Playoff trips</th><th scope="col" class="n">Average chips</th></tr></thead>
            <tbody>
              {#each data.leaderboard as r (r.id)}
                <tr><td>{r.name}</td><td class="n">{r.titles}</td><td class="n">{r.playoffs}</td><td class="n">{Math.round(r.avgChips)}</td></tr>
              {/each}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</main>

<Sheet bind:open={aboutOpen} title="About Lottery Lab" side>
  <About />
</Sheet>

<style>
  .intro { font-size: var(--t-sm); margin: 0; }
  .verdict { padding: 16px 20px 14px; border-radius: 6px; }
  .verdict p, .verdict .jump { color: var(--score-ink); }
  .vline { margin: 0 0 8px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; font-size: var(--t-lg); font-weight: 500; line-height: 1.2; max-width: none; }
  .vtile { display: inline-flex; }
  .tname { display: inline-flex; align-items: center; gap: 8px; }
  @media (max-width: 640px) { .vline { font-size: var(--t-md, 1rem); } }
  .controls { display: grid; gap: 16px; }
  .season-step { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  .night { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
  .night-range { display: grid; gap: 4px; flex: 1; min-width: 220px; font-size: var(--t-sm); font-weight: 500; }
  .night-range input { width: 100%; min-height: var(--target); accent-color: var(--accent); }
  .bar-col { width: 30%; min-width: 120px; }
  @media (max-width: 600px) { .bar-col { display: none; } }
  .bar { display: block; height: 10px; background: var(--surface); border-radius: 2px; overflow: hidden; margin-top: 6px; }
  .bar span { display: block; height: 100%; background: var(--accent); }
</style>
