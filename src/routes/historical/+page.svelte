<!-- Real seasons: replays a lottery system on the actual standings of an NBA season
     and compares its odds with the real lottery result. -->
<script lang="ts">
  import { onMount } from 'svelte'
  import Header from '../../lib/ds/Header.svelte'
  import Scrub from '../../lib/ds/Scrub.svelte'
  import Sheet from '../../lib/ds/Sheet.svelte'
  import About from '../../lib/About.svelte'
  import TeamTile from '../../lib/ds/TeamTile.svelte'
  import { loadIdentity, type Identity } from '../../lib/ds/identity'
  import { BRAND, TABS } from '../../lib/site'
  import { SYSTEM_MAP } from '../../engine/systems'
  import { runHistoricalLottery } from '../../engine/historical'
  import { HISTORICAL_SEASONS, SEASON_KEYS } from '../../data/historicalSeasons'
  import { SYSTEM_INFO, systemLabel } from '../../lib/systems'
  import { pctOf, seasonNote } from '../../lib/format'
  import { copyLink, numParam, readHash, writeHash } from '../../lib/hash'
  import type { MenuItem } from '../../lib/ds/types'

  const MAX_SYSTEMS = 2
  const CHOICES = SYSTEM_INFO.filter((s) => s.lottery)
  const latestDrawn = [...SEASON_KEYS].reverse().find((k) => !HISTORICAL_SEASONS[k]!.seasonPending) ?? SEASON_KEYS[0]!

  let seasonKey = $state(latestDrawn)
  let systems = $state<string[]>(['Current NBA', 'Flat Bottom'])
  let draws = $state(1000)
  let ready = $state(false)
  let copied = $state(false)
  let aboutOpen = $state(false)

  let identity = $state.raw<Identity | null>(null)
  const look = (name: string) => ({
    code: identity?.code('nba-history', name) ?? name.slice(0, 3).toUpperCase(),
    color: identity?.color('nba-history', name) ?? null,
    logo: identity?.logo('nba', identity?.code('nba-history', name) ?? '') ?? null,
  })

  onMount(() => {
    loadIdentity().then((id) => (identity = id))
    const q = readHash()
    const k = q.get('y')
    if (k && HISTORICAL_SEASONS[k]) seasonKey = k
    const ids = (q.get('s') ?? '').split(',').filter((id) => CHOICES.some((s) => s.id === id))
    if (ids.length) systems = ids.slice(0, MAX_SYSTEMS)
    draws = numParam(q, 'd', draws, 100, 10_000)
    ready = true
  })
  $effect(() => {
    if (ready) writeHash({ y: seasonKey, s: systems.join(','), d: draws })
  })

  const season = $derived(HISTORICAL_SEASONS[seasonKey]!)
  const reports = $derived(systems.map((id) => runHistoricalLottery(season, SYSTEM_MAP.get(id)!, draws)))

  function toggle(id: string, on: boolean) {
    systems = on ? [...systems, id].slice(0, MAX_SYSTEMS) : systems.filter((s) => s !== id)
  }

  function moved(delta: number | null): string {
    if (delta === null) return 'Not known'
    if (delta === 0) return 'Same'
    return `${Math.abs(delta)} ${delta > 0 ? 'later' : 'earlier'}`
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
</script>

<Header brand={BRAND} tabs={TABS} active="historical" onshare={share} {copied} items={menu} />

<main class="page">
  <div class="cols">
    <section class="settings" aria-labelledby="setup">
      <h2 id="setup">Choose a season</h2>

      <div class="field">
        <label class="label" for="season">NBA season</label>
        <select id="season" class="select" bind:value={seasonKey}>
          {#each [...SEASON_KEYS].reverse() as k (k)}
            <option value={k}>{k}{HISTORICAL_SEASONS[k]!.seasonPending ? ' (lottery not drawn yet)' : ''}</option>
          {/each}
        </select>
      </div>

      <fieldset class="field">
        <legend>Lottery systems</legend>
        <p class="help">Select up to two. Only systems that draw a lottery from the standings are here.</p>
        <div class="choices">
          {#each CHOICES as s (s.id)}
            {@const i = systems.indexOf(s.id)}
            {@const off = i < 0 && systems.length >= MAX_SYSTEMS}
            <label class="choice" class:off>
              <input type="checkbox" checked={i >= 0} disabled={off} onchange={(e) => toggle(s.id, e.currentTarget.checked)} />
              <span class="name">{s.label}</span>
              <span class="blurb">{s.blurb}</span>
            </label>
          {/each}
        </div>
      </fieldset>

      <div class="field">
        <p class="sentence">Draw the lottery <Scrub kind="number" label="Lottery draws" format={(v) => v.toLocaleString('en-US')} value={draws} min={100} max={10000} onchange={(v) => (draws = v)} /> times.</p>
        <p class="help">More draws give steadier odds.</p>
      </div>
    </section>

    <div class="results">
      <div class="lede verdict">
        <h1 class="vline">
          {#if season.seasonPending}
            {seasonKey}: the lottery has not been drawn yet.
          {:else}
            <span class="vtile" aria-hidden="true"><TeamTile {...look(season.lotteryPick1 ?? "")} size="lg" /></span>
            <span>{seasonKey}: the {season.lotteryPick1} won the No. 1 pick.</span>
          {/if}
        </h1>
        {#if !season.seasonPending && reports.length}
          <ul class="vsys">
            {#each reports as rep, i (rep.systemName)}
              {@const row = rep.rows.find((r) => r.name === season.lotteryPick1)}
              {#if row}
                <li>
                  <p class="vname"><span class="mark-{i + 1}" aria-hidden="true"></span>{systemLabel(rep.systemName)}</p>
                  <p class="vnum"><span class="verdict-num">{pctOf(row.pick1)}</span> <span>chance they win it</span></p>
                </li>
              {/if}
            {/each}
          </ul>
        {/if}
        <p class="prose">{seasonNote(season.context)}</p>
        <a class="jump" href="#setup">Change the season or systems</a>
      </div>

      {#if !systems.length}
        <p>Select a lottery system to replay this season.</p>
      {/if}

      {#each reports as rep, i (rep.systemName)}
        <section aria-labelledby="odds-{i}">
          <h2 class="odds-h" id="odds-{i}">{systemLabel(rep.systemName)}: {season.seasonPending ? 'simulated odds' : 'simulated odds against the real lottery'}</h2>
          <div class="scroll" role="region" aria-label="{systemLabel(rep.systemName)} odds" tabindex="-1">
            <table class="data" aria-labelledby="odds-{i}">
              <thead>
                <tr>
                  <th scope="col">Team</th>
                  <th scope="col" class="n">Record</th>
                  <th scope="col" class="n">Record rank</th>
                  <th scope="col" class="n">Likely pick</th>
                  {#if !season.seasonPending}
                    <th scope="col" class="n">Real pick</th>
                    <th scope="col" class="n">Spots moved</th>
                  {/if}
                  <th scope="col" class="n">No. 1 chance</th>
                  <th scope="col" class="n">Top 4 chance</th>
                </tr>
              </thead>
              <tbody>
                {#each rep.rows as r (r.name)}
                  <tr>
                    <td class="team"><span class="tname"><TeamTile {...look(r.name)} size="sm" />{r.name}</span></td>
                    <td class="n">{r.wins}-{r.losses}</td>
                    <td class="n">{r.seed}</td>
                    <td class="n">{r.simPick}</td>
                    {#if !season.seasonPending}
                      <td class="n">{r.actualPick ?? ''}</td>
                      <td class="n">{moved(r.delta)}</td>
                    {/if}
                    <td class="n">{pctOf(r.pick1)}</td>
                    <td class="n">{pctOf(r.top4, 0)}</td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </section>
      {/each}
      {#if reports.length && !season.seasonPending}
        <p class="help">Record rank 1 is the worst team. Spots moved compares the real pick with the likely pick. Real picks after the top four follow the order in the season's standings.</p>
      {/if}
    </div>
  </div>
</main>

<style>
  .team .tname { min-width: 11em; }
  .tname { display: inline-flex; align-items: center; gap: 8px; }
  .odds-h { margin: 0 0 12px; font-size: var(--t-lg); font-weight: 600; line-height: 1.25; }
  @media (max-width: 640px) { .vline { font-size: var(--t-md, 1rem); } }
  .verdict { padding: 16px 20px 14px; border-radius: 6px; }
  .verdict p, .verdict .jump { color: var(--score-ink); }
  .vline { margin: 0 0 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; font-size: var(--t-lg); font-weight: 500; line-height: 1.2; max-width: none; }
  .vtile { display: inline-flex; }
  .vsys { list-style: none; margin: 0 0 12px; padding: 0; display: flex; flex-wrap: wrap; gap: 12px 40px; }
  .vname { margin: 0 0 4px; display: flex; align-items: center; gap: 8px; font-size: var(--t-sm); font-weight: 600; }
  .vname .mark-1 { border-top-color: #ffffff; }
  .vname .mark-2 { border-top-color: #ffb27a; }
  .vnum { margin: 0; display: flex; align-items: baseline; gap: 10px; font-size: var(--t-md, 1rem); }
</style>

<Sheet bind:open={aboutOpen} title="About Lottery Lab" side>
  <About />
</Sheet>
