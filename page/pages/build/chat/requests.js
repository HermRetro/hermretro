import { applyBuildPick } from './model-pick.js'
import { endTurn, sealText, withPending } from './reducer.js'
import { BUILD_CHATS, chatRequest, hasUnansweredPrompt, patchChat } from './store.js'

// Questions and approvals can reach the app without an event the page hears. While a turn
// runs (a plugin's approval gate asks before `tool.start`), the page reads the
// session's open requests and shows them as cards; answers go back through `clarify.lock` /
// `request.answer` / `approval.respond`.
// Live replacement keeps the same timers. A new registration after final disposal gets
// a different map, so replies from the previous lifetime cannot affect the new one.
let promptChecks = null
let refreshHistory = null

export function startPromptChecks(reopen) {
  refreshHistory = reopen
  promptChecks ??= new Map()
}

export function stopPromptChecks() {
  for (const check of promptChecks.values()) cancelCheck(check)
  promptChecks = null
  refreshHistory = null
}

function cancelCheck(check) {
  clearTimeout(check.timer)
  check.expire?.()
}

// The reducer can mark a visible card answered. A card still on the wire needs the same protection.
export function notePromptSettlement(stored, id) {
  const check = promptChecks?.get(stored)
  if (!check?.expire || !id) return
  check.settled ??= new Set()
  check.settled.add(id)
  check.againAt = 0
}

function sameTurn(chat, check) {
  return chat?.busy && chat.runtime === check.runtime && chat.openId === check.openId &&
    chat.starts === check.starts && chat.turnStartedAt === check.turnStartedAt
}

function toolRunning(chat) {
  return Boolean(chat?.busy && chat.items.some(item => item.kind === 'tools' && item.tools.some(tool => tool.state === 'running')))
}

const requestIds = chat => new Set(chat.items.filter(item => item.requestId).map(item => item.requestId))

function promptArrived(before, current) {
  if (current.items === before.items || !hasUnansweredPrompt(current.items)) return false
  // Answering one card clears waiting even if another card still needs an answer.
  const unanswered = current.items.filter(item => item.requestId && !item.answered)
  if (!unanswered.length) return false
  const known = requestIds(before)
  return unanswered.some(item => !known.has(item.requestId))
}

function mergeOpenRequests(chat, open, settled) {
  if (!open.length && !hasUnansweredPrompt(chat.items)) return chat
  const ids = new Set(open.map(request => request.id))
  const known = requestIds(chat)
  const added = open
    .filter(request => !known.has(request.id) && !settled?.has(request.id))
    .map(request => ({ kind: request.method === 'approval' ? 'approval' : 'clarify', requestId: request.id, payload: request.params ?? {} }))
  const sealed = added.length ? sealText(chat) : chat
  // A card whose request is gone was answered somewhere else (the full chat) or timed out.
  const items = sealed.items.map(item =>
    item.requestId && !item.answered && !ids.has(item.requestId) ? { ...item, answered: 'answered elsewhere' } : item
  )

  return added.length || items.some((item, index) => item !== chat.items[index])
    ? { ...sealed, items: [...items, ...added], waiting: added.length > 0 || items.some(item => item.requestId && !item.answered) }
    : chat
}

function applySnapshot(chat, snapshot, settled) {
  // After a few misses the status line says it is reconnecting.
  if (!snapshot) return { ...chat, unreachable: (chat.unreachable ?? 0) + 1 }

  const open = (Array.isArray(snapshot.open_requests) ? snapshot.open_requests : []).filter(
    request => request && typeof request.id === 'string' && (request.method === 'clarify' || request.method === 'approval')
  )
  const pending = snapshot.pending ?? snapshot.info?.pending_submissions
  const next = withPending(chat, pending, snapshot.running, snapshot.queue_held ?? snapshot.info?.queue_held)
  const merged = mergeOpenRequests(next.unreachable ? { ...next, unreachable: 0 } : next, open, settled)

  // The gateway says the turn is over (its end was missed, e.g. across a reconnect): stop waiting.
  return snapshot.running === false && !open.length && merged.busy ? endTurn(merged, merged.stopping ? 'interrupted' : 'complete') : merged
}

async function checkOpenRequests(stored, check) {
  const checks = promptChecks
  if (checks?.get(stored) !== check) return
  const chat = BUILD_CHATS.get()[stored]

  if (!sameTurn(chat, check)) {
    checks.delete(stored)
    return
  }

  // Keep the slot through the read. Retire it locally even if the transport never settles.
  // After a miss, give a slow connection the full Desktop RPC budget on retry.
  const timeout = chat.unreachable ? 30_000 : 20_000
  const { promise: expired, resolve } = Promise.withResolvers()
  check.expire = resolve
  check.timer = setTimeout(resolve, timeout)
  const read = chatRequest('session.resume', { session_id: stored, omit_messages: true }, timeout)
  const snapshot = await Promise.race([read.catch(() => null), expired])
  if (promptChecks !== checks || checks.get(stored) !== check) return
  clearTimeout(check.timer)
  checks.delete(stored)

  const current = BUILD_CHATS.get()[stored]
  if (!sameTurn(current, check)) return
  // A request event can beat an older empty snapshot. Confirm before closing its card.
  if (snapshot && promptArrived(chat, current)) {
    schedulePromptCheck(stored, 0)
    return
  }

  // A read started before Stop or submit may describe the preceding turn.
  if (current.stopping !== chat.stopping || current.submitting !== chat.submitting || (current.submitting && snapshot?.running === false)) {
    schedulePromptCheck(stored, current.stopping !== chat.stopping ? 0 : 1_200)
    return
  }
  // A turn that ended offline may have finished a build or reported an
  // error. Read its actual transcript before releasing any pending replies.
  if (current.unreachable && snapshot?.running === false && !current.stopping &&
      !snapshot.open_requests?.length && refreshHistory) {
    await refreshHistory(stored)
    const attached = BUILD_CHATS.get()[stored]
    if (promptChecks === checks && attached?.runtime && !attached.busy && attached.heldPick) void applyBuildPick(stored)
    return
  }
  patchChat(stored, state => applySnapshot(state, snapshot, check.settled))
  if (promptChecks !== checks) return
  const next = BUILD_CHATS.get()[stored]
  if (!next?.busy && next?.heldPick) {
    void applyBuildPick(stored)
  } else if (sameTurn(next, check)) {
    const delay = next.stopping ? 1_200 : next.unreachable ? Math.min(30_000, 4_000 * 2 ** Math.min(3, next.unreachable - 1))
      : toolRunning(next) ? 2_500 : 4_000
    schedulePromptCheck(stored, check.againAt == null ? delay : Math.min(delay, Math.max(0, check.againAt - Date.now())))
  }
}

export function schedulePromptCheck(stored, delay = 1_200) {
  const chat = BUILD_CHATS.get()[stored]
  if (!promptChecks || !chat?.runtime || !chat.busy) return
  const previous = promptChecks.get(stored)
  if (previous && sameTurn(chat, previous)) {
    // Events during a read share the first event's deadline, even in a continuous stream.
    if (previous.expire) previous.againAt ??= Date.now() + delay
    if (previous.expire || delay !== 0) return
  }
  if (previous) cancelCheck(previous)
  const { runtime, openId, starts, turnStartedAt } = chat
  const check = { runtime, openId, starts, turnStartedAt }
  check.timer = setTimeout(() => void checkOpenRequests(stored, check), delay)
  promptChecks.set(stored, check)
}

export const APPROVAL_LABELS = { once: 'Allow once', session: 'Allow for this chat', always: 'Always allow', deny: 'Deny' }
