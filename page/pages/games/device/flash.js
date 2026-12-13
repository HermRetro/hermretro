// hermretro's own confirm dialog, asked every time, with no chat and no agent turn. The ROM is never sent from here:
// the backend reads it from the game's own records.
import { atom, host, useEffect, useValue } from '#sdk'
import { activeVisit, routeRevisions } from '#app/routing.js'
import { bindingCurrent } from '#app/setup/first-run/route.js'
import { askDevice } from './ask.js'
import { followFlash } from './use-device-ops.js'

// { surface, game, step, session?, devices?, diagnostics?, facts? }; step: finding, none, choose, reading,
// confirm, sending.
const FLASH = atom(null)

export function useFlash() {
  const state = useValue(FLASH)
  const visit = useValue(activeVisit)
  const revision = useValue(routeRevisions)
  useEffect(() => {
    if (state && state === FLASH.get() && !bindingCurrent(state.target)) closeFlash()
  }, [state, visit, revision])
  return state && bindingCurrent(state.target) ? state : null
}

// Why an Install entry is disabled, by the `flash.code` the games RPC gives (backend/library/flash_rules.py).
const REASONS = {
  NOT_BUILT: 'Build it first',
  CHANGED: 'Changed since its build',
  ROM_CHANGED: 'ROM changed',
  NO_PROVENANCE: 'No checksum from its author',
  NOT_A_ROM: 'Not a cartridge ROM'
}

export function installBlocked(game, { busy }) {
  if (busy) {
    return 'Busy'
  }

  // The device request checks this card's build before looking for a Chromatic.
  if (game.state === 'unchecked') {
    return null
  }

  if (game.flash?.ok === false) {
    return REASONS[game.flash.code] ?? 'Not ready'
  }

  return game.flash || game.rom ? null : 'Build it first'
}

const current = state => FLASH.get() === state && bindingCurrent(state.target)

function show(state, changes) {
  const next = { ...state, ...changes }

  FLASH.set(next)
  return next
}

export async function startFlash(game, surface, target) {
  if (!bindingCurrent(target)) return
  const state = show({ surface, game, target }, { step: 'finding' })
  const found = await askDevice('devices', { game: game.id }, target, 120_000)

  if (!current(state)) {
    if (found.session) {
      void askDevice('cancel', { session: found.session }, target)
    }

    return
  }

  const devices = Array.isArray(found.devices) ? found.devices : []

  if (found.ok !== true || !devices.length) {
    if (found.ok === true || found.code === 'NO_DEVICE') {
      show(state, { step: 'none', diagnostics: found.diagnostics ?? [] })
    } else {
      FLASH.set(null)
      host.notify({ kind: 'error', message: found.error || 'Install on Chromatic could not start.' })
    }

    return
  }

  const chosen = show(state, { step: 'choose', session: found.session, devices, diagnostics: found.diagnostics ?? [] })

  if (devices.length === 1) {
    await chooseDevice(chosen, devices[0].choice)
  }
}

export async function chooseDevice(state, choice) {
  if (!current(state)) return
  const reading = show(state, { step: 'reading' })
  const facts = await askDevice('confirm', { session: state.session, choice }, state.target)

  if (!current(reading)) {
    return
  }

  if (facts.ok !== true) {
    closeFlash()
    host.notify({ kind: 'error', message: facts.error || 'The game could not be read.' })
    return
  }

  show(reading, { step: 'confirm', facts })
}

export async function confirmFlash(state) {
  if (!current(state)) return
  const sending = show(state, { step: 'sending' })
  const answer = await askDevice('flash', { session: state.session, confirm: state.facts.confirm }, state.target)

  if (FLASH.get() === sending) FLASH.set(null)
  if (!bindingCurrent(state.target)) return
  followFlash(answer.record)

  if (answer.ok !== true) {
    host.notify({ kind: 'error', message: answer.error || 'Install failed.' })
  }
}

/** A scan still running is let finish by the broker. */
export function closeFlash() {
  const state = FLASH.get()

  if (!state || state.step === 'sending') {
    return
  }

  FLASH.set(null)

  if (state.session) {
    void askDevice('cancel', { session: state.session }, state.target)
  }
}
