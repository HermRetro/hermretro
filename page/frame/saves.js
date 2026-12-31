// A library game's battery save, kept by the player server as a Chromatic keeps it through power-off. Each write of
// the player's cartridge RAM goes to `codex-save` with the revision it replaces, one at a time; the bytes the server
// already holds are never sent again, and nothing is sent once the server refused a write (another player of the
// game saved since, or the game is gone).
import { FROM_FRAME } from '#shared/player/protocol.js'
import { post } from './post.js'
import { saveRecovery } from './save-recovery.js'

// GB Studio's player keeps the cartridge's RAM under this key.
export const SAVE_KEY = 'extram'
// The most a browser sends after its document is gone.
const KEEPALIVE_BYTES = 64 * 1024
const WRITE_MS = 1800 // Leave time to report failure before the page stops waiting for a flush.
const RUNTIME_READY = 'hermretro-player-runtime'
const RESTART = '.codex-game-view [data-action="restart"]'
const SAVING = 'battery-save'
const HIDDEN = 'pagehide'

function decodeRam(save) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(save)
  const binary = atob(save)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function sameRam(a, b) {
  if (a === b) return true
  if (!a || !b || a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false
  return true
}

// A timeout can hide a successful write. Retry the exact same bytes and receipt before newer RAM.
function writeId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('')
}

async function upload({ revision, body, id, after }) {
  const controller = new AbortController()
  let timer

  const write = async () => {
    const prior = after ? `&after=${after}` : ''
    const response = await fetch(`./codex-save?revision=${encodeURIComponent(revision)}&write=${id}${prior}`, {
      method: 'POST', body, keepalive: body.length <= KEEPALIVE_BYTES, signal: controller.signal
    })
    if (response.status === 409) return { refused: true }
    const answer = response.ok ? await response.json() : null
    return typeof answer?.revision === 'string' && answer.revision ? { revision: answer.revision } : null
  }

  try {
    // A late answer, even one still reading its body, must never advance the revision.
    const timeout = new Promise(resolve => {
      timer = setTimeout(() => {
        controller.abort()
        resolve(null)
      }, WRITE_MS)
    })
    return await Promise.race([write(), timeout])
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/** `save` (base64, empty without one) at `saveRevision`, from the shim's script tag; null for a frame that keeps none.
 *  `hold(reason, held)`: the frame's playback hold (playback.js). */
export function batterySave({ save, saveRevision }, hold) {
  if (save === undefined) {
    return null
  }

  let revision = saveRevision
  let held = save ? decodeRam(save) : null
  let wanted = held
  let pending = null
  let refused = false
  let retry = false
  let running = null
  let vm = null
  let unread = false
  let recovery = null
  let confirming = false
  let taking = false
  let closing = false
  let discarded = false

  // A download needs the latest bytes too, but taking that copy must never start another upload.
  const read = () => {
    if (unread || vm?.extRamUpdated) {
      // A failed read stays pending even if the VM already cleared its own dirty flag.
      unread = true
      vm.updateExtRam()
      vm.extRamUpdated = false
      unread = false
    }
  }

  const failed = () => {
    recovery ??= saveRecovery({
      read: () => {
        read()
        if (!wanted) throw new Error('No save available.')
        return wanted
      },
      retry: () => void flush('retry-save').finally(() => hold('retry-save', false)),
      confirming: on => {
        // Pausing can synchronously flush dirty RAM. Collect it without starting a retry.
        confirming = on
        try {
          hold('confirm-discard', on)
        } catch {
          // A failed read during pause must leave Cancel and Discard accessible.
          unread = true
        }
      },
      discard: () => {
        if (discarded) return
        discarded = true
        post({ cs: FROM_FRAME.SAVE_RECOVERED, discarded: true })
        location.reload()
      }
    })
    recovery.failed(refused)
    if (running) recovery.busy(true)
  }

  // A 409 ends automatic writes, but the RAM still belongs to the user until they deliberately discard it.
  const run = async () => {
    recovery?.busy(true)
    let retried = false
    try {
      while (true) {
        pending ??= { id: writeId(), revision, body: wanted }
        retry = false
        const result = await upload(pending)
        if (closing) return false
        if (!result?.revision) {
          refused = Boolean(result?.refused)
          if (!refused && retry && !retried) {
            retried = true
            continue
          }
          failed()
          return false
        }
        revision = result.revision
        held = pending.body
        pending = null
        if (sameRam(wanted, held)) break
        retried = false
      }
      // A previous upload cannot resolve an error reading newer RAM.
      if (unread) return false
      if (recovery) {
        recovery.remove()
        recovery = null
        post({ cs: FROM_FRAME.SAVE_RECOVERED })
      }
      return true
    } finally {
      recovery?.busy(false)
      running = null
    }
  }

  const drain = () => {
    if (refused || discarded || unread || confirming || closing) return Promise.resolve(false)
    if (running) {
      retry = true
    } else if (wanted && (recovery || !sameRam(wanted, held))) {
      running = run()
    }

    return running ?? Promise.resolve(true)
  }

  /** Keep the last RAM while held. A persisted pageshow releases the pagehide hold.
   *  The explicit save hold lasts until resume. */
  const flush = (reason = SAVING, leaving = false) => {
    if (discarded || confirming || closing) return Promise.resolve(false)
    taking = true
    try {
      hold(reason, true)
      read()
    } catch {
      unread = true
      failed()
      return Promise.resolve(false)
    } finally {
      taking = false
    }

    // A departing document may never run another callback. Send the latest RAM now, whether
    // the pending upload was lost, reached disk, or is still on its way.
    if (leaving && !refused && pending && !sameRam(pending.body, wanted)) {
      closing = true
      return upload({ id: writeId(), after: pending.id, revision, body: wanted }).then(result => Boolean(result?.revision))
    }
    return running ?? drain()
  }

  const resume = () => hold(SAVING, false)

  addEventListener(RUNTIME_READY, ({ detail }) => {
    vm = detail.vm
  }, { once: true })
  addEventListener('pagehide', event => void flush(HIDDEN, !event.persisted))
  addEventListener('pageshow', event => {
    if (event.persisted) hold(HIDDEN, false)
  })

  // Restart can wait for the attached preview to acknowledge its state. Hold the same RAM until reload
  // or cancellation. An ignored click or a failed battery save lets the game run on.
  let waiting = false
  let restarting = false
  const finishRestart = () => {
    waiting = false
    hold('restart', false)
  }

  document.addEventListener('click', event => {
    const restart = event.target?.closest?.(RESTART)

    if (restart && !restarting) {
      event.stopImmediatePropagation()
      event.preventDefault()
      if (waiting) return
      waiting = true
      void flush('restart').then(kept => {
        if (kept) {
          restarting = true
          restart.click()
          restarting = false
          if (restart.dataset.restarting === 'true') {
            document.addEventListener('hermretro-restart-complete', finishRestart, { once: true })
            return
          }
        }

        setTimeout(finishRestart)
      })
    }
  }, true)

  return {
    get seed() { return held },
    write(bytes) {
      if (discarded || !bytes.length) return
      wanted = bytes
      if (!taking && !unread) void drain()
    },
    flush,
    resume
  }
}
