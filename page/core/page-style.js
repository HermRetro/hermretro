import { jsx, useLayoutEffect } from '#sdk'

let stylesheet = ''
const mountedStyles = new WeakMap()
const STYLE_ID = 'hermretro-page-style'

export function installPageStyles(css) {
  stylesheet = css
}

export function PageStyle() {
  useLayoutEffect(() => {
    const doc = typeof document !== 'undefined' ? document : null

    if (!doc?.head) {
      return undefined
    }

    let entry = mountedStyles.get(doc)

    if (!entry) {
      let node = doc.getElementById(STYLE_ID)

      if (!node) {
        node = doc.createElement('style')
        node.id = STYLE_ID
        doc.head.appendChild(node)
      }

      entry = { count: 0, node }
      mountedStyles.set(doc, entry)
    }

    if (entry.node.textContent !== stylesheet) {
      entry.node.textContent = stylesheet
    }

    entry.count += 1

    return () => {
      entry.count -= 1

      if (entry.count <= 0) {
        entry.node.remove()
        mountedStyles.delete(doc)
      }
    }
  }, [])

  if (typeof document === 'undefined' || !document.head) {
    return jsx('style', { children: stylesheet })
  }

  return null
}
