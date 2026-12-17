import { callStudioOnly } from '#core/backend.js'
import { RESTART_TO_LOAD } from '#areas/setup/index.js'
import { RPC_BUILD } from '#core/rpc.js'

// The installer can exit between a timeout and Retry. That idle reply alone cannot
// make the old provider list current. Keep the obligation on the originating visit.
const refreshNeeded = new WeakMap()

export async function prepareBuildChat(catalog, options) {
  if (!catalog) {
    if (options?.newGame) await waitForPlugins(options)
    return null
  }
  const { owner } = catalog
  try {
    const waited = await waitForPlugins(options)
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

async function waitForPlugins({ newGame = false, onToolsError } = {}) {
  // Allow time for the gateway to rediscover this RPC as well as the 30 s installer wait.
  // New Game also runs the three setup probes, each with a 10 s deadline.
  const answer = await callStudioOnly(RPC_BUILD, { action: 'prepare', newGame }, newGame ? 90_000 : 45_000)
  if (answer?.ok === true) return answer.waited === true
  if (answer?.code === 'TOOLS_UNAVAILABLE') onToolsError?.()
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
