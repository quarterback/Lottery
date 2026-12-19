<!-- A message with one action, such as Undo. It stays while the pointer or focus is inside it. -->
<script lang="ts">
  let { message, action, onaction, ondismiss }: { message: string; action: string; onaction: () => void; ondismiss: () => void } = $props()
  let hold = $state(false)
  $effect(() => {
    if (hold) return
    const t = setTimeout(ondismiss, 8000)
    return () => clearTimeout(t)
  })
</script>

<div class="toast" role="status" onpointerenter={() => (hold = true)} onpointerleave={() => (hold = false)} onfocusin={() => (hold = true)} onfocusout={() => (hold = false)}>
  <span>{message}</span>
  <button type="button" class="btn btn--outline" onclick={onaction}>{action}</button>
  <button type="button" class="btn" onclick={ondismiss}>Dismiss</button>
</div>

<style>
  .toast { position: fixed; left: 50%; bottom: max(16px, env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 50; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 10px 12px 10px 16px; border-radius: 8px; background: var(--ink); color: #fff; font-size: var(--t-sm); box-shadow: 0 8px 24px rgb(0 0 0 / 0.2); max-width: calc(100vw - 24px); }
  .toast .btn { background: #fff; }
</style>
