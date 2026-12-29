import { randomUuid } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { routingVisit } from '#core/routing.js'
import { RPC_GAME_DELETE } from '#core/rpc.js'
import { finishSwap, holdForSwap } from '#areas/player/index.js'

// The plan includes the battery save. Settle the active player's last write before reading its revision.
// The job will hold the frame again and recheck that revision when the user confirms.
export async function readDeletePlan(id, action) {
  const visit = routingVisit()
  const request = randomUuid()
  const error = await holdForSwap(id, request)
  if (error) return { ok: false, error }
  finishSwap(id, request, false)
  if (visit !== routingVisit()) return { ok: false, error: 'The connection changed. Try again.' }

  try {
    const plan = await callStudioOnly(RPC_GAME_DELETE, { action: 'plan', id })
    if (plan?.ok && plan.filesRevision === undefined) {
      return { ok: false, error: 'Reload HermRetro to review this game.' }
    }
    return plan
  } catch (failure) {
    return { ok: false, error: studioError(failure, action) }
  }
}
