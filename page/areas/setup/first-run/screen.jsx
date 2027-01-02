import { Codicon, useState } from '#sdk'
import { formatBytes } from '#core/format.js'
import { Working } from '#shared/ui/working.js'
import { InstallStatus } from './install-status.jsx'
import { LegacyGateway } from './legacy-gateway.js'
import { repairable } from './route.js'
import { SetupFrame, SetupRow, StudioProgress } from './setup-frame.jsx'
import { SetupWizard } from './setup-wizard.jsx'
import { guided } from './use-first-run.js'
import { EngineManager } from '#areas/setup/engines/manager.jsx'

const message = {
  checking: 'Checking HermRetro…', connect: 'Connecting to the studio…',
  offline: 'Reconnect to Hermes to continue.', conflict: 'A different profile already uses the name hermretro.',
  repair_profile: 'The HermRetro studio profile needs repair.'
}

function Welcome({ manifest, blocker, begin, busy, reload }) {
  return <>
    <SetupRow icon="terminal" label="Create studio profile">hermretro</SetupRow>
    {manifest && <>
      <details className="cs-fr-parts">
        <summary><SetupRow icon="tools" label="Game tools">
          {formatBytes(manifest.bytes, { approx: !manifest.exact })} download <Codicon name="chevron-down" size={13} />
        </SetupRow></summary>
        {manifest.items?.map(item => <div key={item.id}>{item.name}<span>{formatBytes(item.bytes)}</span></div>)}
      </details>
      <SetupRow icon="save" label="Disk space">{formatBytes(manifest.disk_bytes, { approx: true })} required</SetupRow>
    </>}
    {blocker && <div role="alert">{blocker.error} <button onClick={reload}>Check again</button></div>}
    <button className="cs-fr-primary" disabled={busy || !!blocker} title={blocker?.error} onClick={begin}>
      {busy ? 'Starting setup…' : 'Start setup'}<Codicon name="arrow-right" size={16} />
    </button>
  </>
}

export function FirstRunScreen({ flow, ctx }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const act = async fn => {
    if (busy) return
    setBusy(true)
    setError('')
    try { await fn(); flow.reload() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const { state, data } = flow
  if (state === 'checking') return <main className="cs-fr" data-scene={state}><Working quiet>{message.checking}</Working></main>
  if (state === 'installing' && guided(data)) {
    if (data.choosing_engines) return <SetupFrame flow={flow} step={1} title="Choose your " accent="engines">
      {data.studio_route ? <EngineManager key={ctx.workspace} flow={flow} /> : <StudioProgress connecting />}
    </SetupFrame>
    return <SetupWizard key={ctx.workspace} ctx={ctx} flow={flow} />
  }
  const welcome = state === 'welcome'
  const ready = state === 'ready'
  const preparing = state === 'profile'
  return <SetupFrame flow={flow} step={ready ? 4 : data?.completed ? 3 : 0} hero={welcome || ready || preparing}
    title={ready ? 'Ready to ' : preparing ? 'Preparing your ' : 'Set up Herm'}
    accent={ready ? data.play_only ? 'play!' : 'build!' : preparing ? 'studio' : 'Retro'}>
    {welcome ? <Welcome manifest={!data.engine_catalog && data.manifest}
      blocker={!data.engine_catalog || data.blocker?.code === 'UNSUPPORTED_PLATFORM' ? data.blocker : null}
      busy={busy} reload={flow.reload}
      begin={() => act(() => flow.request('begin', data.engine_catalog ? { guided: true, choose_engines: true } : { guided: true }))} /> :
      state === 'legacy' ? <LegacyGateway binding={flow.binding} reload={flow.reload} /> :
      preparing ? <StudioProgress /> :
      <section className="cs-fr-state">
        <h2 role="status">{ready ? data.play_only ? 'Opening Games…' : 'Opening New Game…' : message[state] ?? (state === 'installing' ? 'Game tools' : 'Setup unavailable')}</h2>
        {!flow.progress && repairable(data) && <button disabled={busy} onClick={() => act(() => flow.request('repair_profile', {}, 240_000))}>
          {busy ? 'Repairing…' : 'Repair studio profile'}</button>}
        {state === 'conflict' && data.adoptable && <button disabled={busy} onClick={() => act(flow.adopt)}>
          {busy ? 'Connecting…' : 'Use this profile'}</button>}
        {['error', 'offline', 'conflict'].includes(state) && <button onClick={flow.reload}>Check again</button>}
      </section>}
    {(error || (!flow.progress && flow.error)) && <p role="alert">{error || flow.error}</p>}
    {flow.progress && <InstallStatus flow={flow} key={data.operation} />}
  </SetupFrame>
}
