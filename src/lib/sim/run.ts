// Starts simulations in Web Workers, one per system, and lets the page cancel
// them when the settings change before they finish.
import type { MetricsBundle } from '../../engine/types'
import type { SimRequest } from './worker'

export interface Job {
  result: Promise<MetricsBundle>
  cancel: () => void
}

export function startSim(req: SimRequest, onprogress: (done: number, total: number) => void): Job {
  const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
  let settle: { reject: (e: Error) => void } | null = null
  const result = new Promise<MetricsBundle>((resolve, reject) => {
    settle = { reject }
    worker.onmessage = (e) => {
      const msg = e.data
      if (msg.type === 'progress') onprogress(msg.done, msg.total)
      else if (msg.type === 'done') {
        resolve(msg.metrics as MetricsBundle)
        worker.terminate()
      } else if (msg.type === 'error') {
        reject(new Error(msg.message))
        worker.terminate()
      }
    }
    worker.onerror = (e) => {
      reject(new Error(e.message))
      worker.terminate()
    }
  })
  worker.postMessage(req)
  return {
    result,
    cancel: () => {
      worker.terminate()
      settle?.reject(new Error('cancelled'))
    },
  }
}
