<!-- A chart with a heading, a one-line note and a button that swaps it for a table. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let { title, note, chart, table }: { title: string; note?: string; chart: Snippet; table: Snippet } = $props()
  let asTable = $state(false)
</script>

<section class="fig">
  <div class="fig-head">
    <h2>{title}</h2>
    <button type="button" class="btn btn--link" aria-pressed={asTable} onclick={() => (asTable = !asTable)}>{asTable ? 'Show as a chart' : 'Show as a table'}</button>
  </div>
  {#if note}<p class="note">{note}</p>{/if}
  {#if asTable}
    <div class="scroll" role="region" aria-label="{title}, table" tabindex="-1">{@render table()}</div>
  {:else}
    {@render chart()}
  {/if}
</section>

<style>
  .fig { display: grid; gap: 8px; }
  .fig-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 16px; }
  h2 { margin: 0; font-size: var(--t-lg); font-weight: 600; line-height: 1.25; }
  .note { margin: 0; color: var(--muted); font-size: var(--t-sm); max-width: 60ch; }
  .scroll { overflow-x: auto; position: relative; }
</style>
