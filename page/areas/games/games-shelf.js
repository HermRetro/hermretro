import { useCallback, useEffect, useMemo, useQuery, useQueryClient, useState } from '#sdk'
import { on } from '#core/events.js'
import { currentRouting } from '#core/routing.js'
import { IDLE_INTERVAL } from '#core/returning.js'
import { fetchWhileCurrent, readGamesShelf } from '#core/backend.js'
import { DEMO_GAME, DEMO_ID, ID } from '#core/ids.js'

const EMPTY_GAMES = []

export function useGamesShelf({ enabled, returning, showingGames, usingShelf, gamesProfile, metadataScope, readMetadata, selectedId }) {
  // A confirmed studio can serve read-only game metadata while its status is still in flight.
  const key = returning ? [ID, 'games', returning.profile, returning.scope, returning.key] : [ID, 'games', gamesProfile, metadataScope]
  const discovery = currentRouting()
  const read = (query, load) => returning
    ? fetchWhileCurrent(query, () => returning.current(discovery), () => load(returning.request))
    : readMetadata(query, load)
  const scope = JSON.stringify(key)
  const client = useQueryClient()
  const [preview, setPreview] = useState(null)
  const local = preview?.scope === scope && preview.discovery === discovery && !preview.signal?.aborted ? preview.data : null
  useEffect(() => {
    // A failed read has already settled, so cancelling its query cannot retire the preview.
    if (local) return on('games.removed', () => setPreview(null))
  }, [local])
  // The seed can survive an unanswered status read, without changing the mounted player's selection.
  const [seed, setSeed] = useState(null)
  if (seed && enabled && (seed.scope !== scope || seed.id !== selectedId)) {
    setSeed(null)
  }
  const rules = active => ({
    enabled: (enabled || Boolean(returning)) && active,
    refetchInterval: active ? query => returning && query.state?.data && !query.state.error ? IDLE_INTERVAL : 30_000 : false,
    refetchOnWindowFocus: active,
    staleTime: 2_000,
    retry: false
  })
  const catalogKey = [...key, 'catalog']
  const catalog = useQuery({
    ...rules(showingGames),
    queryKey: catalogKey,
    queryFn: async query => {
      const initial = !local && !client.getQueryData(catalogKey) && !client.getQueryData(key)
      const first = await read(query, request => readGamesShelf(request, { catalog: true, initial }))
      if (!first?.partial) return first
      // Only complete data goes into the shared cache. Never let a partial shelf
      // remove a selection or replace an already usable list during refresh.
      const signal = query?.signal
      if (signal?.aborted) return null
      if (first.games.length || first.recoveryFolders?.length) setPreview({ scope, discovery, data: first, signal })
      return read(query, request => readGamesShelf(request, { catalog: true }))
    }
  })
  // The two reads list the same games in the same order, so either shows at once while the other is read.
  const games = useQuery({
    ...rules(usingShelf && !showingGames),
    queryKey: key,
    queryFn: query => read(query, readGamesShelf),
    placeholderData: () => catalog.data
  })
  // A failed second read still leaves usable cards and recovery folders. Retry only the full read.
  const partial = !catalog.data && !games.data && (catalog.isFetching || catalog.isError) ? local : null
  if (preview && !partial) setPreview(null)
  const fallback = games.data ?? partial
  const shown = !catalog.data && fallback ? { ...catalog, data: fallback } : catalog

  const gameList = Array.isArray(games.data?.games) ? games.data.games : EMPTY_GAMES
  const sample = (games.data ?? catalog.data)?.demo
  const demo = useMemo(() => ({ ...DEMO_GAME, ...(sample && typeof sample === 'object' ? sample : {}), id: DEMO_ID }), [sample])

  const catalogPick = seed?.scope === scope && seed.id === selectedId
    ? (catalog.data ?? partial)?.games.find(item => item.id === selectedId)
    : null
  const seedPlay = useCallback(id => setSeed({ id, scope }), [scope])

  return { games, demo, gameList, shelf: showingGames ? shown : games, catalogPick, seedPlay }
}
