# After action record: type system and no-slop pass

Date: December 19, 2026. Branch: `svelte-rebuild`.

## What was asked

Remove the decorative patterns from Cap Buffet, Lottery Lab and Ballot Buffet against the no-slop-ui checklist, and give the sites a full type system built on Unbounded Bold for numbers and PP Neue Montreal Mono Book for text.

## What shipped

- The two-family type system in `src/lib/ds/tokens.css` (design system version 6), described in `DESIGN.md`. General Sans and Barlow Condensed were removed from all three sites.
- The audit and its fixes, recorded in `docs/no-slop-audit.md`.
- Ballot Buffet moved onto the same design system copy as the other two sites.
- `DESIGN.md` replaces the broadcast direction of December 18. The dark verdict band, giant numerals and team strips from that direction are gone.

## Judgment calls

- Numbers inside tables and charts use the mono face, since its digits already share one width and Unbounded's wide digits would push tables off the screen. Standalone figures and draggable numbers use Unbounded.
- Headings h1 and h2, the wordmark and team codes use Unbounded so the pages have a clear top level of hierarchy with two families. h3 and h4 use mono Medium.
- Lottery Lab tables dropped to 13px so the Real seasons table fits beside the settings column in the wider mono face.

## Checks

Type checks, UI text checks, unit tests and builds pass on all three sites. All seven screens were loaded at 1440 and 390 pixels wide with no console errors and no sideways page scrolling.

## Open

- A screen reader pass on the status lines.
- Each site still needs its own wordmark and color theme.
