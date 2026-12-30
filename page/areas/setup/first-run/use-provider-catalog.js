import { useLayoutEffect, useQueryClient, useRef, useState } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { ID } from '#core/ids.js'
import { connectProvider, takeModelRefresh, useModelReturn } from '#areas/models/index.js'
import { ambientConnection } from '#core/routing.js'
import { studioModels } from './route.js'

/** The installing profile may drive setup, but only the studio can supply models. */
export function useProviderCatalog(binding, { paused, beforeLoad } = {}) {
  const [catalog, setCatalog] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const client = useQueryClient()
  const pending = useRef(null)
  const session = binding?.data.session
  const ready = binding?.data.studio_route
  const connection = binding?.route?.connectionId ?? ambientConnection()
  const invalidate = () => client.invalidateQueries({ queryKey: [ID, 'models', connection] })
  const connect = view => connectProvider(null, connection, view)()
  const manage = () => connect('accounts')

  const load = async refresh => {
    const read = { again: false }
    pending.current = read
    const current = () => pending.current === read
    setBusy(true)
    setError('')
    try {
      if (!ready && !refresh) return
      if (beforeLoad && !(await beforeLoad(current))) {
        read.again = false
        return
      }
      const returning = takeModelRefresh(connection)
      const result = await studioModels(binding, refresh || returning)
      if (!current() || !bindingCurrent(binding)) return
      if (!read.again) setCatalog(result)
      if (refresh || returning) void invalidate()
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
  // The picker can outlive its studio route. Retire the old choices before the next paint.
  useLayoutEffect(() => {
    setCatalog(null)
    if (binding) void load(false)
    return () => { pending.current = null }
  }, [session, ready, binding?.owner, connection, binding?.data.installation, binding?.data.snapshot, binding?.revision])

  return { catalog, busy, error, manage, connect, invalidate, refresh: () => load(true) }
}
