import { host } from '#sdk'
import { describeRequestError } from '#core/backend.js'
import { FAST_PROVIDERS, hasFastMode, modelChoice, requireDraftRoute } from '#areas/models/index.js'
import { parkReplies, pauseQueue } from './queue.js'
import { withInfo } from './steps.js'
import { BUILD_CHATS, chatRequest, patchChat, requestRejected } from './store.js'

export { hasFastMode, modelChoice }

export function newChatChoice(pick, catalog) {
  requireDraftRoute(catalog, pick)
  return {
    ...(pick?.model && pick?.provider ? { model: pick.model, provider: pick.provider } : {}),
    ...(pick?.effort ? { reasoning_effort: pick.effort } : {}),
    ...(typeof pick?.fast === 'boolean' && FAST_PROVIDERS.has(pick?.provider) ? { fast: pick.fast } : {})
  }
}

/** Picked while HermRetro works, it is held and applied when the turn ends, so it never cuts into the work. */
export async function pickBuildModel(stored, pick) {
  const chat = BUILD_CHATS.get()[stored]

  if (!chat?.runtime) {
    return { ok: false }
  }

  patchChat(stored, current => ({
    ...current,
    heldPick: { ...current.heldPick, ...pick },
    pickConfirm: pick.model || pick.provider ? null : current.pickConfirm
  }))

  return chat.busy ? { ok: true, held: true } : applyBuildPick(stored)
}

export async function applyBuildPick(stored, confirmation = null) {
  const chat = BUILD_CHATS.get()[stored]
  const pick = chat?.heldPick

  if (!chat?.runtime || !pick || chat.applyingPick || (chat.pickConfirm ?? null) !== confirmation) {
    return { ok: false }
  }

  const operation = Symbol()
  const active = () => BUILD_CHATS.get()[stored]?.applyingPick === operation
  patchChat(stored, current => ({ ...current, applyingPick: operation, pickConfirm: null }))

  // A slow response belongs to its own selection. Keep the latest choice
  // held throughout the handoff so no waiting reply can slip through.
  function applyNewerPick() {
    if (BUILD_CHATS.get()[stored].heldPick === pick) return false
    patchChat(stored, current => ({ ...current, applyingPick: null }))
    if (!BUILD_CHATS.get()[stored].busy) void applyBuildPick(stored)
    return true
  }

  async function configure(key, value) {
    const answer = await chatRequest('config.set', { session_id: chat.runtime, key, value,
      ...(key === 'model' && confirmation ? { confirm_expensive_model: true } : {}) }, 30_000)
    if (!active()) throw new Error('The conversation changed.')
    if (!answer || requestRejected(answer)) throw new Error(answer?.error || 'Model change refused.')
    return answer
  }

  try {
    if (pick.model && pick.provider) {
      const answer = await configure('model', `${pick.model} --provider ${pick.provider} --session`)

      // Some models ask before they are used (cost): the picker shows the question and asks again.
      if (answer?.confirm_required) {
        if (applyNewerPick()) return { ok: false }
        patchChat(stored, current => ({ ...current, applyingPick: false, pickConfirm: { message: String(answer.confirm_message || 'This model costs more to run.') } }))

        return { ok: false, confirm: true }
      }

      patchChat(stored, current => withInfo(current, { model: pick.model, provider: pick.provider }))
      if (applyNewerPick()) return { ok: false }
    }

    if (pick.effort) {
      await configure('reasoning', pick.effort)
      patchChat(stored, current => withInfo(current, { reasoning_effort: pick.effort }))
      if (applyNewerPick()) return { ok: false }
    }

    // After the model, and checked against it: Fast picked for one model never reaches a new model without fast
    // mode (e.g. clicked while that model's cost question was open), which gets standard speed instead.
    const fast = pick.fast === true && pick.model && pick.fastOk === false ? false : pick.fast

    if (typeof fast === 'boolean') {
      await configure('fast', fast ? 'fast' : 'normal')
      patchChat(stored, current => withInfo(current, { fast }))
      if (applyNewerPick()) return { ok: false }
    }

    patchChat(stored, current => ({ ...current, heldPick: null, applyingPick: null }))

    return { ok: true }
  } catch (error) {
    const { message } = describeRequestError(error)

    if (!active() || applyNewerPick()) return { ok: false }
    pauseQueue(stored)
    patchChat(stored, current => {
      const { heldPick: _held, applyingPick: _applying, pickConfirm: _confirm, ...rest } = current

      return { ...rest, pickFailure: operation }
    })
    host.notify({ kind: 'error', message: `Could not switch: ${message}` })

    return { ok: false }
  }
}

// A send waits on the actual model transition. Never fall through to the
// previous provider because a timer expired or the session was replaced.
export function settleBuildPick(stored, limitMs = 30_000) {
  const before = BUILD_CHATS.get()[stored]
  if (!before?.heldPick) return Promise.resolve({ ok: true })
  return new Promise(resolve => {
    const finish = ok => {
      clearTimeout(timer)
      unsubscribe()
      resolve({ ok })
    }
    const check = () => {
      const chat = BUILD_CHATS.get()[stored]
      if (chat?.runtime !== before.runtime || chat?.openId !== before.openId ||
          chat?.pickFailure !== before.pickFailure || chat?.pickConfirm) return finish(false)
      if (!chat.heldPick) return finish(true)
      if (!chat.applyingPick && !chat.busy) void applyBuildPick(stored)
    }
    const timer = setTimeout(() => finish(false), limitMs)
    const unsubscribe = BUILD_CHATS.listen(check)
    check()
  })
}

export function cancelBuildPick(stored, confirmation) {
  if (!confirmation || BUILD_CHATS.get()[stored]?.pickConfirm !== confirmation) return
  parkReplies(stored, current => ({ ...current, heldPick: null, pickConfirm: null }))
}
