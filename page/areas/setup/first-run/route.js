import { host } from '#sdk'
import { describeRequestError } from '#core/backend.js'
import { bindingCurrent, readAt, requestAt } from '#core/binding.js'
import { readWithin } from '#core/deadline.js'
import { STUDIO_PROFILE } from '#core/ids.js'
import { verifiedStudio } from '#core/returning.js'
import { currentRouting, routeProfile, routeRevisions } from '#core/routing.js'
import { RPC_FIRST_RUN, RPC_STATUS } from '#core/rpc.js'
import { hasIdentity, sameRoute, sameStudio } from './studio-probe.js'

export const RESTART_TO_LOAD = 'Restart Hermes to load the updated plugin.'

export function repairable(data) {
  return data?.state === 'repair_profile' || (data?.profile_state === 'owned' && !data.studio_route &&
    ['installing', 'verify', 'connect', 'repair'].includes(data.state))
}

export async function restartNeeded(binding) {
  const status = requestAt(binding, RPC_STATUS, { sync: false, restart_only: true })
  return Boolean((await readWithin(status, DISCOVERY_WINDOW, 'Hermes did not respond.')).restart_needed)
}

// Reopening a recently verified studio can ask both profiles at once. A descriptor
// only names the destination. Neither remembered data nor one live reply is sufficient.
function returningProbe(local, previous) {
  const { owner, revision } = local
  const route = previous?.route
  const discovery = currentRouting()
  if (!route?.connectionId || route.connectionId !== (owner.connectionId ?? 'local') ||
      previous.owner !== owner || previous.revision !== revision || !verifiedStudio(previous) ||
      discovery.selection?.route !== route) return null
  const binding = { owner, revision, route }
  return requestAt(binding, RPC_FIRST_RUN, {}, 5_000).then(data => {
    if (!bindingCurrent(binding) || discovery !== currentRouting() || discovery.selection?.route !== route ||
        revision !== routeRevisions.get() || !verifiedStudio({ route, data })) return null
    return { ...binding, data }
  }).catch(() => null)
}

function legacy(binding, candidates, status) {
  const { owner, route } = binding
  const profile = routeProfile(route) ?? status.profile?.name ?? owner.profile
  const activationRoute = candidates.find(item => item.connectionId === (owner.connectionId ?? 'local') &&
    item.targetProfile === profile && item.profile === (route?.profile ?? owner.profile))
  return { ...binding, activationRoute, data: { state: 'legacy', status } }
}

export const DISCOVERY_WINDOW = 35_000

export function readFirstRun(owner, options = {}) {
  return readWithin(discover(owner, options), DISCOVERY_WINDOW, 'Hermes did not respond.', options.signal)
}

async function discover(owner, options) {
  const binding = await readBinding(owner, options)
  // Older studios can require removed player files or start games using saved public flags.
  const { studio_route, player_runtime, private_experiments } = binding.data
  if (!studio_route || (player_runtime && private_experiments)) return binding
  const status = await requestAt(binding, RPC_STATUS, { sync: false })
  const routes = typeof host.profileRoutes === 'function' ? await host.profileRoutes() : []
  return legacy(binding, routes ?? [], status)
}

const rosters = new WeakMap()
// A host that rejects the optional source or stalls uses full discovery for
// the rest of this poll sequence. A reconnect or retry gets a new signal.
const fullOnly = new WeakSet()

// Desktop refreshes all profiles for this call. Share a slow read across progress ticks,
// but retire a stuck read after one scan. A descriptor still requires a live studio reply.
async function startupRoutes(owner) {
  let read = rosters.get(owner)
  if (!read || Date.now() >= read.until) {
    read = { result: host.profileRoutes(), until: Date.now() + DISCOVERY_WINDOW }
    rosters.set(owner, read)
  }
  let timer
  try {
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(null), 1000) })
    const routes = await Promise.race([read.result, timeout])
    if (routes !== null && rosters.get(owner) === read) rosters.delete(owner)
    return routes
  } catch (error) {
    if (rosters.get(owner) === read) rosters.delete(owner)
    throw error
  } finally {
    clearTimeout(timer)
  }
}

