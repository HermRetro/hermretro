import { openCamera, openSound } from './devices.js'
import { createPicture } from './picture.js'

const RETRY = 5000

export const onMac = () => navigator.userAgent.includes('Macintosh')

const backOrLater = signal => new Promise(resolve => {
  setTimeout(resolve, RETRY)
  window.addEventListener('focus', () => resolve(), { once: true, signal })
})

/** Whether `track` carried more than silence before it ended: answers at its first sound. */
async function carriesSound(track) {
  for await (const piece of new window.MediaStreamTrackProcessor({ track }).readable) {
    const samples = new Float32Array(piece.numberOfFrames)
    piece.copyTo(samples, { format: 'f32-planar', planeIndex: 0 })
    piece.close()
    if (samples.some(Boolean)) return true
  }
  return false
}

/** A Chromatic's picture and sound. `lost` runs with the reason when its picture ends. */
export async function openFeed(device, lost) {
  let camera = await openCamera(device)
  let sound = null
  let heard = false
  const life = new AbortController()
  const { signal } = life
  const { promise: lit, resolve: light } = Promise.withResolvers()
  const picture = createPicture({
    lit: () => light(true),
    failed: () => lost('The picture of your Chromatic could not be read.')
  })
  const stream = new MediaStream([picture.track])

  function watch() {
    camera.onended = () => lost('Chromatic disconnected')
    picture.watch(camera)
  }

  // Until its own questions are answered, a Mac sends black pictures and silence, maybe also to what was open by then.
  async function untilLit() {
    while (!await Promise.race([lit, backOrLater(signal)]) && !signal.aborted) {
      camera.stop()
      camera = await openCamera(device)
      if (signal.aborted) return camera.stop()
      watch()
    }
  }

  watch()
  return {
    stream,
    /** Opens the sound, again when it is open. */
    async listen() {
      if (onMac()) await untilLit().catch(error => lost(error.message))
      if (sound) {
        sound.stop()
        stream.removeTrack(sound)
        sound = null
      }
      if (signal.aborted || !device.sound) return
      sound = await openSound(device)
      if (signal.aborted) return sound.stop()
      stream.addTrack(sound)
      if (onMac()) void carriesSound(sound).then(carries => { heard ||= carries })
    },
    /** Whether its sound is open and was nothing but silence so far. */
    quiet: () => Boolean(sound) && !heard,
    snap: picture.snap,
    stop() {
      life.abort()
      camera.stop()
      sound?.stop()
      picture.stop()
    }
  }
}
