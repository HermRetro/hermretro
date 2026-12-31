import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerAliases } from '../aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { watchState } = await import('#frame/engine.js')

function frame(html) {
  const dom = new JSDOM(`<body>${html}</body>`)
  const posted = []

  globalThis.document = dom.window.document
  globalThis.MutationObserver = dom.window.MutationObserver
  globalThis.parent = { postMessage: message => posted.push(message) }

  return { dom, posted, tick: () => new Promise(resolve => setTimeout(resolve, 0)) }
}

test('the report waits until the handheld picture is decoded', async () => {
  const { dom, posted, tick } = frame('<section class="codex-game-view"><img class="cgv-shell"></section>')
  const decoded = Promise.withResolvers()

  dom.window.document.querySelector('img').decode = () => decoded.promise
  watchState()
  await tick()
  assert.deepEqual(posted, [])

  decoded.resolve()
  await tick()
  assert.deepEqual(posted.map(message => [message.cs, message.ready]), [['state', true]])
})

test('the bare screen, which hides the handheld, reports without its picture', async () => {
  const { dom, posted, tick } = frame('<section class="codex-game-view"><img class="cgv-shell"></section>')

  dom.window.document.documentElement.dataset.hrView = 'screen'
  dom.window.document.querySelector('img').decode = () => new Promise(() => {})
  watchState()
  await tick()
  assert.equal(posted.length, 1)
})

test('a picture that cannot be decoded, or a player without one, still reports', async () => {
  const broken = frame('<section class="codex-game-view"><img class="cgv-shell"></section>')

  broken.dom.window.document.querySelector('img').decode = () => Promise.reject(new Error('no picture'))
  watchState()
  await broken.tick()
  assert.equal(broken.posted.length, 1)

  const bare = frame('<section class="codex-game-view"></section>')

  watchState()
  await bare.tick()
  assert.equal(bare.posted.length, 1)
})

test('the frame reads bindings after the player loads its project settings', async () => {
  const { dom, posted, tick } = frame('')
  let bindings
  let controls
  watchState(value => { bindings = value })
  dom.window.dispatchEvent(new dom.window.CustomEvent('hermretro-player-runtime', { detail: { controls: () => controls } }))
  controls = { a: ['u'], b: ['p'], select: ['Shift'] }
  document.body.innerHTML = '<section class="codex-game-view"></section>'
  await tick()
  assert.deepEqual(posted[0].controls, controls)
  assert.deepEqual(bindings.buttons.A, ['U'])
  assert.deepEqual(bindings.buttons.B, [])
  assert.deepEqual(bindings.buttons.Select, ['P'])
})

test('key highlights report pressed keys and skip empty blur posts', async () => {
  const { dom, posted } = frame('')
  const { listenForCommands } = await import('#frame/commands.js')
  const { FROM_FRAME } = await import('#shared/player/protocol.js')
  const listeners = new Map()
  const prevAdd = globalThis.addEventListener
  const prevKeyboardEvent = globalThis.KeyboardEvent
  globalThis.addEventListener = (type, fn) => {
    if (!listeners.has(type)) listeners.set(type, [])
    listeners.get(type).push(fn)
  }
  globalThis.KeyboardEvent = dom.window.KeyboardEvent
  const dispatch = (type, event) => {
    for (const fn of listeners.get(type) ?? []) fn(event)
  }

  try {
    listenForCommands(null, null, () => {})
    posted.length = 0

    dispatch('keydown', { type: 'keydown', key: 'Escape', defaultPrevented: true })
    dispatch('keydown', { type: 'keydown', key: 'Escape', repeat: true })
    assert.deepEqual(posted, [], 'a held key or dismissed player menu cannot close the preview')
    dispatch('keydown', { type: 'keydown', key: 'Escape' })
    assert.deepEqual(posted, [{ cs: FROM_FRAME.ESCAPE }])
    dispatch('blur', {})
    assert.deepEqual(posted.filter(m => m.cs === FROM_FRAME.KEYS), [], 'empty blur posts no keys message')

    dispatch('keydown', { type: 'keydown', key: 'z', repeat: false })
    dispatch('keyup', { type: 'keyup', key: 'z', repeat: false })
    assert.deepEqual(
      posted.filter(m => m.cs === FROM_FRAME.KEYS).map(m => m.keys),
      [['Z'], []]
    )

    dispatch('keydown', { type: 'keydown', key: 'z', repeat: false })
    dispatch('blur', {})
    assert.deepEqual(
      posted.filter(m => m.cs === FROM_FRAME.KEYS).map(m => m.keys),
      [['Z'], [], ['Z'], []]
    )
  } finally {
    globalThis.addEventListener = prevAdd
    globalThis.KeyboardEvent = prevKeyboardEvent
    dom.window.close()
  }
})

test('a worker attachment exposes Saved states only while connected', async () => {
  const { dom, posted, tick } = frame('<section class="codex-game-view"></section>')
  const root = dom.window.document.querySelector('section')
  watchState()
  await tick()
  root.dataset.history = 'true'
  await tick()
  delete root.dataset.history
  await tick()
  assert.deepEqual(posted.map(message => Boolean(message.history)), [false, true, false])
})

test('only a completed capture upload signals the gallery', async t => {
  const { dom, posted } = frame('')
  const { installFetch } = await import('#frame/sandbox.js')
  const previous = globalThis.window
  globalThis.window = dom.window
  t.after(() => {
    globalThis.window = previous
    dom.window.close()
  })
  let ok = false
  dom.window.fetch = async () => ({ ok })
  installFetch()
  await dom.window.fetch('./codex-captures', { method: 'POST' })
  ok = true
  await dom.window.fetch('./codex-captures')
  await dom.window.fetch('./codex-save', { method: 'POST' })
  await dom.window.fetch('./codex-captures', { method: 'POST' })
  assert.deepEqual(posted.filter(event => event.cs === 'captured'), [{ cs: 'captured' }])
})
