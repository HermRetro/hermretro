import { useQuery, useQueryClient } from '#sdk'
import { useVisibleRefresh } from '#shared/ui/time.js'
import { callStudioOnly } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { RPC_GAME_INSTALL } from '#core/rpc.js'

export function useCatalogue(viaProfile) {
  const client = useQueryClient()
  const query = useQuery({
    queryKey: [ID, 'discoverList', viaProfile],
    queryFn: async ({ queryKey }) => {
      const previous = client.getQueryData(queryKey)
      const since = previous?.revision
      const answer = await callStudioOnly(RPC_GAME_INSTALL, { action: 'discoverList', since }, 120_000)
      if (answer?.ok && answer.unchanged && since && since === answer.revision) return previous
      if (!answer?.ok || !Array.isArray(answer.games)) throw new Error(answer?.error || 'Could not load Discover.')
      return answer
    },
    select: snapshot => snapshot.games,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    retry: false
  })
  useVisibleRefresh(true, 30_000, () => query.refetch({ cancelRefetch: false }))
  function retryImages() {
    void client.invalidateQueries({
      queryKey: [ID, 'discoverAsset', viaProfile],
      predicate: item => item.state.status === 'error' && item.isActive()
    })
  }
  return { ...query, retryImages }
}

export function useImage(viaProfile, id, sha256, visible = true) {
  return useQuery({
    queryKey: [ID, 'discoverAsset', viaProfile, id, sha256],
    queryFn: async () => {
      const answer = await callStudioOnly(RPC_GAME_INSTALL, { action: 'discoverAsset', id, sha256 }, 30_000)
      if (!answer?.ok || !answer.base64) throw new Error(answer?.error || 'Could not load image.')
      return 'data:image/png;base64,' + answer.base64
    },
    enabled: visible,
    staleTime: Infinity,
    retry: 2,
    retryDelay: attempt => 2000 * 2 ** attempt
  })
}

export function results(games, search, genre, sort) {
  const term = search.trim().toLowerCase()
  const creator = term.replace(/^@/, '')
  const found = games.filter(game =>
    (!genre || game.genre === genre) &&
    (game.repository.split('/')[0].toLowerCase().includes(creator) ||
      [game.title, game.genre, game.description].some(text => text.toLowerCase().includes(term)))
  )
  const byTitle = (a, b) => a.title.localeCompare(b.title)
  if (sort === 'creator') return found.sort((a, b) => a.repository.localeCompare(b.repository) || byTitle(a, b))
  if (sort === 'genre') return found.sort((a, b) => a.genre.localeCompare(b.genre) || byTitle(a, b))
  return found.sort(sort === 'reverse' ? (a, b) => byTitle(b, a) : byTitle)
}
