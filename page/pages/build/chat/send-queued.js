import { host, useEffect } from '#sdk'
import { studioConnection, studioTarget } from '#core/routing.js'
import { isUpdating, UPDATE_LOCK } from '#areas/update/index.js'
import { sendBuildChat } from './actions.js'
import { messageWithAttachments } from './attachments.js'
import { queueReply, restoreQueue, saveQueue } from './queue.js'
import { BUILD_CHATS, chatRequest, patchChat } from './store.js'

export function useReplyQueue(ctx, id, runtime) {
  useEffect(() => {
    if (id && runtime) restoreQueue(ctx, id)
  }, [id, runtime, ctx.workspace])

  return (text, shown, attachments, options) => {
    const chat = BUILD_CHATS.get()[id]
    if (isUpdating()) return false
    if (options?.onAccepted && chat?.runtime && !chat.lost?.length && (chat.busy || chat.outbox?.rows.length)) {
      return queueReply(ctx, id, text, attachments, options.onAccepted)
    }
    return id ? sendBuildChat(id, text, shown, attachments, options) : false
  }
}

function ready(chat) {
  return chat?.runtime && studioTarget() && !chat.opening && !chat.lost?.length && !chat.resuming && !chat.delivering &&
    chat.outbox?.connection === studioConnection() && !isUpdating()
}

export function canSendNow(chat, item) {
  return chat?.outbox?.rows.includes(item) && !chat.lost?.length && (chat.busy || item.uncertain)
}

export async function sendQueued(ctx, id, item) {
  const chat = BUILD_CHATS.get()[id]
  if (!ready(chat) || !canSendNow(chat, item)) return
  if (!chat.busy) return deliver(ctx, id, item)

  // Steering has no idempotency key. A reload or lost acknowledgement must never turn an
  // unconfirmed steer into a second, automatic prompt.
  const marked = { ...item, uncertain: true }
  const rows = chat.outbox.rows.map(row => row === item ? marked : row)
  const position = chat.items.length
  if (!saveQueue(ctx, id, rows, state => ({ ...state, delivering: marked }))) return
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
    const user = { ...item, kind: 'user', followup: true, at: Date.now() }
    // The turn can finish while the acknowledgement is on the wire.
    const end = current.items.findIndex((entry, index) => index >= position && entry.kind === 'end')
    const items = [...current.items]
    items.splice(end < 0 ? items.length : end, 0, user)
    finishDelivery(ctx, id, marked, items)
    return
  } else if (reply?.delivered === false) {
    saveQueue(ctx, id, waiting.map(row => row === marked ? { ...item, uncertain: false } : row))
    host.notify({ kind: 'warning', message: 'Could not send now. Message still queued.' })
  } else {
    host.notify({ kind: 'warning', message: 'Delivery unconfirmed. Check the conversation before retrying.' })
  }
  patchChat(id, state => ({ ...state, delivering: null }))
}

// Once the receiver owns a reply, remove it from memory even if storage stopped accepting
// writes. On disk an unconfirmed steer requires a retry and a submit keeps its original ID.
function finishDelivery(ctx, id, item, items) {
  const { outbox } = BUILD_CHATS.get()[id]
  const rows = outbox.rows.filter(row => row !== item)
  const finish = state => ({ ...state, items, delivering: null })
  if (!saveQueue(ctx, id, rows, finish)) {
    patchChat(id, state => finish({ ...state, outbox: { ...outbox, rows } }))
  }
}

async function deliver(ctx, id, item) {
  patchChat(id, chat => ({ ...chat, delivering: item }))
  const accepted = await sendBuildChat(id, item.text, item.text, item.attachments, { submission: item.submission })
  const chat = BUILD_CHATS.get()[id]
  if (chat?.delivering !== item) return
  // The ordinary send path owns a failed submission too, including its Try again action.
  if (accepted) finishDelivery(ctx, id, item, chat.items)
  else patchChat(id, state => ({ ...state, delivering: null }))
}

// Keep draining off-page as long as the studio is attached. Re-check after any model change,
// a missed completion recovered by the open-request check, or an update that released its lock.
export function watchQueue(ctx) {
  const drain = () => {
    for (const id of Object.keys(BUILD_CHATS.get())) {
      const chat = BUILD_CHATS.get()[id]
      const item = chat.outbox?.rows.find(row => !row.uncertain)
      if (!item || chat.busy || chat.queued?.length || chat.heldPick || !ready(chat)) continue
      void deliver(ctx, id, item)
    }
  }
  const chats = BUILD_CHATS.listen(drain)
  const updates = UPDATE_LOCK.listen(drain)
  return () => { chats(); updates() }
}
