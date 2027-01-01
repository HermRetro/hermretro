const RUNTIME_READY = 'hermretro-player-runtime'

function hold(player) {
  // A rewind ends on blur in the official player, and blur also releases its held keys.
  if (!player.isPaused || player.isRewinding) {
    player.windowBlur()
  }

  // The runtime clears the joypad on blur, but the controller remembers
  // which buttons it already delivered. Read it afresh on the next frame.
  const pad = player.gamepad
  const connected = pad?.gp?.apiID !== undefined && typeof pad.releaseGamepad === 'function' && typeof pad.checkAlreadyConnected === 'function'
  if (connected) pad.releaseGamepad()

  let resumeOnRelease = !player.isPaused

  if (resumeOnRelease) {
    player.cancelAnimationFrame()
    player.audio.pause()
  }

  const resume = player.resume

  // Closing annotations can ask the player to resume even while its surface is hidden.
  player.resume = () => {
    resumeOnRelease = true
  }

  return (restart = false) => {
    player.resume = resume
    if (restart) return false
    if (connected && pad.gp?.apiID === undefined) {
      try {
        pad.checkAlreadyConnected()
      } catch {
        // A revoked controller permission must not block keyboard play or audio.
      }
    }

    if (resumeOnRelease) {
      resume.call(player)
    }

    return resumeOnRelease
  }
}

/** A visibility hold owns only the pause it caused. The official player's pause method enters
 *  rewind, so freeze its animation and audio the way the player toolbar does. Each `reason` (the
 *  page's, the battery save's) holds the game until it lets go. */
export function installPlaybackHold() {
  const reasons = new Set()
  let player = null
  let audioContext = null
  let release = null
  let suspendedBeforeInput = false

  const sync = () => {
    const held = reasons.size > 0 || document.hidden
    if (!held) {
      const resumed = release?.()

      release = null

      if (resumed && suspendedBeforeInput && !player.audio.started) {
        void audioContext.resume().catch(() => {})
      }

      suspendedBeforeInput = false
    } else if (player && !release) {
      release = hold(player)

      // Before the first input the vendor audio methods leave the context alone.
      if (!player.audio.started && audioContext?.state === 'running') {
        suspendedBeforeInput = true
        void audioContext.suspend().catch(() => {})
      }
    }

    if (document.hermretroPlaybackHeld !== held) {
      document.hermretroPlaybackHeld = held
      document.dispatchEvent(new CustomEvent('hermretro-playback-change'))
    }
  }

  addEventListener(RUNTIME_READY, ({ detail }) => {
    // The vendor script has declared its lexical bindings and the ROM loader has not started playback.
    const { Emulator, currentPlayer, context } = detail
    const start = Emulator.start

    Emulator.start = function (...args) {
      // A restart while hidden can reuse the same emulator object. Remove
      // the old resume wrapper without waking the outgoing game.
      release?.(true)
      release = null
      const result = start.apply(this, args)
      player = currentPlayer()
      audioContext = context
      sync()

      return result
    }
  }, { once: true })

  document.addEventListener('visibilitychange', sync)

  return (reason, held) => {
    if (held) {
      reasons.add(reason)
    } else {
      reasons.delete(reason)
    }

    sync()
  }
}
