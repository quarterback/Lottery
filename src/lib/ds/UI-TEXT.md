# UI text standards

These standards cover every word on screen in Cap Buffet and Lottery Lab: buttons, labels, headings, help text, messages, tables and charts. They travel with the design system, so both sites follow the same rules.

They draw on three sources, applied in this order when they disagree:

1. The 18F Content Guide, which follows AP style unless it says otherwise.
2. The Federal Plain Language Guidelines (plainlanguage.gov).
3. Microsoft's UI text rules: the Microsoft Writing Style Guide and the Windows app writing style guidance.

House decisions that override a source are marked **House rule**, with the reason.

## Rules for every string

- **Know the string's job.** Microcopy informs, influences or helps the reader interact (Nielsen Norman Group). These tools inform and help people interact; they don't sell, so no string tries to persuade.
- **Sentence case.** Capitalize the first word and proper nouns only. This applies to buttons, labels, headings, tabs, menu items and table headers. (18F, Microsoft)
- **Active voice, present tense.** Say who does what: "Teams pay $11 million in tax," not "$11 million in tax is paid." (Plain language, Microsoft)
- **Lead with what matters.** Put the result or the action first. Cut introductions such as "Here you can" or "This section shows." (Microsoft, plain language)
- **Talk to the reader as "you."** Use "we" for the site only when the site did something, as in "We couldn't load the payroll file." Never "I," "me" or "my" for the site. (Microsoft)
- **Familiar words.** Use the word a fan would use. Explain a technical term the first time it appears, or replace it. (Plain language)
- **One term per idea.** Use the same word for the same thing on every screen. See the word list below. (Plain language)
- **Contractions are fine** in help text and messages when they read naturally. Leave them out of buttons and labels. (Plain language, Microsoft)
- **Positive phrasing.** Say what the reader can do: "Clear one to select another" in place of "You can't select more than two." (18F)
- **No contrast frames.** State the thing directly. Skip "X, not Y" and "rather than" constructions unless the contrast is the information. (House rule)
- **No dashes as punctuation.** No em dashes and no en dashes. Use a period, a comma, a colon or "to" for a range: "10 to 20 teams." Hyphens stay inside compound words such as "play-in" and "late-season." **House rule.** 18F allows spaced em dashes; these sites use none.
- **No ampersands, slashes or plus signs** in place of words. Write "and" or "or." (18F)
- **No exclamation points.** (House rule)
- **No arrow glyphs** on links or buttons. The words say where the control goes. (House rule)
- **No ellipses** on buttons or menu items, including items that open a sheet. Use the single ellipsis character (…) only for an action in progress, and prefer a count: "Simulating: 12 of 60 runs done." (House rule)
- **No "please,"** no "oops," no "error" as a label for a message, and no blame. (Microsoft)
- **No abbreviations a fan wouldn't use.** Write "for example," not "e.g." League names such as NBA and WNBA are fine. "No. 1" is fine. (Microsoft, plain language)
- **Serial comma** in lists of three or more. (18F)
- **Single space** between sentences. (18F)

## Numbers

18F and AP disagree with Microsoft here in small ways, so these are the house rules.

- **In sentences, spell out zero through nine** and use numerals for 10 and up: "Seven of 30 teams break at least one rule." Ordinals follow the same rule: "seventh-worst," "10th." (18F, AP)
- **Never start a sentence with a numeral.** Spell it out or rewrite. (AP)
- **In labels, buttons, table cells, chart labels, badges and headings that aren't sentences, use numerals**, even for small numbers: "Top 4 chance," "2 spots later." (18F)
- **Percent:** use the % sign with numerals everywhere: "14%." **House rule.** 18F prefers "percent" in body text; AP has allowed the sign since 2023, and the sign scans faster in an interface.
- **Money in sentences:** a dollar sign and a numeral up to $999,999; above that, a numeral and a word with one decimal: "$258.2 million," "$1.4 billion." (18F, AP)
- **Money in chart ticks and narrow table columns** may use M and B: "$250M." Nowhere else. (House rule, for space)
- **Records and scores** use a hyphen between figures: "27-33." (AP)
- **Ranges** use "to": "3 to 40 seasons." (18F allows words.)
- **Dates:** month spelled out, AP abbreviations for long months with a day: "Nov. 4, 2026"; "November 2026" without a day. No numeric dates such as 11/4/2026. (18F, AP)
- **Decimals:** keep the same precision down a column. (18F)

## Elements

Each entry gives the definition, case and punctuation, whether the text is a noun phrase or a verb phrase, a length guide, and examples from the two sites.

### Button

A control that does something when selected.

- **Case and punctuation:** sentence case, no end punctuation.
- **Phrase:** verb phrase that names the result. It should complete "I want to ___." Navigation pairs such as Previous and Next are the one exception.
- **Length:** one to three words. Four or more means the control should be a link or the action needs rethinking. Buttons never wrap to two lines.
- **Do:** Copy link, Add a rule, Pick a new seed, Replay the window, Undo, Reload.
- **Don't:** Submit, OK, Go, Run simulation → (arrow), New seed (noun), Click here.

