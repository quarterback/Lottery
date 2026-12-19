/// <reference lib="webworker" />
// Offline support. The app has no server and no API: every page is the same
// index.html plus the built files, so the worker precaches all
// of it and serves from the cache first. A new deploy gets a new cache name, and
// the page offers to reload when a new version is waiting.

import { self } from '$app/service-worker'
import { assets, immutable } from '$app/manifest'
import { version } from '$app/env'

const CACHE = `lotterylab-${version}`
const PRECACHE = ['/', ...immutable.map((f) => f.path), ...assets.map((f) => f.path)].map((p) => (p.startsWith('/') ? p : `/${p}`))

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      // Every route is the single-page app shell.
      if (req.mode === 'navigate') {
        try {
          const fresh = await fetch(req)
          if (fresh.ok) return fresh
        } catch {
          /* offline: fall through to the cached shell */
        }
        return (await cache.match('/', { ignoreVary: true })) ?? Response.error()
      }
      // Module scripts are fetched with an Origin header; ignore Vary so cached copies still match.
      const hit = await cache.match(req, { ignoreVary: true })
      if (hit) return hit
      const res = await fetch(req)
      if (res.ok && (url.pathname.startsWith('/data/') || url.pathname.startsWith('/logos/'))) cache.put(req, res.clone())
      return res
    })(),
  )
})
