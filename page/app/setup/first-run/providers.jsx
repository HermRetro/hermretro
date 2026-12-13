import { host, useEffect, useQueryClient, useRef, useState } from '#sdk'
import { ID, providerSettings } from '#app/ids.js'
import { savedDraftModel, saveDraftModel, signedInProviders } from '#app/models/default.js'
import { useModelReturn } from '#app/models/options.js'
import { ambientConnection } from '#app/routing.js'
import { bindingCurrent, restartNeeded, RESTART_TO_LOAD, studioModels } from './route.js'
import { ProviderDefaults } from './provider-defaults.jsx'

/** The installing profile may drive setup, but only the studio can supply models. */
export function ProviderPicker({ ctx, binding, request, selectModel, onDone }) {
  const [catalog, setCatalog] = useState(null)
  const [busy, setBusy] = useState(false)
  const [saving, setSaving] = useState(false)
  const [restart, setRestart] = useState(false)
  const [error, setError] = useState('')
  const client = useQueryClient()
  const cycle = useRef(0)
  const session = binding.data.session
  const settings = !request
  const ready = binding.data.studio_route
  const load = async refresh => {
    const read = ++cycle.current
    setBusy(true)
    setError('')
    try {
      if (request && await restartNeeded(binding)) {
        if (read === cycle.current) setRestart(true)
        return
      }
      if (!ready && !refresh) return
      const result = await studioModels(session, refresh)
      if (read !== cycle.current || !bindingCurrent(binding)) return
      setCatalog(result)
      if (refresh) void client.invalidateQueries({ queryKey: [ID, 'models', binding.route?.connectionId ?? ambientConnection()] })
    } catch (err) {
      if (read === cycle.current) {
        setCatalog(null)
        setError(err.message)
      }
    } finally {
      if (read === cycle.current) setBusy(false)
    }
  }
  useModelReturn(!busy && !saving && !restart && ready, () => load(false))
  useEffect(() => {
    void load(false)
    return () => { cycle.current++ }
  }, [session, ready])
  const save = async pick => {
    if (!bindingCurrent(binding)) return
    const attempt = ++cycle.current
    setSaving(true)
    setError('')
    try {
      selectModel?.(pick)
      if (pick) {
        saveDraftModel(ctx, pick)
        if (settings) void client.invalidateQueries({ queryKey: [ID, 'models', binding.route?.connectionId ?? ambientConnection()] })
      }
      if (request) await request('finish_models', { session, operation: binding.data.operation, snapshot: binding.data.snapshot })
      if (attempt !== cycle.current || !bindingCurrent(binding)) return
      onDone()
    } catch (err) {
      if (attempt === cycle.current) {
        if (err.code === 'UNKNOWN_ACTION') setRestart(true)
        else setError(err.message)
      }
    } finally {
      if (attempt === cycle.current) { setSaving(false); setBusy(false) }
    }
  }

  if (restart) return <p role="alert">{RESTART_TO_LOAD}</p>
  return <section className="cs-fr-providers" onKeyDown={event => {
    if (event.key !== 'Escape' && event.key !== 'Tab') event.stopPropagation()
  }}>
    <h2>Model defaults</h2>
    {error && <p role="alert">{error}</p>}
    {busy && <p role="status">Checking models…</p>}
    <ProviderDefaults saved={savedDraftModel(ctx)} saving={saving} options={signedInProviders(catalog)} catalog={catalog} busy={busy}
      save={save} settings={settings} refresh={() => load(true)}
      manage={() => host.navigate(providerSettings('accounts', undefined, binding.route?.connectionId ?? ambientConnection()))} />
  </section>
}
