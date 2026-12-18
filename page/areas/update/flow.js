// Hermes's update, then what Hermes does not do by itself: reload the plugin in the hermretro profile (Hermes reloads
// only the profile that ran the update), refresh that profile's settings, then verify activation.
import { host } from '#sdk'
import { ID, STUDIO_PROFILE } from '#core/ids.js'
import { requestRoute, routeProfile, routingVisit, studioTarget } from '#core/routing.js'
import { activationTarget, checkOffer } from './offer.js'
import { RPC_STATUS, RPC_STUDIO_PROFILE } from '#core/rpc.js'

export const UPDATE_STEPS = ['Downloading and checking the new version', 'Loading it into the hermretro profile', 'Checking activation']
// Remembered across the page's own reload (the last step), so the new page can say how it went.
export const UPDATE_MARKER = 'update'
// The in-flight request, then the confirmed install. A lost reply needs verification before resuming.
export const UPDATE_PENDING = 'updatePending'
const UPDATE_TIMEOUT_MS = 300_000

export function requestOn(target, method, params, timeoutMs) {
  return requestRoute(target.route, method, params, timeoutMs)
}

export async function installTarget(installedIn, owner) {
  const profile = installedIn?.linked ? null : (installedIn?.profile ?? null)

  if (!profile) {
    return null
  }

  const connection = owner.connectionId ?? 'local'
  if (typeof host.profileRoutes !== 'function' || typeof host.requestProfile !== 'function') {
    return null
  }

  const routes = (await host.profileRoutes().catch(() => [])) ?? []
  const route = routes.find(candidate => routeProfile(candidate) === profile && (candidate.connectionId ?? 'local') === connection)

  return route && owner === routingVisit() ? { route, profile } : null
}

/** `exists` turns a profile that cannot be found into an error, and a failed lookup always rejects: neither is read as
 *  "no profile", which would skip the build check and the reload. */
export async function studioReloadTarget(exists = false) {
  const owner = routingVisit()
  const known = studioTarget()

  if (known?.route?.connectionId === (owner.connectionId ?? 'local') && routeProfile(known.route) === STUDIO_PROFILE) {
    return { route: known.route, profile: STUDIO_PROFILE, owner }
  }

  if (typeof host.profileRoutes !== 'function' || typeof host.requestProfile !== 'function') {
    if (exists) {
      throw new Error('this Hermes cannot reach the hermretro profile from here')
    }

    return null
  }

  const routes = (await host.profileRoutes()) ?? []
  const route = routes.find(candidate => routeProfile(candidate) === STUDIO_PROFILE &&
    (candidate.connectionId ?? 'local') === (owner.connectionId ?? 'local'))

  if (owner !== routingVisit()) throw new Error('The active Hermes profile changed.')
  if (route) {
    return { route, profile: STUDIO_PROFILE, owner }
  }

  if (exists) {
    throw new Error('the hermretro profile is not reachable right now')
  }

  return null
}

// A chat whose turn is under way (running, asking the user something, or starting): the agent may be building a game,
// and an update must not swap the plugin's code under it.
const BUSY_STATUSES = new Set(['starting', 'working', 'waiting', 'streaming'])

export async function busyChats(studio) {
  if (!studio) {
    return []
  }

  const answer = await requestOn(studio, 'session.active_list', {}, 15_000)
  if (!Array.isArray(answer?.sessions)) throw new Error('The studio could not confirm active chats.')

  return answer.sessions.filter(session => BUSY_STATUSES.has(session?.status)).map(session => String(session.title || session.preview || 'a chat').trim())
}

export function busySentence(chats, verb = 'update') {
  const names = chats.slice(0, 2).map(name => `"${name}"`).join(' and ')

  return chats.length === 1
    ? `A game is being built in ${names}. You can ${verb} when it finishes.`
    : `Games are being built in ${chats.length} chats (${names}${chats.length > 2 ? '…' : ''}). You can ${verb} when they finish.`
}

function activationProblem(answer) {
  return Boolean(answer.restart_required || answer.gateway_reloaded === false ||
    answer.activation?.load_error || answer.activation?.missing_dependencies?.length)
}