// A scoped roster skips Desktop's refresh of all profiles. A completed installation
// can use one exact descriptor on reopen. Progress reads must also match the last
// attempt. The descriptor alone never authorizes a handoff.
async function scopedRoute(local, ambient, known, signal) {
  if (typeof host.profileRoutes !== 'function' || !signal || signal.aborted || fullOnly.has(signal)) return null
  const connection = local.owner.connectionId ?? 'local'
  if (known && (known.owner !== local.owner || known.revision !== local.revision ||
      !bindingCurrent(known) || !sameStudio(ambient, known.data) ||
      known.route?.connectionId !== connection)) return null
  try {
    const read = host.profileRoutes(connection)
    const routes = await readWithin(read, 1000, 'Studio roster unavailable', signal)
    if (signal.aborted || !bindingCurrent(known ?? local)) return null
    const matches = routes.filter(item => item?.connectionId === connection && routeProfile(item) === STUDIO_PROFILE)
    const route = matches[0]
    if (matches.length !== 1 || !route.profile || route.targetProfile !== STUDIO_PROFILE) return null
    return !known || sameRoute(route, known.route) ? route : null
  } catch {
    fullOnly.add(signal)
    return null
  }
}

async function readBinding(owner, { previous, known, signal, startup, reopen }) {
  const revision = routeRevisions.get()
  const local = { owner, revision, route: null }
  const probe = returningProbe(local, previous)
  let ambient
  try {
    ambient = await requestAt(local, RPC_FIRST_RUN)
    // Publication and initial admission use the consenting installation without a roster scan.
    if (ambient.studio_route || ['welcome', 'conflict', 'recover'].includes(ambient.state) ||
        (ambient.state === 'installing' && ambient.profile_state === 'missing')) {
      startup?.reset()
      return { ...local, data: ambient }
    }
  } catch (error) {
    if (!describeRequestError(error).notLoaded) throw error
  }
  const completed = ambient?.state === 'connect' && ambient.completed && ambient.profile_state === 'owned'
  if (probe && completed) {
    const studio = await probe
    if (studio && bindingCurrent(studio) && currentRouting().selection?.route === studio.route &&
        sameStudio(ambient, studio.data) && sameStudio(ambient, previous.data)) return studio
  }
  // Hermes can advertise the new profile before it serves the plugin. Keep the installing
  // connection available for progress, never for models or verification.
  const starting = ambient?.state === 'installing' && !ambient.completed && ambient.session && ambient.profile_state === 'owned'
  const cold = reopen && completed && !probe && hasIdentity(ambient)
  const initial = startup && starting && !known && hasIdentity(ambient)
  if (!initial) startup?.reset()
  const hint = known ?? startup?.hint
  const scoped = (cold || (starting && hint)) && await scopedRoute(local, ambient, cold ? null : hint, signal)
  let stale = false
  async function candidate(route, allowSlow = false) {
    const binding = { owner, revision, route }
    let data
    try {
      if (allowSlow) {
        data = await startup.read(binding, ambient)
        if (!data || signal.aborted || !bindingCurrent(binding)) return null
      } else if (starting) {
        data = await readWithin(requestAt(binding, RPC_FIRST_RUN, {}, 2000), 2000, 'The studio is still starting.', signal)
      } else data = await requestAt(binding, RPC_FIRST_RUN)
    } catch (error) {
      if (describeRequestError(error).notLoaded) return null
      if ((starting || (cold && route === scoped)) && !error.answered && !error.code && bindingCurrent(binding)) return null
      throw error
    }
    if (ambient && data.installation !== ambient.installation) return null
    if (cold && data.studio_route && !sameStudio(ambient, data)) return null
    if (starting && ['session', 'operation', 'snapshot'].some(key => data[key] !== ambient[key])) return null
    // A studio answering off its own route still serves the folder it registered with, before a restore was adopted.
    if (data.studio_route || !ambient) return { ...binding, data, stale: !data.studio_route && routeProfile(route) === STUDIO_PROFILE }
    stale ||= data.session === ambient.session
    return null
  }
  if (scoped && !signal?.aborted) {
    const result = await candidate(scoped, initial)
    if (result && (!cold || verifiedStudio(result))) return result
    if (startup?.hint) return { ...local, data: ambient }
  }
  if (signal?.aborted || !bindingCurrent(local)) throw new Error('The studio connection changed.')
  let routes = []
  try {
    if (typeof host.profileRoutes === 'function') routes = starting ? await startupRoutes(owner) : await host.profileRoutes()
  } catch (error) {
    if (!starting || !bindingCurrent(local)) throw error
    return { ...local, data: ambient }
  }
  const candidates = (routes ?? []).filter(route => !route?.connectionId || route.connectionId === (owner.connectionId ?? 'local'))
    .sort((a, b) => Number(routeProfile(b) === STUDIO_PROFILE) - Number(routeProfile(a) === STUDIO_PROFILE))
  const unique = initial && candidates.filter(route => routeProfile(route) === STUDIO_PROFILE).length === 1
  if (!unique && Array.isArray(routes)) startup?.reset()
  for (const route of candidates) {
    if (ambient && routeProfile(route) !== STUDIO_PROFILE) continue
    if (scoped && sameRoute(route, scoped)) continue
    const result = await candidate(route, unique && !!route?.connectionId && !!route.profile && route.targetProfile === STUDIO_PROFILE)
    if (result) return result
  }
  if (ambient) {
    // Only a completed scan can establish that the studio is absent from Desktop's route list.
    const studioMissing = starting && Array.isArray(routes) && !candidates.some(route => routeProfile(route) === STUDIO_PROFILE)
    return { ...local, data: ambient, stale, studioMissing }
  }
  // Old gateways predate first_run. Keep an explicit route for activation, including ambient status.
  for (const route of [...candidates.filter(item => routeProfile(item) === STUDIO_PROFILE), null, ...candidates.filter(item => routeProfile(item) !== STUDIO_PROFILE)]) {
    const binding = { owner, revision, route }
    try {
      const status = await requestAt(binding, RPC_STATUS, { sync: false })
      if (status.plugin?.id === 'hermretro') {
        return legacy(binding, candidates, status)
      }
    } catch (error) {
      if (!describeRequestError(error).notLoaded) throw error
    }
  }
  throw new Error('Reconnect to a gateway with the current HermRetro plugin.')
}

// The installing profile is a valid setup host. Its model catalog is never a studio catalog.
export async function studioModels(source, refresh = false) {
  const binding = refresh ? await readFirstRun(source.owner) : source
  if (!bindingCurrent(source) || !binding.data.studio_route ||
      ['installation', 'session', 'snapshot'].some(key => binding.data[key] !== source.data[key])) {
    throw new Error('Reconnect to HermRetro to load models.')
  }
  const models = readAt(binding, 'model.options', refresh ? { refresh: true } : {}, 30_000)
  const data = await readWithin(models, 30_000, 'Studio models are unavailable.')
  if (!Array.isArray(data?.providers)) throw new Error('Studio models are unavailable.')
  const valid = value => typeof value === 'string' && value.trim().length > 0
  const providers = []
  const seen = new Set()
  for (const row of data.providers) {
    if (!valid(row?.slug) || row.slug === 'auto' || seen.has(row.slug)) continue
    const models = Array.isArray(row.models) ? [...new Set(row.models.filter(valid))] : []
    providers.push({ ...row, name: valid(row.name) ? row.name : row.slug, models })
    seen.add(row.slug)
  }
  return { ...data, providers }
}
