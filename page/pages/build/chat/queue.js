import { atom, host } from '#sdk'
import { studioConnection } from '#core/routing.js'
import { remember, stored } from '#shared/storage.js'
import { attachmentRefs } from './attachments.js'
import { BUILD_CHATS, newId, nextReply, patchChat } from './store.js'

// The gateway owns messages already submitted. Only new composer replies wait here, scoped like
// drafts to one studio and conversation. The submission id survives a reload during normal delivery.
export function restoreQueue(ctx, id) {
  const scope = JSON.stringify([studioConnection(), ctx.workspace, id])
  const key = 'buildQueue:' + scope
  const editKey = 'buildQueueEdit:' + scope
  const chat = BUILD_CHATS.get()[id]
  if (chat?.outbox?.key === key) return
  const saved = stored(ctx, key)
  const rows = Array.isArray(saved) ? saved.filter(row => row && typeof row.submission === 'string' &&
    typeof row.text === 'string' && Array.isArray(row.attachments)) : []
  const draft = stored(ctx, editKey)
  const item = draft && rows.find(row => row.submission === draft.submission)
  const editing = editable(item) && typeof draft.text === 'string' ? editor(item, draft.text) : null
  const outbox = { key, editKey, storage: ctx.storage, connection: studioConnection(), rows }
  // A reload can recover both the first prompt's missing receipt and replies
  // written while it was in flight. Show the retry before any reply can run.
  if (chat?.failedTurn && rows.some(editable)) {
    outbox.rows = pausedRows(chat, rows)
    persistQueue(outbox, outbox.rows)
  }
  patchChat(id, state => ({ ...state, delivering: null, outbox, editing }))
}

function persistQueue(box, rows) {
  // Keep previews in memory. Saving or moving a reply should never serialize a
  // screenshot, even if several annotations point to the same frame.
  const records = rows.map(row => row.attachments.length ? { ...row, attachments: attachmentRefs(row.attachments) } : row)
  if (records.some(row => !row.attachments) || !remember(box, box.key, records.length ? records : null)) {
    host.notify({ kind: 'error', message: 'Could not save the message queue.' })
    return false
  }
  return true
}

export function saveQueue(id, rows, change = chat => chat) {
  const box = BUILD_CHATS.get()[id].outbox
  if (!persistQueue(box, rows)) return false
  patchChat(id, chat => change({ ...chat, outbox: { ...box, rows } }))
  return true
}

export function queueReply(ctx, id, text, attachments, accepted) {
  restoreQueue(ctx, id)
  const chat = BUILD_CHATS.get()[id]
  const { rows } = chat.outbox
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
  if (chat.editing) return parkReplies(id)
  const rows = chat.outbox.rows.map(row => row === item ? { ...item, retry: true } : row)
  if (!saveQueue(id, rows)) patchChat(id, state => ({ ...state, outbox: { ...state.outbox, rows } }))
}

// Park every unsent row before an interrupt or a failed send can make
// this conversation idle. The sender retains its own in-flight row.
function pausedRows(chat, rows) {
  return rows?.map(row => row === chat.delivering || row.uncertain || row.retry || row.paused ? row : { ...row, paused: true })
}

export function parkReplies(id, change = chat => chat) {
  const chat = BUILD_CHATS.get()[id]
  const rows = pausedRows(chat, chat.outbox?.rows)
  if (!rows?.length) patchChat(id, change)
  else if (!saveQueue(id, rows, change)) patchChat(id, state => change({ ...state, outbox: { ...state.outbox, rows } }))
}

// Keep the editor separate from the immutable payload until Save. A reconnect
// can finish the turn while the user types, even when this chat is off screen.
const editor = (item, text) => ({ submission: item.submission, text: atom(text) })

export function beginEdit(id, item) {
  const chat = BUILD_CHATS.get()[id]
  if (!chat?.outbox?.rows.includes(item) || !editable(item) || chat.editing || chat.delivering || chat.stopping || chat.resuming) return
  const editing = editor(item, item.text)
  if (!remember(chat.outbox, chat.outbox.editKey, { submission: item.submission, text: item.text })) {
    host.notify({ kind: 'error', message: 'Could not save the queued edit.' })
    return
  }
  patchChat(id, state => ({ ...state, editing }))
}

export function updateEdit(id, editing, text) {
  const chat = BUILD_CHATS.get()[id]
  if (chat?.editing !== editing) return
  editing.text.set(text)
  const saved = remember(chat.outbox, chat.outbox.editKey, { submission: editing.submission, text })
  if (!saved && !editing.unsaved) host.notify({ kind: 'error', message: 'Could not save the queued edit.' })
  editing.unsaved = !saved
}

export function dismissReply(id, item) {
  const chat = BUILD_CHATS.get()[id]
  if ((!item.uncertain && !item.retry) || chat?.delivering || chat?.resuming || chat?.stopping || chat?.editing ||
      !chat?.outbox?.rows.includes(item)) return
  const rest = chat.outbox.rows.filter(row => row !== item)
  // Dismissing a failed submit does not authorize a different message to run.
  saveQueue(id, item.retry ? pausedRows(chat, rest) : rest)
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

export function changeReply(id, item, action) {
  const chat = BUILD_CHATS.get()[id]
  const rows = chat?.outbox?.rows.slice()
  const index = rows?.indexOf(item) ?? -1
  if (index < 0 || chat.delivering || chat.resuming || chat.stopping || !editable(item)) return false
  if (action === 'edit' || action === 'cancel') {
    if (chat.editing?.submission !== item.submission) return false
    if (action === 'edit') {
      const text = chat.editing.text.get().trim()
      if (!text && !item.attachments.length) return false
      rows[index] = { ...item, text }
    }
    // If the active turn ended during editing, Save or Cancel must not
    // unexpectedly start another turn. Leave that choice to Resume queue.
    const pause = !chat.busy && !chat.lost?.length
    if ((pause || action === 'edit') && !saveQueue(id, pause ? pausedRows(chat, rows) : rows)) return false
    if (!remember(chat.outbox, chat.outbox.editKey, null)) {
      host.notify({ kind: 'error', message: 'Could not close the queued edit.' })
      return false
    }
    patchChat(id, state => ({ ...state, editing: null }))
    return true
  }
  if (chat.editing) return false
  if (action === 'remove') rows.splice(index, 1)
  else {
    const target = index + (action === 'up' ? -1 : 1)
    if (!editable(rows[target])) return false
    rows[index] = rows[target]
    rows[target] = item
  }
  return saveQueue(id, rows)
}
