// The parts of the browser a Chromatic needs and Node has not: cameras, microphones, tracks, workers and the recorder.
// The worker runs the page's own source, so a picture sent here goes the whole way through it.
import { resolveObjectURL } from 'node:buffer'
import vm from 'node:vm'

import { PIXELS } from './camera-fixture.mjs'

const PLAYER = number => `Chromatic - Player 0${number} (374e:013f)`

export class Track {
  onended = null
  readyState = 'live'

  constructor(kind) {
    this.kind = kind
    this.pictures = new ReadableStream({ start: controller => { this.controller = controller } })
  }

  stop() {
    this.readyState = 'ended'
  }

  /** As when the cable is pulled. */
  end() {
    this.stop()
    this.onended?.()
  }

  /** A piece of the microphone's sound. */
  play(...samples) {
    this.controller.enqueue({ numberOfFrames: samples.length, copyTo: into => into.set(samples), close() {} })
  }

  /** One picture of the camera (camera-fixture.mjs), at `timestamp`. */
  send({ bytes, planes }, timestamp = 0) {
    const frame = {
      timestamp, closed: false, allocationSize: () => bytes.length, close: () => { frame.closed = true },
      copyTo: async into => { into.set(bytes); return planes }
    }
    this.controller.enqueue(frame)
    return frame
  }
}

class Stream {
  constructor(tracks) {
    this.tracks = [...tracks]
  }

  getTracks() {
    return [...this.tracks]
  }

  addTrack(track) {
    this.tracks.push(track)
  }

  removeTrack(track) {
    this.tracks = this.tracks.filter(other => other !== track)
  }
}

class Canvas {
  constructor(width, height) {
    Object.assign(this, { width, height })
  }

  getContext(_kind, options) {
    this.options = { ...options }
    return {
      createImageData: (width, height) => ({ data: new Uint8ClampedArray(4 * width * height) }),
      putImageData: ({ data }) => { this.pixels = new Uint32Array(data.buffer.slice(0)) },
      drawImage: ({ pixels }) => { this.pixels = pixels }
    }
  }

  convertToBlob() {
    return Promise.resolve(new Blob([this.pixels ?? new Uint32Array(PIXELS)], { type: 'image/png' }))
  }
}

/** `players` are the Chromatics plugged in, `sounds` the names their microphones have. `refuse` makes opening one fail
 *  with an error of that name; after `hold()` they open, or fail, once what it returns was called. */
export function installBrowser({ players = [1], sounds = players.map(PLAYER), mac = false } = {}) {
  const browser = {
    cameras: [], microphones: [], recorders: [], pictures: [], refuse: {},
    hold() {
      const { promise, resolve } = Promise.withResolvers()
      browser.held = promise
      return resolve
    }
  }
  const devices = () => [
    { kind: 'videoinput', deviceId: 'webcam', groupId: 'laptop', label: 'FaceTime HD Camera' },
    { kind: 'audioinput', deviceId: 'default', groupId: 'laptop', label: `Default - ${PLAYER(1)}` },
    ...players.map((number, at) => ({
      kind: 'videoinput', deviceId: `camera-${number}${players.indexOf(number) === at ? '' : '-' + at}`, groupId: '', label: PLAYER(number)
    })),
    ...sounds.map((label, at) => ({ kind: 'audioinput', deviceId: `sound-${at + 1}`, groupId: '', label }))
  ]

  async function getUserMedia(constraints) {
    const [kind, opened] = constraints.video ? ['video', browser.cameras] : ['audio', browser.microphones]
    await browser.held
    const refused = browser.refuse[kind]
    if (refused) throw Object.assign(new Error(refused.name), refused)
    const track = Object.assign(new Track(kind), { constraints: constraints[kind] })
    opened.push(track)
    return new Stream([track])
  }

  class Recorder {
    static isTypeSupported = type => type === 'video/mp4;codecs=avc1.42E01F,opus'
    state = 'inactive'
    timecode = 0

    constructor(stream, options) {
      Object.assign(this, { tracks: stream.getTracks(), options })
      browser.recorders.push(this)
    }

    start(every) {
      if (browser.refuse.recording) throw new Error('Encoder unavailable.')
      Object.assign(this, { state: 'recording', every })
    }

    give(...parts) {
      this.ondataavailable({ data: new Blob(parts), timecode: this.timecode })
      this.timecode += this.every
    }

    stop() {
      this.state = 'inactive'
      this.give(this.last ?? 'end')
      this.onstop()
    }

    fail() {
      this.onerror?.()
      this.stop()
    }
  }

  class PageWorker {
    constructor(source) {
      if (browser.refuse.worker) throw new Error('Worker unavailable.')
      const stopped = { now: false }
      const context = vm.createContext({
        OffscreenCanvas: Canvas,
        VideoFrame: class {
          constructor({ width, height, pixels, options }, { timestamp }) {
            Object.assign(this, { width, height, pixels, options, timestamp })
          }
        },
        postMessage: data => { if (!stopped.now) this.onmessage({ data }) },
        onmessage: null
      })
      const ready = resolveObjectURL(source).text().then(code => vm.runInContext(code, context))
      this.postMessage = data => void ready.then(() => { if (!stopped.now) context.onmessage({ data }) })
      this.terminate = () => { stopped.now = true }
    }
  }

  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { enumerateDevices: async () => devices(), getUserMedia } })
  Object.defineProperty(navigator, 'userAgent', { configurable: true, value: mac ? 'Macintosh' : 'Linux' })
  const names = {
    MediaStream: Stream,
    MediaRecorder: Recorder,
    Worker: PageWorker,
    MediaStreamTrackProcessor: class { constructor({ track }) { this.readable = track.pictures } },
    MediaStreamTrackGenerator: class extends Track {
      writable = new WritableStream({ write: picture => void browser.pictures.push(picture) })
      constructor({ kind }) { super(kind) }
    }
  }
  Object.assign(globalThis, names)
  // jsdom's window takes its own signals only.
  if (globalThis.window) globalThis.AbortController = Object.assign(window, names).AbortController
  return browser
}
