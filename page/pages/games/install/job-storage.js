import { atom, useLayoutEffect, useValue } from '#sdk'
import { activeVisit, routeRevisions, routingVisit } from '#core/routing.js'
import { activeWorkspace } from '#core/workspace.js'
import { remember } from '#shared/storage.js'

// One storage record across studios. Keep the other studios' entries on every write.
const STARTED = 'gameJobs'
export const OURS = atom(null)

const connection = () => routingVisit().connectionId ?? 'local'

export function jobDestination() {
  const active = activeWorkspace.get()
  return active?.owner === routingVisit() && active.revision === routeRevisions.get() ? active : null
}

export function jobScope() {
  const destination = jobDestination()
  return destination && JSON.stringify([connection(), destination.workspace])
}

export function watchJobScope(registration, changed) {
  const key = () => jobScope() ?? JSON.stringify([connection()])
  let scope = key()
  const check = () => {
    const current = key()
    if (scope === current) return
    scope = current
    changed()
  }
  registration.add(activeVisit.listen(check))
  registration.add(routeRevisions.listen(check))
  registration.add(activeWorkspace.listen(check))
}

// A failed read is not an empty queue. Leave it unloaded so a retry can recover existing jobs.
function savedJobs(ctx) {
  try { return ctx.storage.get(STARTED, {}) ?? {} } catch { return null }
}

export function started(ctx) {
  if (OURS.get() === null) {
    const saved = savedJobs(ctx)
    if (saved) OURS.set(saved)
  }
  return OURS.get() ?? {}
}

export function keep(ctx, next, admitting = false) {
  if (OURS.get() === null) return false
  // A new job needs a durable ID. An admitted one still settles in memory if storage becomes read-only.
  if (!remember(ctx, STARTED, next) && admitting) return false
  OURS.set(next)
  return true
}

// A miss proves nothing about a request from before studios were recorded.
// Retain it on disk and leave it idle here until another studio recognizes it.
const unclaimed = new WeakMap()

export function missedLegacy(entry) {
  if (!entry || entry.scope) return false
  unclaimed.set(entry, { connection: connection(), scope: jobScope() })
  OURS.set({ ...OURS.get() })
  return true
}

function scoped(entries) {
  const scope = jobScope()
  // Until discovery completes, hold games for this connection. Only a
  // confirmed workspace can poll or reconcile the saved requests.
  function matches(entry) {
    if (!entry.scope) {
      const missed = unclaimed.get(entry)
      return !missed || (scope ? missed.scope !== scope : missed.connection !== connection())
    }
    if (scope) return entry.scope === scope
    try { return JSON.parse(entry.scope)[0] === connection() } catch { return false }
  }
  if (Object.values(entries).every(matches)) return entries
  return Object.fromEntries(Object.entries(entries).filter(([, entry]) => matches(entry)))
}

export function localJobs(ctx) {
  return scoped(OURS.get() ?? savedJobs(ctx) ?? {})
}

export function useStarted(ctx) {
  const ours = useValue(OURS)
  // Share and Contributions choose the active request in their first render. Read the
  // snapshot immediately, but only publish it to other readers outside render.
  const snapshot = ours ?? savedJobs(ctx)
  useLayoutEffect(() => {
    if (snapshot && OURS.get() === null) OURS.set(snapshot)
  }, [snapshot])
  return scoped(snapshot ?? {})
}