### Link

Text that goes somewhere.

- **Case and punctuation:** sentence case inside a sentence; the link text never ends with punctuation of its own.
- **Phrase:** names the destination or the thing the reader gets.
- **Length:** as short as the destination name allows.
- **Do:** "Change the league, systems or runs," "Cap Buffet."
- **Don't:** a raw URL as visible text, "click here," "learn more" on its own.

### Tab and navigation item

A control that switches between the main tools.

- **Case and punctuation:** sentence case, no punctuation.
- **Phrase:** noun phrase, parallel with its siblings.
- **Length:** one to three words.
- **Do:** Cap system, Expansion draft, Cup format; Simulator, Chip window, Real seasons.

### Menu item

An item in a menu such as More.

- **Case and punctuation:** sentence case, no punctuation, no ellipsis.
- **Phrase:** verb phrase for an action, noun phrase for a destination.
- **Length:** two to five words.
- **Do:** Open a saved rulebook, Change the currency, About Cap Buffet.

### Page title

The text in the browser tab and in shared link previews.

- **Format:** product name, a colon, then what the page does in a verb phrase.
- **Do:** "Cap Buffet: build a salary cap system," "Lottery Lab: draft lottery simulator."

### Result headline

The large line at the top of a results area that states the outcome of the current settings. It changes as the settings change.

- **Case and punctuation:** a full sentence, sentence case, ending with a period.
- **Phrase:** subject and verb, with the number that answers the reader's question.
- **Length:** one or two sentences, 20 words or fewer in total.
- **Do:** "Seven of 30 teams break at least one rule." "Under Current NBA, about 2.8 teams a season tank late. Under Flat bottom, none do."
- **Don't:** "7 of 30 teams illegal," a headline that restates the page name, a heading-style fragment with no verb.

### Heading

A title for a section, panel, sheet or table.

- **Case and punctuation:** sentence case, no end punctuation, never ends with a colon. (18F)
- **Phrase:** noun phrase that names what the section holds, or a verb phrase for a task ("Add a rule"). Keep one pattern across sibling headings. (18F)
- **Length:** two to eight words.
- **No eyebrow text, kicker labels or section numbers** above headings. Size and placement carry the hierarchy. (House rule; no-AI-design-slop)
- **Do:** How the systems compare, Simulated standings, Chips through the window.

### Sheet and dialog

A panel that opens over the page.

- **Title:** names the task, matching the words of the button or menu item that opened it. (Microsoft)
- **Body:** says only what the title doesn't.
- **Buttons:** answer the title. For a confirmation, the main button repeats the verb: title "Remove this rule?" with buttons Remove and Cancel. (Microsoft)

### Form field label

The visible name of an input, select, slider or number.

- **Case and punctuation:** sentence case, no colon when the label sits above the field. Use a colon only when label and value share a line and would otherwise run together. (Microsoft)
- **Phrase:** noun phrase.
- **Length:** one to four words.
- **Always visible.** Placeholder text never stands in for a label.
- **Do:** League, NBA season, How lottery teams bet.

### Number in a sentence

A value the reader can drag, nudge or type inside a sentence, such as "Run 30 simulations of 15 seasons each."

- The sentence reads correctly at every value, so the words around the number must work for both 1 and many.
- The number always shows as a numeral, so the sentence never starts with it.
- The control's accessible name is a noun phrase: "Simulated runs," "Seasons per run."

### Help text

One or two sentences under a control or heading that the reader needs before acting.

- **Case and punctuation:** full sentences with periods.
- **Content:** what the control changes, a limit, or a consequence. Never repeat the label. (Microsoft, no-AI-design-slop)
- **Length:** 30 words or fewer.
- **Do:** "More runs give steadier averages and take longer. The same seed gives the same results every time."
- **Don't:** "Select a league from the list below."

### Checkbox, switch and option

A choice the reader turns on or off, or picks from a set.

- **Case and punctuation:** sentence case, no period. (Microsoft)
- **Phrase:** names the option or the on state. Options in one set are parallel.
- **Length:** one to four words, with an optional one-sentence description beneath.
- **Switch state:** shown by position and by the word On or Off.
- **Do:** Flat bottom; Standard, Aggressive, Careful.

### Status word and badge

A short word that tells the state of a system, rule or team.

- **Case and punctuation:** sentence case, never all caps, no punctuation.
- **Length:** one or two words.
- **Do:** In force, Proposed, Expired, Illustrative, Estimated, Lottery, Play-in.
- **Don't:** LIVE, Legal, Illegal, OK, a colored dot with no word.

### Message

Text that reports something that just happened: a toast, an inline notice, or an error.

