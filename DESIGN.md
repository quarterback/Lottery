# Design direction: Cap Buffet and Lottery Lab

Signed off December 19, 2026. This file is the style direction both sites follow. The design system in `src/lib/ds` carries it out, and `src/lib/ds/UI-TEXT.md` covers the words. Check new screens against both before they ship.

The full direction, with samples built from real data, is on the design canvas page "Style direction for sign-off."

## How each site should read

Each site is set on three dials from 1 (calm) to 3 (bold).

| Site | Reads as | Energy | Rhythm | Motion |
|---|---|---|---|---|
| Cap Buffet | A management sim's table with a broadcast verdict on top | 2 | 1 | 1 |
| Lottery Lab | An explorable essay about draft incentives, with the same verdict | 2 | 2 | 2 |

Cap Buffet repeats one shape on every screen: verdict, then table and chart. Lottery Lab screens change shape with the question, and the chip window plays back game by game when asked.

## The shared mark

The team code set in the condensed face on the team's own color (`TeamTile`). It appears in the verdict bar, at the start of each table row and on the chart tokens, and nowhere else. When a file is listed in `static/logos/index.json`, the logo fills the same tile.

## Sources

| Reference | What the sites take from it |
|---|---|
| Spotrac | Sticky header, tinted sorted column, each status a small colored mark with a word |
| OverTheCap | Rows short enough that every team fits on one laptop screen; the formula printed where the number is |
| Basketball Reference | Every header sorts and explains itself |
| Football Manager 27 | Tables fill the screen; density beats tiles and cards |
| Fox and NBC score bugs | Big team codes in team color boxes, flat color, information snaps into place |
| Tangle (Bret Victor) | Numbers you can drag sit inside sentences, marked with one accent and a dashed underline |
| Bartosz Ciechanowski | One figure per idea, with its controls right beside it |
| Nicky Case | Each state named in words |
| Crusader Kings III | Terms open cards, and a term inside a card opens its own card |

## Type

Barlow Condensed (bold, tabular figures) for verdict numerals and team codes. General Sans for everything else. A Fontshare condensed face can replace Barlow Condensed later; swap the files in `static/fonts` and the `--font-cond` token.

| Use | Size |
|---|---|
| Verdict numeral | 64px, 48px on phones |
| Page heading | 28px |
| Section heading | 22px |
| Sentence with draggable numbers | 20px |
| Body | 16px |
| Table text | 14px, tabular figures |
| Labels, headers, chart text | 13px |

## Color

Three jobs, kept apart.

1. State colors (over the cap, under the floor, inside the rules) mean the same thing on every screen and always come with a word.
2. Team colors mark team identity and nothing else. They come from jimniels/teamcolors (`static/data/team-colors.json` records the source and date). Text on a team color is white or ink, whichever reads better.
3. One accent marks what you can change: draggable numbers, links, the "All" chip.

The dark verdict bar is the one strong block on each page.

## Components

- Verdict bar (`.verdict`, `.verdict-num`): a large condensed numeral, a short label, then the teams in their own colors.
- Chips (`.chips`, `.chip`): starting points and systems. The selected chip is filled. A dashed "All" chip opens the full list in a sheet.
- Tables: rows 30px tall, 40px on touch screens. The header sticks, every column sorts and shows its mark, and the sorted column is tinted. Numbers are right aligned with one decimal down a column.
- Formula cards (`FormulaCard`): computed numbers and terms open a card with the arithmetic. It is the only element with a shadow.
- Draggable numbers (`Scrub`): accent color, dashed underline.

## States

Each state names its cause and the one thing to do next, in the verdict bar's place, so the layout never jumps. Loading keeps the last result in place and dims it. Errors say what stopped and offer a Reload button.

## Motion

- Numbers change in place, with no count-ups.
- Only the team tokens on Cap Buffet's payroll chart travel: 200ms, ease out, no bounce.
- Formula cards open on hover after 300ms, at once on focus or tap.
- Lottery Lab's progress bar is the only thing that animates while a run works.
- With reduced motion on, nothing animates.

## Out of scope

Dark theme. Layout and navigation changes beyond the chips. Real team logos are added by hand to `static/logos`; the sites only provide the slot.
