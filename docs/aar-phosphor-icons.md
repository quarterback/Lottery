# After action record: icons from Phosphor

Date: December 19, 2026. Branch: `svelte-rebuild`.

## What was asked

Replace the hand-drawn marks in the wordmarks and favicons with icons from a real icon set.

## What shipped

- Icons from Phosphor Icons 2.1.1 (fill weight, MIT License), from the `@phosphor-icons/core` npm package: `coins` for Cap Buffet, `number-circle-one` for Lottery Lab, `list-numbers` for Ballot Buffet.
- Wordmarks, favicons and app icons rebuilt from those icons. The license file sits in each site's `static`, and each About panel credits the icons and the two typefaces.

## Judgment calls

- The wordmark icon uses the site's accent color, since Cap Buffet's mustard is too light to read on white. The app icons use the mark color on the site's ink.
- Alternatives considered for each site: money-wavy, piggy-bank and hand-coins; dice-five, ranking and cards-three; check-square, envelope-simple and clipboard-text. Swapping one means changing the icon name in the wordmark build and re-exporting the three icon files.

## Checks

Type checks, UI text checks, tests and builds pass on all three sites. The headers were checked at 1440 and 390 pixels wide.
