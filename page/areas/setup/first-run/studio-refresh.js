import { host } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { readWithin } from '#core/deadline.js'
import { STUDIO_PROFILE } from '#core/ids.js'
import { routeRevisions } from '#core/routing.js'

// The Webapp can cache the new profile as unreachable before the gateway adopts it.
// Only a user-initiated open refreshes that cache. Never dial a guessed or remote profile.
function localStudio(roster) {
  if (roster?.primaryConnectionId !== 'local') return null
  const sources = roster.sources.filter(source => source.connectionId === 'local')
  if (sources.length !== 1 || sources[0].kind !== 'local' || !sources[0].reachable) return null
  const matches = roster.agents.filter(agent => agent.connectionId === 'local' &&
    (agent.profile === STUDIO_PROFILE || agent.targetProfile === STUDIO_PROFILE))
  if (matches.length !== 1) return null
  const { connectionKind, connectionId, profile, targetProfile, reachable } = matches[0]
  if (connectionKind !== 'local' || reachable !== false || profile !== STUDIO_PROFILE || targetProfile !== profile) return null
  return { connectionId, mode: 'local', profile, targetProfile }
}

export function newStudioRefresh(created, live, signal, wake) {
  if (![host.status, host.agents, host.retainProfile, host.profileRoutes, host.requestProfile].every(fn => typeof fn === 'function')) return
  let next = 0, requested = false
  const current = () => {
    const binding = live.current
    return !signal.aborted && document.visibilityState !== 'hidden' && binding?.studioMissing &&
      (binding.owner.connectionId ?? 'local') === 'local' && binding.owner.profile && binding.owner.profile !== STUDIO_PROFILE &&
      binding.revision === routeRevisions.get() && bindingCurrent(binding) &&
      (binding.data.admitted || binding.data.choosing_engines) &&
      ['installation', 'session', 'operation', 'snapshot'].every(key => created[key] && created[key] === binding.data[key])
  }
  async function refresh() {
    const status = await readWithin(host.status(), 2000, 'Studio status unavailable', signal)
    if (!current()) return
    const served = status?.gateway_shared_with
    if (!status?.gateway_running || !Array.isArray(served) ||
        !served.includes(live.current.owner.profile) || !served.includes(STUDIO_PROFILE)) return
    const roster = await readWithin(host.agents(), 2000, 'Studio roster unavailable', signal)
    const route = localStudio(roster)
    if (!route || !current()) return
    // Never retry a foreground open, even if Hermes loses the reply. Release a late
    // hold after navigation too. Only normal discovery can verify the new route.
    requested = true
    const release = await host.retainProfile(route, { spawnPriority: 'foreground' })
    release()
    if (current()) wake()
  }
  return () => {
    if (Date.now() < next || !current()) return
    // Only the ongoing discovery window drives retries. A slow or unavailable
    // status or roster must not block the next opportunity or ordinary progress.
    next = Infinity
    void refresh().catch(() => {}).finally(() => {
      if (!requested) next = Date.now() + 4000
    })
  }
}
