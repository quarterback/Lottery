<!-- The "Add a rule" sheet: rules grouped by category, each with a one-line description. -->
<script lang="ts">
  import Sheet from './Sheet.svelte'
  import type { PickerGroup } from './types'

  let { open = $bindable(false), groups, onadd }: { open?: boolean; groups: PickerGroup[]; onadd: (kind: string) => void } = $props()
</script>

<Sheet bind:open title="Add a rule" side>
  {#each groups.filter((g) => g.items.length) as g (g.label)}
    <h3 class="grp">{g.label}</h3>
    <ul class="list">
      {#each g.items as d (d.kind)}
        <li>
          <button type="button" class="pick" onclick={() => { onadd(d.kind); open = false }}>
            <span class="name">{d.name}</span>
            <span class="blurb">{d.blurb}</span>
          </button>
        </li>
      {/each}
    </ul>
  {/each}
</Sheet>

<style>
  .grp { margin: 16px 0 6px; font-size: var(--t-sm); font-weight: 600; color: var(--muted); }
  .grp:first-child { margin-top: 0; }
  .list { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .pick { display: block; width: 100%; min-height: var(--target); padding: 10px 12px; border: 0; border-radius: var(--radius); background: none; text-align: left; cursor: pointer; }
  .pick:hover, .pick:focus-visible { background: var(--surface); }
  .name { display: block; font-weight: 600; }
  .blurb { display: block; font-size: var(--t-sm); color: var(--muted); }
</style>
