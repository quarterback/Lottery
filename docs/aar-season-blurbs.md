# After action record: season blurbs, About copy and the slop check

Date: December 19, 2026. Branch: `svelte-rebuild`.

## What was asked

Replace Lottery Lab's 26 real season blurbs with the rewritten copy deck, apply the About and meta description copy deck to all three products, and stop new slop from shipping.

## What shipped

- The 26 `context` blurbs in Lottery Lab's `src/data/historicalSeasons.ts`, replaced word for word from the copy deck. The deck corrected wrong facts in the old blurbs (pre-lottery positions, traded picks, which team had the worst record) and removed hype, verdicts, vague authority and editorializing.
- The About sheets of Cap Buffet, Lottery Lab and Ballot Buffet, and the meta descriptions of Cap Buffet and Lottery Lab, replaced from the About and meta copy deck.
- A Slop check workflow in each repo (`.github/workflows/slop-check.yml`) that runs Prosekeep's `slop` profile and fails on any finding. It installs Prosekeep from its main branch, so it needs the `slop-pack` branch of Prosekeep merged first.
- Em and en dashes cleared from code comments, test names and internal strings, so the check passes on the whole source tree.

## Judgment calls

- The blurbs follow the site's own standings table, as the copy deck specifies. The standings themselves were left as they are.
- The 2025-26 blurb says the lottery has not been drawn, as written in the deck.

## Checks

The slop profile passes on both repos with zero findings. Type checks, UI text checks, tests (65, 8 and 29) and builds pass.

## Also removed

The sentence under each Real seasons heading that gave the No. 1 winner's chance under each system. It read the winner's own row, so for picks won with another team's slot (Cleveland in 2011 with the Clippers' pick, Boston in 2017 with Brooklyn's) it contradicted the blurb. The odds table on the same page carries those numbers.
