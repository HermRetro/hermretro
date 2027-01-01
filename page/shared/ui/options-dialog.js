import { jsx, jsxs, useEffect, useRef } from '#sdk'

export function dialogStops(box) {
  const elements = box.querySelectorAll('button, input, select, textarea, summary, a[href], [tabindex]')
  return [...elements].filter(node => node.tabIndex >= 0 && !node.matches(':disabled, input[type=hidden]') &&
    !node.closest('[inert], [hidden], details:not([open]) > :not(summary)'))
}

export function containTab(event, box) {
  if (event.key !== 'Tab') return
  const stops = dialogStops(box)
  const edge = event.shiftKey ? stops[0] : stops.at(-1)

  if (event.target === edge || !stops.includes(event.target)) {
    event.preventDefault()
    const next = event.shiftKey ? stops.at(-1) : stops[0]
    ;(next ?? box).focus()
  }
}

export function OptionsDialog({ title, onCancel, onSubmit, actions, children }) {
  const box = useRef(null)

  useEffect(() => {
    const before = box.current?.ownerDocument.activeElement
    const stops = dialogStops(box.current)
    const field = stops.find(node => node.matches('input, select, textarea'))
    ;(field ?? stops[0] ?? box.current).focus()

    return () => before?.focus?.({ preventScroll: true })
  }, [])

  const keys = event => {
    if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      onCancel()
    }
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
      'aria-modal': true,
      className: 'cs-opt-dlg-box',
      'data-danger': actions.some(action => action.danger) || undefined,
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
