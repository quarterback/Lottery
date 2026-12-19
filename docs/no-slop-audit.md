# No-slop audit: Cap Buffet, Lottery Lab and Ballot Buffet

Date: December 19, 2026. Standard: the no-slop-ui review checklist by Leo Stehlik (github.com/LeoStehlik/no-slop-ui, version 0.8.3, `examples/review-checklist.md` and `references/banned-patterns.md`). Every screen was loaded from a production build at 1440 and 390 pixels wide.

## Findings and fixes

| Site | Finding | Checklist item | Fix |
|---|---|---|---|
| All three | Dark full-width band at the top of each result | Hero section inside a working tool | Replaced with a slim sticky status line on a light surface, or with a plain result heading |
| Cap Buffet, Lottery Lab | 64px condensed numerals in the band | Hero-scale type inside compact UI | Removed; numbers sit at text size |
| Cap Buffet | Team tile strips under the band repeated the teams the chart already places | Decorative repetition | Removed; the status line names the counts |
| Cap Buffet | Expansion and cup stats at 36px in a dark band | Metric grid as a default layout | One slim line of label and value pairs at 14px |
| Cap Buffet | Team panel: small "Payroll" label over a 28px figure | Small label plus big value (eyebrow) | One line: "Payroll: $345.2 million" |
| All three | Rule sentences at 22px, weight 500 | Hero-scale type | 18px Book |
| Cap Buffet | Pill chips with a dashed "All" chip | Pill buttons everywhere | Square chips at the 4px radius; plain "All" button |
| Lottery Lab | System labels stacked over big numbers in the band | Eyebrow plus number | One result sentence as the h1 |
| Lottery Lab | Table titles set as captions inside scrolling tables, cut off on phones | Text overlaps or is clipped at mobile widths | Titles moved out of the tables as h2 headings |
| Lottery Lab | Figure wrapper class collided with the shared figure class | Inconsistent type | Renamed the wrapper |
| Ballot Buffet | Dark band repeated the winners and the system name | Hero section; repeated heading | Slim status line |
| Ballot Buffet | "What this count did": muted label stacked over a bold value | Small label plus strong note | Label and explanation on the left, value on the right |
| Ballot Buffet | "Portland law" heading followed by a bold "Current law" line | Kicker under a heading | The status became a plain sentence |
| Ballot Buffet | "Elected this round" wrapped in the round chart | Long labels break the row | Wider result column |
| Ballot Buffet, Lottery Lab | Wordmark wrapped to two lines on phones | Text resizes the layout | Wordmark held to one line, smaller on phones |

## Verified

- Checked at 1440 and 390 pixels wide on all seven screens: no console errors, no sideways scrolling of the page, and the new fonts load.
- Type checks, the UI text checker and builds pass on all three sites.
- Patterns searched across the source: no gradients, pill radii, uppercase letter-spaced labels, glows or transform animations on hover. The remaining transforms center the sheet and toast, and move the switch knob.

## Not verified

- Screen reader pass on the new status lines.
- Touch dragging of the Unbounded draggable numbers on a real phone.
