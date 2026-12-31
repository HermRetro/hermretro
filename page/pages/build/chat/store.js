import { atom, host, randomUuid, useMemo, useRef, useSyncExternalStore } from '#sdk'
import { describeRequestError } from '#core/backend.js'
import { ambientConnection, requestRoute, routeProfile, StudioProfileMissing, studioTarget } from '#core/routing.js'
import { HELPER_EVENTS } from './helpers.js'

// The game the Build page is showing (its pane plays presentations), or null.
export const BUILD_VIEWING = atom(null)

export const buildShowing = () => BUILD_VIEWING.get()
// Stored session id → { seq, text } to add to that Build conversation's composer (not sent).
export const BUILD_INJECT = atom({})

export function injectBuildDraft(stored, text) {
  const all = BUILD_INJECT.get()

  BUILD_INJECT.set({ ...all, [stored]: { seq: (all[stored]?.seq ?? 0) + 1, text } })
}

// Stored session id (a game's `session.storedId`) → the conversation as the Build page renders it: `items` (the
// transcript), `reply` (the words being written, kept out of `items` until they are whole), `busy` (true while a turn runs), `turnStartedAt`, `lastCompleteAt` (when the last turn ended),
// `seenAt`, `runtime`/`seq`/`epoch` (the live session), `activity`, `segments` (see `patchChat` and chat/reducer.js),
// `opening` (being attached) and `unsettled` (attached and idle, its history not drawn until its answers are in).
export const BUILD_CHATS = atom({})

export const nextReply = chat => chat?.outbox?.rows.find(row => !row.uncertain)
export const buildChatIdle = chat => Boolean(chat?.runtime && !chat.busy && !chat.submitting && !chat.stopping && !chat.queueHeld && !chat.opening && !chat.queued?.length && !nextReply(chat) && !chat.delivering && !chat.lost?.length)
// Games opening their first or replacement thread. Keep the guard when leaving the Build page.
export const BUILD_STARTING = atom(new Set())
// Runtime session id (what events carry) → stored session id.
export const buildRuntime = new Map()

export const isBuildSession = runtime => buildRuntime.has(runtime)
// Profile routes retained for Build sessions: a pooled socket that closes between calls takes
// the sessions it opened with it.
const buildRetained = new Map()

export const BUILD_EVENTS = [
  'message.start', 'message.delta', 'message.interim', 'message.complete', 'reasoning.delta', 'reasoning.available', 'thinking.delta',
  'status.update', 'tool.generating', 'tool.start', 'tool.progress', 'tool.complete',
  'approval.request', 'clarify.request', 'approval.settled', 'clarify.settled', 'error', 'session.replay_gap', 'session.info',
  ...HELPER_EVENTS
]

// The helper whose own chat is open beside the Build chat, or null: { stored, key, id, origin } of a helper from
// transcript/helpers/helper-groups.js (`findHelper` finds its one row again after the transcript is read again or
// Hermes trims older history; `key` mounts it).
export const BUILD_HELPER_PANEL = atom(null)

export const openHelperPanel = (stored, { key, id, origin }) => BUILD_HELPER_PANEL.set({ stored, key, id, origin })
export const closeHelperPanel = () => BUILD_HELPER_PANEL.set(null)

