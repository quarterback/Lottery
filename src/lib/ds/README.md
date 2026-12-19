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
- `TeamTile.svelte`: a team's code in the condensed face on its own color, or its logo. The shared mark of both sites.
- `color.ts`: picks white or ink text for a team color.
- `identity.ts`: loads team colors from `/data/team-colors.json` and optional logos listed in `/logos/index.json`.
- `FormulaCard.svelte`: a computed number or term that opens a card explaining itself on hover, focus or tap. Cards nest.
- `UI-TEXT.md` and `ui-text-check.mjs`: the UI text standard and its pattern check.
- `types.ts`: menu and picker item types.

## Site identity

Each site keeps its own `static/wordmark.svg` (the header draws it at 30px tall, 24px on phones) and `src/lib/theme.css`, which replaces the brand color roles after `tokens.css` loads. Pass `wordmark={null}` to `Header` to show the brand name as text.
