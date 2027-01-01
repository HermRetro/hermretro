import { useLayoutEffect, useQueryClient, useRef, useState } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { ID } from '#core/ids.js'
import { connectProvider, signedInProviders, takeModelRefresh, useModelReturn } from '#areas/models/index.js'
import { ambientConnection } from '#core/routing.js'
import { studioModels } from './route.js'

/** The installing profile may drive setup, but only the studio can supply models. */
export function useProviderCatalog(binding, { paused, beforeLoad, warmEmpty = false } = {}) {
  const [catalog, setCatalog] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const client = useQueryClient()
  const pending = useRef(null)
  const followUp = useRef(null)
  const session = binding?.data.session
  const ready = binding?.data.studio_route
  const connection = binding?.route?.connectionId ?? ambientConnection()
  const invalidate = () => client.invalidateQueries({ queryKey: [ID, 'models', connection] })
  const retire = () => {
    clearTimeout(followUp.current)
    pending.current = null
  }
  const connect = view => {
    retire()
    setBusy(false)
    connectProvider(null, connection, view)()
  }
  const manage = () => connect('accounts')
  const replace = result => {
    setCatalog(result)
    void invalidate()
  }

  const load = async reason => {
    clearTimeout(followUp.current)
    const read = { returned: reason === 'return', again: false }
    pending.current = read
    const current = () => pending.current === read
    setBusy(true)
    setError('')
    try {
      if (!ready && reason !== 'refresh') return
      if (beforeLoad && !(await beforeLoad(current))) {
        read.again = false
        return
      }
      const returning = takeModelRefresh(connection)
      // If the return arrived during the restart check, the catalog request is still fresh.
      read.returned ||= returning || read.again
      read.again = false
      const refresh = reason === 'refresh' || returning
      const result = await studioModels(binding, refresh)
      if (!current() || !bindingCurrent(binding)) return
      if (refresh) void invalidate()
      if (read.again) return
      setCatalog(result)
      // A normal read lets Hermes warm an empty catalog in the background. Check once,
      // without forcing network discovery or polling a studio that has no accounts.
      if (warmEmpty && !refresh && reason !== 'follow-up' &&
          result.providers.some(row => row.authenticated) && !signedInProviders(result).length) {
        followUp.current = setTimeout(() => {
          if (bindingCurrent(binding) && document.visibilityState !== 'hidden') void load('follow-up')
        }, 2000)
      }
    } catch (err) {
      if (current() && !read.again) {
        if (reason !== 'follow-up') setCatalog(null)
        setError(err.message)
      }
    } finally {
      if (current()) {
        pending.current = null
        if (read.again && bindingCurrent(binding)) void load('return')
        else setBusy(false)
      }
    }
  }
  // Focus and visibility can announce the same return. Only replace a read from before it.
  useModelReturn(!paused && ready, () => {
    const read = pending.current
    if (!read) void load('return')
    else if (!read.returned) read.again = true
  })
  // The picker can outlive its studio route. Retire the old choices before the next paint.
  useLayoutEffect(() => {
    setCatalog(null)
    if (binding) void load()
    else setBusy(false)
    const leave = () => {
      if (pending.current) pending.current.returned = false
    }
    window.addEventListener('blur', leave)
    return () => {
      window.removeEventListener('blur', leave)
      retire()
    }
  }, [session, ready, binding?.owner, connection, binding?.data.installation, binding?.data.snapshot, binding?.revision])

  return { catalog, busy, error, manage, connect, invalidate, replace, refresh: () => load('refresh') }
}
