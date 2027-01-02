import { Codicon, useEffect, useMemo, useRef, useState } from '#sdk'
import { SetupIcon } from './setup-icon.jsx'
import { bindingCurrent, requestAt } from '#core/binding.js'
import { RPC_FIRST_RUN } from '#core/rpc.js'
import { workspaceKey } from '#core/workspace.js'
import { remember, stored } from '#shared/storage.js'
import {
  allowedDraft, confirmedProvider, effortLevels, fixedEffort, modelTitle, ProviderMark, providerMark,
  savedDraftModel, saveDraftModel, signedInProviders
} from '#areas/models/index.js'
import { SetupFrame, SetupRow, StudioProgress } from './setup-frame.jsx'
import { InstallStatus, installStopped } from './install-status.jsx'
import { RESTART_TO_LOAD, restartNeeded, studioModels } from './route.js'
import { useProviderCatalog } from './use-provider-catalog.js'

const methods = [
  ['accounts', 'Sign in', 'account'],
  ['keys', 'API key', 'key'],
  ['custom-endpoints', 'Custom endpoint', 'server']
]

function Mark({ provider }) {
  return <ProviderMark slug={provider.slug} letters={providerMark(provider.name || provider.slug)} className="cs-fr-mark" />
}

function Providers({ options, add, setAdd, connect, choose, preferred }) {
  return add ? <>
    {methods.map(([view, label, icon]) => <button key={view} className="cs-fr-option" onClick={() => connect(view)}>
      <SetupIcon name={icon} /><span>{label}</span><Codicon name="link-external" size={14} />
    </button>)}
    {!!options.length && <button onClick={() => setAdd(false)}><Codicon name="arrow-left" size={14} />Back</button>}
  </> : <>
    <div className="cs-fr-list">
      {options.map(row => <button key={row.slug} className="cs-fr-option" onClick={() => choose(row)}
        data-preferred={row === preferred} title={row.slug}>
        <Mark provider={row} /><span>{row.name || row.slug}</span>
        <small>{row.models.length} {row.models.length === 1 ? 'model' : 'models'}</small>
        <Codicon name="chevron-right" size={16} />
      </button>)}
    </div>
    <button className="cs-fr-secondary" onClick={() => setAdd(true)}><Codicon name="add" size={15} />Add provider</button>
  </>
}

function levelsFor(provider, model) {
  const caps = provider?.capabilities?.[model]
  return !caps || fixedEffort(caps) ? [] : effortLevels(caps)
}

function Models({ provider, pick, change, back, submit, busy }) {
  const [search, setSearch] = useState(null)
  const levels = levelsFor(provider, pick.model)
  const needle = search?.trim().toLowerCase() ?? ''
  const choices = useMemo(() => {
    const labels = new Map()
    const rows = provider.models.map(id => {
      const label = modelTitle(id)
      labels.set(label, (labels.get(label) ?? 0) + 1)
      return { id, label }
    })
    return rows.map(({ id, label }) => ({
      id, label: labels.get(label) > 1 ? id : label, search: (id + ' ' + label).toLowerCase()
    }))
  }, [provider])
  const models = choices.filter(row => row.search.includes(needle))
  const selected = provider.models.includes(pick.model)
  const current = useRef(null)
  function clearSearch(event) {
    if (event.key !== 'Escape' || event.nativeEvent.isComposing || !search) return
    event.preventDefault()
    event.stopPropagation()
    setSearch('')
  }
  useEffect(() => { current.current?.scrollIntoView?.({ block: 'nearest' }) }, [provider.slug])
  return <>
    {(provider.models.length > 6 || search !== null) && <input type="search" aria-label="Search models" placeholder="Search models"
      value={search ?? ''} onKeyDown={clearSearch} onChange={event => setSearch(event.target.value)} />}
    <div className="cs-fr-list" role="group" aria-label="Default model" aria-busy={busy}>
      {models.map(({ id, label }) =>
        <button className="cs-fr-option" key={id} aria-pressed={pick.model === id} title={id}
          ref={pick.model === id ? current : undefined} onClick={() => { if (pick.model !== id) change({ provider: provider.slug, model: id }) }}>
          <i className="cs-fr-radio" aria-hidden="true" />
          <span>{label}</span>
        </button>)}
      {!models.length && <span role="status">No matching models</span>}
    </div>
    {selected && !!levels.length && <details className="cs-fr-parts cs-fr-reason">
      <summary>Reasoning effort <b>{levels.find(([key]) => key === pick.effort)?.[1] ?? 'Default'}</b></summary>
      <div className="cs-fr-efforts">{[['', 'Default'], ...levels].map(([key, label]) =>
        <button key={key} aria-pressed={key === (pick.effort ?? '')} onClick={() => change({ ...pick, effort: key })}>{label}</button>)}</div>
    </details>}
    <div className="cs-fr-actions">
      <button onClick={back}><Codicon name="arrow-left" size={14} />Back</button>
      <button className="cs-fr-primary" disabled={busy || !models.some(row => row.id === pick.model)} onClick={submit}>
        Continue<Codicon name="arrow-right" size={16} /></button>
    </div>
  </>
}

