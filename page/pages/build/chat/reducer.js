import { DELEGATE_TOOL } from '#core/tools.js'
import { HELPER_EVENTS, HELPER_NOTICE_KIND, helperNotice, isHelperNotice, reduceHelpers } from './helpers.js'
import { reportOf } from './report.js'
import { finishTool, isCompile, stepArgs, toolFailed, updateTool, withInfo } from './steps.js'
import { thoughtBeforeWords } from './thoughts.js'
import { unwrapCalls } from '#core/tool-results.js'

const TURN_FRAMES = new Set(['message.delta', 'message.interim', 'message.complete', 'reasoning.delta', 'reasoning.available',
  'thinking.delta', 'status.update', 'clarify.request', 'approval.request', 'error'])

const lastItem = chat => chat.items[chat.items.length - 1]

export function closeThought(chat) {
  const last = lastItem(chat)

  return last?.kind === 'thought' && last.open ? { ...chat, items: [...chat.items.slice(0, -1), { ...last, open: false }] } : chat
}

export function sealText(chat) {
  return chat.reply ? { ...chat, items: [...chat.items, { kind: 'assistant', open: false, ...chat.reply }], reply: null } : closeThought(chat)
}

function holdWords(chat, text, now) {
  return chat.reply ? { ...chat, reply: { ...chat.reply, text: chat.reply.text + text } } : { ...closeThought(chat), reply: { text, at: now } }
}

function appendThought(chat, text, now) {
  const last = lastItem(chat)

  if (last?.kind === 'thought' && last.open) {
    return { ...chat, items: [...chat.items.slice(0, -1), { ...last, text: last.text + text }] }
  }

  const sealed = sealText(chat)

  return { ...sealed, items: [...sealed.items, { kind: 'thought', open: true, text, at: now }] }
}

/** Record that something happened (for "last update" and the quiet / stuck states), at most twice a
 *  second so a stream of tokens does not re-render the page for this alone. */
function touched(chat, now = Date.now()) {
  return now - (chat.lastEventAt ?? 0) > 500 ? { ...chat, lastEventAt: now } : chat
}

function waitsOnHelpers(chat) {
  if (!chat.busy) {
    return false
  }

  for (let index = chat.items.length - 1; index >= 0; index--) {
    const item = chat.items[index]

    if ((item.kind === 'user' && !item.followup) || item.kind === 'end') {
      return false
    }

    if (item.kind === 'tools' && item.tools.some(tool => tool.name === DELEGATE_TOOL && tool.state === 'running')) {
      return true
    }
  }

  return false
}

function withActivity(chat, activity) {
  return chat.activity === activity ? chat : { ...chat, activity }
}

export function endTurn(chat, status, now = Date.now()) {
  const items = [...sealText(chat).items]
  for (let i = items.length - 1; i >= 0; i--) {
    const item = items[i]
    if (item.kind === 'end') break
    if (item.kind !== 'tools' || !item.tools.some(tool => tool.state === 'running')) continue
    const tools = item.tools.map(tool => {
      if (tool.state !== 'running') return tool
      const state = status === 'interrupted' ? 'stopped' : isCompile(tool.name) ? 'unknown' : 'done'
      return { ...tool, state }
    })
    items[i] = { ...item, tools }
  }
  items.push({ kind: 'end', status, at: now, startedAt: chat.turnStartedAt ?? null })

  return {
    ...chat,
    items,
    busy: false,
    waiting: false,
    turnText: 0,
    reply: null,
    activity: null,
    turnStartedAt: null,
    stopping: null,
    submitting: null,
    lastCompleteAt: now,
    lastEventAt: now
  }
}

/** Turns the gateway lost when it restarted mid-turn (`pending` rows fenced "unknown"). Each one
 *  pauses the conversation: messages after it wait until it is dropped (`prompt.resolve_unknown`). */
export function pendingState(pending) {
  const rows = Array.isArray(pending) ? pending : []
  const lost = rows.filter(row => row?.status === 'unknown' && typeof row.admission_id === 'string').map(row => ({ id: row.admission_id }))
  return { lost, admissions: rows.map(row => row?.input_id).filter(Boolean) }
}

