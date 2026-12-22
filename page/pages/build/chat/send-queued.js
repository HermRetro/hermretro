import { host, useEffect } from '#sdk'
import { studioConnection, studioTarget } from '#core/routing.js'
import { isUpdating, UPDATE_LOCK } from '#areas/update/index.js'
import { sendBuildChat } from './actions.js'
import { messageWithAttachments } from './attachments.js'
import { automaticReplies, queueReply, restoreQueue, saveQueue } from './queue.js'
import { BUILD_CHATS, chatRequest, nextReply, patchChat } from './store.js'

export function useReplyQueue(ctx, id, runtime) {
  useEffect(() => {
    if (id && runtime) restoreQueue(ctx, id)
  }, [id, runtime, ctx.workspace])

  return (text, shown, attachments, options) => {
    const chat = BUILD_CHATS.get()[id]
    if (isUpdating()) return false
    if (options?.now && chat?.runtime && chat.busy && !chat.lost?.length) {
      return sendNow(ctx, id, text, attachments, options.onAccepted)
    }
    if (options?.onAccepted && chat?.runtime && (nextReply(chat) || (chat.busy && !chat.lost?.length))) {
      return queueReply(ctx, id, text, attachments, options.onAccepted)
    }
    return id ? sendBuildChat(id, text, shown, attachments, options) : false
  }
}

// A reply Hermes cannot take during this turn stays queued for the next one.
async function sendNow(ctx, id, text, attachments, accepted) {
  if (!queueReply(ctx, id, text, attachments, accepted)) return false
  await sendQueued(id, BUILD_CHATS.get()[id].outbox.rows.at(-1))
  return true
}

function ready(chat) {
  return chat?.runtime && studioTarget() && !chat.opening && !chat.lost?.length && !chat.resuming && !chat.delivering &&
    chat.outbox?.connection === studioConnection() && !isUpdating()
}

export function canSendNow(chat, item) {
  if (!chat?.outbox?.rows.includes(item) || chat.lost?.length) return false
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
  const position = chat.items.length
  if (!saveQueue(id, rows, state => ({ ...state, delivering: marked }))) return
  let reply
  try {
    reply = await chatRequest('session.steer', {
      session_id: chat.runtime, text: messageWithAttachments(item.text, item.attachments)
    })
  } catch (error) {
    if (['session_idle', 'stale_generation', 'execution_not_ready', 'unsupported_control'].includes(error?.data?.reason)) {
      reply = { delivered: false }
    }
  }

  const current = BUILD_CHATS.get()[id]
  if (current?.delivering !== marked) return
  const waiting = current.outbox.rows
  if (reply?.status === 'queued') {
    if (current.openId !== chat.openId) return finishDelivery(id, marked, current.items)
    const user = { ...item, kind: 'user', followup: true, at: Date.now() }
    // The turn can finish while the acknowledgement is on the wire.
    const end = current.items.findIndex((entry, index) => index >= position && entry.kind === 'end')
    const items = [...current.items]
    items.splice(end < 0 ? items.length : end, 0, user)
    finishDelivery(id, marked, items)
    return
  } else if (reply?.delivered === false) {
    saveQueue(id, waiting.map(row => row === marked ? { ...item, uncertain: false } : row))
    host.notify({ kind: 'warning', message: 'Could not send now. Message still queued.' })
  } else {
    host.notify({ kind: 'warning', message: 'Delivery unconfirmed. Check the conversation before retrying.' })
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
      if (head?.retry && chat.admissions?.includes(head.submission)) {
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
