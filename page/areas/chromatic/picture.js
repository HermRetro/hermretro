import { base64 } from '#shared/base64.js'
import { createDecoder } from './decoder.js'
import { pictureWorker } from './worker.js'

const WAITING_PICTURES = 30
let source

/** A video track of the game's own pixels, made from whichever camera track it watches. `lit` runs at the first
 *  picture that is not black, `failed` when the pictures cannot be read. */
export function createPicture({ lit, failed }) {
  source ??= URL.createObjectURL(new Blob([`(${pictureWorker})(${createDecoder})`], { type: 'text/javascript' }))
  const worker = new Worker(source)
  let track
  const { promise: stopped, resolve: stop } = Promise.withResolvers()
  try {
    track = new window.MediaStreamTrackGenerator({ kind: 'video' })
    const { writable } = track
    worker.onmessage = ({ data }) => data === 'lit' ? lit() : failed()
    worker.onerror = failed
    worker.postMessage({ writable }, [writable])
  } catch (error) {
    worker.terminate()
    track?.stop()
    throw error
  }

  return {
    track,
    watch(camera) {
      const { readable } = new window.MediaStreamTrackProcessor({ track: camera, maxBufferSize: WAITING_PICTURES })
      worker.postMessage({ readable }, [readable])
    },
    /** The picture shown now, a PNG data URL at the Game Boy's own size. */
    async snap() {
      const { port1, port2 } = new MessageChannel()
      const taken = new Promise(resolve => { port1.onmessage = ({ data }) => resolve(data) })
      worker.postMessage({ snap: port2 }, [port2])
      const png = await Promise.race([taken, stopped])
      port1.close()
      return png ? `data:image/png;base64,${await base64(png)}` : ''
    },
    stop() {
      worker.terminate()
      track.stop()
      stop()
    }
  }
}
