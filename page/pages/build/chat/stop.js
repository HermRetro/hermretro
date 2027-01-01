import { host } from '#sdk'
import { isUpdating } from '#areas/update/index.js'
import { parkReplies, saveQueue } from './queue.js'
import { schedulePromptCheck } from './requests.js'
import { BUILD_CHATS, chatRequest, patchChat, requestRejected } from './store.js'

// Park every unsent row before the first await. An end event can beat the interrupt
// reply, and the queue listener runs even while the conversation isn't on screen.
export async function stopBuildChat(id) {
  const chat = BUILD_CHATS.get()[id]
  if (!chat?.runtime || !chat.busy || chat.stopping) return
  const stopping = Symbol()
  parkReplies(id, state => ({ ...state, stopping, lastStop: stopping }))

  const current = () => BUILD_CHATS.get()[id]?.stopping === stopping
  function unconfirmed() {
    if (!current()) return
    patchChat(id, state => ({ ...state, stopping: null }))
    host.notify({ kind: 'error', message: 'Stop unconfirmed. Try again.' })
  }
  // A slow or dropped RPC must not leave Stop disabled indefinitely, even if
  // the next status check also hangs. The timer belongs only to this turn.
  const timer = setTimeout(unconfirmed, 10_000)
  const unwatch = BUILD_CHATS.listen(() => {
    if (current()) return
    clearTimeout(timer)
    unwatch()
  })
  try {
    const reply = await chatRequest('session.interrupt', { session_id: chat.runtime, hold_queue: true }, 10_000)
    if (!current()) return
    if (reply?.hold_stored === false) host.notify({ kind: 'warning', message: 'Hermes could not save the queue pause.' })
    if (!reply || requestRejected(reply) || reply.interrupted === false || reply.status === 'not_interrupted') throw new Error()
  } catch {
    if (!current()) return
    unconfirmed()
  }
  // An acknowledgement only means the request arrived. The terminal event or
  // a fresh idle snapshot ends the turn. Never stop a newer turn on a late reply.
  if (BUILD_CHATS.get()[id]?.runtime === chat.runtime) schedulePromptCheck(id, 0)
}

export async function resumeQueue(id) {
  const chat = BUILD_CHATS.get()[id]
  if (!chat?.runtime || chat.busy || chat.resuming || chat.editing || chat.opening || chat.lost?.length || isUpdating()) return
  const same = () => BUILD_CHATS.get()[id]?.runtime === chat.runtime && BUILD_CHATS.get()[id]?.openId === chat.openId
  patchChat(id, state => ({ ...state, resuming: true }))
  try {
    if (chat.queueHeld) {
      const reply = await chatRequest('prompt.resume_queue', { session_id: chat.runtime }, 15_000)
      if (!same() || BUILD_CHATS.get()[id].lastStop !== chat.lastStop) return
      if (!reply || requestRejected(reply)) throw new Error()
      patchChat(id, state => ({ ...state, queueHeld: false }))
    }
    const live = BUILD_CHATS.get()[id]
    if (live.stopping) return
    const rows = live.outbox?.rows
    if (rows?.some(row => row.paused)) saveQueue(id, rows.map(row => row.paused ? { ...row, paused: false } : row))
  } catch {
    if (same()) host.notify({ kind: 'error', message: 'Could not resume the queue.' })
  } finally {
    if (same()) patchChat(id, state => ({ ...state, resuming: false }))
  }
}
