import { onMac, openCamera, openSound } from './devices.js'
import { createPicture } from './picture.js'

const RETRY = 5000
const FIRST_AUDIO = 500

const backOrLater = signal => new Promise(resolve => {
  const timer = setTimeout(done, RETRY)
  function done() {
    clearTimeout(timer)
    window.removeEventListener('focus', done)
    signal.removeEventListener('abort', done)
    resolve()
  }
  window.addEventListener('focus', done)
  signal.addEventListener('abort', done)
})

/** The first samples can be silent. Keep listening until we know the Mac has let sound through. */
async function carriesSound(track, started) {
  let first = true
  for await (const piece of new window.MediaStreamTrackProcessor({ track }).readable) {
    if (first) {
      first = false
      started()
    }
    const samples = new Float32Array(piece.numberOfFrames)
    try {
      piece.copyTo(samples, { format: 'f32-planar', planeIndex: 0 })
    } finally {
      piece.close()
    }
    if (samples.some(Boolean)) return true
  }
  return false
}

/** A Chromatic's picture and sound. `lost` runs with the reason when its picture ends. */
export async function openFeed(device, lost) {
  let camera = await openCamera(device)
  let sound = null
  let heard = false
  let stopped = false
  const waiting = new AbortController()
  let picture, stream

  function watch() {
    camera.onended = () => lost('Chromatic disconnected')
    picture.watch(camera)
  }

  // Until its own questions are answered, a Mac sends black pictures and silence, maybe also to what was open by then.
  async function untilLit() {
    while (!waiting.signal.aborted) {
      await backOrLater(waiting.signal)
      if (waiting.signal.aborted) return
      camera.stop()
      camera = await openCamera(device)
      if (stopped) return camera.stop()
      watch()
    }
  }

  function stop() {
    stopped = true
    waiting.abort()
    camera.stop()
    sound?.stop()
    picture?.stop()
  }

  try {
    picture = createPicture({
      lit: () => waiting.abort(),
      failed: () => lost('The picture of your Chromatic could not be read.')
    })
    stream = new MediaStream([picture.track])
    watch()
  } catch (error) {
    stop()
    throw error
  }
  return {
    stream,
    stop,
    /** Opens the sound, again when it is open. */
    async listen() {
      if (onMac()) await untilLit().catch(error => lost(error.message))
      if (sound) {
        sound.stop()
        stream.removeTrack(sound)
        sound = null
      }
      if (stopped || !device.sound) return
      sound = await openSound(device)
      if (stopped) return sound.stop()
      stream.addTrack(sound)
      if (onMac()) {
        // MediaRecorder gives each track its own zero. Starting before the first Mac audio packet
        // puts sound about 50 ms early in the first replay. A microphone that sends nothing must not block it.
        const { promise, resolve } = Promise.withResolvers()
        const timer = setTimeout(resolve, FIRST_AUDIO)
        void carriesSound(sound, resolve).catch(() => false).then(carries => {
          heard ||= carries
          resolve()
        })
        await promise
        clearTimeout(timer)
      }
    },
    /** Whether its sound is open and was nothing but silence so far. */
    quiet: () => Boolean(sound) && !heard,
    snap: picture.snap
  }
}