/** Hermes reloaded only the profile that ran the update: turning the plugin off and on loads the new code here too. */
async function reloadStudio(studio) {
  if (studio.owner && studio.owner !== routingVisit()) throw new Error('The active Hermes profile changed.')
  let route = studio.route
  if (!route?.connectionId) {
    const owner = studio.owner
    if (!owner || typeof host.profileRoutes !== 'function') return false
    const profile = routeProfile(route) ?? studio.profile ?? owner.profile
    const routes = await host.profileRoutes()
    route = routes?.find(item => item.connectionId === (owner.connectionId ?? 'local') && routeProfile(item) === profile)
    if (!route || owner !== routingVisit()) return false
  }
  // Both halves use one concrete route even if Desktop switches profiles or the disable reply is lost.
  const toggle = enable => host.requestProfile(route, 'plugins.manage', { action: 'toggle', name: ID, enable }, 60_000)
  await toggle(false).catch(() => null)

  let answer = null

  for (let attempt = 0; attempt < 2 && !answer?.ok; attempt += 1) {
    answer = await toggle(true).catch(() => null)
  }

  if (!answer?.ok) {
    throw new Error('hermretro could not be switched back on in the hermretro profile.')
  }

  return !activationProblem(answer)
}

export async function loadIntoStudio({ install, studio, busy, confirmInstallIdle, onWaiting = () => {}, waitMs = 2_000, checkTries = 5 }) {
  // A turn started meanwhile finishes on the code it started with, then the profile reloads. Only a successful answer
  // with nothing building allows the reload: a failed check is never read as "idle".
  for (let failures = 0; ; ) {
    let chats

    try {
      chats = await busy()
      failures = 0
    } catch (error) {
      failures += 1

      if (failures >= checkTries) {
        return { ok: false, error: `Could not check whether a game is being built (${String(error?.message ?? error)})` }
      }

      chats = null
    }

    if (chats && !chats.length) {
      break
    }

    if (chats) {
      onWaiting(chats)
    }

    await new Promise(resolve => globalThis.setTimeout(resolve, waitMs))
  }

  onWaiting(null)

  if (install && studio.profile === STUDIO_PROFILE && install.profile !== STUDIO_PROFILE) {
    // Settings the new version ships for the hermretro profile (its SOUL, toolsets). Not done is not finished.
    const installError = await confirmInstallIdle()

    if (installError) {
      return { ok: false, error: installError }
    }

    if (studio.owner && studio.owner !== routingVisit()) return { ok: false, error: 'The active Hermes profile changed.' }
    let finished

    try {
      finished = await requestOn(install, RPC_STUDIO_PROFILE, {}, 240_000)
    } catch (error) {
      finished = { ok: false, error: String(error?.message ?? error) }
    }

    if (!finished?.ok) {
      return { ok: false, error: `the hermretro profile's settings were not updated (${finished?.error ?? 'no answer'})` }
    }

    try {
      const active = await busy()
      if (active.length) return { ok: false, error: busySentence(active, 'reload') }
    } catch (error) {
      return { ok: false, error: String(error.message ?? error) }
    }
  }

  const installError = await confirmInstallIdle()

  if (installError) {
    return { ok: false, error: installError }
  }

  try {
    return { ok: true, reloaded: await reloadStudio(studio) }
  } catch (error) {
    return { ok: false, error: String(error?.message ?? error) }
  }
}

// The studio may own a different installation. Never toggle it to activate this one.
export async function checkInstallation(install, studio, root) {
  const targets = studio && studio.profile !== install.profile ? [install, studio] : [install]
  const processes = await Promise.all(targets.map(async target => {
    const status = await requestOn(target, RPC_STATUS, { sync: false, activation_only: true }, 15_000)
    if (!status?.ok || status.plugin?.root !== root || status.plugin.installed_in?.profile !== install.profile) {
      throw new Error('Check the HermRetro installation for each profile in Hermes Market.')
    }
    return [target.profile, status.process]
  }))
  return Object.fromEntries(processes)
}

