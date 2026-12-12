// A completed first_run response is live evidence for this studio, never a stored routing hint.
import { atom, host } from '#sdk'
import { STUDIO_PROFILE } from './ids.js'
import { currentRouting, readRouteStatus, routeProfile, routeRevisions, routingVisit } from './routing.js'

// Removal and reset may change the files even when their final reply fails.
export const toolChanges = atom(0)
export const toolsChanged = () => toolChanges.set(toolChanges.get() + 1)

export const IDLE_INTERVAL = 150_000

export function verifiedStudio(binding) {
  const data = binding?.data
  return Boolean(data?.state === 'ready' && data.studio_route && data.completed && data.profile_state === 'owned' &&
    data.session && data.installation && data.snapshot && data.operation &&
    (!binding.route || routeProfile(binding.route) === STUDIO_PROFILE))
}

export function returningStudio(binding) {
  if (!verifiedStudio(binding)) return null
  const { owner, route, revision, data } = binding
  const profile = route ? STUDIO_PROFILE : null
  const connection = route?.connectionId ?? owner.connectionId
  const current = discovery => owner === routingVisit() && revision === routeRevisions.get() && discovery === currentRouting()
  return {
    key: JSON.stringify([owner.id, revision, profile, connection, data.installation, data.session, data.snapshot, data.operation]),
    operation: data.operation,
    profile,
    scope: JSON.stringify([connection, profile ?? owner.profile]),
    current,
    request: (method, params) => route ? host.requestProfile(route, method, params) : host.request(method, params),
    async status(discovery, active) {
      if (!current(discovery)) return null
      const answer = await readRouteStatus(owner, route, { sync: false }, undefined, revision)
      if (!active() || !current(discovery) || !answer.stillPresent()) return null
      if (!answer.data?.ok) return answer
      if (!answer.data.profile?.is_studio) throw new Error('Reconnect to the current studio.')
      discovery.selection = route ? { route, profile } : null
      const doctorTarget = { route, profile: profile ?? owner.profile, connectionId: connection }
      return { ...answer, data: { ...answer.data, via_profile: profile, doctorTarget } }
    }
  }
}
