import { callStudioOnly } from '#core/backend.js'
import { RESTART_TO_LOAD } from '#areas/setup/index.js'
import { RPC_BUILD } from '#core/rpc.js'

// The installer can exit between a timeout and Retry. That idle reply alone cannot
// make the old provider list current. Keep the obligation on the originating visit.
const refreshNeeded = new WeakMap()

export async function prepareBuildChat(catalog) {
  if (!catalog) return null
  const { owner } = catalog
  try {
    const waited = await waitForPlugins()
    if (!waited && !refreshNeeded.has(owner)) return catalog
    const attempt = Symbol()
    refreshNeeded.set(owner, attempt)
    const fresh = await catalog.afterInstall()
    if (fresh?.latest() && refreshNeeded.get(owner) === attempt) refreshNeeded.delete(owner)
    return fresh
  } catch (error) {
    refreshNeeded.set(owner, Symbol())
    throw error
  }
}

export async function waitForPlugins() {
  // Allow time for the gateway to rediscover this RPC as well as the 30 s installer wait.
  const answer = await callStudioOnly(RPC_BUILD, { action: 'prepare' }, 45_000)
  if (answer?.ok === true) return answer.waited === true
  if (answer?.code === 'INVALID' && answer.error === 'Unknown action.') throw new Error(RESTART_TO_LOAD)
  throw new Error(answer?.error || 'Hermes could not confirm the studio tools are ready.')
}

export async function buildRpc(params) {
  const answer = await callStudioOnly(RPC_BUILD, params)

  if (answer && answer.ok === false) {
    throw Object.assign(new Error(answer.error || 'The backend refused.'), { code: answer.code })
  }

  return answer
}