export async function runUpdate({
  install,
  studio,
  options = {},
  version,
  expected,
  latest,
  root,
  owner,
  pending,
  busy = async () => [],
  confirmInstallIdle,
  onStep = () => {},
  onWaiting = () => {},
  mark = () => {},
  refused = () => {},
  remember = () => {},
  waitMs = 2_000,
  checkTries = 5
}) {
  let checked
  let processes = pending?.processes
  try {
    if (pending?.root && pending.root !== root) throw new Error('The HermRetro installation changed.')
    checked = await checkOffer(install, version, expected, pending)
    if (root && !checked.changed && (checked.offer || checked.reload)) {
      const current = await checkInstallation(install, studio, root)
      processes ??= current
    }
  } catch (error) {
    return { kind: pending ? 'partial' : 'failed', error: String(error.message ?? error) }
  }
  if (checked.changed) {
    if (pending) refused()
    return { kind: 'changed', row: checked.changed, error: 'Check for updates again on the hermretro page.' }
  }
  if (!checked.reload && !checked.offer) return { kind: 'current' }

  let building

  try {
    building = await busy()
  } catch (error) {
    return { kind: 'failed', error: `Could not check whether a game is being built (${String(error?.message ?? error)})` }
  }

  if (building.length) {
    return { kind: 'busy', chats: building }
  }

  const installError = await confirmInstallIdle()

  if (installError) {
    return { kind: 'failed', error: installError }
  }

  if (owner && owner !== routingVisit()) return { kind: 'failed', error: 'The active Hermes profile changed.' }
  onStep(0)

  // Remembered before Hermes is asked: an answer lost on the way (a timeout, a dropped connection) may follow an
  // install, so it is treated as unfinished; Hermes's definite refusals below forget it again.
  let result
  if (checked.reload) {
    result = { ok: true, restart_required: checked.restart }
  } else {
    if (mark({ root, processes, offer: checked.offer, expected: latest, from: version }) === false) return { kind: 'failed', error: 'Could not save update progress.' }

    const refuse = outcome => {
      if (!pending) {
        refused()
      }

      return outcome
    }

    try {
      result = await requestOn(install, 'plugins.manage', { action: 'update', name: ID, ...options }, UPDATE_TIMEOUT_MS)
    } catch (error) {
      const message = String(error?.message ?? error ?? 'The update did not finish.')

      // Hermes's own refusal is a JSON-RPC error with a code (4021 for a failed pull): nothing changed. Without a code
      // the answer was lost on the way (a timeout, a dropped connection), after which the files may be new.
      return typeof error?.code === 'number'
        ? refuse({ kind: 'failed', error: message })
        : { kind: 'partial', error: `Hermes's answer was lost (${message}), so the update may not have finished` }
    }

    if (result?.scan_blocked) {
      const findings = Array.isArray(result.scan_findings) ? result.scan_findings : []

      return refuse(
        result.scan_verdict === 'caution' && !options.force
          ? { kind: 'review', findings, lines: [], retry: { ...options, force: true } }
          : { kind: 'blocked', error: `Hermes's security check stopped this version (${result.scan_verdict ?? 'blocked'}).` }
      )
    }

    if (result?.consent_required) {
      return refuse(
        options.accept_capabilities
          ? { kind: 'failed', error: result.error ?? 'Hermes did not apply the update.' }
          : {
              kind: 'review',
              findings: [],
              lines: Array.isArray(result.delta_lines) ? result.delta_lines : [],
              retry: { ...options, accept_capabilities: true }
            }
      )
    }

    if (!result?.ok) {
      return refuse({ kind: 'failed', error: result?.error ?? 'The update did not finish.' })
    }

    if (result.unchanged) {
      return refuse({ kind: 'current' })
    }

    if (mark({ root, processes, offer: checked.offer, expected: latest, from: version, confirmed: true, restart: activationProblem(result), sha: result.sha }) === false) {
      return { kind: 'partial', error: 'Could not save update progress.' }
    }
  }

  if (owner && owner !== routingVisit()) return { kind: 'partial', error: 'The active Hermes profile changed.' }
  const restartInstall = checked.reload ? checked.restart : activationProblem(result)
  const gateways = restartInstall ? [install.profile] : []

  onStep(1)

  if (studio && studio.profile !== install.profile) {
    const loaded = await loadIntoStudio({ install, studio, busy, confirmInstallIdle, onWaiting, waitMs, checkTries })

    if (!loaded.ok) {
      return { kind: 'partial', error: loaded.error }
    }

    if (!loaded.reloaded) gateways.push(studio.profile)
  }

  onStep(2)
  const offer = checked.offer ?? pending?.offer
  const restart = gateways.length > 0
  const target = checked.external ? { external: true, expected: checked.external }
    : activationTarget(offer, result.sha ?? pending?.sha, pending ? pending.expected : latest)
  remember({ result: 'updated', restart, gateways, processes, at: Date.now(), ...target })

  return { kind: 'updated', restart }
}

export async function runReload({ install, studio, busy = async () => [], confirmInstallIdle, loadedNow = () => {}, onWaiting, waitMs, checkTries }) {
  let building

  try {
    building = await busy()
  } catch (error) {
    return { kind: 'failed', error: `Could not check whether a game is being built (${String(error?.message ?? error)})` }
  }

  if (building.length) {
    return { kind: 'busy', chats: building }
  }

  const loaded = await loadIntoStudio({ install, studio, busy, confirmInstallIdle, onWaiting, waitMs, checkTries })

  if (!loaded.ok) {
    return { kind: 'failed', error: loaded.error }
  }

  if (!loaded.reloaded) {
    return { kind: 'restart' }
  }

  loadedNow()

  return { kind: 'reloaded' }
}
