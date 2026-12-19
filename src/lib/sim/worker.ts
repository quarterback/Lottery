/// <reference lib="webworker" />
// Runs one Monte Carlo simulation off the main thread so the page stays responsive.
import { monteCarlo } from '../../engine/monteCarlo'
import { SYSTEM_MAP } from '../../engine/systems'
import { getLeague } from '../../engine/leagues'

export interface SimRequest {
  system: string
  league: string
  runs: number
  seasons: number
  seed: number
}

self.onmessage = (e: MessageEvent<SimRequest>) => {
  const { system, league, runs, seasons, seed } = e.data
  const sys = SYSTEM_MAP.get(system)
  if (!sys) {
    self.postMessage({ type: 'error', message: `No lottery system named ${system}` })
    return
  }
  const m = monteCarlo(sys, getLeague(league), {
    runs,
    seasons,
    seed,
    onProgress: (done, total) => self.postMessage({ type: 'progress', done, total }),
  })
  self.postMessage({ type: 'done', metrics: m })
}
