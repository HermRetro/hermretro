import { retryMissingPageArt } from '#core/art.js'
import { doctorQueryOptions, DOCTOR_QUERY, statusMatchesSelection, STATUS_QUERY } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { recoverPlayerOpens } from '#areas/player/index.js'
import { currentRouting, forgetRoute, routeStillPresent, routingVisit } from '#core/routing.js'

const backendQuery = query => [STATUS_QUERY[1], DOCTOR_QUERY[1]].includes(query.queryKey[1])

export async function refreshStudio(queryClient, status, isCurrentGateway) {
  if (!isCurrentGateway()) return
  const owner = routingVisit()
  const discovery = forgetRoute({ rescan: true })
  const current = () => currentRouting() === discovery
  await queryClient.invalidateQueries({ queryKey: [ID], predicate: backendQuery, refetchType: 'none' })
  if (!current()) return
  const refreshed = await status.refetch?.()
  if (!current()) return
  if (refreshed?.isSuccess && refreshed.data?.ok && refreshed.data.doctorTarget) {
    const { doctorTarget, routeRevision } = refreshed.data
    const routeCurrent = () => current() && routeStillPresent(owner, doctorTarget.route, routeRevision)
      && statusMatchesSelection(owner, doctorTarget)
    void retryMissingPageArt(queryClient)
    if (!refreshed.data.skip_gb_tools) void queryClient.prefetchQuery(doctorQueryOptions(refreshed.data))
    recoverPlayerOpens(queryClient, doctorTarget, routeCurrent)
  }
  void queryClient.invalidateQueries({ queryKey: [ID], predicate: query => !backendQuery(query) && query.queryKey[1] !== 'player' })
}
