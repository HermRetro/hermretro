import { useState } from '#sdk'
import { confirmedProvider } from '#app/models/selection.js'
import { effortLevels, fixedEffort, modelTitle } from '#app/models/names.js'

export function ProviderDefaults({ options, catalog, save, refresh, manage, settings, busy, saving, saved }) {
  const [pick, setPick] = useState(saved?.provider ? saved : null)
  const resolved = confirmedProvider(catalog?.providers ?? [], pick?.provider ?? catalog?.provider)
  const preferred = options.includes(resolved) ? resolved : null
  const studio = pick ? preferred : preferred ?? options[0]
  const initial = preferred?.models.includes(catalog?.model) ? catalog.model : studio?.models[0]
  const model = pick ? (studio?.models.includes(pick.model) ? pick.model : '') : initial
  const caps = studio?.capabilities?.[model]
  const levels = !model || fixedEffort(caps) ? [] : effortLevels(caps)
  const effort = pick?.effort ?? ''
  const valid = model && (!effort || levels.some(([id]) => id === effort))
  const submit = () => {
    if (!valid) return
    const choice = { provider: studio.slug, model, ...(effort ? { effort } : {}) }
    setPick(choice)
    save(choice)
  }
  const chooseProvider = provider => {
    const option = options.find(item => item.slug === provider)
    setPick({ provider, model: option.models[0] })
  }

  return <fieldset disabled={saving}>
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
    </> : !busy && catalog && <p role="status">No studio models available</p>}
    <div className="cs-fr-actions">
      <button onClick={manage}>Manage in Hermes</button>
      <button disabled={busy} onClick={refresh}>Refresh models</button>
      <button onClick={() => save(null)}>{settings ? 'Back' : 'Skip for now'}</button>
      {!!options.length && <button className="cs-fr-primary" disabled={busy || !valid}
        onClick={submit}>Use for new games</button>}
    </div>
  </fieldset>
}
