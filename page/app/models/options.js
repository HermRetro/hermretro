import { host, useMemo, useQuery, useQueryClient, useValue } from '#sdk'
import { callStudioOnly, fetchWhileCurrent } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { activeVisit, ambientStudioRevision, routeRevisions, routingVisit, studioConnection, studioTarget } from '#app/routing.js'
import { catalogRead } from './catalog.js'

/** `needed: false` reads nothing (the picker's draft before New Game). */
export function useModelOptions(runtime, needed = true, more = {}) {
  const owner = useValue(activeVisit)
  const gateway = useValue(host.state.gateway)
  const revision = useValue(routeRevisions)
  const studio = useValue(ambientStudioRevision)
  const target = studioTarget()
  const source = studioConnection()
  const key = [ID, 'models', source, runtime ?? 'profile']
  if (!runtime) key.push(owner.id, revision, studio)
  const current = () => studioConnection() === source && (runtime || (routingVisit() === owner && routeRevisions.get() === revision && ambientStudioRevision.get() === studio))
  const read = catalogRead(useQueryClient(), key, () => source, () => callStudioOnly('model.options', runtime ? { session_id: runtime } : {}, 30_000, { spawnPriority: 'foreground' }))

  const query = useQuery({
    ...read,
    // A remembered model can smooth an open chat’s picker but cannot authorize a new session.
    select: runtime ? read.select : data => data.latest ?? data.answer,
    queryFn: query => fetchWhileCurrent(query, current, read.queryFn),
    enabled: needed && gateway === 'open' && Boolean(target),
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    retry: 1,
    ...more
  })
  const data = useMemo(() => {
    if (runtime) return query.data
    if (query.isError || query.isPending || !query.data || !target) return null
    return { ...query.data, owner, revision, studio, source }
  }, [runtime, query.data, query.isError, query.isPending, target, owner, revision, studio, source])
  return { ...query, data }
}
