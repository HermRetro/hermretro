import { useEffect, useRef, useState } from '#sdk'

/** `seconds` is in Unix seconds (the library's `rom.builtAt` / `web.builtAt`); `now` is in milliseconds. History
 *  snapshot times (`at`, `builds`) are milliseconds: divide by 1000 first. */
export function ago(seconds, now) {
  const elapsed = Math.max(0, Math.round(now / 1000 - seconds))

  if (elapsed < 5) {
    return 'just now'
  }

  if (elapsed < 60) {
    return `${elapsed}s ago`
  }

  if (elapsed < 3600) {
    return `${Math.round(elapsed / 60)} min ago`
  }

  return `${Math.round(elapsed / 3600)} h ago`
}

export function useVisibleInterval(active, every, onTick, { immediate = false, reducedMotion = false } = {}) {
  const latest = useRef(onTick)

  latest.current = onTick

  useEffect(() => {
    if (!active) {
      return undefined
    }

    const motion = reducedMotion && typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)') : null
    let id = null
    const stop = () => {
      if (id !== null) {
        clearInterval(id)
        id = null
      }
    }
    const sync = () => {
      if ((typeof document !== 'undefined' && document.visibilityState === 'hidden') || motion?.matches) {
        stop()
        return
      }

      if (immediate) {
        latest.current()
      }

      if (id === null) {
        id = setInterval(() => latest.current(), every)
      }
    }

    sync()
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', sync)
    motion?.addEventListener?.('change', sync)

    return () => {
      stop()
      if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', sync)
      motion?.removeEventListener?.('change', sync)
    }
  }, [active, every, immediate, reducedMotion])
}

export function useNow(active, every = 1000) {
  const [now, setNow] = useState(() => Date.now())

  useVisibleInterval(active, every, () => setNow(Date.now()), { immediate: true })

  return now
}

export function spanWords(ms) {
  const seconds = Math.max(0, Math.round(ms / 1000))

  if (seconds < 60) {
    return `${seconds}s`
  }

  const minutes = Math.floor(seconds / 60)

  return minutes < 60 ? `${minutes}m ${String(seconds % 60).padStart(2, '0')}s` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`
}

export function clock(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1000))

  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function timeOfDay(at) {
  if (!at) {
    return ''
  }

  try {
    return new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  } catch {
    return ''
  }
}

export function Elapsed({ since }) {
  const now = useNow(Boolean(since))

  return since ? clock(now - since) : ''
}

// Keep one read in flight across focus, visibility and timer events. Schedule the next
// check from completion so a slow connection never builds up a queue of requests.
export function useVisibleRefresh(active, every, refresh) {
  const latest = useRef(refresh)
  const reading = useRef(false)
  latest.current = refresh
  useEffect(() => {
    if (!active) return
    let disposed = false
    let timer
    function schedule() {
      clearTimeout(timer)
      if (!disposed && document.visibilityState !== 'hidden') timer = setTimeout(check, every)
    }
    async function check() {
      clearTimeout(timer)
      if (disposed || document.visibilityState === 'hidden') return
      if (reading.current) {
        schedule()
        return
      }
      reading.current = true
      try {
        await latest.current()
      } finally {
        reading.current = false
        schedule()
      }
    }
    schedule()
    window.addEventListener('focus', check)
    document.addEventListener('visibilitychange', check)
    return () => {
      disposed = true
      clearTimeout(timer)
      window.removeEventListener('focus', check)
      document.removeEventListener('visibilitychange', check)
    }
  }, [active, every])
}
