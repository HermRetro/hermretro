import { host } from '#sdk'
import { describeRequestError } from '#core/backend.js'
import { studioTarget } from '#core/routing.js'
import { isUpdating, UPDATING_MESSAGE } from '#areas/update/index.js'
import { messageWithAttachments } from './attachments.js'
import { settleBuildPick } from './model-pick.js'
import { keepDelivery, uncertainDelivery } from './delivery.js'
import { automaticReplies, failedDelivery, parkReplies } from './queue.js'
import { closeThought, endTurn, pendingState } from './reducer.js'
import { APPROVAL_LABELS, schedulePromptCheck } from './requests.js'
import { BUILD_CHATS, buildChatIdle, chatRequest, newId, patchChat, requestRejected } from './store.js'
import { openBuildChat, reopenBuildChat } from './session.js'
export { createBuildChat, openBuildChat, reopenBuildChat } from './session.js'

// A first message with a missing receipt belongs to the reserved chat.
// Other mustLand senders keep their own drafts until Hermes takes them.
export async function sendBuildChat(stored, text, shown = text, attachments = [], options = {}) {
  const { ctx, rebuild, fromTurn, firstMessage = false, mustLand = false, assetChange = null,
    retryInPlayer = false, queuedReply = null, afterTurn = null, onAccepted } = options
  // An update is swapping and reloading the plugin: no new turn starts until it is done.
  if (isUpdating()) {
    host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

    return false
  }

  if (!BUILD_CHATS.get()[stored]?.runtime) {
    await openBuildChat(stored)

    // An update may have started while the conversation opened.
    if (isUpdating()) {
      host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

      return false
    }
  }

  const before = BUILD_CHATS.get()[stored]
  // A model, effort or speed just picked is applied before the message goes, so the message runs on it.
  const settled = before?.runtime && !before.busy && before.heldPick ? await settleBuildPick(stored) : { ok: true }
  const chat = BUILD_CHATS.get()[stored]

  if (before?.runtime && (chat?.runtime !== before.runtime || chat.openId !== before.openId)) return false
  // A restore may finish after another task has started. Never queue its rebuild behind that work.
  if (rebuild && (!buildChatIdle(chat) || chat.outbox?.rows.length || chat.heldPick)) return false
  if (rebuild && (chat.admissions?.includes(rebuild) || chat.historyReceipts?.has(rebuild))) return true
  const failedRequest = chat?.failedTurn?.[1]?.resend
  const retry = rebuild && failedRequest?.submission === rebuild ? failedRequest : options.retry
  if (retry && (chat?.failedTurn?.[1]?.resend !== retry || chat.busy || chat.stopping ||
      chat.queueHeld || chat.delivering || chat.lost?.length || chat.queued?.length)) return false
  if (fromTurn && (chat?.busy || chat?.submitting || chat?.items.at(-1) !== fromTurn)) return false
  if (assetChange && (chat?.assetChange !== assetChange || !buildChatIdle(chat))) return false
  if (afterTurn && (!buildChatIdle(chat) || chat.items.at(-1) !== afterTurn || chat.outbox?.rows.length)) return false

  const named = messageWithAttachments(text, attachments)
  const prior = retryInPlayer && chat?.items.at(-1) === chat?.failedTurn?.at(-1) && chat?.failedTurn?.[0]
  const playerRetry = prior && prior.text === shown && prior.payload === named ? prior : null
  const now = Date.now()
  const live = Boolean(chat?.runtime)
  // Whether a turn was already running when this was sent: only then can the message really wait.
  // A lost turn pauses the conversation: Hermes keeps the message, and it runs once that is dropped.
  const paused = Boolean(chat?.lost?.length)
  const behindTurn = Boolean(chat?.busy) || paused

  const user = {
    kind: 'user',
    text: shown,
    at: now,
    submission: queuedReply?.submission ?? retry?.submission ?? playerRetry?.submission ?? rebuild ?? newId(),
    followup: Boolean(chat?.busy),
    ...(assetChange ? { assetChange } : {}),
    ...(chat?.info?.model ? { model: chat.info.model, effort: chat.info.effort ?? '' } : {}),
    ...(attachments.length ? { attachments } : {})
  }

  const resend = { submission: user.submission, text, shown, attachments }
  const direct = !behindTurn && !queuedReply
  const forget = direct && (onAccepted || firstMessage || retry || rebuild) ? keepDelivery(ctx, stored, resend) : null
  if (direct && onAccepted && !forget) {
    host.notify({ kind: 'error', message: 'Could not save the message. Try again.' })
    return false
  }
  patchChat(stored, current => ({
    ...current,
    ...(!behindTurn ? {
      submitting: user.submission,
      previousTurn: current.turn ?? current.previousTurn,
      turn: null
    } : {}),
    busy: live && !paused,
    activity: live && !paused ? 'thinking' : current.activity,
    turnStartedAt: live && !paused ? (current.busy && current.turnStartedAt ? current.turnStartedAt : now) : current.turnStartedAt,
    lastEventAt: now,
    failedTurn: null,
    items: [...(retry || playerRetry ? current.items.slice(0, -current.failedTurn.length) : closeThought(current).items), user]
  }))

  onAccepted?.()

  function failed(message) {
    if (queuedReply) return failedDelivery(stored, queuedReply, chat, message)
    // The player retains editable feedback and records results only after a successful send.
    const error = { kind: 'error', text: message }
    if (!retryInPlayer && !afterTurn) error.resend = resend

    parkReplies(stored, current => {
      const ended = endTurn({ ...current, items: [...current.items, error] }, 'error')
      const kept = { ...user, followup: false, ...(retryInPlayer ? { payload: named } : {}) }
      return { ...ended, failedTurn: [kept, error, ended.items.at(-1)] }
    })
  }

  if (!chat?.runtime) {
    failed('This conversation could not be opened, so the message was not sent.')

    return !mustLand
  }

  // The change it waited for failed ("Could not switch" says why): the message is kept to send again, not sent on
  // settings the user just moved away from.
  if (!settled.ok) {
    failed('The model change did not go through, so the message was not sent.')

    return !mustLand
  }

  schedulePromptCheck(stored)

  try {
    // `submission_id` makes a retried submit the same admission (the canonical gateway requires one).
    const reply = await chatRequest('prompt.submit', { session_id: chat.runtime, submission_id: user.submission, text: named }, 30_000)

    if (requestRejected(reply)) throw new Error(reply.error || 'Submission rejected.')
    if (!reply || (reply.submission_id && reply.submission_id !== user.submission)) throw new Error('Delivery unconfirmed.')
    forget?.()
    const current = BUILD_CHATS.get()[stored]
    if (current?.openId !== chat.openId || current?.runtime !== chat.runtime) return true
    if (reply.status === 'terminal' || reply.status === 'unknown') {
      if (current.submitting === user.submission || (queuedReply && current.delivering === queuedReply)) await reopenBuildChat(stored)
      return true
    }

    // Only a submit behind another turn waits. Hermes also answers "queued" for a New Game's
    // first message, which starts at once.
    if (behindTurn && (reply?.status === 'queued' || reply?.status === 'streaming')) {
      patchChat(stored, current => {
        const index = current.items.findIndex(item => item.submission === user.submission)

        if (index === -1) {
          return current
        }

        const item = { ...current.items[index], followup: false }
        const items = current.items.filter(entry => entry.submission !== user.submission)

        if (reply.status === 'queued') {
          return { ...current, items, queued: [...(current.queued ?? []), item] }
        }

        // The running turn ended before Hermes admitted this as a new turn. Place its user
        // message after that end, including when the new turn's events arrived before the reply.
        const end = items.findIndex((entry, position) => position >= index && entry.kind === 'end')
        const start = end === -1 ? index : end + 1

        return { ...current, items: [...items.slice(0, start), item, ...items.slice(start)] }
      })
    }
  } catch (error) {
    const { message } = describeRequestError(error)

    const current = BUILD_CHATS.get()[stored]
    if (direct && (current?.openId !== chat.openId || current?.runtime !== chat.runtime)) {
      return Boolean(firstMessage || !mustLand || current?.admissions?.includes(user.submission))
    }
    if (direct && (current.submitting !== user.submission || current.admissions?.includes(user.submission))) {
      // The start, completion or admission beat a lost submit acknowledgement.
      forget?.()
      return true
    }
    const uncertain = uncertainDelivery(message)
    if (firstMessage && !uncertain) forget?.()
    failed(uncertain ? 'Delivery unconfirmed.' : message)

    // The runtime went away (gateway restart): attach again so the next message works.
    if (/not.?found|4007|unknown session/i.test(message)) {
      void reopenBuildChat(stored)
    }

    return !mustLand || (firstMessage && uncertain)
  } finally {
    if (!behindTurn) patchChat(stored, current => current.submitting === user.submission ? { ...current, submitting: null } : current)
  }

  return true
}

