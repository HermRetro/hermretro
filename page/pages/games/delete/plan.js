import { randomUuid } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { bindingCurrent, studioBinding } from '#core/binding.js'
import { RPC_GAME_DELETE } from '#core/rpc.js'
import { finishSwap, holdForSwap } from '#areas/player/index.js'

const REASONS = {
  OUTSIDE_GAMES: 'Not in the games folder',
  NESTED_GAME: 'Holds another game',
  NO_ROM_SHA: 'No checksum from its author',
  NO_CHECKED_ROM: 'Its checked ROM is gone'
}

export function reviewBlocker(plan, part) {
  const choice = plan.choices?.find(item => item.part === part)
  if (choice?.ok !== true) return REASONS[choice?.code] ?? 'Unavailable'
  if (plan.trash?.ok !== true) return 'No trash for this folder'
  if (plan.busy) return 'Game in use'
  return null
}

const CHANGED = { ok: false, error: 'The connection changed. Try again.' }

// The plan includes the battery save. Settle the active player's last write before reading its revision.
// The job will hold the frame again and recheck that revision when the user confirms.
export async function readDeletePlan(id, action) {
  const target = studioBinding()
  const request = randomUuid()
  const error = await holdForSwap(id, request)
  if (error) return { ok: false, error }
  finishSwap(id, request, false)
  if (!bindingCurrent(target)) return CHANGED

  try {
    const plan = await callStudioOnly(RPC_GAME_DELETE, { action: 'plan', id })
    if (!bindingCurrent(target)) return CHANGED
    if (!plan?.ok) return plan
    if (!plan.revision || !Array.isArray(plan.choices) || !plan.choices.length ||
        (!plan.filesRevision && plan.choices.some(choice => choice.ok))) {
      return { ok: false, error: 'Reload HermRetro to review this game.' }
    }
    return { ...plan, target }
  } catch (failure) {
    return { ok: false, error: studioError(failure, action) }
  }
}
