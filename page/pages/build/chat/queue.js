import { host } from '#sdk'
import { studioConnection } from '#core/routing.js'
import { remember, stored } from '#shared/storage.js'
import { BUILD_CHATS, newId, nextReply, patchChat } from './store.js'

// The gateway owns messages already submitted. Only new composer replies wait here, scoped like
// drafts to one studio and conversation. The submission id survives a reload during normal delivery.
function keyFor(ctx, id) {
  return 'buildQueue:' + JSON.stringify([studioConnection(), ctx.workspace, id])
}

export function restoreQueue(ctx, id) {
  const key = keyFor(ctx, id)
  if (BUILD_CHATS.get()[id]?.outbox?.key === key) return
  const saved = stored(ctx, key)
  const rows = Array.isArray(saved) ? saved.filter(row => row && typeof row.submission === 'string' &&
    typeof row.text === 'string' && Array.isArray(row.attachments)) : []
  patchChat(id, chat => ({ ...chat, delivering: null, outbox: { key, storage: ctx.storage, connection: studioConnection(), rows } }))
}

export function saveQueue(id, rows, change = chat => chat) {
  const box = BUILD_CHATS.get()[id].outbox
  if (!remember(box, box.key, rows.length ? rows : null)) {
    host.notify({ kind: 'error', message: 'Could not save the message queue.' })
    return false
  }
  patchChat(id, chat => change({ ...chat, outbox: { ...box, rows } }))
  return true
}

export function queueReply(ctx, id, text, attachments, accepted) {
  restoreQueue(ctx, id)
  const { rows } = BUILD_CHATS.get()[id].outbox
  const item = { submission: newId(), text, attachments }
  if (!saveQueue(id, [...rows, item])) return false
  accepted()
  return true
}

// A normal submit already has its optimistic user bubble. A steer waits in its row for the receipt.
export const queuedReplies = chat => (chat?.outbox?.rows ?? []).filter(row => row !== chat.delivering || row.uncertain)

// Block the head before releasing a failed model choice. A later reply must not run on the
// previous provider either. Keep the pause in memory even if storage is unavailable.
export function pauseQueue(id) {
  const chat = BUILD_CHATS.get()[id]
  const item = nextReply(chat)
  if (!item || item.retry) return
  const rows = chat.outbox.rows.map(row => row === item ? { ...item, retry: true } : row)
  if (!saveQueue(id, rows)) patchChat(id, state => ({ ...state, outbox: { ...state.outbox, rows } }))
}

export function dismissUnconfirmed(id, item) {
  const chat = BUILD_CHATS.get()[id]
  if (!item.uncertain || chat?.delivering || !chat?.outbox?.rows.includes(item)) return
  saveQueue(id, chat.outbox.rows.filter(row => row !== item))
}

// The queue owns retry. Roll back only this optimistic send, never a reopened or newer turn.
export function failedDelivery(id, item, message) {
  const chat = BUILD_CHATS.get()[id]
  if (chat?.delivering !== item) return
  host.notify({ kind: 'error', message })
  patchChat(id, state => {
    const items = state.items.filter(entry => entry.submission !== item.submission)
    if (state.items.at(-1)?.submission !== item.submission || state.reply) return { ...state, items }
    return { ...state, items, busy: false, activity: null, turnStartedAt: null }
  })
}
