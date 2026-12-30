import { Codicon, useState } from '#sdk'
import { confirmedProvider, effortLevels, fixedEffort, hasFastMode, modelTitle } from '#areas/models/index.js'

export function ProviderDefaults({ options, catalog, save, refresh, manage, settings, busy, saving, saved, renderPicker }) {
  const [pick, setPick] = useState(saved?.provider ? saved : null)
  const resolved = confirmedProvider(catalog?.providers ?? [], pick?.provider ?? catalog?.provider)
  const preferred = options.includes(resolved) ? resolved : null
  const studio = pick ? preferred : preferred ?? options[0]
  const initial = preferred?.models.includes(catalog?.model) ? catalog.model : studio?.models[0]
  const model = pick ? (studio?.models.includes(pick.model) ? pick.model : '') : initial
  const caps = studio?.capabilities?.[model]
  const levels = !model || fixedEffort(caps) ? [] : effortLevels(caps)
  const selected = pick?.effort ?? ''
  const effort = renderPicker && !levels.some(([id]) => id === selected) ? '' : selected
  const valid = model && (!effort || levels.some(([id]) => id === effort))
  const choice = { provider: studio?.slug, model, ...(effort ? { effort } : {}),
    ...(pick?.fast && hasFastMode(studio?.slug, caps) ? { fast: true } : {}) }
  const submit = () => {
    if (!valid || busy || saving) return
    setPick(choice)
    save(choice)
  }
  const chooseProvider = provider => {
    const option = options.find(item => item.slug === provider)
    setPick({ provider, model: option.models[0] })
  }

  const connected = catalog?.providers.some(item => item?.authenticated)
  const why = busy ? 'Checking models…' : !studio ? 'Choose a provider' : !model ? 'Choose a model' : !valid ? 'Choose a reasoning level' : undefined
  if (renderPicker) {
    const choose = next => {
      setPick(next.model === model && next.provider === studio?.slug ? next : { ...next, effort: '' })
    }
    return <fieldset disabled={saving} title={saving ? 'Saving…' : undefined}>
      {!options.length && !busy && catalog &&
        <span role="status">{connected ? 'Connected · No models available' : 'No studio models available'}</span>}
      <div className="cs-fr-choice">
        {options.length ? renderPicker({
          options: { data: catalog, isFetching: busy }, pick: choice, onPick: choose, disabled: saving || busy, manage
        }) : <button type="button" className="cs-fr-action cs-fr-primary" onClick={manage}>
          {catalog && !connected ? 'Connect provider' : 'Manage in Hermes'}
        </button>}
        <button type="button" className="cs-fr-action" disabled={busy} title={busy ? 'Checking models…' : 'Refresh models'}
          onClick={refresh}><Codicon name="refresh" size={14} /><span className="cs-sr">Refresh models</span></button>
      </div>
      <div className="cs-fr-choice">
        <button type="button" className="cs-fr-action" onClick={() => save(null)}>Skip for now</button>
        {!!options.length && <button type="button" className="cs-fr-action cs-fr-primary" disabled={busy || !valid}
          title={why} onClick={submit}>Use for new games</button>}
      </div>
    </fieldset>
  }
  return <fieldset disabled={saving} title={saving ? 'Saving…' : undefined}>
    {options.length ? <>
      <label className="cs-fr-field">Provider
        <select value={studio?.slug ?? ''} onChange={e => chooseProvider(e.target.value)}>
          {!studio && <option disabled value="">Choose a provider</option>}
          {options.map(option => <option key={option.slug} value={option.slug}>{option.name || option.slug}</option>)}
        </select>
      </label>
      {studio && <label className="cs-fr-field">Default model
        <select value={model} onChange={e => setPick({ provider: studio.slug, model: e.target.value })}>
          {!model && <option disabled value="">Choose a model</option>}
          {studio.models.map(id => <option key={id} value={id}>{modelTitle(id)}</option>)}
        </select>
      </label>}
      {!!model && (!!levels.length || !valid) && <div className="cs-fr-field">Reasoning level
        <div role="group" aria-label="Reasoning level" className="cs-fr-efforts">
          {[['', 'Default'], ...levels].map(([id, label]) => <button key={id} aria-pressed={id === effort}
            onClick={() => setPick({ provider: studio.slug, model, effort: id })}>{label}</button>)}
        </div>
      </div>}
    </> : !busy && catalog && <p role="status">{connected ? 'Connected · No models available' : 'No studio models available'}</p>}
    <div className="cs-fr-actions">
      <button className={catalog && !connected ? 'cs-fr-primary' : undefined} onClick={manage}>
        {catalog && !connected ? 'Connect provider' : 'Manage in Hermes'}
      </button>
      <button disabled={busy} title={busy ? 'Checking models…' : undefined} onClick={refresh}>Refresh models</button>
      <button onClick={() => save(null)}>{settings ? 'Back' : 'Skip for now'}</button>
      {!!options.length && <button className="cs-fr-primary" disabled={busy || !valid} title={why}
        onClick={submit}>Use for new games</button>}
    </div>
  </fieldset>
}