function Checks({ flow, provider, pick, change, saving, error, retry }) {
  const { data, progress, failedCheck } = flow
  const installed = progress?.state === 'done' && !flow.retry
  const playFailed = failedCheck?.code === 'PLAYTEST_FAILED'
  const buildFailed = failedCheck?.code === 'TEST_BUILD_FAILED'
  const passed = data.game_checked
  const waiting = !installed || !!failedCheck
  const checkingModel = passed && !saving && !error
  const row = (label, icon, ok, failed) => <SetupRow label={label} icon={icon}
    state={ok ? 'done' : failed ? 'failed' : waiting ? 'waiting' : 'busy'}>
    {ok ? 'Passed' : failed ? 'Failed' : waiting ? 'Waiting' : 'Checking'}
  </SetupRow>
  return <>
    <SetupRow label="Studio profile" icon="terminal" state="done">Ready</SetupRow>
    <SetupRow label={modelTitle(pick.model)} icon={<Mark provider={provider} />} state={saving ? 'done' : checkingModel ? 'busy' : undefined}>
      {saving ? 'Available' : checkingModel ? 'Checking' : 'Selected'}</SetupRow>
    {data.portable_setup ? <SetupRow label="Engine packages" icon="tools" state="done">Verified</SetupRow> : <>
    <SetupRow label="Game tools" icon="tools" state={installed ? 'done' : flow.retry ? 'failed' : 'busy'}>
      {installed ? 'Installed' : installStopped(progress) || (flow.retry ? 'Repair needed' : 'Installing')}</SetupRow>
    {row('Test build', 'chip', passed || playFailed, buildFailed)}
    {row('Playtest', 'play', passed, playFailed)}
    </>}
    {failedCheck && <p role="alert">{failedCheck.code === 'UNKNOWN_ACTION' ? RESTART_TO_LOAD : failedCheck.message}</p>}
    <div className="cs-fr-between">
      <button disabled={saving} onClick={change}><Codicon name="arrow-left" size={14} />Change model</button>
      {failedCheck ? <button onClick={flow.reload}>Retry checks</button> : error && <button onClick={retry}>Check again</button>}
    </div>
  </>
}

