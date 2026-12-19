# Design direction: Cap Buffet, Lottery Lab and Ballot Buffet

Updated December 19, 2026. This replaces the earlier broadcast style direction. The three sites share the design system in `src/lib/ds` (Ballot Buffet and Lottery Lab keep identical copies), and `src/lib/ds/UI-TEXT.md` covers the words. The no-slop-ui checklist by Leo Stehlik (github.com/LeoStehlik/no-slop-ui, version 0.8.3) is the review standard for every screen.

## How the screens read

Each screen opens on the tool itself. A slim status line at the top states the result in one sentence (who breaks the rules, who wins the seats), and the page heading names what you are working on. Nothing on the page exists only to look important.

Left out on purpose:

- Dark banners, score bugs and hero blocks.
- Giant numerals. Numbers sit at the size of the text around them.
- Eyebrow labels, kickers and small labels stacked over bold values.
- Pill buttons, gradients, glows and large shadows.
- Strips or cards that repeat what a chart or table already shows.

## Type system

Two families.

| Family | Weights | Used for |
|---|---|---|
| PP Neue Montreal Mono | Book (400), Medium (500), Bold (700) | All text: body, labels, buttons, tables, h3 and h4. Its digits share one width, so table columns line up with no extra setting. |
| Unbounded | Bold (700) | h1 and h2, the wordmark, team codes, and figures that stand alone (payroll in the team panel, rulebook stats, draggable numbers in rule sentences). |

Numbers inside tables and charts stay in the mono face, because Unbounded's wide digits would push the tables past the screen and break the row height.

| Token | Size | Role |
|---|---|---|
| `--t-xs` | 13px | Help text, small print, chart labels, Lottery Lab tables |
| `--t-sm` | 14px | Tables, labels, buttons, status lines |
| `--t-md` | 15px | Body and inputs |
| `--t-ml` | 18px | h3, ledes, rule sentences |
| `--t-lg` | 22px | h2, and result headings written as sentences |
| `--t-xl` | 28px | h1 |

Body line height is 1.55; headings 1.2 to 1.35. Classes in `tokens.css`: `.lede`, `.fig` (a standalone figure in Unbounded), `.num` (tabular digits).

Font files live in each site's `static/fonts`. Unbounded is under the SIL Open Font License (`Unbounded-OFL.txt`). PP Neue Montreal Mono is a Pangram Pangram font from the owner's licensed set.

## Color

Unchanged roles in `tokens.css`. State colors (over the cap, under the floor, inside the rules) always come with a word. Team colors mark team identity only, from jimniels/teamcolors. One accent marks what you can change.

## Components

- Status line (`.score`): sticky, light surface, 1px bottom border, one sentence at 14px.
- Chips (`.chips`, `.chip`): square corners at the shared 4px radius. The selected chip is filled. An "All" button opens the full list.
- Tables: rows 30px tall, 40px on touch screens. Cap Buffet's team table has a sticky header that sorts by any column. Lottery Lab and Ballot Buffet tables keep a fixed order because the order is the result.
- Formula cards (`FormulaCard`): the only element with a shadow.
- Draggable numbers (`Scrub`): Unbounded, accent color, dashed underline.
- Team tiles (`TeamTile`): the team code in Unbounded on the team's color, or a logo listed in `static/logos/index.json`.

## Motion

Numbers change in place. Only the team tokens on Cap Buffet's payroll chart travel (200ms ease out). Lottery Lab's progress bar is the only thing that animates while a run works. With reduced motion on, nothing animates.
