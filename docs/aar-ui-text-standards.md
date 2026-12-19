# After action record: UI text standards

Date: December 18, 2026. Branch: `svelte-rebuild`. Design system version 3.

## Goal

Give Cap Buffet and Lottery Lab one written standard for every word on screen, built from the 18F Content Guide, the Federal Plain Language Guidelines and Microsoft's UI text rules, and bring both sites in line with it.

## What changed

- Added `src/lib/ds/UI-TEXT.md`. It sets rules for every string, number style, a standard for each interface element (definition, case and punctuation, noun or verb phrase, length, examples), a word list, and a four-step review. Where the sources disagree, the standard says which rule wins and why. It sits in the shared design system folder, so both repos carry the same copy.
- Added `src/lib/ds/ui-text-check.mjs` and an `npm run check:text` script. It flags dashes used as punctuation, arrow glyphs, exclamation points, ampersands, "please," vague link text, three-period ellipses, "e.g." and words the word list rules out. A file whose text never reaches the screen as written can opt out with a comment that gives the reason.
- The review steps use Red Pen Editor (quarterback/red-pen-editor) for copy longer than one sentence and the removal test from the no-AI-design-slop skill (MengTo/Skills) for headings, labels, badges and notes.

## Lottery Lab fixes

- "New seed" became "Pick a new seed," a verb phrase that names the result.
- Help text and empty states use "select" for checkboxes and "choose" for lists, per the word list.
- Labels and table headers use numerals: "Top 4 chance," "Chance of a top 5 pick." Sentences still spell out numbers under 10.
- The league help no longer opens a sentence with a numeral: "The NBA has 30 teams, 82 games a season and 16 playoff spots."
- `seasonNote()` now also drops exclamation points, lowercases "AGAIN" and writes out "HS player." The season data stays verbatim.
- The About text dropped an implementation detail readers don't need and a contrast frame.
- The engine's chip window file and the season data file carry an opt-out comment for the text check, with the reason: their raw text is either cleaned before display or not shown.

## Checks run

- `npm run check:text`: no pattern problems.
- `svelte-check`: 0 errors, 0 warnings. `vitest`: 8 tests pass. `vite build` succeeds.
- In Chrome: all three screens render with no console errors, and at 360 pixels wide no button wraps and nothing scrolls sideways.
