import { useCallback, useEffect, useRef, useState } from '#sdk'
import { backgroundOf } from '#shared/ui/background.js'
import { captureSaved } from './capture-events.js'
import { cleanImage, cleanMarks, cleanNote } from './frame-values.js'
import { portableSave } from './portable-save.js'
import { bindingsFor, gameKey, portableBindings } from './keys.js'
import { SAVE_RECOVERY, savers } from './live.js'
import { CMD, FROM_FRAME, TO_FRAME } from './protocol.js'

// Keys typed on the page (not inside the frame) still reach the game.
// Where a key keeps its own meaning: typing; Enter on any control (it presses it); arrows in tabs,
// radio groups and menus (they move between the choices).
const TYPING = 'input, textarea, select, [contenteditable], [role=textbox], video[controls], audio[controls]'
const CONTROL = 'button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]'
const ARROW_GROUP = '[role=tab], [role=radio], [role=menuitem], [role=menuitemradio]'

const IDLE = Object.freeze({ ready: false, paused: false, muted: false, annotating: false, recording: false })
const REPLY_MS = 2500

/** The app's colours where the frame sits: the background behind it (so the player's page looks part of the
 *  app, whatever finish the handheld is in), the text colour and the accent. */
function appColours(frame) {
  const style = getComputedStyle(frame)

  return { accent: style.getPropertyValue('--ui-accent').trim() || '#3d7bff', background: backgroundOf(frame.parentElement, getComputedStyle).css, ink: style.color }
}

/** The frame's theme: the accent for our overlay, and the app's background and text in place of the
 *  finish's own (the engine sets those on the body inline, so these need `!important`). */
function themeCss({ accent, background, ink }) {
  return `:root{--hr-accent:${accent}}body.codex-game-view-mounted{--cgv-background:${background}!important;--cgv-ink:${ink}!important}`
}

export function forwardsGameKey(event, bindings) {
  const target = event.target

  if (event.defaultPrevented || event.isComposing || !gameKey(event.key, bindings) || event.metaKey || event.ctrlKey || event.altKey || target?.closest?.(TYPING)) {
    return false
  }

  if (event.key === 'Enter' || event.key === ' ') {
    return !target?.closest?.(CONTROL)
  }

  return !event.key.startsWith('Arrow') || !target?.closest?.(ARROW_GROUP)
}

/** `scopeRef`: when set (the page is shared with the chat), keys reach the game only after the user last clicked
 *  inside that element, so arrows and Enter in the chat stay the chat's. */
