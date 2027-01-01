import { Button, Codicon } from '#sdk'
import { usePageArt } from '#core/art.js'
import { CartridgeButton, useGameImage } from '#areas/games/index.js'

export function ShareCartridge({ game }) {
  const image = useGameImage(game, true)
  const art = usePageArt()
  return <div aria-hidden="true" style={{ '--cs-cart': art ? `url("${art.cart}")` : undefined }}>
    {art ? <CartridgeButton disabled image={image} title={game.displayTitle || game.title} /> : <Codicon name="game" size={36} />}
  </div>
}

function Destination({ github }) {
  return <div className="cs-share-target">
    <svg viewBox="0 0 50 36" shapeRendering="crispEdges">
      <path fill="var(--share-fill)" stroke="currentColor" strokeWidth="1.5" d={github
        ? 'M6 32V30H3V27H1V17H3V14H6V12H11V8H14V5H17V3H21V1H30V3H34V5H37V8H39V13H44V15H47V18H49V27H47V30H44V32Z'
        : 'M2 32V4H20V6H23V9H48V32Z'} />
      <path fill="currentColor" opacity=".35" d="M7 26H43V29H7Z" />
    </svg>
    <Codicon name={github ? 'github' : 'desktop-download'} size={36} />
  </div>
}

function Route({ step }) {
  return <div className="cs-share-route">
    {step === 'creating' && <svg className="cs-share-gear" viewBox="0 0 16 16" fill="currentColor">
      <path fillRule="evenodd" d="M6 0H10V2H12V1H14V3H15V5H14V6H16V10H14V11H15V13H14V15H12V14H10V16H6V14H4V15H2V13H1V11H2V10H0V6H2V5H1V3H2V1H4V2H6ZM6 5V6H5V10H6V11H10V5Z" />
    </svg>}
    {['publishing', 'packing', 'saving'].includes(step) && ['accent', 'yellow', 'green'].map(color =>
      <svg key={color} className="cs-share-file" viewBox="0 0 14 16" shapeRendering="crispEdges">
        <path d="M1 1H9L13 5V15H1Z" fill={`var(--ui-${color})`} />
        <path d="M8 1V6H13V5H9V1ZM3 8H11V9H3ZM3 11H9V12H3Z" fill="var(--ui-bg-editor)" />
      </svg>)}
  </div>
}

const labels = {
  checking: ['Check files', 'Checking files…', 'Files checked'],
  creating: ['Create repository', 'Creating repository…', 'Repository created'],
  publishing: ['Upload game', 'Uploading…', 'Uploaded'],
  packing: ['Save files', 'Packing…', 'Exported'],
  saving: ['Save files', 'Saving…', 'Exported'],
  submitting: ['Submit listing', 'Submitting…']
}

function Stages({ github, progress, step }) {
  const stages = ['checking']
  if (step === 'creating' || progress?.create) stages.push('creating')
  if (step === 'packing') stages.push('packing')
  else stages.push(github ? 'publishing' : 'saving')
  // Submission has its own outcome in ShareResult, even when publishing succeeded.
  if (step === 'submitting' || (progress?.submit && step !== 'done')) stages.push('submitting')
  const active = step === 'done' ? stages.length : Math.max(0, stages.indexOf(step))
  return <ol className="cs-share-stages" aria-live="polite" aria-atomic="true">
    {stages.map((key, i) => {
      const phase = i < active ? 'complete' : i === active ? 'current' : 'next'
      const [next, current, complete] = labels[key]
      const working = step === 'starting' ? 'Starting…' : step === key ? current : 'Connecting…'
      return <li key={key} data-phase={phase} aria-current={i === active ? 'step' : undefined}>
        <span aria-hidden="true">{i < active ? <Codicon name="check" size={16} /> : i > active ? i + 1 : null}</span>
        {i < active ? complete : i === active ? working : next}
      </li>
    })}
  </ol>
}

export function ShareTransfer({ game, github, job, progress, error, cancel, cancelling, children }) {
  const step = job?.result ? 'done' : job?.step
  const format = job?.result?.format || progress?.format
  const destination = github ? 'GitHub' : format === 'zip' ? 'ZIP' : format === 'folder' ? 'Folder' : 'Export'
  return <div className="cs-share-transfer" data-step={step}>
    <div className="cs-share-scene">
      <div className="cs-share-flight" aria-hidden="true">
        <ShareCartridge game={game} />
        <Route step={step} />
        <Destination github={github} />
      </div>
      <h3>{game.displayTitle || game.title} <span>→</span> {destination}</h3>
    </div>
    <Stages github={github} progress={progress} step={step} />
    {step === 'packing' && Number.isFinite(job?.percent) && <div className="cs-share-meter">
      <progress aria-label="Export progress" max={100} value={job.percent} />
      <span>{job.percent}%</span>
    </div>}
    {step !== 'done' && error && <div role="alert">{error}</div>}
    {['starting', 'checking', 'packing'].includes(step) && <div className="cs-share-actions">
      <Button variant="outline" disabled={cancelling} onClick={() => void cancel()}>{cancelling ? 'Cancelling…' : 'Cancel'}</Button>
    </div>}
    {children}
  </div>
}
