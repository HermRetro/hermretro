// Every answer is `{ ok, ... }` or `{ ok: false, code?, error }`, never a throw.
import { bindingCurrent } from '#app/setup/first-run/route.js'
import { host } from '#sdk'
import { routeStillPresent, routingVisit } from '#app/routing.js'
import { callStudioOnly, studioError } from '#app/backend.js'
import { RPC_DEVICE_INSTALL } from '#app/rpc.js'

export async function askDevice(action, params = {}, target, timeoutMs) {
  try {
    // Late cleanup can still reach a routed studio, never a replacement or a different ambient profile.
    if (target?.route) {
      if (!routeStillPresent(target.owner, target.route, target.revision)) return { ok: false }
      return await host.requestProfile(target.route, RPC_DEVICE_INSTALL, { action, ...params }, timeoutMs)
    }
    if (target) {
      // A rapid switch away and back retires the visit. Only release its exact session,
      // and only when the original connection and profile are still present.
      const returned = action === 'cancel' && routingVisit().key === target.owner.key &&
        routeStillPresent(target.owner, null, target.revision)
      if (!returned && !bindingCurrent(target)) return { ok: false }
      return await host.request(RPC_DEVICE_INSTALL, { action, ...params }, timeoutMs)
    }
    return await callStudioOnly(RPC_DEVICE_INSTALL, { action, ...params }, timeoutMs)
  } catch (error) {
    return { ok: false, error: studioError(error, 'install on your Chromatic') }
  }
}
