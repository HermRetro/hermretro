// Every answer is `{ ok, ... }` or `{ ok: false, code?, error }`, never a throw.
import { host } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { createRegistration } from '#app/events.js'
import { activeVisit, routeRevisions, routeStillPresent, routingVisit } from '#app/routing.js'
import { RPC_DEVICE_INSTALL } from '#app/rpc.js'
import { bindingCurrent } from '#app/setup/first-run/route.js'

// A scan can finish after the person switches profiles. A routed studio can release its
// session immediately. For an ambient studio, keep only cancellation until it returns.
const pending = new Map()
const register = createRegistration()

function forget(session) {
  clearTimeout(pending.get(session)?.timer)
  pending.delete(session)
}

export function watchDeviceCleanup(ctx) {
  const registration = register(ctx, () => pending.forEach((_, session) => forget(session)))
  const resume = () => {
    if (!registration.active()) return
    for (const [session, { target }] of pending) {
      if (!routeStillPresent(target.owner, null, target.revision)) forget(session)
      else if (routingVisit().key === target.owner.key) {
        forget(session)
        void askDevice('cancel', { session }, target)
      }
    }
  }
  registration.add(activeVisit.listen(resume))
  registration.add(routeRevisions.listen(resume))
}

export async function askDevice(action, params = {}, target, timeoutMs) {
  try {
    const request = { action, ...params }
    if (!target) return await callStudioOnly(RPC_DEVICE_INSTALL, request, timeoutMs)
    if (!routeStillPresent(target.owner, target.route, target.revision)) return { ok: false }
    if (action !== 'cancel' && !bindingCurrent(target)) return { ok: false }
    if (target.route) return await host.requestProfile(target.route, RPC_DEVICE_INSTALL, request, timeoutMs)
    if (action === 'cancel' && routingVisit().key !== target.owner.key) {
      const { session } = params
      forget(session)
      pending.set(session, { target, timer: setTimeout(() => forget(session), 120_000) })
      return { ok: false }
    }
    return await host.request(RPC_DEVICE_INSTALL, request, timeoutMs)
  } catch (error) {
    return { ok: false, error: studioError(error, 'install on your Chromatic') }
  }
}
