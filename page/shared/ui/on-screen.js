import { useEffect, useRef, useState } from '#sdk'

// Share one observer per margin, keeping artwork strictly viewport-only.
function tracker(rootMargin, root = null) {
  const targets = new Map()
  let observer

  return (node, onVisible) => {
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) targets.get(entry.target)?.(entry.isIntersecting)
    }, { root, rootMargin })
    targets.set(node, onVisible)
    observer.observe(node)

    return () => {
      targets.delete(node)
      observer.unobserve(node)
      if (!targets.size) {
        observer.disconnect()
        observer = null
      }
    }
  }
}

const viewport = tracker('0px')
// A viewport margin can't extend through the studio's own scroll clip.
const panels = new WeakMap()

function nearby(node, onVisible) {
  const root = node.closest('.cs-studio-scroll')
  if (!root) return viewport(node, onVisible)
  if (!panels.has(root)) panels.set(root, tracker('480px 0px', root))
  return panels.get(root)(node, onVisible)
}

export function useOnScreen(watched = true, ahead = false) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const observe = ahead ? nearby : viewport
  const enabled = watched && typeof IntersectionObserver === 'function'

  useEffect(() => {
    if (enabled && ref.current) return observe(ref.current, setVisible)
  }, [enabled, observe])

  return [ref, watched && (!enabled || visible)]
}
