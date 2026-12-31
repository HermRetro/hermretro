import { useEffect, useRef, useState } from '#sdk'
import { moveFocus } from './arrow-keys.js'

export const MENU_ITEM = '[role^=menuitem]'

/** Close an open surface on an outside pointer press or Escape; callbacks are read through a ref. */
export function useDismiss(open, root, onClose, { event = 'pointerdown', capture = true, target = null, escape = true, stopEscape = false, preventEscape = false, onEscape = null } = {}) {
  const latest = useRef({ onClose, onEscape })

  latest.current = { onClose, onEscape }

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const hostTarget = target ?? window
    const away = e => {
      if (root.current && !root.current.contains(e.target)) {
        latest.current.onClose()
      }
    }
    const key = e => {
      if (e.key === 'Escape') {
        if (stopEscape) {
          e.stopPropagation()
        }

        if (preventEscape) {
          e.preventDefault()
        }

        ;(latest.current.onEscape ?? latest.current.onClose)()
      }
    }

    hostTarget.addEventListener(event, away, capture)
    if (escape) {
      window.addEventListener('keydown', key, capture)
    }

    return () => {
      hostTarget.removeEventListener(event, away, capture)
      if (escape) {
        window.removeEventListener('keydown', key, capture)
      }
    }
  }, [open, event, capture, target, escape, stopEscape, preventEscape])
}

export function usePop(onEscape = null) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const closings = useRef(0)
  const close = () => {
    setOpen(false)
    root.current?.querySelector('button')?.focus()
  }

  useDismiss(open, root, () => setOpen(false), { stopEscape: true, onEscape: onEscape ?? close })

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const node = root.current
    const left = event => {
      if (event.relatedTarget && !node.contains(event.relatedTarget)) {
        setOpen(false)
      }
    }

    ;(node.querySelector('[aria-checked=true]') ?? node.querySelector(MENU_ITEM))?.focus()
    node.addEventListener('focusout', left)

    return () => {
      closings.current += 1
      node.removeEventListener('focusout', left)
    }
  }, [open])

  const opening = () => {
    const now = closings.current

    return () => closings.current === now
  }

  return { open, root, toggle: () => setOpen(!open), close, opening }
}

export const menuKeys = event => (event.target.matches(MENU_ITEM) ? moveFocus(event, event.currentTarget, MENU_ITEM) : null)
