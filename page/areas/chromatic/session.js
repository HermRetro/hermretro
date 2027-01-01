import { atom, useValue } from '#sdk'
import { captureSaved } from '#shared/player/capture-events.js'
import { bindingCurrent, requestAt } from '#core/binding.js'
import { createRegistration, on } from '#core/events.js'
import { activeVisit, routeRevisions } from '#core/routing.js'
import { RPC_CAPTURE_IMAGE } from '#core/rpc.js'
import { tell } from '#shared/ui/notice.js'
import { askRecording } from './clip.js'
import { onMac } from './devices.js'
import { openFeed } from './feed.js'
import { createRecordings } from './recordings.js'

const CHECK_EVERY = 10_000
const UNSEEN_FOR = 120_000
const LONGEST = 3_600_000

// The Chromatic this window shows in place of its game's emulator, or null.
const CHROMATIC = atom(null)
const register = createRegistration()
const removed = new Map()

/** A Record action left on an install notice belongs to that copy of the game. */
export function stillInstalled(id) {
  const before = removed.get(id)
  return () => before === removed.get(id)
}

/** Whether a recording runs that no view shows. */
export function useUnseenRecording() {
  const chromatic = useValue(CHROMATIC)
  return Boolean(chromatic?.since && !chromatic.views)
}

export function useChromatic(game) {
  const chromatic = useValue(CHROMATIC)
  return chromatic && chromatic.game.id === game?.id ? chromatic : null
}

export function watchChromatic(ctx) {
  const registration = register(ctx)
  const moved = () => {
    const chromatic = CHROMATIC.get()
    if (chromatic && !bindingCurrent(chromatic.binding)) chromatic.disconnect()
  }
  registration.add(activeVisit.listen(moved))
  registration.add(routeRevisions.listen(moved))
  registration.add(on('games.removed', ({ id, part }) => {
    if (part !== 'everything') return
    removed.set(id, Symbol())
    const active = CHROMATIC.get()
    if (active?.game.id === id) active.disconnect()
  }))
  registration.add(() => CHROMATIC.get()?.disconnect())
}

/** Shows `device` in place of the emulator of `game`, unless it is no longer `wanted` once its camera is open. */
export async function connect({ ctx, game, binding, device }, wanted) {
  const life = new AbortController()
  const { signal } = life
  const feed = await openFeed(device, reason => disconnect(reason))
  const show = changes => { if (!signal.aborted) CHROMATIC.set({ ...CHROMATIC.get(), ...changes }) }
  const recordings = createRecordings({
    ctx, game, binding, stream: feed.stream, changed: (since, buffering) => show({ since, buffering })
  })
  let seen = Date.now()

  function disconnect(reason) {
    if (signal.aborted) return
    life.abort()
    const { since } = CHROMATIC.get()
    CHROMATIC.set(null)
    if (reason && !since) tell(ctx, 'warning', reason)
    void recordings.end(reason)
    feed.stop()
  }

  async function listen() {
    show({ ready: false })
    await feed.listen().catch(error => { if (!signal.aborted) tell(ctx, 'warning', error.message) })
    if (signal.aborted) return
    void recordings.remember()
    show({ ready: true, silent: feed.stream.getTracks().length === 1 })
  }

  // A Mac's question about the microphone was answered by the time the window is back: a sound opened before that may
  // stay silent, and is opened anew.
  function listenAgain() {
    const back = () => {
      const { ready, since } = CHROMATIC.get()
      if (!ready || since) return
      window.removeEventListener('focus', back)
      if (feed.quiet()) void listen()
    }
    if (onMac() && !signal.aborted) window.addEventListener('focus', back, { signal })
  }

  async function record() {
    show({ ready: false })
    try {
      await recordings.record()
    } finally {
      show({ ready: true })
    }
  }

  async function check() {
    const { since, views } = CHROMATIC.get()
    if (since && Date.now() - since > LONGEST) void recordings.stop()
    if (!since && !views && Date.now() - seen > UNSEEN_FOR) return disconnect()
    const { hardware_enabled: enabled, instance, code } = await askRecording(binding, { action: 'prepare', id: game.id })
      .catch(error => ({ code: error.code }))
    if (enabled === false) disconnect('Chromatic hardware tools are off.')
    if (code === 'NO_GAME' || (enabled && instance !== game.instance)) disconnect()
  }

  async function saveFrame(kind) {
    const png = await feed.snap()
    if (signal.aborted) return
    const saved = await requestAt(binding, RPC_CAPTURE_IMAGE, { id: game.id, instance: game.instance, png, kind })
    if (saved?.path) captureSaved(game.id)
    if (!signal.aborted) return saved
  }

  async function screenshot() {
    const saved = await saveFrame('screenshot')
    if (saved) tell(ctx, 'success', 'Screenshot saved', saved.path)
  }

  const orTell = work => () => work().catch(error => tell(ctx, 'error', error.message))
  function watch() {
    show({ views: CHROMATIC.get().views + 1 })
    return () => {
      seen = Date.now()
      if (!signal.aborted) show({ views: CHROMATIC.get().views - 1 })
    }
  }

  if (!wanted()) return feed.stop()
  CHROMATIC.get()?.disconnect()
  CHROMATIC.set({
    game, binding, stream: feed.stream, since: null, views: 0, ready: false, silent: true, disconnect, watch,
    saveForChat: orTell(() => saveFrame('annotation')),
    record: orTell(record), stop: () => recordings.stop(), keepLast: orTell(recordings.keepLast), screenshot: orTell(screenshot)
  })
  const timer = setInterval(check, CHECK_EVERY)
  signal.addEventListener('abort', () => clearInterval(timer))
  void listen().then(listenAgain)
}
