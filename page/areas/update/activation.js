// Desktop runs its own app-level copy. A successful backend RPC cannot tell us which page is executing.
import { host } from '#sdk'
import { RPC_STATUS } from '#core/rpc.js'
import { routingVisit } from '#core/routing.js'
import { STUDIO_PROFILE } from '#core/ids.js'
import { busyChats, installTarget, requestOn, studioReloadTarget } from './flow.js'
import { isNewer, stable } from './versions.js'
import { differentInstall, readPlugin, replacementFor } from './offer.js'

export const PAGE_BUILD = '__HERMRETRO_DESKTOP_BUILD__'

const identity = target => requestOn(target, RPC_STATUS, { sync: false, activation_only: true }, 15_000)

export async function verifyActivation(scope, marker, studioExists) {
  const owner = routingVisit()
  const install = await installTarget(scope, owner)
  if (!install || (owner.connectionId ?? 'local') !== scope.connectionId) throw new Error('Installation unavailable.')
  const studio = studioExists && scope.profile !== STUDIO_PROFILE ? await installTarget({ profile: STUDIO_PROFILE }, owner) : null
  if (studioExists && scope.profile !== STUDIO_PROFILE && !studio) throw new Error('Studio unavailable.')
  const [installed, running, row] = await Promise.all([
    identity(install), studio && identity(studio), (marker.source || marker.sha) && readPlugin(install)
  ])
  if (owner !== routingVisit()) throw new Error('The Hermes profile changed.')
  const checks = [[installed, scope.profile]]
  if (studio) checks.push([running, STUDIO_PROFILE])
  if (marker.source || marker.sha) {
    if (!row) return { restartFor: 'manager' }
    if (differentInstall(marker, row)) {
      const replacement = replacementFor(marker, row)
      return replacement ? { replacement } : { restartFor: 'manager' }
    }
    if ((row.catalog_name && !row.installed_sha) || (row.pinned_sha && !row.catalog_name && !marker.replaced)) {
      return { restartFor: 'manager' }
    }
  }
  const gateways = marker.gateways ?? (marker.restart ? [marker.gateway ?? scope.profile] : [])
  const processes = { ...marker.processes }
  for (const [status, profile] of checks) {
    const plugin = status?.plugin
    if (!status?.ok || !plugin?.root || plugin.installed_in?.profile !== scope.profile ||
        plugin.root !== installed.plugin.root || (marker.root && marker.root !== plugin.root)) {
      return { restartFor: 'manager' }
    }
    // A refused restart stays pending even when the studio has already picked up its own files.
    const before = processes[profile] ?? marker.process
    const restarted = before ? Boolean(status.process && status.process !== before)
      : !marker.gateways && isNewer(plugin.version, marker.from)
    if (status.restart_needed || (gateways.includes(profile) && !restarted)) {
      processes[profile] ??= before ?? status.process
      return { restartFor: 'hermes', gateway: profile, processes }
    }
    if (status.restart_needed !== false || !status.desktop_build || !plugin.version ||
      plugin.version !== installed.plugin.version || status.desktop_build !== installed.desktop_build) {
      return { restartFor: 'manager' }
    }
  }
  if (row?.version && row.version !== installed.plugin.version) return { restartFor: 'manager' }
  if (marker.expected && marker.expected !== stable(installed.plugin.version)) return { restartFor: 'manager' }
  if (installed.desktop_build !== PAGE_BUILD) return { restartFor: scope.connectionId === 'local' ? 'app' : 'manager' }
  return { version: installed.plugin.version }
}

export function canRestart(owner, gateway) {
  return Boolean(gateway && owner.profile === gateway && owner.connectionId === 'local' && typeof host.restartGateway === 'function')
}

// restartGateway acts on the window's current gateway. Never change the window's owner to make it fit.
export async function restartHere(owner, gateway, studioExists, confirmInstallIdle) {
  if (owner !== routingVisit() || !canRestart(owner, gateway)) return false
  const studio = await studioReloadTarget(studioExists)
  const target = await installTarget({ profile: gateway }, owner)
  if (!target || (await busyChats(target)).length || (studio && gateway !== STUDIO_PROFILE && (await busyChats(studio)).length)) {
    throw new Error('Check that all chats are idle before restarting.')
  }
  const blocked = await confirmInstallIdle()
  if (blocked) throw new Error(blocked)
  if (owner !== routingVisit()) return false
  return (await host.restartGateway()) === true
}
