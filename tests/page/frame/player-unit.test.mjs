import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

import { mountAudioControl } from '../../../engine/src/web-annotations/audio.js'
import { installPlaybackHold } from '../../../page/frame/playback.js'
import { withoutToken } from '../../../page/frame/post.js'

// --- player-frame-logs ---
await (async () => {
  test('the frame\'s token is struck out of what it forwards', () => {
    const token = 'ab'.repeat(32)
    const pathname = `/${token}/rom-${'0'.repeat(64)}/index.html`
    const stack = `Error: boot failed\n    at http://127.0.0.1:1/${token}/rom-x/js/script.js:156\n    at http://127.0.0.1:1/${token}/js/x.js:1`

    assert.equal(withoutToken(stack, pathname), stack.replaceAll(token, '…'))
    assert.ok(!withoutToken(stack, pathname).includes(token))
    assert.equal(withoutToken('nothing to strike', '/'), 'nothing to strike')
  })
})()

function audioFixture() {
  const source = readFileSync(new URL('../../../player/web/js/script.js', import.meta.url), 'utf8')
  const queued = []
  const window = new EventTarget()
  const vm = { volume: 0.5 }
  const output = {
    gain: { setValueAtTime() {} },
    destinations: new Set(),
    connect(node) { this.destinations.add(node) },
    disconnect(node) { this.destinations.delete(node) }
  }
  class AudioContext {
    currentTime = 0
    sampleRate = 48000
    state = 'suspended'
    destination = {}
    resume() { this.state = 'running' }
    suspend() { this.state = 'suspended' }
    createGain() { return output }
    createMediaStreamDestination() { return { stream: { getTracks: () => [] }, disconnect() {} } }
    createConstantSource() { return { offset: {}, connect() {}, start() {}, stop() {}, disconnect() {} } }
    createBuffer(channels, length) {
      const data = Array.from({ length: channels }, () => new Float32Array(length))
      return { getChannelData: index => data[index] }
    }
    createBufferSource() {
      return {
        connect(node) { this.target = node },
        start(at) { this.at = at; queued.push(this) },
        stop() { this.stopped = true },
        disconnect() { this.target = null }
      }
    }
  }
  const constants = source.slice(source.indexOf('const AUDIO_FRAMES'), source.indexOf('const $ = document'))
  const runtime = source.slice(source.indexOf('function makeWasmBuffer'), source.indexOf('class Video {'))
  const { Audio, Emulator, frames, event } = runInNewContext(constants + runtime +
    '\n({ Audio, Emulator, frames: AUDIO_FRAMES, event: EVENT_AUDIO_BUFFER_FULL | EVENT_UNTIL_TICKS })', { window, vm, AudioContext })
  const module = {
    HEAP8: new Int8Array(2 * frames),
    _get_audio_buffer_ptr: () => 0, _get_audio_buffer_capacity: () => 2 * frames,
    _emulator_run_until_f64: () => event, _emulator_was_ext_ram_updated: () => false
  }
  const player = new Audio(module, 1)
  const emulator = Object.assign(Object.create(Emulator.prototype), {
    audio: player, e: 1, module, rewind: { isRewinding: false }
  })
  return { player, emulator, Audio, vm, window, output, queued, samples: player.buffer, seconds: frames / Audio.ctx.sampleRate }
}

test('a late audio block starts a fresh queue without dropping samples or duplicating the next block', () => {
  const { player, Audio, vm, window, queued, samples, seconds } = audioFixture()
  player.pushBuffer()
  assert.equal(queued.length, 0)
  window.dispatchEvent(new Event('keydown'))
  player.pushBuffer()
  assert.equal(queued[0].at, 0.1)
  Audio.ctx.currentTime = 0.482
  samples[0] = 255
  player.pushBuffer()
  samples[0] = 0
  samples[1] = 255
  player.pushBuffer()
  const restarted = Audio.ctx.currentTime + 0.1
  assert.deepEqual(queued.map(item => item.at), [0.1, restarted, restarted + seconds])
  assert.equal(queued[1].buffer.getChannelData(0)[0], 0.5)
  assert.equal(queued[2].buffer.getChannelData(1)[0], 0.5)
  player.pause()
  assert.equal(Audio.ctx.state, 'suspended')
  player.resume()
  assert.equal(Audio.ctx.state, 'running')
  Audio.ctx.currentTime = 2
  vm.volume = 0
  player.pushBuffer()
  assert.equal(queued.length, 3)
  vm.volume = 0.5
  player.pushBuffer()
  assert.equal(queued[3].at, 2.1 + seconds)
  player.destroy()
})

