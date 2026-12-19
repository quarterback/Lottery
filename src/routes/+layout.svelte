<script lang="ts">
  import '../lib/ds/tokens.css'
  import '../lib/theme.css'
  import '../lib/page.css'
  import { onMount, type Snippet } from 'svelte'
  import Toast from '../lib/ds/Toast.svelte'

  let { children }: { children: Snippet } = $props()
  let waiting = $state<ServiceWorker | null>(null)

  // Offer a reload when a new version has downloaded. Shared links live in the
  // URL hash, so reloading loses nothing.
  onMount(() => {
    if (!('serviceWorker' in navigator)) return
    let refreshing = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return
      refreshing = true
      location.reload()
    })
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (!reg) return
      if (reg.waiting && navigator.serviceWorker.controller) waiting = reg.waiting
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing
        sw?.addEventListener('statechange', () => {
          if (sw.state === 'installed' && navigator.serviceWorker.controller) waiting = sw
        })
      })
      const check = () => document.visibilityState === 'visible' && reg.update().catch(() => {})
      document.addEventListener('visibilitychange', check)
    })
  })
</script>

<a class="skip" href="#main-start">Skip to content</a>
<div id="main-start"></div>
{@render children()}

{#if waiting}
  <Toast message="A new version of Lottery Lab is ready." action="Reload" onaction={() => waiting?.postMessage('SKIP_WAITING')} ondismiss={() => (waiting = null)} />
{/if}

<style>
  .skip { position: absolute; left: -9999px; top: 8px; z-index: 100; padding: 8px 12px; background: var(--bg); }
  .skip:focus { left: 8px; }
</style>
