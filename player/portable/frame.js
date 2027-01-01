// This document owns the canvas and the Desktop bridge. Package code runs only in the worker.
const config = JSON.parse(document.getElementById('package').textContent)
const decode = text => Uint8Array.from(atob(text), c => c.charCodeAt(0))
const canvas = document.querySelector('canvas')
const context = canvas.getContext('2d', { alpha: false })
const held = new Set()
const keys = {
  arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left',
  arrowright: 'right', d: 'right', z: 'a', j: 'a', x: 'b', k: 'b', enter: 'start', p: 'select'
}
const post = data => window.parent.postMessage(data, '*')
let worker
let deadline
let paused = false
let hidden = false
let busy = false
let ready = false
let next = 0

function state() {
  post({ cs: 'state', paused, muted: true })
}

function stop() {
  clearTimeout(deadline)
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
    if (!(data instanceof Uint8ClampedArray) || data.length !== canvas.width * canvas.height * 4) {
      fail()
      return
    }
    clearTimeout(deadline)
    busy = false
    context.putImageData(new ImageData(data, canvas.width, canvas.height), 0, 0)
    if (!ready) {
      ready = true
      state()
    }
  }
  request({ game: decode(config.game), wasm: config.wasm ? decode(config.wasm) : null })
}

function draw(now) {
  if (worker && !busy && !hidden && !paused && now >= next) {
    next = Math.max(now - 4, next) + 1000 / config.fps
    request()
  }
  requestAnimationFrame(draw)
}

function input(key, down) {
  const button = keys[key?.toLowerCase()]
  if (!button) return
  if (down) held.add(button)
  else held.delete(button)
}

window.addEventListener('message', ({ source, data }) => {
  if (source !== window.parent || data?.cs !== 'cmd') return
  switch (data.type) {
    case 'key': input(data.key, data.down); break
    case 'hold': hidden = true; held.clear(); break
    case 'release': hidden = false; break
    case 'snap': post({ cs: 'snap', id: data.id, url: canvas.toDataURL() }); break
    case 'press':
      if (data.action === 'restart') start()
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
start()
requestAnimationFrame(draw)