test('Studio queues the first block after a stall through the mounted playback and recording controls', t => {
  const { emulator, player, Audio, vm, window, output, queued, samples, seconds } = audioFixture()
  const controls = mountAudioControl(player, Audio.ctx, () => vm.volume)
  t.after(() => { controls.dispose(); player.destroy() })
  window.dispatchEvent(new Event('keydown'))
  const capture = controls.capture()
  assert.ok([...output.destinations].some(node => node.stream === capture.stream))
  const push = () => emulator.runUntil(1)
  push()
  Audio.ctx.currentTime = 0.374
  samples[0] = 255
  push()
  samples[0] = 0
  samples[1] = 255
  push()
  const restart = Audio.ctx.currentTime + 0.1
  assert.deepEqual(queued.map(node => node.at), [0.1, restart, restart + seconds])
  assert.ok(queued.every(node => node.target === output))
  assert.equal(queued[1].buffer.getChannelData(0)[0], 0.5)
  assert.equal(queued[2].buffer.getChannelData(1)[0], 0.5)

  controls.setMuted(true)
  assert.ok(queued.every(node => node.stopped && !node.target))
  push()
  controls.setMuted(false)
  player.pause()
  assert.equal(Audio.ctx.state, 'running')
  Audio.ctx.currentTime = 2
  push()
  player.resume()
  emulator.rewind.isRewinding = true
  push()
  assert.equal(queued.length, 3)
  emulator.rewind.isRewinding = false
  push()
  assert.equal(queued[3].at, 2.1)
  player.pause()
  capture.release()
  assert.equal(Audio.ctx.state, 'suspended')
})

test('the standard screen presents the original RGBA pixels without a WebGL context', () => {
  const source = readFileSync(new URL('../../../player/web/js/script.js', import.meta.url), 'utf8')
  const Video = runInNewContext(source.slice(source.indexOf('class Video {'), source.indexOf('class Rewind {')) + '\nVideo', {
    sgbEnabled: false, SCREEN_WIDTH: 160, SCREEN_HEIGHT: 144, vm: { canvas: { useSgbBorder: false } },
    makeWasmBuffer: (module, ptr, size) => module.HEAP8.subarray(ptr, ptr + size)
  })
  const pixels = Uint8Array.from({ length: 160 * 144 * 4 }, (_, i) => i % 256)
  const contexts = []
  const frames = []
  const video = new Video({
    HEAP8: pixels, _get_frame_buffer_ptr: () => 0, _get_frame_buffer_size: () => pixels.length,
    _get_sgb_frame_buffer_ptr: () => 0, _get_sgb_frame_buffer_size: () => 0
  }, 0, { getContext: type => {
    contexts.push(type)
    return {
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      putImageData: (image, x, y) => frames.push([new Uint8Array(image.data), x, y])
    }
  } })
  video.uploadTexture()
  video.renderTexture()
  video.destroy()
  assert.deepEqual(contexts, ['2d'])
  assert.deepEqual(frames, [[pixels, 0, 0]])
})

// --- player-gamepad ---
await (async () => {
  const source = readFileSync(new URL('../../../player/web/js/script.js', import.meta.url), 'utf8')
  const pad = index => ({ index, connected: true, mapping: 'standard', axes: [], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) })

  function setup(pads) {
    const window = new EventTarget()
    const Gamepad = runInNewContext(source.slice(source.indexOf('class Gamepad {'), source.indexOf('class Audio {')) + '\nGamepad', {
      window, navigator: { getGamepads: () => pads }, GAMEPAD_KEYMAP_STANDARD_STR: 'standard'
    })
    const inputs = []
    const module = Object.fromEntries(['up', 'down', 'left', 'right', 'A', 'B', 'start', 'select']
      .map(key => ['_set_joyp_' + key, (_, down) => inputs.push([key, down])]))
    const controller = new Gamepad(module, 1)
    controller.init()
    return { controller, inputs }
  }

  test('controller handoff releases the old pad and reads the new pad from neutral', () => {
    const pads = [{ ...pad(0), mapping: '', buttons: [] }, pad(1), pad(2)]
    const { controller, inputs } = setup(pads)
    assert.equal(controller.gp.apiID, 1)
    controller.eventDisconnected({ gamepad: pads[0] })
    assert.equal(controller.gp.apiID, 1)
    controller.update()
    pads[1].buttons[15].pressed = true
    controller.update()
    controller.update()
    pads[1].connected = false
    controller.eventDisconnected({ gamepad: pads[1] })
    controller.update()
    assert.equal(controller.gp.apiID, 2)
    assert.deepEqual(inputs, [['right', true], ['right', false]])
    pads[2].connected = false
    pads[1].connected = true
    controller.update()
    controller.update()
    controller.shutdown()
    assert.deepEqual(inputs.slice(2), [['right', true], ['right', false]])
  })

  test('fallback axes ignore drift on startup and when returning to rest', () => {
    const gamepad = { ...pad(0), mapping: '', axes: [0.01, -0.01] }
    const { controller, inputs } = setup([gamepad])
    controller.update()
    assert.deepEqual(inputs, [])
    gamepad.axes[0] = 1
    controller.update()
    gamepad.axes[0] = 0.01
    controller.update()
    assert.deepEqual(inputs, [['right', true], ['right', false]])
    gamepad.axes[1] = -1
    controller.update()
    gamepad.axes[1] = -0.01
    controller.update()
    controller.shutdown()
    assert.deepEqual(inputs.slice(2), [['up', true], ['up', false]])
  })
})()