export function usePlayerBridge({ ctx, frameRef, visible, gameId = null, onAnnotate = null, onEscape = null, scopeRef = null, frameKey = null }) {
  const [focused, setFocused] = useState(false)
  const [state, setState] = useState(IDLE)
  const [marks, setMarks] = useState([])
  const replies = useRef(new Map())
  const sequence = useRef(0)
  const latestFlush = useRef(null)
  const latest = useRef({})
  const bindings = useRef()
  const armed = useRef(!scopeRef)
  const keeps = useRef(false)
  const portable = useRef(null)
  // Keys sent down to the game, by physical key (a modifier can change the key's value before it comes up): their
  // keyup, as they went down, always follows, so no key stays held in the game.
  const held = useRef(new Map())

  latest.current = { frameKey, gameId, onAnnotate, onEscape, visible }

  const post = useCallback(message => {
    try {
      frameRef.current?.contentWindow?.postMessage(message, '*')
    } catch {
      // the frame is gone or still loading
    }
  }, [])

  const send = useCallback((type, payload = {}) => post({ cs: TO_FRAME, ...payload, type }), [])
  const syncVisibility = useCallback(() => send(latest.current.visible ? CMD.RELEASE : CMD.HOLD), [])

  // The app's colours. Sent when the frame starts listening, on a state report only when none were sent yet,
  // and on a theme repaint only when they changed (Hermes also rewrites the root's style while a pane divider is dragged).
  const painted = useRef('')
  const paint = useCallback(changedOnly => {
    const css = frameRef.current ? themeCss(appColours(frameRef.current)) : ''

    if (css && !(changedOnly && css === painted.current)) {
      painted.current = css
      send(CMD.THEME, { css })
    }
  }, [])

  const releaseKeys = useCallback(() => {
    for (const { key, code } of held.current.values()) {
      send(CMD.KEY, { key, code, down: false })
    }

    held.current.clear()
  }, [])

  const cancelReplies = useCallback(() => {
    for (const resolve of replies.current.values()) resolve()
    replies.current.clear()
  }, [])

  const resetFrame = useCallback(() => {
    bindings.current = undefined
    painted.current = ''
    setFocused(false)
    setState(IDLE)
    setMarks([])
    held.current.clear()
    keeps.current = false
    latestFlush.current = null

    cancelReplies()
  }, [])

  useEffect(resetFrame, [frameKey, resetFrame])
  useEffect(() => cancelReplies, [cancelReplies])

  useEffect(() => {
    if (!scopeRef) {
      return undefined
    }

    const arm = event => {
      armed.current = Boolean(scopeRef.current && event.target && scopeRef.current.contains(event.target))

      if (!armed.current) {
        releaseKeys()
      }
    }

    window.addEventListener('pointerdown', arm, true)
    window.addEventListener('focusin', arm, true)

    return () => {
      window.removeEventListener('pointerdown', arm, true)
      window.removeEventListener('focusin', arm, true)
    }
  }, [])

  const ask = useCallback(
    (type, fallback, wait = REPLY_MS) =>
      new Promise(resolve => {
        const id = ++sequence.current

        if (type === CMD.FLUSH) latestFlush.current = id
        const cancel = ctx.setTimeout(() => {
          replies.current.delete(id)
          resolve(fallback)
        }, wait)
        replies.current.set(id, (value = fallback) => {
          cancel?.()
          resolve(value)
        })
        send(type, { id })
      }),
    []
  )

  useEffect(() => {
    const answer = (id, value) => {
      const resolve = replies.current.get(id)

      if (resolve) {
        replies.current.delete(id)
        resolve(value)
      }
    }

    const handlers = {
      [FROM_FRAME.LISTENING]: data => {
        resetFrame()
        portable.current = null
        keeps.current = data.saves === true
        syncVisibility()
        paint(false)
      },
      [FROM_FRAME.PORTABLE_LOAD]: data => {
        portable.current = portableSave(ctx, latest.current.gameId, data, send)
      },
      [FROM_FRAME.PORTABLE_SAVE]: data => portable.current?.(latest.current.gameId, data),
      [FROM_FRAME.CAPTURED]: () => captureSaved(latest.current.gameId),
      [FROM_FRAME.FOCUS]: data => setFocused(Boolean(data.value)),
      [FROM_FRAME.ESCAPE]: () => latest.current.visible && latest.current.onEscape?.(),
      [FROM_FRAME.SNAP]: data => answer(data.id, cleanImage(data.url)),
      [FROM_FRAME.STATE]: data => {
        if (!painted.current) paint(true)
        bindings.current = data.portable && data.controls ? portableBindings(data.controls) : bindingsFor(data.controls)
        setState({ key: latest.current.frameKey, buttons: bindings.current.buttons, ready: true, audio: data.audio === true, history: Boolean(data.history), paused: Boolean(data.paused), muted: Boolean(data.muted), annotating: Boolean(data.annotating), recording: Boolean(data.recording) })
      },
      [FROM_FRAME.MARKS]: data => setMarks(cleanMarks(data.marks)),
      [FROM_FRAME.TAKEN]: data => answer(data.id, { image: cleanImage(data.image), marks: cleanMarks(data.marks) }),
      [FROM_FRAME.FLUSHED]: data => {
        if (latestFlush.current !== null && data.id === latestFlush.current) {
          latestFlush.current = null
          // A queued write may finish after the page gave up and resumed the game.
          // Recheck the RAM for a pending build, never accept a late reply as a handoff.
          if (!replies.current.has(data.id) && data.kept === true) SAVE_RECOVERY.set(SAVE_RECOVERY.get() + 1)
        }
        answer(data.id, data.kept === true)
      },
      [FROM_FRAME.SAVE_RECOVERED]: data => {
        if (data.discarded === true) resetFrame()
        SAVE_RECOVERY.set(SAVE_RECOVERY.get() + 1)
      },
      [FROM_FRAME.NOTE]: data => void latest.current.onAnnotate?.(cleanNote(data)),
      [FROM_FRAME.LOG]: data => data.level === 'error' && console.warn('[Chromatic player]', String(data.text ?? '').slice(0, 500))
    }

    const onMessage = event => {
      const frame = frameRef.current
      const data = event.data

      if (frame && event.source === frame.contentWindow && data && typeof data === 'object') {
        handlers[data.cs]?.(data)
      }
    }

    window.addEventListener('message', onMessage)

    return () => window.removeEventListener('message', onMessage)
  }, [])

  useEffect(() => {
    if (!visible) {
      return undefined
    }

    const forward = event => {
      const down = event.type === 'keydown'
      const physical = event.code || event.key
      const pressed = held.current.get(physical)

      // A key that went down in the game comes up in the game, wherever focus is now.
      if (!down && pressed) {
        held.current.delete(physical)
        send(CMD.KEY, { ...pressed, down: false })

        return
      }

      if (!down || document.visibilityState === 'hidden' || !frameRef.current || !armed.current || !forwardsGameKey(event, bindings.current)) {
        return
      }

      event.preventDefault()

      if (!event.repeat && !pressed) {
        held.current.set(physical, { key: event.key, code: event.code })

        send(CMD.KEY, { key: event.key, code: event.code, down })
      }
    }

    window.addEventListener('keydown', forward)
    window.addEventListener('keyup', forward)
    window.addEventListener('blur', releaseKeys)
    document.addEventListener('visibilitychange', releaseKeys)
    document.addEventListener('fullscreenchange', releaseKeys)

    return () => {
      window.removeEventListener('keydown', forward)
      window.removeEventListener('keyup', forward)
      window.removeEventListener('blur', releaseKeys)
      document.removeEventListener('visibilitychange', releaseKeys)
      document.removeEventListener('fullscreenchange', releaseKeys)
      releaseKeys()
    }
  }, [visible])

  // The app's colours whenever the app's theme changes (Hermes marks it on the root element).
  useEffect(() => {
    if (!visible || !frameKey || typeof MutationObserver !== 'function') {
      return undefined
    }

    paint(true)
    let raf = null
    const schedule = () => {
      if (typeof requestAnimationFrame !== 'function') {
        paint(true)
        return
      }
      if (raf != null) return
      raf = requestAnimationFrame(() => {
        raf = null
        paint(true)
      })
    }
    const observer = new MutationObserver(schedule)

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-hermes-mode', 'data-hermes-theme'] })

    return () => {
      observer.disconnect()
      if (raf != null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf)
    }
  }, [visible, frameKey])

  // Leaving the page pauses the game and its sound; coming back resumes it (the frame stays loaded).
  useEffect(syncVisibility, [visible, frameKey])

  useEffect(() => {
    const save = () => {
      if (!keeps.current) return null
      return {
        kept: ask(CMD.FLUSH, null),
        visible: () => latest.current.visible,
        resume: () => send(CMD.RESUME)
      }
    }

    savers.add(save)

    return () => savers.delete(save)
  }, [])

  const press = useCallback(action => send(CMD.PRESS, { action }), [])
  const snap = useCallback(() => ask(CMD.SNAP, ''), [])
  // Close-ups of every mark take longer than one snap.
  const takeMarks = useCallback(() => ask(CMD.MARKS_TAKE, null, 10_000), [])

  return { focused, frame: { ...state, ready: state.ready && state.key === frameKey, press }, marks, snap, send, press, takeMarks }
}
