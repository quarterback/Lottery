<!-- An on/off switch. State shows by knob position and the word On or Off, never color alone. -->
<script lang="ts">
  let { checked, label, onchange }: { checked: boolean; label: string; onchange: (v: boolean) => void } = $props()
</script>

<button type="button" role="switch" aria-checked={checked} aria-label={label} class="sw" class:on={checked} onclick={() => onchange(!checked)}>
  <span class="track" aria-hidden="true"><span class="knob"></span></span>
  <span class="word">{checked ? 'On' : 'Off'}</span>
</button>

<style>
  .sw { display: inline-flex; align-items: center; gap: 8px; min-height: var(--target); padding: 0; border: 0; background: none; cursor: pointer; flex: none; }
  .track { display: flex; align-items: center; width: 44px; height: 26px; padding: 3px; border-radius: 13px; border: 2px solid var(--control); background: var(--bg); transition: background 0.15s ease; }
  .knob { width: 16px; height: 16px; border-radius: 50%; background: var(--control); transition: transform 0.15s ease; }
  .on .track { background: var(--accent); border-color: var(--accent); }
  .on .knob { background: #fff; transform: translateX(18px); width: 18px; height: 18px; }
  .word { font-size: var(--t-xs); font-weight: 600; width: 22px; text-align: left; color: var(--muted); }
  .on .word { color: var(--ink); }
</style>
