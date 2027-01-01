import { useEffect, useRef, useState } from '#sdk'

// Keep a long review readable by keyboard. Once the last page is expanded
// the button disappears, so move focus to the first newly revealed row.
export function useBatch(total, size = 40, label = 'Show more files') {
  const [limit, setLimit] = useState(size)
  const next = useRef(null)
  const focus = useRef(false)
  useEffect(() => {
    if (focus.current) next.current?.focus()
    focus.current = false
  }, [limit])
  const row = i => limit > size && i === limit - size ? { tabIndex: -1, ref: next } : {}
  const more = limit < total && <button type="button" className="cs-share-more" onClick={event => {
    focus.current = event.detail === 0
    setLimit(count => count + size)
  }}>{label}</button>
  return { limit, row, more }
}

export function Impact({ title, names }) {
  const { limit, row, more } = useBatch(names?.length)
  return names?.length ? <details open>
    <summary>{title} ({names.length})</summary>
    {names.slice(0, limit).map((path, i) => <div key={path} {...row(i)}>{path}</div>)}
    {more}
  </details> : null
}
