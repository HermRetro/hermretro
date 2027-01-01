import { useEffect, useRef } from '#sdk'

const KEYS = {
  Home: ['edge', 0],
  End: ['edge', -1],
  ArrowUp: ['piece', -1],
  ArrowDown: ['piece', 1],
  ArrowLeft: ['side', -1],
  ArrowRight: ['side', 1],
  ' ': ['play'],
  '+': ['zoom', 1],
  '=': ['zoom', 1],
  '-': ['zoom', -1],
  b: ['background'],
  B: ['background'],
  n: ['note'],
  N: ['note']
}

export function usePopupKeys(actions, inputRef, scope) {
  const latest = useRef(actions)

  latest.current = actions

  useEffect(() => {
    const onKey = event => {
      const target = event.target

      if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return
      if (scope && (!target?.nodeType || !scope.current?.contains(target))) return

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return
      }

      if (event.key === 'Escape') {
        event.preventDefault()

        if (target === inputRef.current) {
          target.closest('.cs-v')?.focus({ preventScroll: true })
        } else {
          latest.current.close()
        }

        return
      }

      const [name, step] = KEYS[event.key] ?? []
      const action = name ? latest.current[name] : null

      if (!action || target?.isContentEditable || /^(TEXTAREA|INPUT|SELECT)$/.test(target?.tagName ?? '') || (event.key === ' ' && target?.closest?.('button'))) {
        return
      }

      event.preventDefault()
      action(step)
    }

    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [scope])
}
