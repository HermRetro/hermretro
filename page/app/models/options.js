import { atom, host, useEffect, useLayoutEffect, useMemo, useRef, useQuery, useQueryClient, useValue } from '#sdk'
import { callStudioOnly, fetchWhileCurrent } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { activeVisit, ambientStudioRevision, routeRevisions, routingVisit, studioConnection, studioTarget } from '#app/routing.js'
import { catalogRead } from './catalog.js'

// A sign-in or plugin change may happen outside this window. Only refresh
// mounted pickers, and share a pending request with the other observers.
export function useModelReturn(active, refresh) {
  const action = useRef(refresh)
  action.current = refresh
  useEffect(() => {
    if (!active) return
    const refreshVisible = () => {
      if (document.visibilityState !== 'hidden') action.current()
    }
    window.addEventListener('focus', refreshVisible)
    document.addEventListener('visibilitychange', refreshVisible)
    return () => {
      window.removeEventListener('focus', refreshVisible)
      document.removeEventListener('visibilitychange', refreshVisible)
    }
  }, [active])
}

// One catalog per studio visit. A reply from before a trip to Settings may
// arrive after the user returns, so completion time cannot identify a visit.
let nextVisit = 0
const sessionCatalog = atom(0)

export function useDraftCatalogVisit(workspace, awaiting) {
  const visit = useMemo(() => atom(++nextVisit), [workspace, awaiting])
  useModelReturn(true, () => visit.set(++nextVisit))
  useLayoutEffect(() => () => visit.set(++nextVisit), [visit])
  return visit
}

/** `needed: false` reads nothing (the picker's draft before New Game). */
export function useModelOptions(runtime, needed = true, visit = sessionCatalog) {
  const owner = useValue(activeVisit)
  const gateway = useValue(host.state.gateway)
  const revision = useValue(routeRevisions)
  const studio = useValue(ambientStudioRevision)
  const target = studioTarget()
  const source = studioConnection()
  const client = useQueryClient()
  const generation = useValue(visit)
  const key = [ID, 'models', source, runtime ?? 'profile', owner.id, revision, studio, generation]
  const enabled = needed && gateway === 'open' && Boolean(target)
  const current = () => visit.get() === generation && studioConnection() === source && routingVisit() === owner && routeRevisions.get() === revision && ambientStudioRevision.get() === studio
  const read = catalogRead(client, key, () => source,
    () => callStudioOnly('model.options', runtime ? { session_id: runtime } : {}, 30_000, { spawnPriority: 'foreground' }), current)

  const query = useQuery({
    ...read,
    // A remembered model can smooth an open chat’s picker but cannot authorize a new session.
    select: runtime ? read.select : data => data.latest ?? data.answer,
    queryFn: query => fetchWhileCurrent(query, current, read.queryFn),
    enabled,
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 1
  })
  useModelReturn(enabled && visit === sessionCatalog, () => query.refetch?.({ cancelRefetch: false }))
  const version = client.getQueryState?.(key)?.dataUpdateCount
  const data = useMemo(() => {
    if (runtime) return query.data
    if (query.isError || query.isPending || !query.data || !target) return null
    // Acquiring a chat route can yield to a provider change after the click.
    const latest = () => {
      if (!current()) return false
      const state = client.getQueryState?.(key)
      return !client.getQueryState || (state?.status === 'success' && state.fetchStatus === 'idle' &&
        !state.isInvalidated && state.dataUpdateCount === version)
    }
    return { ...query.data, owner, revision, studio, source, latest }
  }, [runtime, query.data, query.isError, query.isPending, target, owner, revision, studio, source, version, visit, generation])
  return { ...query, data }
}
