import { useCallback, useMemo, useQuery, useState } from '#sdk'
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
  const catalog = useQuery({
    ...rules(showingGames),
    queryKey: [...key, 'catalog'],
    queryFn: query => read(query, request => readGamesShelf(request, { catalog: true }))
  })
  // The two reads list the same games in the same order, so either shows at once while the other is read.
  const games = useQuery({
    ...rules(usingShelf && !showingGames),
    queryKey: key,
    queryFn: query => read(query, readGamesShelf),
    placeholderData: () => catalog.data
  })
  const shown = useMemo(() => (!catalog.data && games.data ? { ...catalog, data: games.data } : catalog), [catalog, games.data])

  const gameList = Array.isArray(games.data?.games) ? games.data.games : EMPTY_GAMES
  const sample = (games.data ?? catalog.data)?.demo
  const demo = useMemo(() => ({ ...DEMO_GAME, ...(sample && typeof sample === 'object' ? sample : {}), id: DEMO_ID }), [sample])

  const catalogPick = seed?.scope === scope && seed.id === selectedId
    ? catalog.data?.games.find(item => item.id === selectedId)
    : null
  const seedPlay = useCallback(id => setSeed({ id, scope }), [scope])

  return { games, demo, gameList, shelf: showingGames ? shown : games, catalogPick, seedPlay }
}
