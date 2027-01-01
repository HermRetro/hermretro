import { atom, useLayoutEffect, useValue } from '#sdk'
import { activeVisit, routeRevisions, routingVisit } from '#core/routing.js'
import { activeWorkspace } from '#core/workspace.js'
import { remember } from '#shared/storage.js'

// One storage record across studios. Keep the other studios' entries on every write.
const STARTED = 'gameJobs'
export const OURS = atom(null)

export function jobScope() {
  const owner = routingVisit()
  const active = activeWorkspace.get()
  const workspace = active?.owner === owner && active.revision === routeRevisions.get() ? active.workspace : null
  return JSON.stringify([owner.connectionId ?? 'local', workspace])
}

export function watchJobScope(registration, changed) {
  let scope = jobScope()
  const check = () => {
    const current = jobScope()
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

function scoped(entries) {
  const scope = jobScope()
  // Older releases didn't store a scope. Continue to recover their outstanding jobs.
  const matches = entry => !entry.scope || entry.scope === scope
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
