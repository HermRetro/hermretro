import { host, useEffect } from '#sdk'
import { studioConnection, studioTarget } from '#core/routing.js'
import { isUpdating, UPDATE_LOCK } from '#areas/update/index.js'
import { restoreDelivery } from './delivery.js'
import { sendBuildChat } from './actions.js'
import { messageWithAttachments } from './attachments.js'
import { automaticReplies, queueReply, restoreQueue, saveQueue } from './queue.js'
import { BUILD_CHATS, chatRequest, newId, nextReply, patchChat } from './store.js'

const NOT_TAKEN = ['session_idle', 'stale_generation', 'execution_not_ready', 'unsupported_control']
const UNCONFIRMED = 'Delivery unconfirmed. Check the conversation before retrying.'

export function useReplyQueue(ctx, id, runtime) {
  useEffect(() => {
    if (id && runtime) {
      restoreDelivery(ctx, id)
      restoreQueue(ctx, id)
    }
  }, [id, runtime, ctx.workspace])

  return (text, shown, attachments, options) => {
    options = { ...options, ctx }
    const chat = BUILD_CHATS.get()[id]
    if (isUpdating()) return false
    if (options?.now && chat?.runtime && chat.busy && !chat.lost?.length) {
      return options.mustLand ? feedbackNow(id, text, shown, attachments, options) : replyNow(ctx, id, text, attachments, options)
    }
    if (options.onAccepted && chat?.runtime && (chat.queueHeld || nextReply(chat) || (chat.busy && !chat.lost?.length))) {
      return queueReply(ctx, id, text, attachments, options.onAccepted)
    }
    if (!id) return false
    if (options?.first) return allowed(options.first).then(ok => ok && sendBuildChat(id, text, shown, attachments, options))
    return sendBuildChat(id, text, shown, attachments, options)
  }
}

async function allowed(first) {
  try {
    await first?.()
    return true
  } catch (error) {
    host.notify({ kind: 'error', message: error.message })
    return false
  }
}

// The reply is kept as one being delivered before `first` takes the open card back: nothing else sends it meanwhile,
// and neither is lost when the other is refused. One Hermes cannot take during this turn stays queued for the next.
async function replyNow(ctx, id, text, attachments, { first, onAccepted }) {
  restoreQueue(ctx, id)
  const chat = BUILD_CHATS.get()[id]
  if (!ready(chat)) {
    host.notify({ kind: 'warning', message: 'Could not send now.' })
    return false
  }
  const item = { submission: newId(), text, attachments, uncertain: true }
  if (!saveQueue(id, [...chat.outbox.rows, item], state => ({ ...state, delivering: item }))) return false
  const withdrawn = await allowed(first)
  const current = BUILD_CHATS.get()[id]
  if (current?.delivering !== item) return false
  if (!withdrawn) {
    finishDelivery(id, item, current.items)
    return false
  }
  onAccepted?.()
  await steerQueued(id, item)
  return true
}

// The player keeps its feedback and frames until Hermes has them, so nothing here is queued.
async function feedbackNow(id, text, shown, attachments, options) {
  if (!(await allowed(options.first))) return false
  const chat = BUILD_CHATS.get()[id]
  const item = { submission: newId(), text, attachments }
  const outcome = await steer(chat, item)
  if (outcome === 'missed') return sendBuildChat(id, text, shown, attachments, options)
  if (outcome === 'sent') patchChat(id, current => ({ ...current, items: steered(chat, item, current) }))
  else host.notify({ kind: 'warning', message: UNCONFIRMED })
  return outcome === 'sent'
}

async function steer(chat, { text, attachments }) {
  try {
    const reply = await chatRequest('session.steer', { session_id: chat.runtime, text: messageWithAttachments(text, attachments) })
    if (reply?.status === 'queued') return 'sent'
    return reply?.delivered === false ? 'missed' : 'unconfirmed'
  } catch (error) {
    return NOT_TAKEN.includes(error?.data?.reason) ? 'missed' : 'unconfirmed'
  }
}

// The turn can finish while the acknowledgement is on the wire.
function steered(chat, item, current) {
  if (current.openId !== chat.openId) return current.items
  const end = current.items.findIndex((entry, index) => index >= chat.items.length && entry.kind === 'end')
  const items = [...current.items]
  items.splice(end < 0 ? items.length : end, 0, { ...item, kind: 'user', followup: true, at: Date.now() })
  return items
}

