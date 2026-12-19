// Team colors and logos, loaded once per visit.
//
// Colors come from /data/team-colors.json ({ leagues: { [league]: { [team]: "#hex" } } }).
// The same file may hold display codes ({ codes: { [league]: { [team]: "DET" } } }) for
// sites whose teams are keyed by name.
// Logos are optional. List a file in /logos/index.json ({ [league]: { [team]: "nba/NYK.svg" } })
// and the team's tile shows it; a team with no logo shows its code on its color.

export interface Identity {
  color: (league: string, team: string) => string | null
  code: (league: string, team: string) => string | null
  logo: (league: string, team: string) => string | null
}

type Table = Record<string, Record<string, string>>

let pending: Promise<Identity> | null = null

async function read(url: string): Promise<unknown> {
  try {
    const res = await fetch(url)
    return res.ok ? await res.json() : null
  } catch {
    return null
  }
}

export function loadIdentity(): Promise<Identity> {
  pending ??= Promise.all([read('/data/team-colors.json'), read('/logos/index.json')]).then(([c, l]) => {
    const colors = ((c as { leagues?: Table } | null)?.leagues ?? {}) as Table
    const codes = ((c as { codes?: Table } | null)?.codes ?? {}) as Table
    const logos = (l ?? {}) as Table
    return {
      color: (league, team) => colors[league]?.[team] ?? null,
      code: (league, team) => codes[league]?.[team] ?? null,
      logo: (league, team) => {
        const path = logos[league]?.[team]
        return path ? `/logos/${path}` : null
      },
    }
  })
  return pending
}
