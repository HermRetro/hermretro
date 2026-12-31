import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../../../aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { trackScrollPlace, placeLimit } = await import('#pages/build/transcript/reading-place.js')

test('trackScrollPlace skips DOM scans when following the bottom and scans once when scrolled up', () => {
  let rectCalls = 0
  let queryCalls = 0
  const part = {
    getBoundingClientRect() {
      rectCalls += 1
      return { top: 140, bottom: 200 }
    }
  }
  const turn = {
    dataset: { turn: 't2' },
    getBoundingClientRect() {
      rectCalls += 1
      return { top: 120, bottom: 320 }
    },
    querySelectorAll() {
      return [part]
    }
  }
  const scroller = {
    getBoundingClientRect() {
      rectCalls += 1
      return { top: 100, bottom: 600 }
    },
    querySelectorAll() {
      queryCalls += 1
      return [turn]
    }
  }

  assert.equal(trackScrollPlace('st-perf', scroller, true), null)
  assert.equal(rectCalls, 0)
  assert.equal(queryCalls, 0)

  const anchor = trackScrollPlace('st-perf', scroller, false)
  assert.deepEqual(anchor, { node: part, offset: 40 })
  assert.equal(queryCalls, 1)
  assert.equal(rectCalls, 3, 'one rect each for scroller, turn, and part')
  assert.equal(placeLimit('st-perf', [{ key: 't1' }, { key: 't2' }, { key: 't3' }], 1), 2)

  // Returning to the bottom clears the kept place without touching layout.
  rectCalls = 0
  queryCalls = 0
  assert.equal(trackScrollPlace('st-perf', scroller, true), null)
  assert.equal(rectCalls, 0)
  assert.equal(queryCalls, 0)
  assert.equal(placeLimit('st-perf', [{ key: 't1' }, { key: 't2' }, { key: 't3' }], 1), null)
})

test('useNow pauses its timer while the document is hidden and resumes on visibilitychange', async () => {
  const dom = new JSDOM('<!doctype html><main></main>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true

  let visibilityState = 'visible'
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => visibilityState })

  const intervals = new Set()
  const realSetInterval = globalThis.setInterval
  const realClearInterval = globalThis.clearInterval
  globalThis.setInterval = (fn, ms) => {
    const token = { fn, ms }
    intervals.add(token)
    return token
  }
  globalThis.clearInterval = token => {
    intervals.delete(token)
  }

  const { act } = await import('react')
  const { createRoot } = await import('react-dom/client')
  const { jsx } = await import('react/jsx-runtime')
  const { useNow } = await import('#shared/ui/time.js')

  const container = document.querySelector('main')
  const root = createRoot(container)
  const Probe = () => {
    useNow(true, 1000)
    return null
  }

  try {
    await act(async () => root.render(jsx(Probe, {})))
    assert.equal(intervals.size, 1, 'starts interval while visible')

    visibilityState = 'hidden'
    await act(async () => document.dispatchEvent(new dom.window.Event('visibilitychange')))
    assert.equal(intervals.size, 0, 'clears interval while hidden')

    visibilityState = 'visible'
    await act(async () => document.dispatchEvent(new dom.window.Event('visibilitychange')))
    assert.equal(intervals.size, 1, 'restarts interval when visible again')
  } finally {
    await act(async () => root.unmount())
    assert.equal(intervals.size, 0)
    globalThis.setInterval = realSetInterval
    globalThis.clearInterval = realClearInterval
    dom.window.close()
  }
})

