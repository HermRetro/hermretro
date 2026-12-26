import { createClip } from './clip.js'
import { encode, remember } from './encoder.js'
import { tell } from './notice.js'

/** What is recorded of `stream` for `game`: always its last half minute, or a clip from Record to Stop, whose start is
 *  `changed`'s argument (null once it stopped). */
export function createRecordings({ ctx, game, binding, stream, changed }) {
  let finish = async () => {}
  let clip = null
  let over = false

  // One encoder runs at a time. The next one starts before the last one ends, so nothing between them is lost.
  function encodeNext(start) {
    const last = finish
    finish = start(stream.getTracks())
    return last()
  }

  async function save(recorded, reason) {
    try {
      const { path, problem } = await recorded.finish()
      const message = reason ?? problem
      tell(ctx, message ? 'warning' : 'success', message ?? 'Video saved', path)
    } catch (error) {
      tell(ctx, 'error', reason ?? error.message)
    }
  }

  async function stop(reason) {
    if (!clip) return
    const recorded = clip
    clip = null
    changed(null)
    await encodeNext(remember)
    await save(recorded, reason)
  }

  return {
    stop,
    /** Remembers `stream` as it is now: after its tracks changed. */
    remember: () => encodeNext(remember),
    async record() {
      const created = await createClip(binding, game, { refused: () => void stop() })
      if (over) return
      void encodeNext(tracks => encode(tracks, created.add, () => void stop('The recording stopped.')))
      clip = created
      changed(Date.now())
    },
    async keepLast() {
      const kept = await encodeNext(remember)
      const created = await createClip(binding, game, { last30: true })
      created.add(kept)
      await save(created)
    },
    /** Takes the last piece at once: the tracks may end right after. */
    async end(reason) {
      const recorded = clip
      clip = null
      over = true
      await finish()
      if (recorded) await save(recorded, reason)
    }
  }
}
