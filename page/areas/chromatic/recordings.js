import { captureSaved } from '#shared/player/capture-events.js'
import { tell } from '#shared/ui/notice.js'
import { createClip } from './clip.js'
import { encode, remember } from './encoder.js'

/** What is recorded of `stream` for `game`. `changed` gets the start of an active recording and whether the
 *  last half minute is available. */
export function createRecordings({ ctx, game, binding, stream, changed }) {
  let finish = null
  let clip = null
  let over = false
  let history = []

  // Start the next encoder before ending the last. Even if it cannot start, finish what was recorded.
  function buffer(keep = false) {
    const last = finish
    try {
      const next = remember(stream.getTracks(), () => {
        if (over || finish !== next) return
        finish = null
        history = []
        changed(null, false)
      }, history)
      finish = next
    } catch {
      finish = null
    }
    changed(null, Boolean(finish))
    return last?.(keep)
  }

  async function save(recorded, reason) {
    try {
      const { path, problem } = await recorded.finish()
      if (path) captureSaved(game.id)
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
    await buffer()
    await save(recorded, reason)
  }

  return {
    stop,
    /** Remembers `stream` as it is now: after its tracks changed. */
    remember: () => buffer(),
    async record() {
      const stopThis = reason => { if (clip === created) void stop(reason) }
      const created = await createClip(binding, game, { refused: stopThis })
      const last = finish
      try {
        if (over) return
        finish = encode(stream.getTracks(), created.add, () => stopThis('The recording stopped.'))
        clip = created
      } finally {
        if (clip !== created) void created.finish().catch(() => {})
      }
      history = []
      void last?.(false)
      changed(Date.now(), false)
    },
    async keepLast() {
      const kept = await buffer(true)
      if (!kept) return
      const created = await createClip(binding, game, { last30: true })
      created.add(kept)
      await save(created)
    },
    /** Takes the last piece at once: the tracks may end right after. */
    async end(reason) {
      const recorded = clip
      clip = null
      over = true
      await finish?.(false)
      if (recorded) await save(recorded, reason)
    }
  }
}
