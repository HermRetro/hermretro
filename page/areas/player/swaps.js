// An install can replace the game folder without changing the player URL or a single ROM byte.
// Keep its live frame held until the job settles, and don't open another one mid-swap.
import { atom, useLayoutEffect, useValue } from '#sdk'
import { savers } from '#shared/player/live.js'

const installs = atom(new Map())
let live = null

export function useInstallation(id) {
  return useValue(installs).get(id) ?? {}
}

export function usePlayingRequest(request, playing) {
  useLayoutEffect(() => {
    if (!playing) return
    live = request
    return () => {
      if (live === request) live = null
    }
  }, [request, playing])
}

function update(id, state) {
  installs.set(new Map(installs.get()).set(id, state))
}

// Registration precedes the first render. A new Desktop has no live frame to flush.
export function restoreSwap(id, requestId) {
  if (installs.get().get(id)?.pending) return false
  update(id, { pending: requestId, held: null, saving: [] })
  return true
}

export async function holdForSwap(id, requestId) {
  const previous = installs.get().get(id)
  if (previous?.pending) return 'This game is already changing.'

  const held = live?.id === id ? live : null
  const saving = held ? [...savers].map(save => save()).filter(Boolean) : []
  update(id, { revision: previous?.revision, pending: requestId, held, saving })
  const kept = await Promise.all(saving.map(save => save.kept))
  if (!kept.every(Boolean)) {
    finishSwap(id, requestId, false)
    return 'Could not save the game. Try again.'
  }
}

export function finishSwap(id, requestId, changed) {
  const install = installs.get().get(id)
  if (install?.pending !== requestId) return
  if (!changed && install.held === live) {
    for (const save of install.saving) save.resume()
  }
  update(id, { revision: changed ? requestId : install.revision })
}
