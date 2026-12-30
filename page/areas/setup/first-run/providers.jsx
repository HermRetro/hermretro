import { useEffect, useRef, useState } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { savedDraftModel, saveDraftModel, signedInProviders } from '#areas/models/index.js'
import { restartNeeded, RESTART_TO_LOAD } from './route.js'
import { useProviderCatalog } from './use-provider-catalog.js'
import { ProviderDefaults } from './provider-defaults.jsx'

export function ProviderPicker({ ctx, binding, request, selectModel, onDone, renderPicker }) {
  const [saving, setSaving] = useState(false)
  const [restart, setRestart] = useState(false)
  const [saveError, setSaveError] = useState('')
  const settings = !request
  const beforeLoad = async current => {
    if (request && await restartNeeded(binding)) {
      if (current()) setRestart(true)
      return false
    }
    return current()
  }
  const { catalog, busy, error, manage, invalidate, refresh } = useProviderCatalog(binding, { paused: restart, beforeLoad })

  // Discovery can continue during Skip. Only a new save or leaving the session retires this reply.
  const saves = useRef(0)
  useEffect(() => () => { saves.current++ }, [binding.data.session])
  const save = async pick => {
    if (!bindingCurrent(binding)) return
    const attempt = ++saves.current
    const current = () => attempt === saves.current
    setSaving(true)
    setSaveError('')
    try {
      selectModel?.(pick)
      if (pick) {
        saveDraftModel(ctx, pick)
        if (settings) void invalidate()
      }
      if (request) await request('finish_models', { session: binding.data.session, operation: binding.data.operation, snapshot: binding.data.snapshot })
      if (!current() || !bindingCurrent(binding)) return
      onDone()
    } catch (err) {
      if (current()) {
        if (err.code === 'UNKNOWN_ACTION') setRestart(true)
        else setSaveError(err.message)
      }
    } finally {
      if (current()) setSaving(false)
    }
  }

  if (restart) return <p role="alert">{RESTART_TO_LOAD}</p>
  return <section className={renderPicker ? 'cs-fr-models' : 'cs-fr-providers'} onKeyDown={event => {
    if (event.key !== 'Escape' && event.key !== 'Tab') event.stopPropagation()
  }}>
    <h2 className={renderPicker ? 'cs-sr' : undefined}>Model defaults</h2>
    {(saveError || error) && <p role="alert">{saveError || error}</p>}
    {busy && !catalog && <p role="status">Checking models…</p>}
    {!busy && !error && !catalog && !binding.data.studio_route && <p role="status">Connecting to the studio…</p>}
    <ProviderDefaults renderPicker={renderPicker} saved={savedDraftModel(ctx)} saving={saving} options={signedInProviders(catalog)} catalog={catalog} busy={busy}
      save={save} settings={settings} refresh={() => { setSaveError(''); refresh() }} manage={manage} />
  </section>
}
