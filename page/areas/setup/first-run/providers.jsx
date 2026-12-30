import { useState } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { savedDraftModel, saveDraftModel, signedInProviders } from '#areas/models/index.js'
import { useProviderCatalog } from './use-provider-catalog.js'
import { ProviderDefaults } from './provider-defaults.jsx'

export function ProviderPicker({ ctx, binding, onDone }) {
  const [saving, setSaving] = useState(false)
  const { catalog, busy, error, manage, invalidate, refresh } = useProviderCatalog(binding)
  const save = pick => {
    if (!bindingCurrent(binding)) return
    setSaving(true)
    if (pick) {
      saveDraftModel(ctx, pick)
      void invalidate()
    }
    onDone()
  }
  return <section className="cs-fr-providers" onKeyDown={event => {
    if (event.key !== 'Escape' && event.key !== 'Tab') event.stopPropagation()
  }}>
    <h2>Model defaults</h2>
    {error && <p role="alert">{error}</p>}
    {busy && !catalog && <p role="status">Checking models…</p>}
    {!busy && !error && !catalog && !binding.data.studio_route && <p role="status">Connecting to the studio…</p>}
    <ProviderDefaults saved={savedDraftModel(ctx)} saving={saving} options={signedInProviders(catalog)} catalog={catalog} busy={busy}
      save={save} refresh={refresh} manage={manage} />
  </section>
}
