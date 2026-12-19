import { host } from '#sdk'
import { studioConnection } from '#core/routing.js'
import { remember, stored } from '#shared/storage.js'
import { BUILD_CHATS, newId, patchChat } from './store.js'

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
  patchChat(id, chat => ({ ...chat, delivering: null, outbox: { key, connection: studioConnection(), rows } }))
}

export function saveQueue(ctx, id, rows, change = chat => chat) {
  const box = BUILD_CHATS.get()[id].outbox
  if (!remember(ctx, box.key, rows.length ? rows : null)) {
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
  if (!saveQueue(ctx, id, [...rows, item])) return false
  accepted()
  return true
}

// A normal submit already has its optimistic user bubble. A steer waits in its row for the receipt.
export const queuedReplies = chat => (chat?.outbox?.rows ?? []).filter(row => row !== chat.delivering || row.uncertain)
