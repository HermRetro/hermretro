// This document owns the canvas and the Desktop bridge. Package code runs only in the worker.
const config = JSON.parse(document.getElementById('package').textContent)
const decode = text => Uint8Array.from(atob(text), c => c.charCodeAt(0))
const canvas = document.querySelector('canvas')
const context = canvas.getContext('2d', { alpha: false })
const held = new Set()
const defaults = {
  arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left',
  arrowright: 'right', d: 'right', z: 'a', j: 'a', x: 'b', k: 'b', enter: 'start', p: 'select'
}
const controls = Object.keys(config.controls).length ? config.controls : null
const keys = new Map(controls
  ? Object.entries(controls).flatMap(([button, aliases]) => aliases.map(key => [key, button]))
  : Object.entries(defaults))
const post = data => window.parent.postMessage(data, '*')
let worker
let deadline
let paused = false
let hidden = false
let busy = false
let ready = false
let next = 0
let audio
let soundAt = 0
let save = null
let loading = false

function samples(block) {
  if (!audio || paused || hidden || audio.state !== 'running') return
  if (soundAt > audio.currentTime + 0.2 || !block.length) return
  const buffer = audio.createBuffer(1, block.length, 24000)
  buffer.copyToChannel(block, 0)
  const source = audio.createBufferSource()
  source.buffer = buffer
  source.connect(audio.destination)
  soundAt = Math.max(audio.currentTime, soundAt)
  source.start(soundAt)
  soundAt += buffer.duration
}

function present({ pixels, audio: block, save: bytes }) {
  if (!(pixels instanceof Uint8ClampedArray) || pixels.length !== canvas.width * canvas.height * 4) return false
  if (block !== undefined) {
    if (!config.audio || !(block instanceof Float32Array) || block.length > Math.ceil(24000 / config.fps)) return false
    if (!block.every(n => Number.isFinite(n) && Math.abs(n) <= 1)) return false
    samples(block)
  }
  if (bytes !== undefined) {
    if (!config.saveBytes || !(bytes instanceof Uint8Array) || bytes.length !== config.saveBytes) return false
    if (!save || bytes.some((value, i) => value !== save[i])) {
      save = bytes
      post({ cs: 'portable-save', slot: config.slot, bytes })
    }
  }
  context.putImageData(new ImageData(pixels, canvas.width, canvas.height), 0, 0)
  return true
}

function state() {
  post({ cs: 'state', paused, muted: !audio, audio: config.audio, portable: true, controls })
}

function stop() {
  clearTimeout(deadline)
  if (audio) {
    void audio.close()
    audio = null
    soundAt = 0
  }
  worker?.terminate()
  worker = null
}

function fail() {
  stop()
  document.querySelector('output').hidden = false
  paused = true
  state()
}

function request(init = {}) {
  busy = true
  deadline = setTimeout(fail, 5000)
  worker.postMessage({ ...init, buttons: [...held] })
}

function start() {
  stop()
  held.clear()
  ready = false
  paused = false
  document.querySelector('output').hidden = true
  const source = btoa(atob(config.module) + '\n' + atob(config.runner))
  const current = new Worker('data:text/javascript;base64,' + source, { type: 'module' })
  worker = current
  current.onerror = () => { if (current === worker) fail() }
  current.onmessage = ({ data }) => {
    if (current !== worker || !busy) return
    if (!data || !present(data)) {
      fail()
      return
    }
    clearTimeout(deadline)
    busy = false
    if (!ready) {
      ready = true
      state()
    }
  }
  request({ game: decode(config.game), save, wasm: config.wasm ? decode(config.wasm) : null })
}

function draw(now) {
  if (worker && !busy && !hidden && !paused && now >= next) {
    next = Math.max(now - 4, next) + 1000 / config.fps
    request()
  }
  requestAnimationFrame(draw)
}

function input(key, down) {
  const button = keys.get(key?.toLowerCase())
  if (!button) return
  if (down) held.add(button)
  else held.delete(button)
}

window.addEventListener('message', ({ source, data }) => {
  if (source !== window.parent || data?.cs !== 'cmd') return
  switch (data.type) {
    case 'portable-load':
      if (!loading || data.slot !== config.slot) return
      loading = false
      clearTimeout(deadline)
      if (data.bytes instanceof Uint8Array && data.bytes.length === config.saveBytes) save = data.bytes
      start()
      break
    case 'key': input(data.key, data.down); break
    case 'hold': hidden = true; held.clear(); break
    case 'release': hidden = false; break
    case 'snap': post({ cs: 'snap', id: data.id, url: canvas.toDataURL() }); break
    case 'press':
      if (loading) return
      if (data.action === 'restart') start()
      if (data.action === 'step' && worker && paused && !busy && !hidden) request()
      if (data.action === 'sound' && config.audio && worker) {
        if (audio) {
          void audio.close()
          audio = null
          soundAt = 0
        } else {
          audio = new AudioContext()
          void audio.resume()
        }
        state()
      }
      if (data.action === 'play' && worker) {
        paused = !paused
        state()
      }
      break
  }
})
window.addEventListener('keydown', event => input(event.key, true))
window.addEventListener('keyup', event => input(event.key, false))
window.addEventListener('blur', () => { held.clear(); post({ cs: 'focus', value: false }) })
window.addEventListener('focus', () => post({ cs: 'focus', value: true }))
window.addEventListener('pagehide', stop)
post({ cs: 'listening', saves: false })
if (config.saveBytes) {
  loading = true
  deadline = setTimeout(() => {
    loading = false
    start()
  }, 1000)
  post({ cs: 'portable-load', slot: config.slot, length: config.saveBytes })
} else start()
requestAnimationFrame(draw)
