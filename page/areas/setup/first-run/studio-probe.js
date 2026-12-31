import { requestAt } from '#core/binding.js'
import { readWithin } from '#core/deadline.js'
import { STUDIO_PROFILE } from '#core/ids.js'
import { RPC_FIRST_RUN } from '#core/rpc.js'

export const sameRoute = (a, b) => a.connectionId === b.connectionId && a.profile === b.profile &&
  a.targetProfile === b.targetProfile && a.mode === b.mode

const identity = ['installation', 'session', 'operation', 'snapshot']
export const hasIdentity = data => identity.every(key => data[key])
export const sameStudio = (a, b) => hasIdentity(a) && identity.every(key => a[key] === b[key])

const STARTUP_TIMEOUT = 12_000

// Let progress polling resume even when loading the studio takes several seconds.
// A slow answer only wakes discovery. The next scan must still find the same
// descriptor and operation before consuming it, and the caller checks the reply.
export function newStudioProbe(signal, wake) {
  let pending, hint, refreshAt

  function reset() {
    pending = hint = null
  }

  async function read(binding, ambient) {
    if (hint && (!sameRoute(binding.route, hint.route) || !sameStudio(ambient, hint.data) ||
        hint.owner !== binding.owner || hint.revision !== binding.revision)) reset()
    if (!pending) {
      // Refresh the full roster periodically while Desktop advertises an
      // unserved profile, even if the scoped roster keeps returning it.
      if (!hint) refreshAt = Date.now() + 4000
      hint = { ...binding, data: ambient }
      const entry = {}
      pending = entry
      const request = requestAt(binding, RPC_FIRST_RUN, {}, STARTUP_TIMEOUT)
      const result = readWithin(request, STARTUP_TIMEOUT, 'The studio is still starting.', signal)
        .then(data => ({ data }), error => ({ error }))
      let timer
      try {
        const progress = new Promise(resolve => { timer = setTimeout(resolve, 500) })
        entry.reply = await Promise.race([result, progress])
        if (!entry.reply) {
          void result.then(reply => {
            if (signal.aborted || pending !== entry) return
            entry.reply = reply
            wake()
          })
        }
      } finally {
        clearTimeout(timer)
      }
    }
    if (!pending?.reply) return null
    const { data, error } = pending.reply
    // Desktop can advertise a newly installed local profile before the shared
    // gateway serves it. Keep showing progress, with no change of authority.
    const { owner, route } = binding
    if (ambient.admitted && (owner.connectionId ?? 'local') === 'local' &&
        route.connectionId === 'local' && route.mode === 'local' && route.targetProfile === STUDIO_PROFILE &&
        error?.code === 4001 && error.message === 'profile_mismatch' && !error.answered) {
      pending = null
      return null
    }
    reset()
    if (error) throw error
    return data
  }

  return {
    read, reset,
    get hint() {
      if (!pending && Date.now() >= refreshAt) reset()
      return hint
    }
  }
}