export const newId = () => (typeof randomUuid === 'function' ? randomUuid() : globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`)

export async function retainChatRoute() {
  const route = studioTarget()?.route

  if (!route || typeof host.retainProfile !== 'function') {
    return
  }

  const key = JSON.stringify([route.connectionId ?? ambientConnection(), routeProfile(route) ?? 'default'])
  const retained = buildRetained.get(key)
  if (retained) {
    await retained
    return
  }

  // Reserve the route before yielding. Concurrent opens share one acquisition and one release.
  const pending = Promise.resolve().then(() => host.retainProfile(route, { spawnPriority: 'foreground' }))
    .catch(error => {
      if (buildRetained.get(key) === pending) buildRetained.delete(key)
      console.warn('[hermretro] could not keep the studio profile connection open:', describeRequestError(error).message)
    })
  buildRetained.set(key, pending)
  await pending
}

export function detachedChat(chat) {
  return { ...chat, activity: null, applyingPick: null, submitting: null, editing: null, stopping: null, resuming: false, outbox: null, delivering: null, openId: null, runtime: null, seq: null, epoch: null, segments: {}, opening: false, unsettled: false, waiting: false, failure: null }
}

export function releaseBuildChats() {
  // A handle can arrive after disposal. Release exactly the acquisition owned by this registration.
  for (const pending of buildRetained.values()) {
    void pending.then(release => release?.()).catch(() => {}) // already released
  }
  buildRetained.clear()

  // Preserve the transcript, but let the next selection attach on its own studio connection.
  buildRuntime.clear()
  const chats = BUILD_CHATS.get()
  const attached = Object.entries(chats).filter(([, chat]) => chat.runtime || chat.opening)
  if (attached.length) {
    const next = { ...chats }
    for (const [stored, chat] of attached) next[stored] = detachedChat(chat)
    BUILD_CHATS.set(next)
  }
}

export const requestRejected = reply => reply?.ok === false || ['rejected', 'failed', 'error'].includes(reply?.status)

export async function chatRequest(method, params = {}, timeoutMs) {
  const target = studioTarget()

  if (!target) {
    throw new StudioProfileMissing()
  }

  return requestRoute(target.route, method, params, timeoutMs, { spawnPriority: 'foreground' })
}

/** Each one Build holds is never opened again until its selection falls back to New game. */
export function forgetDeletedChats(stored = []) {
  const gone = new Set(stored)

  for (const [runtime, owner] of buildRuntime) {
    if (gone.has(owner)) {
      buildRuntime.delete(runtime)
    }
  }

  for (const id of gone) {
    if (BUILD_CHATS.get()[id]) {
      patchChat(id, chat => ({ ...detachedChat(chat), busy: false, missing: true, deleted: true }))
    }
  }
}

export function patchChat(stored, change) {
  const all = BUILD_CHATS.get()
  const current = all[stored] ?? { stored, items: [], busy: false, segments: {} }
  const next = change(current)

  if (next !== current) {
    BUILD_CHATS.set({ ...all, [stored]: next })
  }
}

const noopUnsubscribe = () => () => {}
const subscribeChats = listener => (BUILD_CHATS.listen ?? noopUnsubscribe)(listener)
// Status, composer and switcher read the same immutable rows. A request from
// a completed turn must never take over the next turn's message box.
const activityCache = new WeakMap()
const idle = { prompt: null, tool: null }

export function activeWork(items) {
  if (!items?.length) return idle
  const known = activityCache.get(items)
  if (known) return known

  let prompt = null
  let tool = null
  for (let index = items.length - 1; index >= 0; index--) {
    const item = items[index]
    if (item.kind === 'end') break
    if ((item.kind === 'clarify' || item.kind === 'approval') && !item.answered) prompt = item
    if (!tool && item.kind === 'tools') tool = item.tools.findLast(step => step.state === 'running') ?? null
  }
  const work = prompt || tool ? { prompt, tool } : idle
  activityCache.set(items, work)
  return work
}

export const hasUnansweredPrompt = items => Boolean(activeWork(items).prompt)

// Only the reducer and queue need the unfinished reply and its replay bookkeeping.
// Words reach the page through items. Keep activity, lastEventAt and every other field live.
function chatView(chat, previous) {
  if (!chat) return null
  const { reply, turnText, seq, segments, ...view } = chat
  if (!previous) return view
  const keys = Object.keys(view)
  return keys.length === Object.keys(previous).length && keys.every(key => Object.hasOwn(previous, key) && Object.is(view[key], previous[key]))
    ? previous
    : view
}

/** Subscribe only to changes the page can show in the selected conversation. */
export function useBuildChat(stored) {
  const snapshot = useMemo(() => {
    let current = null
    let view = null
    return () => {
      const chat = stored ? (BUILD_CHATS.get()[stored] ?? null) : null
      if (chat !== current) {
        current = chat
        view = chatView(chat, view)
      }
      return view
    }
  }, [stored])
  return useSyncExternalStore(subscribeChats, snapshot)
}

/** Subscribe only to per-chat busy/waiting/unread switcher flags, keeping the same object while unchanged. */
export function useBuildChatStates(activeStored) {
  const cache = useRef({ chats: null, active: undefined, value: {} })
  return useSyncExternalStore(subscribeChats, () => {
    const chats = BUILD_CHATS.get()
    if (cache.current.chats === chats && cache.current.active === activeStored) {
      return cache.current.value
    }
    const previous = cache.current
    const keys = Object.keys(chats)
    let kept = previous.value
    for (const key of keys) {
      const chat = chats[key]
      if (previous.chats?.[key] === chat && previous.active === activeStored) continue
      const busy = Boolean(chat?.busy)
      const waiting = hasUnansweredPrompt(chat?.items)
      const unread = key !== activeStored && (chat?.lastCompleteAt ?? 0) > (chat?.seenAt ?? 0)
      const prior = previous.value[key]
      if (prior && prior.busy === busy && prior.waiting === waiting && prior.unread === unread) continue
      if (kept === previous.value) kept = { ...kept }
      kept[key] = { busy, waiting, unread }
    }
    if (Object.keys(kept).length !== keys.length) kept = Object.fromEntries(keys.map(key => [key, kept[key]]))
    cache.current = { chats, active: activeStored, value: kept }
    return kept
  })
}
