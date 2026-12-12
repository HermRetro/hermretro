import { jsx, jsxs, useEffect, useRef } from '#sdk'

export function containTab(event, box) {
  if (event.key !== 'Tab') return
  const stops = [...box.querySelectorAll(':is(input, button, select):not(:disabled)')]
  const edge = event.shiftKey ? stops[0] : stops.at(-1)

  if (event.target === edge || !stops.includes(event.target)) {
    event.preventDefault()
    ;(event.shiftKey ? stops.at(-1) : stops[0])?.focus()
  }
}

export function OptionsDialog({ title, onCancel, onSubmit, actions, children }) {
  const box = useRef(null)

  useEffect(() => {
    const before = box.current?.ownerDocument.activeElement
    box.current?.querySelector('input, button')?.focus()

    return () => before?.focus?.({ preventScroll: true })
  }, [])

  const keys = event => {
    if (event.key === 'Escape') onCancel()
    containTab(event, box.current)
  }
  const buttons = jsx('div', {
    className: 'cs-opt-dlg-acts',
    children: actions.map(action =>
      jsx('button', { className: action.danger ? 'danger' : undefined, disabled: action.disabled, onClick: action.run, type: 'button', children: action.label }, action.label)
    )
  })

  return jsx('div', {
    className: 'cs-opt-dlg',
    onKeyDown: keys,
    children: jsxs('div', {
      'aria-label': title,
      className: 'cs-opt-dlg-box',
      ref: box,
      role: 'dialog',
      tabIndex: -1,
      children: [
        jsx('h3', { children: title }),
        onSubmit
          ? jsxs('form', { onSubmit: event => { event.preventDefault(); onSubmit() }, children: [children, buttons] })
          : children,
        onSubmit ? null : buttons
      ]
    })
  })
}
