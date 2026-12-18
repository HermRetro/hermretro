import { useEffect, useQuery, useQueryClient, useRef, useState } from '#sdk'
import { useVisibleRefresh } from '#shared/ui/time.js'
import { callStudioOnly } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { RPC_GAME_INSTALL } from '#core/rpc.js'

// Spread checks from visitors who opened the same link together.
const jitter = base => base + Math.floor(Math.random() * base / 5)

export function useCatalogue(viaProfile, searching) {
  const [poll, setPoll] = useState(() => ({ base: 30_000, delay: jitter(30_000) }))
  const client = useQueryClient()
  const query = useQuery({
    queryKey: [ID, 'discoverList', viaProfile],
    queryFn: async ({ queryKey }) => {
      const previous = client.getQueryData(queryKey)
      // Cards omit descriptions. A search upgrades the cached snapshot once,
      // without sending the search term or reusing a cards-only revision.
      const since = searching && previous?.cards ? undefined : previous?.revision
      const answer = await callStudioOnly(RPC_GAME_INSTALL, { action: 'discoverList', cards: !searching, since }, 120_000)
      if (answer?.ok && answer.unchanged && since && since === answer.revision) return previous
      if (!answer?.ok || !Array.isArray(answer.games)) throw new Error(answer?.error || 'Could not load Discover.')
      if (searching && previous?.batchCovers) return { ...answer, batchCovers: true }
      return answer
    },
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    retry: false
  })
  const needsDescriptions = searching && query.data?.cards && query.data.games.length > 0
  // An earlier polling error says nothing about the first description read.
  // Try once per search and card snapshot, then leave retries to Refresh or the timer.
  const attempted = useRef(null)
  const { refetch: read, isFetching, data } = query
  useEffect(() => {
    if (!needsDescriptions) attempted.current = null
    else if (!isFetching && attempted.current !== data) {
      attempted.current = data
      void read({ cancelRefetch: false })
    }
  }, [needsDescriptions, isFetching, data, read])

  async function refetch(options) {
    const result = await query.refetch(options)
    // An unchanged catalogue does not remount a detail that failed to refresh.
    if (!result.isError && result.data === query.data) {
      void client.invalidateQueries({
        queryKey: [ID, 'discoverDetail', viaProfile],
        predicate: item => item.isActive() && item.state.error?.code === 'DISCOVER_UNAVAILABLE'
      })
    }
    // React Query shares unchanged results. Keep an explicit refresh immediate.
    const base = result.isError || result.data === query.data ? Math.min(poll.base * 2, 240_000) : 30_000
    setPoll({ base, delay: jitter(base) })
    return result
  }
  useVisibleRefresh(true, poll.delay, () => refetch({ cancelRefetch: false }))
  function retryImages() {
    void client.invalidateQueries({
      queryKey: [ID, 'discoverAsset', viaProfile],
      predicate: item => item.state.status === 'error' && item.isActive()
    })
  }
  return { ...query, refetch, retryImages, needsDescriptions }
}

export function useImage(viaProfile, id, sha256, visible = true, batch) {
  const client = useQueryClient()
  return useQuery({
    queryKey: [ID, 'discoverAsset', viaProfile, id, sha256],
    queryFn: async ({ queryKey }) => {
      if (batch && !client.getQueryState(queryKey)?.fetchFailureCount) {
        const image = await batch(id, sha256)
        if (image) return 'data:image/png;base64,' + image
      }
      const answer = await callStudioOnly(RPC_GAME_INSTALL, { action: 'discoverAsset', id, sha256 }, 30_000)
      if (!answer?.ok || !answer.base64) throw new Error(answer?.error || 'Could not load image.')
      return 'data:image/png;base64,' + answer.base64
    },
    enabled: visible,
    staleTime: Infinity,
    retry: 2,
    retryDelay: attempt => jitter(2000 * 2 ** attempt)
  })
}

export function results(games, search, genre, sort) {
  const term = search.trim().toLowerCase()
  const creator = term.replace(/^@/, '')
  const found = games.filter(game =>
    (!genre || game.genre === genre) &&
    (game.repository.split('/')[0].toLowerCase().includes(creator) ||
      [game.title, game.genre, game.description ?? ''].some(text => text.toLowerCase().includes(term)))
  )
  const byTitle = (a, b) => a.title.localeCompare(b.title)
  if (sort === 'creator') return found.sort((a, b) => a.repository.localeCompare(b.repository) || byTitle(a, b))
  if (sort === 'genre') return found.sort((a, b) => a.genre.localeCompare(b.genre) || byTitle(a, b))
  return found.sort(sort === 'reverse' ? (a, b) => byTitle(b, a) : byTitle)
}
