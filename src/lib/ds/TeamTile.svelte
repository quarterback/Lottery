<!-- A team's code in the condensed face on the team's own color, or its logo when
     the site has one. The shared mark of Cap Buffet and Lottery Lab. -->
<script lang="ts">
  import { inkOn } from './color'

  let {
    code,
    color = null,
    logo = null,
    size = 'md',
  }: {
    code: string
    color?: string | null
    logo?: string | null
    size?: 'sm' | 'md' | 'lg'
  } = $props()

  const bg = $derived(color ?? '#0b1f33')
  const fg = $derived(inkOn(bg))
</script>

<span class="tile tile--{size}" style:background={bg} style:color={fg}>
  {#if logo}<img src={logo} alt="" /><span class="sr-only">{code}</span>{:else}{code}{/if}
</span>

<style>
  .tile {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    border-radius: 3px;
    font-family: var(--font-cond);
    font-weight: 700;
    letter-spacing: 0.02em;
    line-height: 1;
    white-space: nowrap;
  }
  .tile--sm { min-width: 38px; height: 22px; padding: 0 5px; font-size: 15px; }
  .tile--md { min-width: 46px; height: 30px; padding: 0 7px; font-size: 18px; }
  .tile--lg { min-width: 56px; height: 38px; padding: 0 9px; font-size: 22px; }
  img { width: 100%; height: 100%; object-fit: contain; padding: 3px; }
</style>
