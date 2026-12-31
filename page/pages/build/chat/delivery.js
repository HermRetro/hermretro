import { studioConnection } from '#core/routing.js'
import { remember, stored } from '#shared/storage.js'
import { attachmentRefs } from './attachments.js'
import { BUILD_CHATS, patchChat } from './store.js'

const keyFor = (ctx, id) => 'buildDelivery:' + JSON.stringify([studioConnection(), ctx.workspace, id])

// Persist before releasing the composer. An older acknowledgement must never clear
// the next message, even across a route change or reopening the plugin.
export function keepDelivery(ctx, id, resend) {
  if (!ctx?.storage) return
  const key = keyFor(ctx, id)
  const attachments = attachmentRefs(resend.attachments)
  if (!attachments || !remember(ctx, key, { ...resend, attachments })) return
  return () => {
    if (stored(ctx, key)?.submission === resend.submission) remember(ctx, key, null)
  }
}

export function restoreDelivery(ctx, id) {
  const chat = BUILD_CHATS.get()[id]
  if (!chat?.runtime || chat.submitting || chat.failedTurn) return
  const key = keyFor(ctx, id)
  const saved = stored(ctx, key)
  if (!saved) return
  const { submission, text, shown } = saved
  const attachments = attachmentRefs(saved.attachments)
  if (!submission || typeof submission !== 'string' || typeof text !== 'string' || typeof shown !== 'string' || !attachments) return
  if (chat.admissions?.includes(submission) || chat.historyReceipts?.has(submission)) {
    remember(ctx, key, null)
    return
  }
  if (chat.busy || chat.lost?.length) return

  const at = Date.now()
  const failedTurn = [
    { kind: 'user', text: shown, attachments, submission, at },
    { kind: 'error', text: 'Delivery unconfirmed.', resend: { submission, text, shown, attachments } },
    { kind: 'end', status: 'error', at }
  ]
  patchChat(id, state => ({ ...state, failedTurn, items: [...state.items, ...failedTurn] }))
}

// A transport failure can arrive after admission. A rejected first prompt instead
// leaves the user in New Game with their original draft.
export const uncertainDelivery = error => /timeout|timed out|connection|disconnected|network|lost (?:acknowledgement|receipt)|socket|offline|transport|no response|unconfirmed|gateway (closed|unavailable)|fetch failed/i.test(error)
