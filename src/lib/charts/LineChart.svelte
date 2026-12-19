<!-- Line chart with labels at the ends of the lines. The second series is dashed so
     color is never the only way to tell the lines apart. -->
<script lang="ts">
  import type { ChartSeries } from './types'

  let {
    series,
    yMin,
    yMax,
    xLabel,
    yFormat = (v: number) => String(v),
    yTicks = 4,
    ref,
    height = 260,
    domain,
    label,
  }: {
    series: ChartSeries[]
    yMin: number
    yMax: number
    xLabel: (i: number) => string
    yFormat?: (v: number) => string
    yTicks?: number
    ref?: { value: number; label: string }
    height?: number
    /** Number of x positions. Defaults to the longest series, so a growing line keeps a fixed axis when set. */
    domain?: number
    label: string
  } = $props()

  let width = $state(600)
  const narrow = $derived(width < 520)
  const labelled = $derived(series.filter((s) => s.labelled))
  const padL = 44
  const padT = 12
  const padB = 28
  const padR = $derived(narrow ? 12 : Math.min(170, 16 + Math.max(0, ...labelled.map((s) => s.label.length)) * 7.5))
  const n = $derived(domain ?? Math.max(1, ...series.map((s) => s.values.length)))
  const plotW = $derived(Math.max(10, width - padL - padR))
  const plotH = $derived(height - padT - padB)
  // Round tick steps to 1, 2, 2.5 or 5 times a power of 10 so labels read cleanly.
  const scale = $derived.by(() => {
    const raw = (yMax - yMin) / Math.max(1, yTicks)
    const p = 10 ** Math.floor(Math.log10(raw || 1))
    const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((v) => v >= raw - 1e-9) ?? raw
    const lo = Math.floor(yMin / step + 1e-9) * step
    const hi = Math.ceil(yMax / step - 1e-9) * step
    const ticks: number[] = []
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6)
    return { lo, hi, ticks }
  })
  const x = (i: number) => padL + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW)
  const y = (v: number) => padT + plotH - ((v - scale.lo) / (scale.hi - scale.lo || 1)) * plotH
  const ticks = $derived(scale.ticks)
  const xEvery = $derived(Math.max(1, Math.ceil(n / Math.max(2, Math.floor(plotW / 56)))))

  const color = (t: ChartSeries['tone']) => (t === '1' ? 'var(--series-1)' : t === '2' ? 'var(--series-2)' : 'var(--series-muted)')
  const points = (s: ChartSeries) => s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')

  // End labels, pushed apart so they never overlap.
  const ends = $derived.by(() => {
    const out = labelled
      .filter((s) => s.values.length)
      .map((s) => ({ s, y: y(s.values[s.values.length - 1]!), x: x(s.values.length - 1) }))
      .sort((a, b) => a.y - b.y)
    for (let i = 1; i < out.length; i++) if (out[i]!.y - out[i - 1]!.y < 16) out[i]!.y = out[i - 1]!.y + 16
    return out
  })
  const ordered = $derived([...series].sort((a, b) => (a.tone === 'muted' ? 0 : 1) - (b.tone === 'muted' ? 0 : 1)))
</script>

<div class="chart" bind:clientWidth={width}>
  <svg viewBox="0 0 {width} {height}" width={width} {height} role="img" aria-label={label}>
    {#each ticks as t, i (i)}
      <line x1={padL} x2={padL + plotW} y1={y(t)} y2={y(t)} class="grid" />
      <text x={padL - 8} y={y(t) + 4} text-anchor="end" class="tick">{yFormat(t)}</text>
    {/each}
    {#each Array.from({ length: n }, (_, i) => i) as i (i)}
      {#if (i % xEvery === 0 && n - 1 - i >= xEvery / 2) || i === n - 1}
        <text x={x(i)} y={height - 8} text-anchor="middle" class="tick">{xLabel(i)}</text>
      {/if}
    {/each}
    {#if ref}
      <line x1={padL} x2={padL + plotW} y1={y(ref.value)} y2={y(ref.value)} class="ref" />
      <text x={padL + 6} y={y(ref.value) - 6} class="ref-label">{ref.label}</text>
    {/if}
    {#each ordered as s (s.key)}
      <polyline
        points={points(s)}
        fill="none"
        stroke={color(s.tone)}
        stroke-width={s.tone === 'muted' ? 1.5 : 3}
        stroke-dasharray={s.tone === '2' ? '7 5' : undefined}
        stroke-linejoin="round"
        stroke-linecap="round"
      />
    {/each}
    {#if !narrow}
      {#each ends as e (e.s.key)}
        <text x={e.x + 8} y={e.y + 5} class="end" fill={color(e.s.tone)}>{e.s.label}</text>
      {/each}
    {/if}
  </svg>
  {#if narrow && labelled.length}
    <ul class="key">
      {#each labelled as s (s.key)}
        <li>
          <svg width="28" height="10" aria-hidden="true"><line x1="1" x2="27" y1="5" y2="5" stroke={color(s.tone)} stroke-width="3" stroke-dasharray={s.tone === '2' ? '7 5' : undefined} /></svg>
          {s.label}
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .chart { width: 100%; min-width: 0; overflow: hidden; }
  svg { display: block; overflow: visible; }
  .grid { stroke: var(--line); stroke-width: 1; }
  .tick { font-size: 12px; fill: var(--muted); font-variant-numeric: tabular-nums; }
  .ref { stroke: var(--ink); stroke-width: 1; stroke-dasharray: 2 4; }
  .ref-label { font-size: 12px; fill: var(--ink); }
  .end { font-size: 13px; font-weight: 600; }
  .key { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: var(--t-sm); }
  .key li { display: inline-flex; align-items: center; gap: 8px; }
</style>
