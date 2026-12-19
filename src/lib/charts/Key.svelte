<!-- Names the compared systems with the same line or bar marks the charts use. -->
<script lang="ts">
  let { items, bars = false }: { items: { label: string; tone: '1' | '2' }[]; bars?: boolean } = $props()
</script>

<ul class="key">
  {#each items as it (it.label)}
    <li>
      {#if bars}
        <span class="swatch" class:hatch={it.tone === '2'} aria-hidden="true"></span>
      {:else}
        <svg width="28" height="10" aria-hidden="true"><line x1="1" x2="27" y1="5" y2="5" stroke={it.tone === '1' ? 'var(--series-1)' : 'var(--series-2)'} stroke-width="3" stroke-dasharray={it.tone === '2' ? '7 5' : undefined} /></svg>
      {/if}
      {it.label}
    </li>
  {/each}
</ul>

<style>
  .key { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: var(--t-sm); }
  li { display: inline-flex; align-items: center; gap: 8px; }
  .swatch { width: 14px; height: 14px; background: var(--series-1); }
  .swatch.hatch { background: repeating-linear-gradient(45deg, var(--series-2) 0 3px, #ffffff 3px 5px); }
</style>
