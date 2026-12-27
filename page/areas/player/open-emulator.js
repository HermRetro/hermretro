// A notice can open the Emulator even after the user has left the studio page.
import { host } from '#sdk'
import { ROUTE } from '#core/ids.js'
import { remember } from '#shared/storage.js'
import { EMULATOR_GAME } from './continuity.js'

let showGame = null

export function lendEmulator(show) {
  showGame = show

  return () => {
    if (showGame === show) {
      showGame = null
    }
  }
}

/** Shows the game `id` on the Emulator page, from a chat too. */
export function openEmulator(ctx, id) {
  if (showGame) {
    showGame(id)
    return
  }

  remember(ctx, 'page', 'emulator')
  remember(ctx, EMULATOR_GAME, id)
  host.navigate(ROUTE)
}
