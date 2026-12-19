// Plain names and one-sentence descriptions for the engine's lottery systems.
// The engine names stay as they are because shared links and tests use them.

export interface SystemInfo {
  /** Name the engine uses. */
  id: string
  label: string
  blurb: string
  /** Draws a weighted lottery, so it can be replayed on a real season's standings. */
  lottery: boolean
}

export const SYSTEM_INFO: SystemInfo[] = [
  { id: 'Current NBA', label: 'Current NBA', blurb: 'The three worst teams share the best odds, 14% each, for the No. 1 pick.', lottery: true },
  { id: 'Flat Bottom', label: 'Flat bottom', blurb: 'Every team that misses the playoffs gets the same odds.', lottery: true },
  { id: 'Play-In Boost', label: 'Play-in boost', blurb: 'Play-in teams get odds as good as or better than the teams below them.', lottery: true },
  { id: 'UEFA Coefficient', label: 'UEFA coefficient', blurb: 'Odds come from a score built on the last three seasons, weighted toward the latest.', lottery: true },
  { id: 'RCL', label: 'RCL', blurb: 'A three-season score sets the odds, and no team can win the No. 1 pick twice in five years.', lottery: true },
  { id: 'Lottery Tournament', label: 'Lottery tournament', blurb: 'The worst eight teams play a knockout bracket, and the winner picks first.', lottery: false },
  { id: 'Pure Inversion', label: 'Pure inversion', blurb: 'The best team that missed the playoffs picks first.', lottery: true },
  { id: 'Gold Plan (PWHL)', label: 'Gold Plan', blurb: 'Points earned after a team is eliminated set the order. The PWHL uses it.', lottery: false },
  { id: 'Chip Window', label: 'Chip window', blurb: 'Teams bet chips on their late-season games, and the most chips picks first.', lottery: false },
  { id: 'The Wheel', label: 'The Wheel', blurb: 'Picks rotate on a fixed schedule, so record does not matter at all.', lottery: false },
  { id: 'Pre-2019 Legacy NBA', label: 'NBA before 2019', blurb: 'The worst team had a 25% chance at No. 1, and only three picks were drawn.', lottery: true },
  { id: 'Equal Odds', label: 'Equal odds', blurb: 'Every non-playoff team gets the same odds, and tanking buys nothing.', lottery: true },
  { id: 'Top-4 Only Lottery', label: 'Top four only', blurb: 'Only the four worst teams enter the drawing; the rest pick by record.', lottery: true },
  { id: 'Current NHL', label: 'Current NHL', blurb: 'The NHL odds table, with two picks drawn.', lottery: true },
  { id: 'Current MLB', label: 'Current MLB', blurb: 'The MLB odds table, with the top six picks drawn.', lottery: true },
]

const BY_ID = new Map(SYSTEM_INFO.map((s) => [s.id, s]))
export const systemLabel = (id: string): string => BY_ID.get(id)?.label ?? id
