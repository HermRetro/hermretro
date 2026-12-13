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
  const pending = useRef(null)
  const saves = useRef(0)
  const session = binding?.data.session
  const ready = binding?.data.studio_route
  const connection = binding?.route?.connectionId ?? ambientConnection()
  const invalidate = () => client.invalidateQueries({ queryKey: [ID, 'models', connection] })
  const manage = () => host.navigate(providerSettings('accounts', undefined, connection))

  const load = async refresh => {
    const read = { again: false }
    pending.current = read
    const current = () => pending.current === read
    setBusy(true)
    setError('')
    try {
      if (beforeLoad && !(await beforeLoad(current))) return
      if (!ready && !refresh) return
      const result = await studioModels(session, refresh)
      if (!current() || !bindingCurrent(binding)) return
      if (!read.again) setCatalog(result)
      if (refresh) void invalidate()
    } catch (err) {
      if (current() && !read.again) {
        setCatalog(null)
        setError(err.message)
      }
    } finally {
      if (current()) {
        pending.current = null
        if (read.again && bindingCurrent(binding)) void load(false)
        else setBusy(false)
      }
    }
  }
  // Focus and visibility can both signal the same return while the old catalog is in flight.
  useModelReturn(!paused && ready, () => {
    if (pending.current) pending.current.again = true
    else void load(false)
  })
  useEffect(() => {
    if (binding) void load(false)
    return () => { pending.current = null }
  }, [session, ready])

  // The studio can appear during a save. Only leaving this session or a newer save supersedes it.
  useEffect(() => () => { saves.current++ }, [session])
  const beginSave = () => {
    const attempt = ++saves.current
    pending.current = null
    setBusy(false)
    setError('')
    return () => attempt === saves.current
  }
  return { catalog, busy, error, manage, invalidate, refresh: () => load(true), beginSave }
}
