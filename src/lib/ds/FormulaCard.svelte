<!--
  A computed number or a term that explains itself. Hover opens the card after
  300 ms; focus or a tap opens it at once. It stays open while the pointer is
  inside it, and a term inside a card opens its own card. Escape closes it.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    title,
    variant = 'value',
    children,
    card,
  }: {
    /** Heading inside the card; also names the card for screen readers. */
    title: string
    /** 'value' for numbers in tables, 'term' for words in text. */
    variant?: 'value' | 'term'
    children: Snippet
    card: Snippet
  } = $props()

  const uid = $props.id()
  let open = $state(false)
  let pos = $state({ x: 0, y: 0, above: false })
  let trigger: HTMLButtonElement | undefined = $state()
  let hoverTimer: ReturnType<typeof setTimeout> | undefined
  let leaveTimer: ReturnType<typeof setTimeout> | undefined

  function place() {
    if (!trigger) return
    const r = trigger.getBoundingClientRect()
    const w = Math.min(320, window.innerWidth - 16)
    const x = Math.min(Math.max(8, r.left), window.innerWidth - w - 8)
    const above = r.bottom + 220 > window.innerHeight && r.top > 240
    pos = { x, y: above ? window.innerHeight - r.top + 6 : r.bottom + 6, above }
  }
  function show() {
    clearTimeout(leaveTimer)
    place()
    open = true
  }
  function hide() {
    clearTimeout(hoverTimer)
    open = false
  }
  function enter(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return
    clearTimeout(leaveTimer)
    hoverTimer = setTimeout(show, 300)
  }
  function leave(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return
    clearTimeout(hoverTimer)
    leaveTimer = setTimeout(() => (open = false), 200)
  }
  function key(e: KeyboardEvent) {
    if (e.key === 'Escape' && open) {
      e.stopPropagation()
      hide()
      trigger?.focus()
    }
  }

  $effect(() => {
    if (!open) return
    const close = () => (open = false)
    window.addEventListener('scroll', close, { passive: true, capture: true })
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', close, { capture: true })
      window.removeEventListener('resize', close)
    }
  })
</script>

<span class="fc" role="presentation" onpointerenter={enter} onpointerleave={leave} onkeydown={key} onfocusout={(e) => {
  const next = e.relatedTarget as Node | null
  if (!next || !(e.currentTarget as HTMLElement).contains(next)) hide()
}}>
  <button
    bind:this={trigger}
    type="button"
    class="trig trig--{variant}"
    aria-expanded={open}
    aria-controls="{uid}-card"
    onclick={() => (open ? hide() : show())}
    onfocus={show}>{@render children()}</button>
  {#if open}
    <span
      id="{uid}-card"
      class="card"
      role="dialog"
      aria-labelledby="{uid}-title"
      style:left="{pos.x}px"
      style:top={pos.above ? undefined : `${pos.y}px`}
      style:bottom={pos.above ? `${pos.y}px` : undefined}>
      <span id="{uid}-title" class="title">{title}</span>
      {@render card()}
    </span>
  {/if}
</span>

<style>
  .fc { position: relative; display: inline; }
  .trig { font: inherit; color: inherit; padding: 0; border: 0; background: none; cursor: help; text-align: inherit; }
  .trig--value { text-decoration: underline dotted var(--control); text-underline-offset: 4px; font-variant-numeric: tabular-nums; }
  .trig--term { color: var(--accent); text-decoration: underline dotted; text-underline-offset: 3px; }
  .card {
    position: fixed;
    z-index: 60;
    display: grid;
    gap: 6px;
    width: min(320px, calc(100vw - 16px));
    padding: 14px 16px;
    background: var(--bg);
    color: var(--ink);
    border: 1px solid var(--control);
    border-radius: 6px;
    box-shadow: 0 6px 20px rgba(11, 31, 51, 0.18);
    font-size: var(--t-sm);
    font-weight: 400;
    line-height: 1.5;
    text-align: left;
    white-space: normal;
  }
  .title { font-weight: 600; }
</style>
