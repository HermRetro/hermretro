import { Button, Codicon, jsx, jsxs, useEffect, useState } from '#sdk'
import { EFFORTS } from '#areas/models/index.js'
import { menuKeys, usePop } from '#shared/ui/pop.js'

// The backend's own limit (backend/benchmark/store.py): the field stops at it, so a save is not refused for size.
export const SAVED_NAME_MAX_CHARACTERS = 80

function MenuChoice({ on, disabled, onClick, children }) {
  return jsxs('button', {
    'aria-checked': on,
    disabled,
    onClick,
    role: 'menuitemradio',
    type: 'button',
    children: [jsx('span', { className: 'cs-bm-tick', children: on ? jsx(Codicon, { name: 'check', size: 13 }) : null }, 'tick'), children]
  })
}

export function EffortMenu({ effort, onChange }) {
  const label = EFFORTS.find(([key]) => key === effort)?.[1] ?? effort

  return jsx(ChoiceMenu, { aria: `Effort: ${label}`, items: EFFORTS, label: effort === 'none' ? 'Effort off' : `${label} effort`, onChange, selected: effort })
}

export function ChoiceMenu({ aria, items, label, onChange, selected }) {
  const pop = usePop()
  const choose = key => {
    pop.close()
    onChange(key)
  }

  return jsxs('span', {
    className: 'cs-bm-pop',
    ref: pop.root,
    children: [
      jsxs('button', {
        'aria-expanded': pop.open,
        'aria-haspopup': 'menu',
        'aria-label': aria,
        className: 'cs-bm-pill',
        onClick: pop.toggle,
        type: 'button',
        children: [jsx('span', { children: label }), jsx(Codicon, { name: 'chevron-down', size: 12 })]
      }),
      pop.open
        ? jsx('div', {
            className: 'cs-bm-menu up',
            onKeyDown: menuKeys,
            role: 'menu',
            children: items.map(([key, name]) => jsx(MenuChoice, { on: key === selected, onClick: () => choose(key), children: name }, key))
          })
        : null
    ]
  })
}

export function SavedMenu({ what, items, chosen, savable, changed, busy, problem, off = false, onChoose, onSave, onDelete, onClosed }) {
  const pop = usePop()
  const [naming, setNaming] = useState(null)
  const title = `${what[0].toUpperCase()}${what.slice(1)}`
  const unsaved = `Unsaved ${what}`
  const stopped = busy || off

  useEffect(() => {
    if (!pop.open) {
      setNaming(null)
      onClosed()
    }
  }, [pop.open])

  // Bound to what the owner started: a typed name always makes a new one, Save changes replaces the chosen one.
  const answered = async change => {
    const stillOpen = pop.opening()
    const kept = await change

    if (!stillOpen()) {
      onClosed()
    } else if (kept) {
      pop.close()
    }
  }
  const save = (name, id) => void answered(onSave(name, id))
  const choose = id => {
    pop.close()
    onChoose(id)
  }
  const action = (label, disabled, onClick) => jsxs('button', { disabled, onClick, role: 'menuitem', type: 'button', children: [jsx('span', { className: 'cs-bm-tick' }, 'tick'), label] }, label)

  const actions = naming === null
    ? [
        chosen ? action('Save changes', stopped || !savable || !changed, () => save(chosen.name, chosen.id)) : null,
        action('Save as new', stopped || !savable, () => setNaming('')),
        chosen ? action('Delete', stopped, () => void answered(onDelete())) : null
      ]
    : jsxs('div', {
        className: 'cs-bm-naming',
        children: [
          jsx('input', {
            'aria-label': `${title} name`,
            autoFocus: true,
            maxLength: SAVED_NAME_MAX_CHARACTERS,
            onChange: event => setNaming(event.target.value),
            onKeyDown: event => {
              if (event.key === 'Enter' && naming.trim() && !stopped) {
                save(naming, null)
              }
            },
            placeholder: `${title} name`,
            value: naming
          }),
          jsx(Button, { disabled: stopped || !naming.trim(), onClick: () => save(naming, null), size: 'sm', children: 'Save' })
        ]
      }, 'naming')

  return jsxs('span', {
    className: 'cs-bm-pop',
    ref: pop.root,
    children: [
      jsxs('button', {
        'aria-expanded': pop.open,
        'aria-haspopup': 'menu',
        'aria-label': `Saved ${what}: ${chosen?.name ?? unsaved}`,
        className: 'cs-bm-name',
        disabled: off,
        onClick: pop.toggle,
        type: 'button',
        children: [jsx('span', { children: chosen?.name ?? unsaved }), jsx(Codicon, { name: 'chevron-down', size: 12 })]
      }),
      pop.open
        ? jsxs('div', {
            className: 'cs-bm-menu',
            onKeyDown: menuKeys,
            role: 'menu',
            children: [
              jsxs('div', {
                className: 'cs-bm-choices',
                children: [
                  ...items.map(item => jsx(MenuChoice, { disabled: stopped, on: item.id === chosen?.id, onClick: () => choose(item.id), children: item.name }, item.id)),
                  jsx(MenuChoice, { disabled: stopped, on: !chosen, onClick: () => choose(null), children: unsaved }, 'none')
                ]
              }, 'choices'),
              jsx('hr', {}, 'rule'),
              actions,
              problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }, 'problem') : null
            ]
          })
        : null
    ]
  })
}