export { stopBuildChat } from './stop.js'

/** Hermes does not run a dropped lost turn again; what it saved stays. */
export async function resumeBuildChat(stored) {
  const chat = BUILD_CHATS.get()[stored]

  if (!chat?.runtime || chat.resuming) {
    return
  }

  // Dropping the lost turn releases the messages waiting behind it: not while an update reloads the plugin.
  if (isUpdating()) {
    host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

    return
  }

  const active = () => {
    const current = BUILD_CHATS.get()[stored]
    return current?.runtime === chat.runtime && current.openId === chat.openId
  }
  patchChat(stored, current => ({ ...current, resuming: true, lostFailure: null }))

  try {
    // Read the lost turns fresh: this also gives the app the generation each acknowledgement needs.
    const snapshot = await chatRequest('session.resume', { session_id: stored, omit_messages: true }, 60_000)
    if (!active()) return
    const runtime = snapshot?.session_id ?? chat.runtime
    const pending = snapshot?.pending ?? snapshot?.info?.pending_submissions ?? []

    const { lost, admissions } = pendingState(pending)
    patchChat(stored, current => ({ ...current, admissions }))
    for (const turn of lost) {
      // An update may have started while this waited: stay paused, nothing released.
      if (isUpdating()) {
        patchChat(stored, current => ({ ...current, resuming: false }))
        host.notify({ kind: 'warning', message: UPDATING_MESSAGE })

        return
      }

      await chatRequest('prompt.resolve_unknown', { session_id: runtime, admission_id: turn.id })
      if (!active()) return
    }

    const waiting = Array.isArray(pending) && pending.some(row => row?.status === 'queued')
    const automatic = automaticReplies(BUILD_CHATS.get()[stored])
    patchChat(stored, current => ({ ...current, lost: [], resuming: false }))

    if (!waiting && !automatic.length && !snapshot?.running && !BUILD_CHATS.get()[stored]?.busy) {
      await sendBuildChat(stored, 'Your last turn was cut off when Hermes restarted. Continue where you left off.', 'Continue')
    }
  } catch (error) {
    if (active()) patchChat(stored, current => ({ ...current, resuming: false, lostFailure: describeRequestError(error).message }))
  }
}

