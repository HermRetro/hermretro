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

export function newStudioRefresh(created, live, signal) {
  if (![host.status, host.agents, host.retainProfile, host.profileRoutes, host.requestProfile].every(fn => typeof fn === 'function')) return
  let next = 0
  const current = () => {
    const binding = live.current
    return !signal.aborted && document.visibilityState !== 'hidden' && binding?.studioMissing &&
      (binding.owner.connectionId ?? 'local') === 'local' && binding.owner.profile && binding.owner.profile !== STUDIO_PROFILE &&
      binding.revision === routeRevisions.get() && bindingCurrent(binding) && binding.data.admitted &&
      ['installation', 'session', 'operation', 'snapshot'].every(key => created[key] && created[key] === binding.data[key])
  }
  async function refresh() {
    const status = await readWithin(host.status(), 2000, 'Studio status unavailable', signal)
    if (!current()) return
    const served = status?.gateway_shared_with
    if (!status?.gateway_running || !Array.isArray(served) || !served.includes(live.current.owner.profile) || !served.includes(STUDIO_PROFILE)) {
      next = Date.now() + 4000
      return
    }
    const roster = await readWithin(host.agents(), 2000, 'Studio roster unavailable', signal)
    const route = localStudio(roster)
    if (!route || !current()) return
    // Release even if the hold arrives after navigation. The next ordinary poll still has to
    // discover the descriptor and verify the live installation, session, operation and snapshot.
    const release = await host.retainProfile(route, { spawnPriority: 'foreground' })
    release()
  }
  return () => {
    if (Date.now() < next || !current()) return
    // At most one outstanding read and one foreground request. On any failure leave discovery
    // to the normal polls, which also continue while the SDK is busy.
    next = Infinity
    void refresh().catch(() => {})
  }
}
