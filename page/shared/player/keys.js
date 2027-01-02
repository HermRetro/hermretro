// Keep GB Studio's assignment order. Later buttons win if a project reuses a key.
const defaults = {
  Down: ['ArrowDown', 's'],
  Left: ['ArrowLeft', 'a'],
  Right: ['ArrowRight', 'd'],
  Up: ['ArrowUp', 'w'],
  A: ['z', 'j', 'Alt'],
  B: ['x', 'k', 'Control'],
  Start: ['Enter'],
  Select: ['Shift']
}

const symbols = { arrowup: '↑', arrowdown: '↓', arrowleft: '←', arrowright: '→', enter: 'Enter', ' ': 'Space' }
const cap = key => Object.hasOwn(symbols, key) ? symbols[key] : key.length === 1 ? key.toUpperCase() : key
const modifiers = new Set(['shift', 'control', 'alt', 'meta', 'tab', 'escape'])

export function bindingsFor(custom) {
  const owner = new Map()
  for (const [button, standard] of Object.entries(defaults)) {
    const override = custom?.[button.toLowerCase()]
    const keys = Array.isArray(override) && override.length ? override : standard
    for (const key of keys) {
      if (typeof key === 'string' && key && key.length <= 24 && !modifiers.has(key.toLowerCase())) owner.set(key.toLowerCase(), button)
    }
  }

  // The engine removes Shift and assigns P to Select after GB Studio installs its controls.
  owner.set('p', 'Select')
  const buttons = Object.fromEntries(Object.keys(defaults).map(name => [name, []]))
  for (const [key, button] of owner) buttons[button].push(cap(key))
  // Prefer the familiar primary key over displaying every alias for one game button.
  for (const [button, primary, alias] of [['A', 'Z', 'J'], ['B', 'X', 'K']]) {
    if (buttons[button].includes(primary) && buttons[button].includes(alias)) {
      buttons[button] = buttons[button].filter(key => key !== alias)
    }
  }
  return { buttons, owner }
}

const standard = bindingsFor()
export const BUTTON_KEYS = standard.buttons

export function gameKey(key, bindings = standard) {
  if (typeof key !== 'string') return null
  const name = key.toLowerCase()
  const button = bindings.owner.get(name)
  if (!button) return null
  return cap(name)
}

export function portableBindings(controls) {
  const owner = new Map()
  const buttons = Object.create(null)
  for (const [button, keys] of Object.entries(controls).slice(0, 16)) {
    if (!/^[a-z][a-z0-9_]{0,23}$/.test(button) || !Array.isArray(keys)) continue
    buttons[button] = []
    for (const key of keys.slice(0, 4)) {
      if (typeof key !== 'string' || !/^([a-z0-9 ]|arrow(up|down|left|right)|enter)$/.test(key)) continue
      owner.set(key, button)
      buttons[button].push(cap(key))
    }
  }
  return { owner, buttons }
}
