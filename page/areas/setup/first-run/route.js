import { host } from '#sdk'
import { describeRequestError } from '#core/backend.js'
import { bindingCurrent, readAt, requestAt } from '#core/binding.js'
import { readWithin } from '#core/deadline.js'
import { STUDIO_PROFILE } from '#core/ids.js'
import { verifiedStudio } from '#core/returning.js'
import { currentRouting, routeProfile, routeRevisions } from '#core/routing.js'
import { RPC_FIRST_RUN, RPC_STATUS } from '#core/rpc.js'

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

const sameRoute = (a, b) => a.connectionId === b.connectionId && a.profile === b.profile &&
  a.targetProfile === b.targetProfile && a.mode === b.mode

// A scoped roster skips Desktop's refresh of all profiles. Use it only for another
// progress read on the same studio. It still has to answer the live first_run probe.
async function scopedRoute(local, ambient, known, signal) {
  const route = known?.route
  if (!route?.connectionId || route.connectionId !== (local.owner.connectionId ?? 'local') ||
      !route.profile || route.targetProfile !== STUDIO_PROFILE || known.owner !== local.owner ||
      known.revision !== local.revision || !bindingCurrent(known) || !known.data.studio_route ||
      typeof host.profileRoutes !== 'function' || !signal || signal.aborted || fullOnly.has(signal)) return null
  if (['installation', 'session', 'operation', 'snapshot'].some(key => !ambient[key] || ambient[key] !== known.data[key])) return null
  try {
    const read = host.profileRoutes(route.connectionId)
    const routes = await readWithin(read, 1000, 'Studio roster unavailable', signal)
    if (signal.aborted || !bindingCurrent(known)) return null
    const matches = routes.filter(item => item?.connectionId === route.connectionId && routeProfile(item) === STUDIO_PROFILE)
    return matches.length === 1 && sameRoute(matches[0], route) ? matches[0] : null
  } catch {
    fullOnly.add(signal)
    return null
  }
}

async function readBinding(owner, { previous, known, signal }) {
  const revision = routeRevisions.get()
  const local = { owner, revision, route: null }
  const probe = returningProbe(local, previous)
  let ambient
  try {
    ambient = await requestAt(local, RPC_FIRST_RUN)
    // Publication and initial admission use the consenting installation without a roster scan.
    if (ambient.studio_route || ['welcome', 'conflict', 'recover'].includes(ambient.state) ||
        (ambient.state === 'installing' && ambient.profile_state === 'missing')) {
      return { ...local, data: ambient }
    }
  } catch (error) {
    if (!describeRequestError(error).notLoaded) throw error
  }
  if (probe && ambient?.state === 'connect' && ambient.completed && ambient.profile_state === 'owned') {
    const studio = await probe
    if (studio && bindingCurrent(studio) && currentRouting().selection?.route === studio.route &&
        ['installation', 'session', 'operation', 'snapshot'].every(key =>
          ambient[key] === studio.data[key] && ambient[key] === previous.data[key])) return studio
  }
  // Hermes can advertise the new profile before it serves the plugin. Keep the installing
  // connection available for progress, never for models or verification.
  const starting = ambient?.state === 'installing' && !ambient.completed && ambient.session && ambient.profile_state === 'owned'
  let stale = false
  async function candidate(route) {
    const binding = { owner, revision, route }
    let data
    try {
      const probe = requestAt(binding, RPC_FIRST_RUN, {}, starting ? 2_000 : undefined)
      data = starting ? await readWithin(probe, 2_000, 'The studio is still starting.') : await probe
    } catch (error) {
      if (describeRequestError(error).notLoaded) return null
      if (starting && !error.answered && !error.code && bindingCurrent(binding)) return null
      throw error
    }
    if (ambient && data.installation !== ambient.installation) return null
    if (starting && ['session', 'operation', 'snapshot'].some(key => data[key] !== ambient[key])) return null
    // A studio answering off its own route still serves the folder it registered with, before a restore was adopted.
    if (data.studio_route || !ambient) return { ...binding, data, stale: !data.studio_route && routeProfile(route) === STUDIO_PROFILE }
    stale ||= data.session === ambient.session
    return null
  }
  const scoped = starting && known && await scopedRoute(local, ambient, known, signal)
  if (scoped && !signal?.aborted) {
    const result = await candidate(scoped)
    if (result) return result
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
  for (const route of candidates) {
    if (ambient && routeProfile(route) !== STUDIO_PROFILE) continue
    if (scoped && sameRoute(route, scoped)) continue
    const result = await candidate(route)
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
