import { host, useEffect, useQueryClient, useRef, useState } from '#sdk'
import { ID, providerSettings } from '#app/ids.js'
import { useModelReturn } from '#app/models/options.js'
import { ambientConnection } from '#app/routing.js'
import { bindingCurrent, studioModels } from './route.js'

/** The installing profile may drive setup, but only the studio can supply models. */
export function useProviderCatalog(binding, { paused, beforeLoad } = {}) {
  const [catalog, setCatalog] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const client = useQueryClient()
  const cycle = useRef(0)
  const session = binding?.data.session
  const ready = binding?.data.studio_route
  const connection = binding?.route?.connectionId ?? ambientConnection()
  const invalidate = () => client.invalidateQueries({ queryKey: [ID, 'models', connection] })
  const manage = () => host.navigate(providerSettings('accounts', undefined, connection))

  // Saving or skipping setup supersedes any catalog read still in progress.
  const begin = () => {
    const attempt = ++cycle.current
    setError('')
    return () => attempt === cycle.current
  }
  const load = async refresh => {
    const current = begin()
    setBusy(true)
    try {
      if (beforeLoad && !(await beforeLoad(current))) return
      if (!ready && !refresh) return
      const result = await studioModels(session, refresh)
      if (!current() || !bindingCurrent(binding)) return
      setCatalog(result)
      if (refresh) void invalidate()
    } catch (err) {
      if (current()) {
        setCatalog(null)
        setError(err.message)
      }
    } finally {
      if (current()) setBusy(false)
    }
  }
  useModelReturn(!busy && !paused && ready, () => load(false))
  useEffect(() => {
    if (binding) void load(false)
    return () => { cycle.current++ }
  }, [session, ready])

  const beginSave = () => {
    setBusy(false)
    return begin()
  }
  return { catalog, busy, error, manage, invalidate, refresh: () => load(true), beginSave }
}
