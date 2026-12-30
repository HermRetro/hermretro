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
  const chat = BUILD_CHATS.get()[id]
  const item = { submission: newId(), text, attachments, ...(chat.stopping || rows.some(row => row.paused) ? { paused: true } : {}) }
  if (!saveQueue(id, [...rows, item])) return false
  accepted()
  return true
}

// A normal submit already has its optimistic user bubble. A steer waits in its row for the receipt.
export const queuedReplies = chat => (chat?.outbox?.rows ?? []).filter(row => row !== chat.delivering || row.uncertain)

// Continue and the automatic sender both stop at the first reply requiring a manual retry.
export function automaticReplies(chat) {
  if (chat?.stopping || chat?.queueHeld || chat?.editing || chat?.submitting) return []
  const rows = (chat?.outbox?.rows ?? []).filter(row => !row.uncertain)
  const paused = rows.findIndex(row => row.retry || row.paused)
  return paused < 0 ? rows : rows.slice(0, paused)
}

// Block the head before releasing a failed model choice. A later reply must not run on the
// previous provider either. Keep the pause in memory even if storage is unavailable.
export function pauseQueue(id) {
  const chat = BUILD_CHATS.get()[id]
  const item = nextReply(chat)
  if (!item || item.retry) return
  const rows = chat.outbox.rows.map(row => row === item ? { ...item, retry: true } : row)
  if (!saveQueue(id, rows)) patchChat(id, state => ({ ...state, outbox: { ...state.outbox, rows } }))
}

// Park every unsent row before an interrupt or a failed send can make
// this conversation idle. The sender retains its own in-flight row.
export function parkReplies(id, change = chat => chat) {
  const chat = BUILD_CHATS.get()[id]
  const rows = chat.outbox?.rows.map(row => row === chat.delivering || row.uncertain || row.retry ? row : { ...row, paused: true })
  if (!rows?.length) patchChat(id, change)
  else if (!saveQueue(id, rows, change)) patchChat(id, state => change({ ...state, outbox: { ...state.outbox, rows } }))
}

// Navigating away from an open editor must not submit the old version.
export function leaveEditor(id, submission) {
  if (submission && BUILD_CHATS.get()[id]?.editing === submission) parkReplies(id, chat => ({ ...chat, editing: null }))
}

export function dismissUnconfirmed(id, item) {
  const chat = BUILD_CHATS.get()[id]
  if (!item.uncertain || chat?.delivering || !chat?.outbox?.rows.includes(item)) return
  saveQueue(id, chat.outbox.rows.filter(row => row !== item))
}

// The queue owns retry. Roll back only this optimistic send, never a reopened or newer turn.
export function failedDelivery(id, item, before, message) {
  const chat = BUILD_CHATS.get()[id]
  if (chat?.delivering !== item) return
  host.notify({ kind: 'error', message })
  // A start can precede the receipt, even before any text arrives. Keep checking the live
  // turn for requests and confirmation. A replay already replaced the optimistic history.
  if (chat.openId !== before.openId || chat.starts !== before.starts || chat.reply ||
      chat.items.at(-1)?.submission !== item.submission) return
  patchChat(id, state => ({ ...state, items: state.items.slice(0, -1), busy: false, activity: null, turnStartedAt: null }))
}

// A row with a delivery attempt already has a fixed payload. Editing or moving
// it could change the meaning of a retry, or skip a reply still in flight.
export const editable = item => Boolean(item && !item.uncertain && !item.retry)

export function changeReply(id, item, action, text) {
  const chat = BUILD_CHATS.get()[id]
  const rows = chat?.outbox?.rows.slice()
  const index = rows?.indexOf(item) ?? -1
  if (index < 0 || chat.delivering || chat.resuming || chat.stopping || !editable(item)) return false
  if (action === 'remove') rows.splice(index, 1)
  else if (action === 'edit') {
    if (!text.trim() && !item.attachments.length) return false
    rows[index] = { ...item, text: text.trim() }
  } else {
    const target = index + (action === 'up' ? -1 : 1)
    if (!editable(rows[target])) return false
    rows[index] = rows[target]
    rows[target] = item
  }
  return saveQueue(id, rows, state => ({ ...state, editing: null }))
}
