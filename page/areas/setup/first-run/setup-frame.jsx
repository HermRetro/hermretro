import { Codicon, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { SetupIcon } from './setup-icon.jsx'
import { Background } from '#core/background.js'
import { ngFrames } from '#shared/art/girl.js'
import cartridge from '#shared/art/setup-cartridge.png'

const standard = ['Studio', 'Provider', 'Model', 'Checks']
const managed = ['Studio', 'Engines', 'Provider', 'Model', 'Checks']
let poses

function pixelPath(rows, color) {
  return rows.map((row, y) => [...row.matchAll(new RegExp(color + '+', 'g'))]
    .map(({ index: x, 0: run }) => 'M' + x + ' ' + y + 'h' + run.length + 'v1h-' + run.length + 'z').join('')).join('')
}

function Guide({ step, steps }) {
  poses ??= ngFrames()
  const pose = step === steps.length ? poses.cheer[0] : poses.idle[0]
  return <div className="cs-fr-map">
    <div className="cs-fr-actor" style={{ left: (100 / steps.length * (Math.min(step, steps.length - 1) + 0.5)) + '%' }} aria-hidden="true">
      <svg viewBox="0 0 30 40" shapeRendering="crispEdges" key={step}>
        <path fill="black" d={pixelPath(pose, 'K')} />
        <path fill="white" d={pixelPath(pose, 'W')} />
      </svg>
    </div>
    <ol aria-label="Setup progress">
      {steps.map((name, i) => <li key={name} aria-current={step === i ? 'step' : undefined} data-done={i < step}>
        <span aria-hidden="true">{i < step ? <Codicon name="check" size={15} /> : i + 1}</span>{name}
      </li>)}
    </ol>
  </div>
}

export function SetupFrame({ flow, step = 0, title, accent, children, hero = false }) {
  const steps = flow.data?.engine_catalog || flow.data?.engine_step ? managed : standard
  const current = steps === managed && step && !flow.data.choosing_engines ? step + 1 : step
  const heading = useRef(null)
  useLayoutEffect(() => {
    if (flow.state !== 'welcome') heading.current?.focus({ preventScroll: true })
  }, [step, title, accent])
  return <main className="cs-fr cs-b-attract" data-scene={flow.state} data-step={step}>
    <Background id="platformer" />
    <Guide steps={steps} step={current} />
    <div className="cs-fr-welcome">
      {hero && <div className="cs-fr-hero"><img src={cartridge} alt="" /></div>}
      <h1 className="cs-fr-title cs-word cs-title" ref={heading} tabIndex={-1}>{title}<span className="cs-accent">{accent}</span></h1>
      <div className="cs-fr-panel">{children}</div>
    </div>
  </main>
}

export function StudioProgress({ connecting = false }) {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000)
    return () => clearInterval(timer)
  }, [])
  return <SetupRow label="Studio profile" icon="terminal" state="busy">
    <span role="status">{connecting ? 'Connecting' : 'Preparing'}</span>{seconds >= 5 && <span role="timer">{seconds}s</span>}
  </SetupRow>
}

export function SetupRow({ icon, label, children, state }) {
  return <div className="cs-fr-line">
    {typeof icon === 'string' ? <SetupIcon name={icon} /> : icon}
    <span>{label}</span>
    <span className="cs-fr-detail" data-state={state}>
      {state === 'done' && <Codicon name="check" size={14} />}
      {state === 'busy' && <i className="cs-fr-spinner" aria-hidden="true" />}
      {children}
    </span>
  </div>
}