// --- player-playback ---
await (async () => {
  function runtime(t) {
    const window = new EventTarget()
    const document = new EventTarget()
    document.hidden = false
    globalThis.addEventListener = window.addEventListener.bind(window)
    globalThis.document = document
    t.after(() => {
      delete globalThis.addEventListener
      delete globalThis.document
    })

    const context = {
      state: 'running',
      async suspend() { this.state = 'suspended' },
      async resume() { this.state = 'running' }
    }
    const player = {
      isPaused: false,
      windowBlur() {},
      cancelAnimationFrame() { this.isPaused = true },
      audio: { started: true, pause() { if (this.started) void context.suspend() } },
      resume() { this.isPaused = false; if (this.audio.started) void context.resume() }
    }
    const Emulator = { start() { player.isPaused = false } }
    const hold = installPlaybackHold()
    const setHeld = held => hold('page', held)

    window.dispatchEvent(new CustomEvent('hermretro-player-runtime', { detail: { Emulator, currentPlayer: () => player, context } }))

    return { context, document, hold, player, start: () => Emulator.start(), setHeld }
  }

  test('the combined hold signal follows playback through the final release', t => {
    const { document, hold, player, start } = runtime(t)
    const changes = []
    document.addEventListener('hermretro-playback-change', () => changes.push([document.hermretroPlaybackHeld, player.isPaused]))
    hold('page', true)
    start()
    hold('save', true)
    hold('page', false)
    assert.deepEqual(changes, [[true, false]])
    hold('save', false)
    assert.deepEqual(changes, [[true, false], [false, false]])
  })

  test('a hold received before start freezes the new player and its audio', t => {
    const { context, player, setHeld, start } = runtime(t)

    player.audio.started = false
    setHeld(true)
    start()
    assert.equal(player.isPaused, true)
    assert.equal(context.state, 'suspended')
    setHeld(false)
    assert.equal(player.isPaused, false)
    assert.equal(context.state, 'running')
  })

  test('restarting under a nested hold resumes only the final player and refreshes the controller', t => {
    const { context, player, start, hold } = runtime(t)
    const events = []
    player.gamepad = {
      gp: { apiID: 0 },
      releaseGamepad() { events.push('release'); this.gp.apiID = undefined },
      checkAlreadyConnected() { events.push('check'); this.gp.apiID = 1 }
    }
    const resume = player.resume
    start()
    hold('page', true)
    hold('save', true)
    hold('page', false)
    assert.deepEqual(events, ['release'])
    hold('save', false)
    assert.deepEqual(events, ['release', 'check'])
    hold('page', true)
    start()
    assert.equal(context.state, 'suspended')
    assert.equal(player.isPaused, true)
    hold('page', false)
    assert.equal(player.resume, resume)
    assert.equal(context.state, 'running')
    assert.equal(player.isPaused, false)
  })

  test('loss of controller access while hidden still lets the game and audio resume', t => {
    const { context, document, player, setHeld, start } = runtime(t)
    player.gamepad = {
      gp: { apiID: 0 },
      releaseGamepad() { this.gp.apiID = undefined },
      checkAlreadyConnected() { throw new DOMException('Denied', 'SecurityError') }
    }
    start()
    setHeld(true)
    setHeld(false)
    assert.equal(document.hermretroPlaybackHeld, false)
    assert.equal(player.isPaused, false)
    assert.equal(context.state, 'running')
  })

  test('a manual pause survives a visibility hold and release', t => {
    const { context, player, setHeld, start } = runtime(t)

    start()
    player.cancelAnimationFrame()
    player.audio.pause()
    setHeld(true)
    setHeld(true)
    setHeld(false)
    assert.equal(player.isPaused, true)
    assert.equal(context.state, 'suspended')
    player.resume()
    assert.equal(player.isPaused, false)
  })

  test('a resume requested while hidden waits for both the surface and the document', t => {
    const { context, document, player, setHeld, start } = runtime(t)

    start()
    document.hidden = true
    document.dispatchEvent(new Event('visibilitychange'))
    setHeld(true)
    player.resume()
    assert.equal(player.isPaused, true)
    assert.equal(context.state, 'suspended')
    setHeld(false)
    assert.equal(player.isPaused, true)
    document.hidden = false
    document.dispatchEvent(new Event('visibilitychange'))
    assert.equal(player.isPaused, false)
    assert.equal(context.state, 'running')
  })

  test('the page letting go of the game leaves it held while its battery save holds it', t => {
    const { hold, player, setHeld, start } = runtime(t)

    start()
    setHeld(true)
    hold('battery-save', true)
    setHeld(false)
    assert.equal(player.isPaused, true)
    hold('battery-save', false)
    assert.equal(player.isPaused, false)
  })
})()