// Only the studio catalog can confirm a choice. Keep the pending IDs across a pause or a trip to Hermes.
export function SetupWizard({ flow, ctx }) {
  const { binding, data, reload } = flow
  const key = workspaceKey(ctx, 'setupChoice')
  const [pick, setPick] = useState(() => stored(ctx, key))
  const [checking, setChecking] = useState(!!pick?.model)
  const [adding, setAdding] = useState(false)
  const [restart, setRestart] = useState(false)
  const [error, setError] = useState('')
  const [phase, setPhase] = useState(null)
  const [retry, setRetry] = useState(0)
  const beforeLoad = async current => {
    if (await restartNeeded(binding)) {
      if (current()) setRestart(true)
      return false
    }
    if (current()) setRestart(false)
    return current()
  }
  const { catalog, busy, refresh, connect, replace, error: loadError } = useProviderCatalog(binding, {
    paused: restart || !!phase, beforeLoad, warmEmpty: true
  })
  const options = signedInProviders(catalog)
  const provider = options.find(row => row.slug === pick?.provider)
  const saved = savedDraftModel(ctx)
  const preferred = confirmedProvider(options, saved.provider) ?? confirmedProvider(options, catalog?.provider)
  if (preferred) options.unshift(...options.splice(options.indexOf(preferred), 1))
  const choose = row => {
    const prior = [pick, saved, catalog].find(item => confirmedProvider(options, item?.provider) === row && row.models.includes(item?.model))
    const model = prior?.model ?? row.models[0]
    const effort = levelsFor(row, model).some(([id]) => id === prior?.effort) ? prior.effort : ''
    edit({ provider: row.slug, model, effort })
  }
  const edit = next => {
    remember(ctx, key, null)
    setChecking(false)
    setPick(next)
    setError('')
  }
  const present = !!provider && allowedDraft(catalog, pick)
  const missing = !!catalog && !!pick && !present
  useEffect(() => {
    if (missing && checking) {
      remember(ctx, key, null)
      setChecking(false)
    }
  }, [missing, checking, key])
  const review = checking && present
  const ready = review && data.studio_route && (data.portable_setup || (data.game_checked && flow.progress?.state === 'done')) &&
    !flow.retry && !flow.error && !busy && !restart
  useEffect(() => {
    if (!ready) { setPhase(null); return }
    let current = true
    const { session, snapshot, operation } = data
    async function finish() {
      try {
        const result = await studioModels(binding, true)
        if (!current || !bindingCurrent(binding)) return
        const row = confirmedProvider(result.providers, pick.provider)
        if (!allowedDraft(result, pick) || (pick.effort && !levelsFor(row, pick.model).some(([id]) => id === pick.effort))) {
          edit(null)
          setError('That model is no longer available. Choose another model.')
          replace(result)
          return
        }
        setPhase('saving')
        const choice = { provider: pick.provider, model: pick.model, ...(pick.effort ? { effort: pick.effort } : {}) }
        saveDraftModel(ctx, choice)
        const done = await requestAt(binding, RPC_FIRST_RUN, { action: 'verify', session, operation, snapshot, model_confirmed: true })
        if (!current || !bindingCurrent(binding)) return
        if (!done.completed || done.state !== 'ready' || done.session !== session || done.operation !== operation ||
            done.installation !== data.installation || !done.studio_route || done.snapshot !== snapshot) {
          throw new Error('Setup changed. Check again.')
        }
        remember(ctx, key, null)
        reload()
      } catch (err) {
        if (!current) return
        setPhase(null)
        if (err.code === 'SETUP_CHANGED') reload()
        else setError(err.message)
      }
    }
    setError('')
    setPhase('confirming')
    void finish()
    return () => { current = false }
  }, [ready, pick, retry, data.session, data.snapshot, data.operation, binding.owner, binding.revision])

  if (!data.studio_route) return <SetupFrame flow={flow} hero title="Preparing your " accent="studio">
    <StudioProgress connecting />
    <InstallStatus flow={flow} key={data.operation} />
  </SetupFrame>

  const add = adding || !options.length
  const title = review ? ['Final ', 'checks'] : provider ? ['Choose a ', 'model'] :
    add && catalog ? ['Connect a ', 'provider'] : ['Choose a ', 'provider']
  return <SetupFrame flow={flow} step={review ? 3 : provider ? 2 : 1} title={title[0]} accent={title[1]}>
    {(restart || error || loadError || missing) && <p role="alert">{restart ? RESTART_TO_LOAD : error || loadError ||
      (provider ? 'That model is no longer available.' : 'That provider is no longer available.')}</p>}
    {!restart && (review ?
      <Checks flow={flow} provider={provider} pick={pick} saving={phase === 'saving'} error={error}
        change={() => edit(pick)} retry={() => setRetry(n => n + 1)} /> : <>
      <div className="cs-fr-between">
        {provider ? <strong><Mark provider={provider} />{provider.name || provider.slug}</strong> :
          <strong>{add && catalog ? 'Connect through Hermes' : 'Available in Hermes'}</strong>}
        <button disabled={busy} aria-busy={busy} aria-label="Refresh models" onClick={() => { setAdding(false); setError(''); refresh() }}>
          <Codicon name="refresh" size={14} spinning={busy} />Refresh</button>
      </div>
      {busy && !catalog && <span role="status">Checking models…</span>}
      {!busy && !options.length && catalog?.providers.some(row => row.authenticated) &&
        <span role="status">Connected · No models available</span>}
      {provider ? <Models provider={provider} pick={pick} change={edit} back={() => edit(null)} busy={busy}
        submit={() => { remember(ctx, key, pick); setChecking(true) }} /> :
        catalog && <Providers options={options} preferred={preferred} choose={choose} add={add} setAdd={setAdding}
          connect={view => { setAdding(false); connect(view) }} />}
    </>)}
    {!data.portable_setup && (!review || flow.retry || flow.error || flow.progress?.state !== 'done') && <InstallStatus flow={flow} key={data.operation} />}
  </SetupFrame>
}