/** `answer` is the approval choice, or qid → text for a question. */
export async function answerBuildPrompt(stored, item, answer) {
  const chat = BUILD_CHATS.get()[stored]

  if (!chat?.runtime) {
    return
  }

  const active = () => {
    const current = BUILD_CHATS.get()[stored]
    return current?.runtime === chat.runtime && current.openId === chat.openId
  }
  const payload = item.payload ?? {}
  let call

  if (item.requestId && item.kind === 'clarify') {
    // A viewer attached to the session locks each answer; the last lock resolves the question.
    // `request.answer` is the older proxy path (a gateway without clarify.lock).
    call = (async () => {
      try {
        for (const [qid, value] of Object.entries(answer ?? {})) {
          if (!active()) return
          await chatRequest('clarify.lock', { request_id: item.requestId, question_id: qid, answer: value ?? '' })
        }
      } catch (error) {
        if (!describeRequestError(error).notLoaded) {
          throw error
        }

        if (!active()) return
        const reply = await chatRequest('request.answer', { id: item.requestId, result: { answers: answer, outcome: 'submitted' } })

        if (reply?.status === 'expired') {
          throw new Error('That question has already closed.')
        }
      }
    })()
  } else if (item.kind === 'approval') {
    call = chatRequest('approval.respond', { session_id: chat.runtime, choice: answer, ...(payload.request_id ? { request_id: payload.request_id } : {}) })
  } else {
    const id = payload.prompt_id ?? payload.request_id
    const text = typeof answer === 'string' ? answer : Object.values(answer ?? {}).filter(Boolean).join('; ')

    call = chatRequest('clarify.respond', { session_id: chat.runtime, answer: text, ...(id ? { request_id: id } : {}) })
  }

  try {
    await call
    if (!active()) return

    const label = typeof answer === 'string' ? answer : Object.values(answer ?? {}).map(value => value ?? 'skipped').join('; ')

    const picked = typeof answer === 'string' ? [APPROVAL_LABELS[answer] ?? answer] : Object.values(answer ?? {}).map(value => String(value ?? 'skipped'))

    patchChat(stored, current => ({
      ...current,
      waiting: false,
      items: current.items.map(entry =>
        entry === item || (item.requestId && entry.requestId === item.requestId) ? { ...entry, answered: label, answers: picked } : entry
      )
    }))
  } catch (error) {
    host.notify({ kind: 'error', message: `Could not answer Hermes: ${describeRequestError(error).message}` })
  }
}

export function openInFullChat(stored) {
  const target = studioTarget()

  if (target && typeof host.openSession === 'function') {
    void host.openSession(stored, target.profile ? { profile: target.profile } : {}).catch(error =>
      host.notify({ kind: 'error', message: `Could not open the chat: ${describeRequestError(error).message}` })
    )
  }
}
