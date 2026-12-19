import { Codicon, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { moveFocus } from '#shared/ui/arrow-keys.js'
import { MENU_ITEM, useDismiss } from '#shared/ui/pop.js'

export function BarMenu({ label, icon, text = null, items, onPick, disabled = false }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)
  const close = (refocus = true) => {
    setOpen(false)

    if (refocus) {
      trigger.current?.focus()
    }
  }

  useDismiss(open, root, () => setOpen(false), { stopEscape: true, preventEscape: true, onEscape: () => close() })

  useEffect(() => {
    if (open) {
      root.current?.querySelector(MENU_ITEM)?.focus()
    }
  }, [open])

  return jsxs('span', {
    className: 'cs-ip-menu',
    ref: root,
    children: [
      jsxs('button', {
        'aria-expanded': open,
        'aria-haspopup': 'menu',
        'aria-label': label,
        className: 'cs-ip-btn',
        disabled,
        onClick: () => setOpen(!open),
        ref: trigger,
        title: label,
        type: 'button',
        children: [jsx(Codicon, { name: icon, size: 14 }), text ? jsx('span', { className: 'cs-ip-lbl', children: text }) : null]
      }),
      open
        ? jsx('div', {
            className: 'cs-ip-pop',
            onKeyDown: event => (event.key === 'Tab' ? close(false) : moveFocus(event, event.currentTarget, MENU_ITEM)),
            role: 'menu',
            children: items.map(item =>
              jsxs(
                'button',
                {
                  'aria-checked': item.checked ?? undefined,
                  className: 'cs-ip-pop-row',
                  disabled: item.disabled,
                  onClick: () => {
                    close()
                    onPick(item.id)
                  },
                  role: item.checked === undefined ? 'menuitem' : 'menuitemradio',
                  type: 'button',
                  children: [
                    item.swatch ? jsx('i', { className: 'cs-ip-swatch', style: { background: item.swatch } }) : item.icon ? jsx(Codicon, { name: item.icon, size: 13 }) : null,
                    jsx('span', { children: item.label }),
                    item.checked ? jsx(Codicon, { name: 'check', size: 12 }) : null
                  ]
                },
                item.id
              )
            )
          })
        : null
    ]
  })
}
