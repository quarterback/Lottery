# Design system

Shared by Cap Buffet (quarterback/caponomics) and Lottery Lab (quarterback/lottery). This folder
is the source of truth in caponomics and is copied unchanged into the lottery repo at the same
path, `src/lib/ds/`. Nothing in it imports from outside the folder, so the copy works as is.

The version below goes up with every change. Each repo's AAR records which version it carries.

- `tokens.css`: color roles, the five type sizes, target sizes and base styles. Colors live only
  here, so a restyle changes this file. Fonts load from `/fonts/` in each site's `static/`.
- `Header.svelte`: wordmark, tool tabs, optional Copy link button, More menu (Bits UI).
- `Sheet.svelte`: dialog that slides in from the side or sits centered (Bits UI).
- `Scrub.svelte`: a number inside a sentence that can be dragged, nudged with the arrow keys, or
  typed. Pass `format` and `parse` for money.
- `Switch.svelte`: on/off switch that shows its state by position and the word On or Off.
- `Toast.svelte`: message with one action, such as Undo or Reload.
- `RulePicker.svelte`: the grouped "Add a rule" sheet.
- `types.ts`: menu and picker item types.
