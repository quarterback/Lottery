<!-- A dialog. "side" slides in from the right on wide screens and up from the bottom on phones. -->
<script lang="ts">
  import { Dialog } from 'bits-ui'
  import type { Snippet } from 'svelte'

  let {
    open = $bindable(false),
    title,
    side = false,
    children,
  }: { open?: boolean; title: string; side?: boolean; children: Snippet } = $props()
</script>

<Dialog.Root bind:open>
  <Dialog.Portal>
    <Dialog.Overlay class="sheet-overlay" />
    <Dialog.Content class={side ? 'sheet sheet--side' : 'sheet sheet--center'}>
      <div class="sheet-head">
        <Dialog.Title class="sheet-title">{title}</Dialog.Title>
        <Dialog.Close class="btn">Close</Dialog.Close>
      </div>
      <div class="sheet-body">{@render children()}</div>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

<style>
  :global(.sheet-overlay) { position: fixed; inset: 0; background: rgb(11 31 51 / 0.45); z-index: 40; }
  :global(.sheet) { position: fixed; z-index: 41; background: var(--bg); color: var(--ink); display: flex; flex-direction: column; max-height: 100dvh; }
  :global(.sheet--center) { left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(640px, calc(100vw - 24px)); max-height: min(86dvh, 820px); border-radius: 8px; }
  :global(.sheet--side) { right: 0; top: 0; bottom: 0; width: min(460px, 100vw); border-left: 1px solid var(--line); }
  @media (max-width: 640px) {
    :global(.sheet--side) { top: auto; left: 0; width: 100vw; max-height: 88dvh; border-left: 0; border-top-left-radius: 12px; border-top-right-radius: 12px; }
  }
  .sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px; border-bottom: 1px solid var(--line); }
  :global(.sheet-title) { margin: 0; font-size: var(--t-lg); font-weight: 600; line-height: 1.2; }
  .sheet-body { padding: 16px 20px 24px; overflow-y: auto; }
</style>