// Publish the interruption and its receipts together. The queue must never see an idle chat
// between learning that a reply was accepted and that its turn needs Continue.
export function withPending(chat, pending, running, held) {
  if (typeof held === 'boolean' && Boolean(chat.queueHeld) !== held) chat = { ...chat, queueHeld: held }
  if (Array.isArray(pending) && (held || (held === false && chat.queued?.length))) {
    const queued = queuedTurns(pending, Date.now())
    if (queued.length !== (chat.queued?.length ?? 0) || queued.some((row, i) =>
      row.text !== chat.queued[i].text || row.helperNotice !== chat.queued[i].helperNotice)) chat = { ...chat, queued }
  }
  if (!Array.isArray(pending)) return chat
  const { lost, admissions } = pendingState(pending)
  const unchanged = lost.length === (chat.lost?.length ?? 0) && lost.every((row, i) => row.id === chat.lost[i].id) &&
    admissions.length === (chat.admissions?.length ?? 0) && admissions.every((id, i) => id === chat.admissions[i])
  const next = unchanged ? chat : { ...chat, lost, admissions }
  return lost.length && next.busy && running === false
    ? { ...sealText(next), stopping: null, busy: false, waiting: false, activity: null, turnStartedAt: null }
    : next
}

/** Messages Hermes holds for later (behind a running or lost turn), in their order. A queued row has no kind: one
 *  whose text is a helper's completion is marked `helperNotice` and does not show as waiting; when its turn starts, the
 *  turn's own kind says what it was. */
export function queuedTurns(pending, at) {
  return (Array.isArray(pending) ? pending : [])
    .filter(row => row?.status === 'queued' && typeof row.text === 'string' && row.text)
    .map(row => (isHelperNotice(row) ? { kind: 'user', text: row.text, at, helperNotice: true } : { kind: 'user', text: row.text, at }))
}

export const waitingMessages = chat => (chat?.queued ?? []).filter(item => !item.helperNotice)

