import { atom, host } from '#sdk'

// The surface running the one live player: 'page', 'side:<game id>' or null.
export const LIVE_PLAYER = atom(null)

// A pending build can load again after the user recovered the live frame's progress.
export const SAVE_RECOVERY = atom(0)

// A frame without battery RAM returns null. Otherwise kept resolves to true, false or null (no reply).
// The caller owns failure reporting. In particular a blocked install or deletion already reports its own error.
export const savers = new Set()

// Each surface's pending claim: how to drop it while the player it takes the game from saves.
const claims = new Map()

/** `change` replaces or removes the live player's frame: it runs once that frame's battery save is kept, the game held
 *  meanwhile. A frame whose save failed or did not answer is kept, its game running on, and `failed` runs. While the
 *  save is pending it returns `drop`: the change is no longer wanted, and the frame's game runs on. */
export function afterSaves(change, failed = () => {}) {
  const saving = [...savers].map(save => save()).filter(Boolean)
  const resume = () => saving.forEach(save => save.resume())

  if (!saving.length) {
    change()
    return undefined
  }

  let wanted = true

  void Promise.all(saving.map(({ kept }) => kept)).then(kept => {
    if (wanted) {
      wanted = false

      if (kept.every(Boolean)) {
        change()
      } else {
        resume()
        // A responsive visible frame has recovery controls. A hidden or stalled one needs a notice.
        const message = kept.includes(null) ? 'The player did not confirm the save.'
          : saving.some((save, i) => !kept[i] && !save.visible()) ? 'Game progress is unsaved.' : null
        if (message) host.notify({ kind: 'error', message })
        failed(Boolean(message))
      }
    }
  })

  return () => {
    if (wanted) {
      wanted = false
      resume()
    }
  }
}

/** `surface` takes the player once the frame it replaces kept its save; `failed` runs when that save failed. */
export const claimLive = (surface, failed = () => {}) => {
  if (LIVE_PLAYER.get() !== surface && !claims.has(surface)) {
    const settled = then => () => {
      claims.delete(surface)
      then()
    }
    const drop = afterSaves(settled(() => LIVE_PLAYER.set(surface)), settled(failed))

    if (drop) {
      claims.set(surface, drop)
    }
  }
}

/** `surface` closed: its pending claim is dropped, and it lets go of the player. */
export const releaseLive = surface => {
  claims.get(surface)?.()
  claims.delete(surface)

  if (LIVE_PLAYER.get() === surface) {
    LIVE_PLAYER.set(null)
  }
}

/** `change` takes the player away from `surface`: after its save while that surface plays. */
export const leaveLive = (surface, change, failed) => (LIVE_PLAYER.get() === surface ? afterSaves(change, failed) : change())

export function saveFailed() {
  host.notify({ kind: 'warning', message: 'Could not save progress. The game stayed open.' })
}
