import { Codicon, useEffect, useState } from '#sdk'
import { BUTTON_KEYS } from '#shared/player/keys.js'
import { CMD, FROM_FRAME, TO_FRAME } from '#shared/player/protocol.js'

const directions = ['Left', 'Up', 'Down', 'Right']
const buttons = ['A', 'B', 'Start', 'Select']

function rows(controls, bindings) {
  const labels = new Map(Object.entries(controls ?? {}).filter(([, label]) => typeof label === 'string' && label.trim())
    .map(([button, label]) => [button.toLowerCase().trim(), label.trim().charAt(0).toUpperCase() + label.trim().slice(1)]))
  const action = button => labels.get(button.toLowerCase())
  const groups = new Map()

  for (const name of directions) {
    if (!bindings[name].length) continue
    const label = action(name) || action('D-pad')
    if (!groups.has(label)) groups.set(label, [])
    groups.get(label).push(name)
  }

  const movement = [...groups].flatMap(([label, names]) => {
    const standard = names.every(name => bindings[name].join() === BUTTON_KEYS[name].join())
    if (!standard) return names.map(button => ({ label, button, keys: [bindings[button]] }))
    return {
      label, button: names.length === 4 ? 'D-pad' : names.join(' / '),
      keys: [0, 1].map(i => names.map(name => bindings[name][i]))
    }
  })

  return [...movement, ...buttons.filter(name => bindings[name].length).map(name => ({
    button: name.length === 1 ? name + ' button' : name, label: action(name), keys: [bindings[name]]
  }))]
}

export function PcControls({ controls, bindings = BUTTON_KEYS, frameRef, active }) {
  const [all, setAll] = useState(false)
  const [held, setHeld] = useState([])

  useEffect(() => {
    if (!active) {
      setHeld([])
      return undefined
    }

    const subscribe = on => {
      try {
        frameRef.current?.contentWindow?.postMessage({ cs: TO_FRAME, type: CMD.KEYS, on }, '*')
      } catch {
        // the frame is gone or still loading
      }
    }

    const listen = event => {
      if (!frameRef.current || event.source !== frameRef.current.contentWindow) return
      const data = event.data
      if (data?.cs === FROM_FRAME.KEYS && Array.isArray(data.keys)) setHeld(data.keys.slice(0, 12))
      if (data?.cs === FROM_FRAME.LISTENING) {
        setHeld([])
        subscribe(true)
      }
    }

    subscribe(true)
    window.addEventListener('message', listen)
    return () => {
      window.removeEventListener('message', listen)
      subscribe(false)
    }
  }, [active, frameRef])

  const bindingsList = rows(controls, bindings)
  const actions = bindingsList.filter(row => row.label)
  const compact = !all
  return <aside className="cs-pc" aria-label="PC controls">
    {(compact && actions.length ? actions : bindingsList).map(({ label, button, keys }) =>
      <div className="cs-pc-row" key={button}>
        <div className="cs-pc-name" title={button}>{label || button}
          {!compact && label && label !== button ? <span>{button}</span> : null}
        </div>
        <div className="cs-pc-caps">
          {(compact ? keys.slice(0, 1) : keys).map(group =>
            <div key={group[0]}>
              {group.map((key, index) => <kbd className={active && (compact ? keys.some(row => held.includes(row[index])) : held.includes(key)) ? 'held' : ''} key={key}>{key}</kbd>)}
            </div>
          )}
        </div>
      </div>
    )}
    <button type="button" className="cs-b-link" aria-expanded={all} onClick={() => setAll(!all)}>
      {all ? 'Game controls' : 'All keys'}<Codicon name={all ? 'chevron-up' : 'chevron-right'} size={12} />
    </button>
  </aside>
}
