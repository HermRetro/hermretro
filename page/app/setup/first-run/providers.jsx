import { host, useEffect, useQueryClient, useRef, useState } from '#sdk'
import { ID, providerSettings } from '#app/ids.js'
import { savedDraftModel, saveDraftModel, signedInProviders } from '#app/models/default.js'
import { ambientConnection } from '#app/routing.js'
import { bindingCurrent, studioModels } from './route.js'
import { ProviderDefaults } from './provider-defaults.jsx'

/** The installing profile may drive setup, but only the studio can supply models. */
export function ProviderPicker({ ctx, binding, request, onDone }) {
  const [catalog, setCatalog] = useState(null)
  const [busy, setBusy] = useState(false)
  const [saving, setSaving] = useState(false)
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
  useEffect(() => {
    if (ready) void load(false)
    return () => { cycle.current++ }
  }, [session, ready])
  const save = async pick => {
    if (!bindingCurrent(binding)) return
    const attempt = ++cycle.current
    setSaving(true)
    setError('')
    try {
      if (request) await request('finish_models', { session, operation: binding.data.operation, snapshot: binding.data.snapshot })
      if (attempt !== cycle.current || !bindingCurrent(binding)) return
      if (pick) saveDraftModel(ctx, pick)
      onDone()
    } catch (err) {
      if (attempt === cycle.current) setError(err.message)
    } finally {
      if (attempt === cycle.current) { setSaving(false); setBusy(false) }
    }
  }

  return <section className="cs-fr-providers">
    <h2>Model defaults</h2>
    {error && <p role="alert">{error}</p>}
    {busy && <p role="status">Checking models…</p>}
    <ProviderDefaults saved={savedDraftModel(ctx)} saving={saving} options={signedInProviders(catalog)} catalog={catalog} busy={busy}
      save={save} settings={settings} refresh={() => load(true)}
      manage={() => host.navigate(providerSettings('accounts', undefined, binding.route?.connectionId ?? ambientConnection()))} />
  </section>
}
