import { atom, useEffect, useRef, useValue } from '#sdk'
import { routingVisit } from '#core/routing.js'

// The shelf, Share and Contributions can be mounted together. Only the first
// observer reads the gateway. Its successor takes over when it closes.
const readers = new Set()
const owner = atom(null)

function hasReader() {
  return readers.size > 0
}

export function useJobReader() {
  const token = useRef({}).current
  const current = useValue(owner)
  useEffect(() => {
    readers.add(token)
    if (!owner.get()) owner.set(token)
    return () => {
      readers.delete(token)
      if (owner.get() === token) owner.set(readers.values().next().value ?? null)
    }
  }, [token])
  return current === token
}

// Share transfers and player holds share one request when the shelf is closed.
// An event can finish a job before a read or a start reply arrives.
export function watchPendingJobs(ctx, registration, pending, read, accept) {
  const doc = globalThis.document
  const visible = () => doc?.visibilityState !== 'hidden'
  let stop
  let reading = false
  async function reconcile() {
    if (reading || !registration.active() || hasReader() || !visible()) return
    const ids = pending()
    if (!ids.length) return update()
    const visit = routingVisit()
    reading = true
    try {
      const answer = await read(ids)
      if (!registration.active() || hasReader() || visit !== routingVisit() || !answer?.ok || !Array.isArray(answer.jobs)) return
      const jobs = new Map(answer.jobs.map(job => [job.id, job]))
      const remaining = new Set(pending())
      for (const id of ids) {
        if (remaining.has(id)) accept(id, jobs.get(id))
      }
    } catch {
      // Only an authoritative reply can establish that the gateway lost a job.
    } finally {
      reading = false
    }
  }

  function update() {
    if (registration.active() && visible() && !hasReader() && pending().length) {
      stop ??= ctx.setInterval(reconcile, 2_000)
    } else {
      stop?.()
      stop = null
    }
  }

  function visibilityChanged() {
    update()
    if (stop) void reconcile()
  }

  doc?.addEventListener('visibilitychange', visibilityChanged)
  registration.add(() => doc?.removeEventListener('visibilitychange', visibilityChanged))
  registration.add(owner.listen(update))
  registration.add(() => stop?.())
  update()
  return update
}

// Running records have only scalar fields. A poll can repeat the last event or start reply.
export function sameJob(before, job) {
  if (before === job) return true
  const keys = Object.keys(before)
  return keys.length === Object.keys(job).length && keys.every(key => before[key] === job[key])
}
