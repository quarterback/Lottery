<!-- Grouped bars, one group per standings place. The second series is hatched so
     color is never the only way to tell the bars apart. -->
<script lang="ts">
  import type { ChartSeries } from './types'

  let {
    series,
    yMax,
    xLabel,
    cut,
    height = 260,
    label,
  }: {
    series: ChartSeries[]
    yMax: number
    xLabel: (i: number) => string
    /** Draw a line before this group, such as the playoff line. */
    cut?: { index: number; label: string }
    height?: number
    label: string
  } = $props()

  let width = $state(600)
  const padL = 40
  const padR = 12
  const padT = 22
  const padB = 28
  const n = $derived(Math.max(1, ...series.map((s) => s.values.length)))
  const plotW = $derived(Math.max(10, width - padL - padR))
  const plotH = $derived(height - padT - padB)
  const groupW = $derived(plotW / n)
  const barW = $derived(Math.max(1, (groupW * 0.76) / Math.max(1, series.length)))
  const y = (v: number) => padT + plotH - (v / (yMax || 1)) * plotH
  const ticks = $derived(Array.from({ length: 5 }, (_, i) => (yMax * i) / 4))
  const xEvery = $derived(Math.max(1, Math.ceil(n / Math.max(2, Math.floor(plotW / 32)))))
  const color = (t: ChartSeries['tone']) => (t === '1' ? 'var(--series-1)' : t === '2' ? 'var(--series-2)' : 'var(--series-muted)')
  const uid = $props.id()
</script>

<div class="chart" bind:clientWidth={width}>
  <svg viewBox="0 0 {width} {height}" width={width} {height} role="img" aria-label={label}>
    <defs>
      <pattern id="hatch-{uid}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="5" height="5" fill="var(--series-2)" />
        <line x1="0" y1="0" x2="0" y2="5" stroke="#ffffff" stroke-width="2" />
      </pattern>
    </defs>
    {#each ticks as t, i (i)}
      <line x1={padL} x2={padL + plotW} y1={y(t)} y2={y(t)} class="grid" />
      <text x={padL - 8} y={y(t) + 4} text-anchor="end" class="tick">{Math.round(t)}</text>
    {/each}
    {#each Array.from({ length: n }, (_, i) => i) as i (i)}
      {#each series as s, si (s.key)}
        {@const v = s.values[i] ?? 0}
        <rect
          x={padL + i * groupW + groupW * 0.12 + si * barW}
          y={y(v)}
          width={Math.max(1, barW - 1)}
          height={Math.max(0, padT + plotH - y(v))}
          fill={s.tone === '2' ? `url(#hatch-${uid})` : color(s.tone)}
        />
      {/each}
      {#if i % xEvery === 0 || i === n - 1}
        <text x={padL + i * groupW + groupW / 2} y={height - 8} text-anchor="middle" class="tick">{xLabel(i)}</text>
      {/if}
    {/each}
    {#if cut}
      {@const cx = padL + cut.index * groupW}
      <line x1={cx} x2={cx} y1={padT - 6} y2={padT + plotH} class="cut" />
      <text x={cx + 6} y={padT - 8} class="cut-label">{cut.label}</text>
    {/if}
  </svg>
</div>

<style>
  .chart { width: 100%; min-width: 0; overflow: hidden; }
  svg { display: block; overflow: visible; }
  .grid { stroke: var(--line); stroke-width: 1; }
  .tick { font-size: 12px; fill: var(--muted); font-variant-numeric: tabular-nums; }
  .cut { stroke: var(--ink); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .cut-label { font-size: 12px; fill: var(--ink); font-weight: 600; }
</style>
