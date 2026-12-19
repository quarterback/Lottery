// Settings live in the URL hash, so a copied link opens the same run.

export function readHash(): URLSearchParams {
  const h = location.hash.slice(1)
  return new URLSearchParams(h.startsWith('/') ? '' : h)
}

export function writeHash(params: Record<string, string | number>) {
  const q = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)]))
  history.replaceState(history.state, '', `${location.pathname}#${q.toString()}`)
}

export function numParam(q: URLSearchParams, key: string, fallback: number, min: number, max: number): number {
  const v = Number(q.get(key))
  return q.has(key) && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback
}

export async function copyLink(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(location.href)
    return true
  } catch {
    return false
  }
}