test('useBuildChat and useBuildChatStates skip re-renders when another session streams', async () => {
  const dom = new JSDOM('<!doctype html><main></main>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true

  const { act } = await import('react')
  const { createRoot } = await import('react-dom/client')
  const { jsx } = await import('react/jsx-runtime')
  const { BUILD_CHATS, patchChat, useBuildChat, useBuildChatStates } = await import('#pages/build/chat/store.js')

  let renders = 0
  function Probe({ stored }) {
    renders += 1
    useBuildChat(stored)
    useBuildChatStates(stored)
    return null
  }

  const root = createRoot(document.querySelector('main'))
  try {
    BUILD_CHATS.set({
      a: { stored: 'a', busy: false, items: [], segments: {} },
      b: { stored: 'b', busy: true, items: [], reply: { text: 'hi' }, segments: {} }
    })
    await act(async () => root.render(jsx(Probe, { stored: 'a' })))
    const baseline = renders

    await act(async () => {
      patchChat('b', chat => ({ ...chat, reply: { text: 'hi there' } }))
      patchChat('b', chat => ({ ...chat, reply: { text: 'hi there!' } }))
    })
    assert.equal(renders, baseline, 'streaming another chat does not re-render the active chat')

    await act(async () => {
      patchChat('b', chat => ({ ...chat, busy: false, lastCompleteAt: 10, seenAt: 0 }))
    })
    assert.equal(renders, baseline + 1, 'a status transition (busy/unread) updates the switcher once')
  } finally {
    await act(async () => root.unmount())
    BUILD_CHATS.set({})
    dom.window.close()
  }
})

test('useBuildChat skips buffered words but renders activity, timestamps and sealed text', async context => {
  const dom = new JSDOM('<!doctype html><main></main>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  context.mock.timers.enable({ apis: ['Date'], now: 1_000 })

  const { act } = await import('react')
  const { createRoot } = await import('react-dom/client')
  const { jsx } = await import('react/jsx-runtime')
  const { BUILD_CHATS, patchChat, useBuildChat } = await import('#pages/build/chat/store.js')
  const { reduceChat } = await import('#pages/build/chat/reducer.js')
  const root = createRoot(document.querySelector('main'))
  const views = []
  function Probe({ stored }) {
    views.push(useBuildChat(stored))
    return null
  }
  const select = stored => act(async () => root.render(jsx(Probe, { stored })))
  const event = (type, seq, payload) => act(async () => patchChat('a', chat => reduceChat(chat, { type, seq, payload })))

  try {
    BUILD_CHATS.set({
      a: { stored: 'a', busy: true, activity: 'thinking', lastEventAt: Date.now(), items: [], segments: {} },
      b: { stored: 'b', busy: false, items: [] }
    })
    await select('a')
    await event('message.delta', 1, { text: 'Jump', offset: 0 })
    assert.equal(views.at(-1).activity, 'writing')
    const writing = views.length
    await event('message.delta', 2, { text: ' higher', offset: 4 })
    await event('message.delta', 3, { text: ' higher', offset: 4 })
    assert.equal(views.length, writing, 'appending and replaying buffered words both leave the view alone')
    assert.equal(BUILD_CHATS.get().a.reply.text, 'Jump higher')
    assert.equal(BUILD_CHATS.get().a.seq, 3)

    context.mock.timers.tick(600)
    await event('message.delta', 4, { text: '!', offset: 11 })
    assert.equal(views.at(-1).lastEventAt, Date.now())
    assert.deepEqual(views.at(-1).items, [])
    await event('message.delta', 5, {})
    assert.equal(views.at(-1).items[0].text, 'Jump higher!', 'a segment ending changes only the transcript')
    await event('clarify.request', 6, { request_id: 'question' })
    assert.equal(views.at(-1).waiting, true)
    assert.deepEqual(views.at(-1).items.map(item => item.text ?? item.requestId), ['Jump higher!', 'question'])

    await select('b')
    await event('message.complete', 7, { status: 'interrupted' })
    assert.equal(views.at(-1).stored, 'b')
    await select('a')
    assert.equal(views.at(-1).busy, false)
    assert.equal(views.at(-1).items.at(-1).status, 'interrupted')
  } finally {
    await act(async () => root.unmount())
    BUILD_CHATS.set({})
    dom.window.close()
  }
})

test('contributionsActive gates 5s polling to active PRs, drafts, pending work, setup, or an open modal', async () => {
  const { contributionsActive } = await import('#pages/build/header/contributions.jsx')

  assert.equal(contributionsActive({ ok: true, pulls: [{ state: 'merged' }, { state: 'closed' }] }, false), false)
  assert.equal(contributionsActive({ ok: true, pulls: [] }, false), false)
  assert.equal(contributionsActive({ ok: true, pulls: [] }, true), true)
  assert.equal(contributionsActive({ ok: true, pulls: [{ state: 'open' }] }, false), true)
  assert.equal(contributionsActive({ ok: true, pulls: [], draft: { key: '1' } }, false), true)
  assert.equal(contributionsActive({ ok: true, pulls: [], pending: 'submitting' }, false), true)
  assert.equal(contributionsActive({ ok: true, pulls: [], setup: true }, false), true)
})

test('activity ignores old prompts and only scans the current turn once', async () => {
  const { activeWork } = await import('#pages/build/chat/store.js')
  const oldest = { kind: 'clarify' }
  const tool = { state: 'running' }
  let reads = 0
  const items = [{ get kind() { throw new Error('read a previous turn') } }, { kind: 'end' },
    oldest, { kind: 'approval' }, { get kind() { reads++; return 'tools' }, tools: [tool] }]
  const work = activeWork(items)
  const first = reads
  assert.equal(work.prompt, oldest)
  assert.equal(work.tool, tool)
  assert.equal(activeWork(items), work)
  assert.equal(reads, first)
  assert.deepEqual(activeWork([...items, { kind: 'end' }]), { prompt: null, tool: null })
})
