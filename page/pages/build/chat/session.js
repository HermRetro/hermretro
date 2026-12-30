import { describeRequestError } from '#core/backend.js'
import { routingVisit, studioConnection } from '#core/routing.js'
import { isUpdating, UPDATING_MESSAGE } from '#areas/update/index.js'
import { prepareBuildChat, waitForPlugins } from './binding.js'
import { newChatChoice } from './model-pick.js'
import { refreshHelpers } from './helper-actions.js'
import { historyItems } from './history.js'
import { answered, answersSoon, historyAnswers } from './history-answers.js'
import { pendingState, queuedTurns } from './reducer.js'
import { schedulePromptCheck } from './requests.js'
import { withInfo } from './steps.js'
import { BUILD_CHATS, buildRuntime, chatRequest, detachedChat, patchChat, retainChatRoute } from './store.js'

export async function openBuildChat(stored, game) {
  const known = BUILD_CHATS.get()[stored]
  if (known?.runtime || known?.opening) return

  game ??= known?.game
  // A stored id can be opened again while the old connection is still answering.
  const visit = routingVisit()
  const connection = studioConnection()
  const sameRoute = () => routingVisit() === visit && studioConnection() === connection
  let resuming = false
  const openId = Symbol()
  const active = () => BUILD_CHATS.get()[stored]?.openId === openId
  function stillOpening() {
    if (!active()) return false
    if (!sameRoute()) throw new Error('The studio connection changed.')
    return true
  }
  patchChat(stored, chat => ({ ...chat, game, openId, opening: true, failure: null }))

  try {
    await retainChatRoute()
    if (!stillOpening()) return
    await waitForPlugins()
    if (!stillOpening()) return
    resuming = true
    const result = await chatRequest('session.resume', { session_id: stored, display_projection: true }, 60_000)
    if (!stillOpening()) return
    const runtime = result?.session_id
    if (runtime) buildRuntime.set(runtime, stored)

    const running = typeof result?.running === 'boolean' ? result.running : Boolean(BUILD_CHATS.get()[stored]?.busy)
    const pending = result?.pending ?? result?.info?.pending_submissions
    const at = Date.now()
    if (!runtime) throw new Error('Hermes did not return this conversation.')
    const items = historyItems(result?.messages, running, result?.display_messages)
    const receipts = pendingState(pending)
    const historyReceipts = new Set(items.map(item => item.submission).filter(Boolean))
    const submission = known?.failedTurn?.[0].submission
    const received = submission && (receipts.admissions.includes(submission) || historyReceipts.has(submission))
    // An idle conversation with nothing on screen yet stays undrawn (`unsettled`) until its history's answers are in.
    const unsettled = !running && !known?.items?.length

    patchChat(stored, chat => ({
      ...withInfo(chat, result?.info),
      runtime,
      opening: unsettled,
      unsettled,
      // Rejected submissions exist only in this page, never in the gateway's history.
      failedTurn: received ? null : chat.failedTurn,
      items: !received && chat.failedTurn ? [...items, ...chat.failedTurn] : items,
      reply: null,
      queued: queuedTurns(pending, at),
      queueHeld: Boolean(result?.queue_held ?? result?.info?.queue_held),
      stopping: null,
      historyReceipts,
      ...receipts,
      lostFailure: null,
      missing: false,
      busy: running,
      // History's steps carry no turn id: the running turn's events settle them whatever turn this had.
      turn: null,
      previousTurn: null,
      activity: running ? (chat.activity ?? 'thinking') : null,
      turnStartedAt: running ? (chat.turnStartedAt ?? at) : null,
      lastEventAt: Date.now(),
      unreachable: 0
    }))
    if (!active()) return
    // A turn already running at attachment may never send another start event.
    if (runtime && running) schedulePromptCheck(stored)
    void refreshHelpers(stored)

    const answers = historyAnswers(stored, game, runtime, items)

    for (const answer of answers) {
      void answer.then(known => {
        if (active()) patchChat(stored, chat => ({ ...chat, items: answered(chat.items, known) }))
      })
    }

    if (unsettled) {
      await answersSoon(stored, answers)
      if (!active()) return
      patchChat(stored, chat => ({ ...chat, opening: false, unsettled: false }))
    }
  } catch (error) {
    if (!active()) return
    const { message } = describeRequestError(error)

    // Only a definite "no such session" means it was removed; anything else can be retried.
    const missing = resuming && sameRoute() && (error?.code === 4007 || /^session not found$/i.test(message.trim()))

    patchChat(stored, chat => ({ ...chat, opening: false, unsettled: false, failure: message, missing }))
  }
}

export async function reopenBuildChat(stored) {
  if (BUILD_CHATS.get()[stored]?.opening) return

  for (const [runtime, owner] of buildRuntime) {
    if (owner === stored) buildRuntime.delete(runtime)
  }

  patchChat(stored, chat => ({ ...detachedChat(chat), outbox: chat.outbox, editing: chat.editing, delivering: chat.delivering }))
  await openBuildChat(stored)
}

export async function createBuildChat(title, pick, catalog) {
  await retainChatRoute()
  const confirmed = await prepareBuildChat(catalog)
  if (isUpdating()) throw new Error(UPDATING_MESSAGE)
  const choice = newChatChoice(pick, confirmed)
  // On the canonical gateway a title finds an existing session before creating one. This title is a Build label only.
  const result = await chatRequest('session.create', { hidden: true, source: 'gui', ...choice }, 60_000)
  const stored = result?.stored_session_id ?? result?.session_id
  const runtime = result?.session_id
  const info = result?.info

  if (!stored || !runtime) {
    throw new Error('Hermes did not return a session.')
  }
  if (result.message_count > 0 || result.messages?.length) {
    throw new Error('Hermes returned an existing conversation. Your message was not sent.')
  }
  if (choice.model && (info?.model !== choice.model || info?.provider !== choice.provider)) {
    throw new Error(`Hermes did not confirm ${choice.model} (${choice.provider}) for the new conversation. Your message was not sent.`)
  }

  buildRuntime.set(runtime, stored)
  patchChat(stored, chat => ({ ...withInfo(chat, info), runtime, title, items: [] }))

  return stored
}
