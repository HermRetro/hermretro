import { callStudioOnly } from '#app/backend.js'
import { RESTART_TO_LOAD } from '#app/setup/first-run/route.js'
import { RPC_BUILD } from '#app/rpc.js'

export async function prepareBuildChat() {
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
