// A library game's battery save, kept by the player server as a Chromatic keeps it through power-off. Each write of
// the player's cartridge RAM goes to `codex-save` with the revision it replaces, one at a time; the bytes the server
// already holds are never sent again, and nothing is sent once the server refused a write (another player of the
// game saved since, or the game is gone).

// GB Studio's player keeps the cartridge's RAM under this key, as a JSON array of its bytes.
export const SAVE_KEY = 'extram'
// The most a browser sends after its document is gone.
const KEEPALIVE_BYTES = 64 * 1024
const RUNTIME_READY = 'hermretro-player-runtime'
const RESTART = '.codex-game-view [data-action="restart"]'
const SAVING = 'battery-save'
const HIDDEN = 'pagehide'

/** `save` (base64, empty without one) at `saveRevision`, from the shim's script tag; null for a frame that keeps none.
 *  `hold(reason, held)`: the frame's playback hold (playback.js). */
export function batterySave({ save, saveRevision }, hold) {
  if (save === undefined) {
    return null
  }

  let revision = saveRevision
  let held = save ? JSON.stringify(Array.from(atob(save), character => character.charCodeAt(0))) : null
  let wanted = held
  let wantedBytes = null
  let refused = false
  let retry = false
  let running = null
  let vm = null

  const send = async (value, bytes) => {
    const body = bytes ?? Uint8Array.from(JSON.parse(value))

    try {
      const response = await fetch(`./codex-save?revision=${encodeURIComponent(revision)}`, { method: 'POST', body, keepalive: body.length <= KEEPALIVE_BYTES })
      const answer = response.ok ? await response.json() : null

      refused = response.status === 409

      if (typeof answer?.revision !== 'string') {
        return false
      }

      revision = answer.revision
      held = value

      return true
    } catch {
      return false
    }
  }

  // Whether nothing a retry could still keep is left unsaved: a refused save is never retried.
  const run = async () => {
    try {
      while (!refused && wanted !== held) {
        retry = false
        if (!(await send(wanted, wantedBytes)) && !retry) break
      }
      return refused || wanted === held
    } finally {
      running = null
    }
  }

  const drain = () => {
    if (running) {
      retry = true
    } else if (!refused && wanted !== held) {
      running = run()
    }

    return running ?? Promise.resolve(true)
  }

  /** Keep the last RAM while held. A persisted pageshow releases the pagehide hold.
   *  The explicit save hold lasts until resume. */
  const flush = (reason = SAVING) => {
    const pending = running
    hold(reason, true)

    if (vm?.extRamUpdated) {
      vm.extRamUpdated = false
      vm.updateExtRam()
    }

    // A RAM write triggered by this flush already started the first attempt.
    return !pending && running ? running : drain()
  }

  const resume = () => hold(SAVING, false)

  addEventListener(RUNTIME_READY, ({ detail }) => {
    vm = detail.vm
  }, { once: true })
  addEventListener('pagehide', () => void flush(HIDDEN))
  addEventListener('pageshow', event => {
    if (event.persisted) hold(HIDDEN, false)
  })

  // Restart can wait for the attached preview to acknowledge its state. Hold the same RAM until reload
  // or cancellation. An ignored click or a failed battery save lets the game run on.
  let restarting = false

  document.addEventListener('click', event => {
    const restart = event.target?.closest?.(RESTART)

    if (restart && !restarting) {
      event.stopImmediatePropagation()
      event.preventDefault()
      void flush().then(kept => {
        if (kept) {
          restarting = true
          restart.click()
          restarting = false
          if (restart.dataset.restarting === 'true') {
            document.addEventListener('hermretro-restart-complete', resume, { once: true })
            return
          }
        }

        setTimeout(resume)
      })
    }
  }, true)

  return {
    seed: held,
    write(value) {
      if (value === wanted) {
        void drain()
        return
      }
      const parsed = JSON.parse(value)
      if (parsed.length) {
        wanted = value
        wantedBytes = Uint8Array.from(parsed)
        void drain()
      }
    },
    flush,
    resume
  }
}