/** Pure apart from the clock, so the tests can drive it. */
export function reduceChat(chat, event) {
  const payload = event.payload ?? {}

  // Frames are numbered per session and per gateway run (`replay_epoch`): a restarted gateway counts
  // from 1 again, so a new epoch resets the watermark instead of dropping everything as seen.
  const epoch = event.replay_epoch ?? payload.replay_epoch

  if (typeof epoch === 'string' && epoch !== chat.epoch) {
    chat = { ...chat, epoch, seq: null, segments: {}, previousTurn: null }
  }

  if (typeof event.seq === 'number') {
    if (typeof chat.seq === 'number' && event.seq <= chat.seq) {
      return chat
    }

    chat = { ...chat, seq: event.seq }
  }

  const now = Date.now()

  // A queued reply can start between a completion and its replay. A late
  // frame for the previous turn must not finish or write into the new one.
  if (payload.turn_id) {
    const toolFrame = event.type?.startsWith('tool.')
    // An explicit start on an idle session can reuse a turn ID. Ignore
    // duplicate starts only while a turn or its submit is in flight.
    if (event.type === 'message.start' && chat.busy && (payload.turn_id === chat.turn ||
        ((chat.turn || chat.submitting) && payload.turn_id === chat.previousTurn))) return chat
    if (toolFrame || TURN_FRAMES.has(event.type)) {
      if (chat.turn ? payload.turn_id !== chat.turn : payload.turn_id === chat.previousTurn) return chat
      if (toolFrame && !chat.busy && lastItem(chat)?.kind === 'end' && !chat.reply) return chat
    }
  }

  if (HELPER_EVENTS.includes(event.type)) {
    const helpers = reduceHelpers(chat.helpers, event, now)

    if (helpers === chat.helpers) {
      return chat
    }

    // While the turn waits on its helpers, their work is its progress (not "Nothing new" or "It may be stuck").
    return waitsOnHelpers(chat) ? touched({ ...chat, helpers }, now) : { ...chat, helpers }
  }

  // A missed compaction finish can also be followed by events that don't normally change activity.
  const resumed = event.type === 'message.interim' || event.type === 'reasoning.available'
  const ended = event.type === 'session.info' && payload.running === false
  if (chat.activity === 'compacting' && (resumed || ended)) chat = touched(withActivity(chat, 'thinking'), now)

  switch (event.type) {
    case 'message.start': {
      const idle = !chat.busy || lastItem(chat)?.kind === 'end'
      const [next, ...rest] = idle ? (chat.queued ?? []) : []

      // Helpers finished: the gateway's completion opens the turn (never a message of the user's, queued or not).
      if (payload.display_kind === HELPER_NOTICE_KIND) {
        const notice = helperNotice(payload)

        chat = {
          ...sealText(chat),
          items: [...sealText(chat).items, { kind: 'user', text: notice.title, at: now, notice }],
          queued: next?.helperNotice ? rest : chat.queued
        }
      } else if (next) {
        // A queued message's turn starts: it joins the conversation (one that read like a completion was the user's).
        const message = next.helperNotice ? { kind: 'user', text: next.text, at: now } : { ...next, at: now }

        chat = { ...sealText(chat), items: [...sealText(chat).items, message], queued: rest }
      }
      return {
        ...sealText(chat),
        busy: true,
        submitting: null,
        starts: (chat.starts ?? 0) + 1,
        stopping: idle || chat.turn && payload.turn_id && chat.turn !== payload.turn_id ? null : chat.stopping,
        previousTurn: chat.turn ?? chat.previousTurn,
        turn: payload.turn_id ?? null,
        turnText: 0,
        segments: {},
        activity: 'thinking',
        turnStartedAt: chat.busy && chat.turnStartedAt ? chat.turnStartedAt : now,
        lastEventAt: now
      }
    }

    case 'message.delta': {
      if (payload.text == null) {
        return sealText(chat)
      }

      let text = String(payload.text)

      // `offset` counts the segment's UTF-16 units already sent: drop what was applied before.
      if (typeof payload.offset === 'number') {
        const key = `${payload.turn_id ?? ''}:${payload.segment ?? 0}`
        const applied = chat.segments?.[key] ?? 0

        if (payload.offset + text.length <= applied) {
          return chat
        }

        text = payload.offset < applied ? text.slice(applied - payload.offset) : text
        chat = { ...chat, segments: { ...chat.segments, [key]: payload.offset + payload.text.length } }
      }

      return text ? touched(withActivity({ ...holdWords(chat, text, now), turnText: (chat.turnText ?? 0) + text.length }, 'writing'), now) : chat
    }

    case 'reasoning.delta':
    case 'thinking.delta': {
      // `thinking.delta` is a wait notice or a diagnostic, never the model's reasoning.
      const thought = event.type === 'reasoning.delta' && typeof payload.text === 'string' ? payload.text : ''

      return chat.busy ? touched(withActivity(thought ? appendThought(chat, thought, now) : chat, 'thinking'), now) : chat
    }

    case 'reasoning.available':
      return chat.busy && payload.text ? touched({ ...chat, items: thoughtBeforeWords(chat, String(payload.text), now) }, now) : chat

    case 'status.update': {
      const { kind } = payload
      if (!chat.busy) return chat
      if (kind === 'compacting' || kind === 'compressing') return touched(withActivity(chat, 'compacting'), now)
      if (chat.activity === 'compacting' && (kind === 'compacted' || kind === 'ready')) return touched(withActivity(chat, 'thinking'), now)
      return chat
    }

    case 'message.interim':
      return payload.already_streamed || !payload.text
        ? sealText(chat)
        : { ...sealText(chat), items: [...sealText(chat).items, { kind: 'assistant', open: false, text: String(payload.text), at: now }], turnText: (chat.turnText ?? 0) + 1 }

    case 'tool.generating':
      return chat.busy ? touched(withActivity(sealText(chat), 'preparing'), now) : chat

    case 'tool.start': {
      if (payload.tool_id != null && updateTool(chat, payload.tool_id, tool => tool) !== chat) {
        return chat
      }

      const sealed = sealText(chat)
      // Hermes runs deferred tools through `tool_call`: the step is the call inside it.
      const tools = unwrapCalls(payload.tool_id ?? `t${now}`, String(payload.name ?? ''), payload.args).map(call => ({
        id: call.id,
        callId: payload.tool_id,
        turn: chat.turn ?? null,
        name: call.name,
        args: stepArgs(call.args),
        report: reportOf(call.name, call.args),
        preview: payload.preview ?? payload.context ?? null,
        state: 'running',
        startedAt: now
      }))
      const last = lastItem(sealed)
      const items =
        last?.kind === 'tools'
          ? [...sealed.items.slice(0, -1), { ...last, tools: [...last.tools, ...tools] }]
          : [...sealed.items, { kind: 'tools', tools }]

      return { ...sealed, items, activity: 'tool', lastEventAt: now }
    }

    case 'tool.progress': {
      const progress = { percent: typeof payload.percent === 'number' ? payload.percent : null, message: payload.message ?? null }

      return touched(updateTool(chat, payload.tool_id, tool => ({ ...tool, progress })), now)
    }

    case 'tool.complete': {
      const calls = unwrapCalls(payload.tool_id || `t${now}`, String(payload.name ?? ''), payload.args)
      // The result is one step's own when the call is that step alone: a live step's id is the gateway's, a history
      // step keeps the gateway's as `gatewayId` (an outer batch's id is never a member's).
      const failureId = toolFailed(payload) ? Symbol() : null
      const done = tool => finishTool(tool, payload, calls, failureId, now)
      const updated = updateTool(chat, payload.tool_id, done)
      // A completion whose start was never seen (opened mid-turn) still shows up.
      const next = updated !== chat
        ? updated
        : {
            ...sealText(chat),
            items: [
              ...sealText(chat).items,
              { kind: 'tools', tools: calls.map(call => done({ id: call.id, name: call.name, args: stepArgs(call.args), report: reportOf(call.name, call.args) })) }
            ]
          }

      return { ...next, activity: chat.busy ? 'thinking' : chat.activity, lastEventAt: now }
    }

    case 'message.complete': {
      // A turn ends once: a repeat (a second listener, a replay) changes nothing.
      if (!chat.busy && lastItem(chat)?.kind === 'end' && !chat.reply) {
        return chat
      }

      let next = sealText(chat)
      const text = typeof payload.text === 'string' ? payload.text : ''

      // Nothing streamed this turn (a provider without streaming): show the final reply.
      if (text && !payload.response_reused && !(chat.turnText > 0)) {
        next = { ...next, items: [...next.items, { kind: 'assistant', open: false, text, at: now }] }
      }

      const failure = payload.error || payload.failure_reason || (['error', 'failed'].includes(payload.status) ? 'The turn failed.' : null)

      if (failure) {
        next = { ...next, items: [...next.items, { kind: 'error', text: String(failure) }] }
      }

      return endTurn(next, ['interrupted', 'cancelled', 'canceled'].includes(payload.status) ? 'interrupted' : failure ? 'error' : 'complete', now)
    }

    case 'approval.request':
    case 'clarify.request': {
      // Keyed by request id, so the open-requests poll does not add the same card again.
      const requestId = payload.request_id ?? payload.prompt_id ?? null

      if (requestId && chat.items.some(item => item.requestId === requestId)) {
        return chat
      }

      return {
        ...sealText(chat),
        waiting: true,
        lastEventAt: now,
        items: [...sealText(chat).items, { kind: event.type === 'approval.request' ? 'approval' : 'clarify', payload, requestId }]
      }
    }

    case 'approval.settled':
    case 'clarify.settled': {
      const requestId = payload.request_id ?? payload.prompt_id ?? null
      const items = chat.items.map(item =>
        requestId && item.requestId === requestId && !item.answered ? { ...item, answered: 'answered' } : item
      )

      return { ...chat, items, waiting: items.some(item => item.requestId && !item.answered) }
    }

    case 'session.info':
      return withPending(withInfo(chat, payload), payload.pending ?? payload.pending_submissions, payload.running, payload.queue_held)

    case 'error': {
      // An error frame ends the turn: nothing more comes for it.
      const next = { ...sealText(chat), items: [...sealText(chat).items, { kind: 'error', text: String(payload.message ?? 'Something went wrong.') }] }

      return chat.busy ? endTurn(next, 'error', now) : { ...next, busy: false, waiting: false }
    }

    default:
      return chat
  }
}