- **Case and punctuation:** full sentences with periods.
- **Confirmation:** past tense, what happened, then one action if there is one: "Rule removed." with Undo. (Microsoft)
- **Error:** what went wrong, then what to do, in the reader's words. Don't blame the reader. Don't show codes unless the reader can act on them. (Microsoft)
- **Length:** two sentences or fewer.
- **Do:** "We couldn't read that file. Choose a rulebook saved from Cap Buffet." "A new version of Lottery Lab is ready." with Reload.
- **Don't:** "Error: invalid JSON," "Oops! Something went wrong."

### Progress text

Text shown while the site works.

- **Format:** a present participle, a colon, then a count when one exists.
- **Do:** "Simulating: 12 of 60 runs done."

### Empty state

What a results area shows before it has anything to show.

- **Content:** what will appear here and the one action that fills it. No marketing copy. (no-AI-design-slop)
- **Do:** "Pick a lottery system to start."

### Table header

The label above a column or beside a row.

- **Case and punctuation:** sentence case, no punctuation.
- **Phrase:** noun phrase. Put the unit in the header when cells would otherwise repeat it.
- **Numbers:** right-aligned, same precision down the column. (18F)
- **Do:** Payroll, Average wins, Chance of No. 1 pick, Record before the window.

### Chart text

Titles, notes, axis labels and series labels.

- **Title:** a heading that says what the chart shows, in plain words.
- **Note:** one or two sentences on how to read it, such as what a dashed line means.
- **Axis label:** noun phrase: "Week of the season."
- **Series:** label lines and bars directly where possible; use a key only when direct labels won't fit.
- **Every chart has a table view**, offered with "Show as a table" and "Show as a chart."

### Accessible names

Text read by screen readers: aria-labels, region names and image descriptions.

- **Content:** the purpose of the element, in the same words the screen uses. Charts describe what they plot: "Average wins for each place in the standings, grouped by system."
- **Don't** repeat visible text a screen reader already reads.

## Word list

| Use | Not | Notes |
| --- | --- | --- |
| break the rules, over the cap | illegal, violate, noncompliant | Teams aren't breaking laws. |
| inside the rules | legal, OK, compliant, within the rules | |
| salary cap, hard cap, soft cap | Cap (capitalized) | Lowercase common nouns. |
| luxury tax, apron, salary floor | | |
| payroll | team salary, cap number | |
| rule | module, component, provision | |
| rulebook | config, ruleset, JSON | |
| cap system, lottery system | model, preset, scheme | |
| simulated run | Monte Carlo run, iteration | |
| seed (random seed) | | In Lottery Lab, standings order is "record rank," never "seed." |
| No. 1 pick | #1 pick, first overall | AP. |
| play-in | Play-In, playin | |
| playoff line | playoff cut | |
| tank, tanking | | Common sports term; no quotation marks. |
| select (a checkbox or option), choose (from a list or menu) | click, tap, check | Device-neutral verbs in help text. (Microsoft, 18F) |
| copy link | share, permalink | |
| remove | delete | When Undo is offered. |
| start from scratch | blank, empty preset | |
| email, homepage, drop-down (adjective) | e-mail, home page, dropdown | 18F. |
| U.S. | US, USA | 18F. |

## Review before shipping

Run these four checks on every new or changed string.

1. **Element check.** Find the string's element above and confirm case, punctuation, phrase type and length.
2. **Pattern check.** Run `node src/lib/ds/ui-text-check.mjs src` from the repo root. It flags dashes used as punctuation, arrow glyphs, exclamation points, ampersands, "please," "click here," raw ellipses and words from the Not column. It catches patterns only; it isn't an editor.
3. **Red Pen Editor pass** for anything longer than one sentence: help text, About text, notes and empty states. Keep a sentence if removing it would change what the reader knows, can do or can infer. Cut it if it only restates, announces or summarizes nearby text. `npx red-pen-editor inspect` flags surface duplication between paragraphs.
4. **Removal test** from no-AI-design-slop for every heading, label, badge, caption and note. Name the element, state its job, and remove it in your head. If the screen still makes sense and reads more clearly, delete it.

Then look at the screen at phone width. Buttons must not wrap, and no label may be cut off.

## Sources

- 18F Content Guide, archived January 20, 2025: guides.18f.org/content-guide. Pages used: Capitalization; Numbers, percentages, and dates; Punctuation; Specific words and phrases; Technical and interface writing.
- Federal Plain Language Guidelines, March 2011, revision 1 May 2011: plainlanguage.gov/guidelines.
- Microsoft Writing Style Guide, Capitalization: learn.microsoft.com/style-guide/capitalization.
- Microsoft, Windows app design, Writing style: learn.microsoft.com/windows/apps/design/style/writing-style.
- Taylor Dykes, Kate Moran and Anna Kaley, "The 3 I's of Microcopy: Inform, Influence, and Interact," Nielsen Norman Group, Aug. 1, 2025: nngroup.com/articles/3-is-of-microcopy.
- Ron Bronson, Red Pen Editor 0.2.1: github.com/quarterback/red-pen-editor.
- Meng To, no-ai-design-slop skill: github.com/MengTo/Skills, agent-skills/ui/no-ai-design-slop.
