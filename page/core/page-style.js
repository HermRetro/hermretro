import { jsx, useLayoutEffect } from '#sdk'
import { usePageStyles } from './art.js'

let beforeStyle = ''
let deferredStyle = ''
let afterStyle = ''
const mountedStyles = new WeakMap()
const STYLE_ID = 'hermretro-page-style'

export function installPageStyles(styles) {
  if (typeof styles === 'string') {
    beforeStyle = styles
    deferredStyle = ''
    afterStyle = ''
    return
  }

  beforeStyle = styles?.before ?? ''
  deferredStyle = styles?.deferred ?? ''
  afterStyle = styles?.after ?? ''
}

export function hasDeferredStyles() {
  return Boolean(deferredStyle)
}

export function PageStyle() {
  const deferred = usePageStyles() ?? deferredStyle
  const stylesheet = beforeStyle + deferred + afterStyle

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

    entry.count += 1

    return () => {
      entry.count -= 1

      if (entry.count <= 0) {
        entry.node.remove()
        mountedStyles.delete(doc)
      }
    }
  }, [])

  useLayoutEffect(() => {
    const entry = typeof document !== 'undefined' ? mountedStyles.get(document) : null

    if (entry && entry.node.textContent !== stylesheet) {
      entry.node.textContent = stylesheet
    }
  }, [stylesheet])

  if (typeof document === 'undefined' || !document.head) {
    return jsx('style', { children: stylesheet })
  }

  return null
}