function ready(chat) {
  return chat?.runtime && studioTarget() && !chat.opening && !chat.lost?.length && !chat.resuming && !chat.stopping && !chat.queueHeld && !chat.editing && !chat.delivering &&
    chat.outbox?.connection === studioConnection() && !isUpdating()
}

export function canSendNow(chat, item) {
  if (!chat?.outbox?.rows.includes(item) || chat.lost?.length || chat.stopping || chat.queueHeld || item.paused) return false
  if (chat.busy) return !item.retry
  if (chat.heldPick || chat.queued?.length) return false
  return item.uncertain || (item.retry && nextReply(chat) === item)
}

export async function sendQueued(id, item) {
  const chat = BUILD_CHATS.get()[id]
  if (!ready(chat) || !canSendNow(chat, item)) return
  if (!chat.busy) return deliver(id, item)

  // Steering has no idempotency key. A reload or lost acknowledgement must never turn an
  // unconfirmed steer into a second, automatic prompt.
  const marked = { ...item, uncertain: true }
  const rows = chat.outbox.rows.map(row => row === item ? marked : row)
  if (!saveQueue(id, rows, state => ({ ...state, delivering: marked }))) return
  await steerQueued(id, marked)
}

async function steerQueued(id, marked) {
  const chat = BUILD_CHATS.get()[id]
  const item = { ...marked, uncertain: false }
  const outcome = await steer(chat, item)
  const current = BUILD_CHATS.get()[id]
  if (current?.delivering !== marked) return
  if (outcome === 'sent') return finishDelivery(id, marked, steered(chat, item, current))
  if (outcome === 'missed') {
    const queued = current.lastStop !== chat.lastStop ? { ...item, paused: true } : item
    saveQueue(id, current.outbox.rows.map(row => row === marked ? queued : row))
    host.notify({ kind: 'warning', message: 'Could not send now. Message still queued.' })
  } else {
    host.notify({ kind: 'warning', message: UNCONFIRMED })
  }
  patchChat(id, state => ({ ...state, delivering: null }))
}

// Once the receiver owns a reply, remove it from memory even if storage stopped accepting
// writes. On disk an unconfirmed steer requires a retry and a submit keeps its original ID.
function finishDelivery(id, item, items) {
  const { outbox } = BUILD_CHATS.get()[id]
  const rows = outbox.rows.filter(row => row !== item)
  const finish = state => ({ ...state, items, delivering: state.delivering === item ? null : state.delivering })
  if (!saveQueue(id, rows, finish)) {
    patchChat(id, state => finish({ ...state, outbox: { ...outbox, rows } }))
  }
}

async function deliver(id, item) {
  // Save the retry state before sending. If the acknowledgement is lost, only the same
  // submission may be retried, never a fresh steer or the following reply.
  const chat = BUILD_CHATS.get()[id]
  if (chat.heldPick || chat.queued?.length) return
  const sending = { ...item, retry: true, uncertain: false }
  const rows = chat.outbox.rows.map(row => row === item ? sending : row)
  if (!saveQueue(id, rows, state => ({ ...state, delivering: sending }))) return
  const accepted = await sendBuildChat(id, item.text, item.text, item.attachments, { mustLand: true, queuedReply: sending })
  const current = BUILD_CHATS.get()[id]
  if (current?.delivering !== sending) return
  if (accepted) finishDelivery(id, sending, current.items)
  else patchChat(id, state => ({ ...state, delivering: null }))
}

// Keep draining off-page as long as the studio is attached. Re-check after any model change,
// a missed completion recovered by the open-request check, or an update that released its lock.
export function watchQueue() {
  const drain = () => {
    for (const id of Object.keys(BUILD_CHATS.get())) {
      const chat = BUILD_CHATS.get()[id]
      if (!chat.outbox?.rows.length || chat.outbox.connection !== studioConnection()) continue
      const head = nextReply(chat)
      // Reconcile even during a restart, before Continue counts the remaining replies.
      if (head?.retry && (chat.admissions?.includes(head.submission) || chat.historyReceipts?.has(head.submission))) {
        finishDelivery(id, head, chat.items)
        continue
      }
      if (!ready(chat) || chat.busy || chat.queued?.length || chat.heldPick) continue
      const [item] = automaticReplies(chat)
      if (item) void deliver(id, item)
    }
  }
  const chats = BUILD_CHATS.listen(drain)
  const updates = UPDATE_LOCK.listen(drain)
  return () => { chats(); updates() }
}
