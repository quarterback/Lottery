<!--
  A number inside a sentence. Drag it sideways to change it, use the arrow keys
  (Shift for bigger steps), or select it to type a new value.
-->
<script lang="ts">

  type Kind = 'money' | 'percent' | 'number'
  let {
    value,
    kind,
    label,
    format,
    parse,
    tone = 'plain',
    min = 0,
    max = Infinity,
    onchange,
  }: {
    value: number
    kind: Kind
    label: string
    /** How to show the value. Money needs one; percent and number have defaults. */
    format?: (v: number) => string
    /** How to read a typed value. Defaults to parseFloat. */
    parse?: (s: string) => number | null
    tone?: 'cap' | 'floor' | 'tax' | 'plain'
    min?: number
    max?: number
    onchange: (v: number) => void
  } = $props()

  let editing = $state(false)
  let draft = $state('')
  let input = $state<HTMLInputElement | null>(null)
  let drag: { x: number; v: number; moved: boolean } | null = null

  const display = $derived(format ? format(value) : kind === 'percent' ? `${value}%` : String(value))

  function unit(v: number): number {
    if (kind === 'money') return 10 ** Math.max(0, Math.floor(Math.log10(Math.max(Math.abs(v), 1000))) - 3)
    return 1
  }
  function clamp(v: number): number {
    return Math.min(max, Math.max(min, v))
  }
  function commit(v: number) {
    const u = unit(drag?.v ?? value)
    const next = clamp(Math.round(v / u) * u)
    if (next !== value) onchange(next)
  }

  function down(e: PointerEvent) {
    if (editing) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    drag = { x: e.clientX, v: value, moved: false }
  }
  function move(e: PointerEvent) {
    if (!drag) return
    const dx = e.clientX - drag.x
    if (Math.abs(dx) > 3) drag.moved = true
    if (!drag.moved) return
    const perPx = kind === 'money' ? unit(drag.v) * 4 : kind === 'percent' ? 0.25 : 0.1
    commit(drag.v + dx * perPx)
  }
  function up() {
    const wasDrag = drag?.moved
    drag = null
    if (!wasDrag) startEdit()
  }
  function key(e: KeyboardEvent) {
    const step = (kind === 'money' ? unit(value) * 10 : 1) * (e.shiftKey ? 10 : 1)
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      commit(value + step)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      commit(value - step)
    }
  }
  function startEdit() {
    draft = String(value)
    editing = true
    queueMicrotask(() => input?.select())
  }
  function finish(save: boolean) {
    if (save) {
      const parsed = parse ? parse(draft) : Number.parseFloat(draft.replace(/[^0-9.\-]/g, ''))
      if (parsed !== null && Number.isFinite(parsed)) onchange(clamp(kind === 'number' ? Math.round(parsed) : parsed))
    }
    editing = false
  }
</script>

{#if editing}
  <input
    bind:this={input}
    class="scrub scrub--edit tone-{tone}"
    aria-label={label}
    inputmode="decimal"
    bind:value={draft}
    onblur={() => finish(true)}
    onkeydown={(e) => {
      if (e.key === 'Enter') finish(true)
      if (e.key === 'Escape') finish(false)
    }}
  />
{:else}
  <button
    type="button"
    class="scrub tone-{tone}"
    role="slider"
    aria-label={label}
    aria-valuenow={value}
    aria-valuetext={display}
    aria-valuemin={Number.isFinite(min) ? min : undefined}
    aria-valuemax={Number.isFinite(max) ? max : undefined}
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={() => (drag = null)}
    onkeydown={key}>{display}</button>
{/if}

<style>
  .scrub {
    display: inline-flex;
    align-items: center;
    min-height: var(--target);
    padding: 0 6px;
    margin: 0 2px;
    border: 0;
    border-bottom: 3px dotted currentColor;
    border-radius: var(--radius);
    font: inherit;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    cursor: ew-resize;
    touch-action: none;
    vertical-align: baseline;
  }
  .scrub--edit {
    width: 9em;
    cursor: text;
    border: 2px solid currentColor;
  }
  .tone-cap { color: var(--cap); background: var(--cap-tint); }
  .tone-floor { color: var(--floor); background: var(--floor-tint); }
  .tone-tax { color: var(--tax); background: var(--tax-tint); }
  .tone-plain { color: var(--accent); background: var(--surface); }
</style>
