import { Button, Codicon, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { useShelfNavigation } from './shelf-navigation.js'
import { missingRom } from './install/use-updates.js'

const initial = { search: '', filter: 'all', sort: 'recent' }
const compare = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
const title = game => game.displayTitle || game.title
const fold = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim()

function indexGame(game) {
  const { card } = game
  const genres = Array.isArray(card?.genres) ? card.genres : []
  return fold([game.displayTitle, game.title, card?.title, card?.tagline, card?.description, ...genres].filter(Boolean).join(' '))
}

function matches(game, filter) {
  switch (filter) {
    case 'mine': return game.section !== 'downloaded'
    case 'downloaded': return game.section === 'downloaded'
    case 'ready': return game.state === 'ready' && !missingRom(game)
    case 'unchecked': return game.state === 'unchecked' && !missingRom(game)
    case 'attention': return ['unbuilt', 'failed', 'changed', 'romChanged'].includes(game.state) ||
      Boolean(game.install?.repair || game.layout?.problems?.length || game.duplicateId?.length)
    default: return true
  }
}

// Sort only on a new catalog or sort choice. Equal titles retain the original recent order.
function ordered(games, sort) {
  if (!games || sort === 'recent') return games ?? []
  const direction = sort === 'az' ? 1 : -1
  return [...games].sort((a, b) => compare.compare(title(a), title(b)) * direction)
}

function results(games, index, filter, words) {
  const mine = []
  const downloads = []
  games.forEach((game, i) => {
    if (!matches(game, filter) || !words.every(word => index[i].includes(word))) return
    if (game.section === 'downloaded') downloads.push(game)
    else mine.push(game)
  })
  return { mine, downloads, shown: mine.concat(downloads) }
}

// Keep navigation in the mounted studio. Never write searches, game names or scroll events to disk.
export function useLibraryView(visit, games, unavailable, pending, partial = false) {
  // Remember names for unreadable entries only until the next confirmed removal.
  const missing = useMemo(() => {
    if (!Array.isArray(unavailable)) return []
    return unavailable.map(id => visit.titles?.get(id)).filter(Boolean)
  }, [visit, unavailable])
  useLayoutEffect(() => {
    if (!games || partial) return
    const titles = new Map(games.map(game => [game.id, title(game)]))
    if (Array.isArray(unavailable)) {
      for (const id of unavailable) {
        if (visit.titles?.has(id)) titles.set(id, visit.titles.get(id))
      }
    }
    visit.titles = titles
  }, [visit, games, unavailable, partial])

  const [options, choose] = useState(() => visit.options ?? initial)
  const words = useMemo(() => fold(options.search).split(/\s+/).filter(Boolean), [options.search])
  const searching = words.length > 0
  const rows = useMemo(() => ordered(games, options.sort), [games, options.sort])
  const index = useMemo(() => searching ? rows.map(indexGame) : null, [rows, searching])
  const { mine, downloads, shown } = useMemo(() => results(rows, index, options.filter, words), [rows, index, options.filter, words])
  const installing = ['all', 'downloaded'].includes(options.filter)
    ? pending.filter(job => words.every(word => fold(job.title || '').includes(word))) : []
  const count = shown.length + installing.length
  const navigation = useShelfNavigation(visit, shown, options, !partial && Boolean(games?.length))
  useLayoutEffect(() => {
    visit.options = options
  }, [visit, options])

  const filtered = searching || options.filter !== 'all'
  const update = patch => choose(current => ({ ...current, ...patch }))
  const clear = () => update({ search: '', filter: 'all' })
  return { ...navigation, mine, downloads, installing, count, missing, options, update, filtered, clear }
}

export function RefreshGames({ games }) {
  return <Button aria-label="Refresh games" size="sm" variant="ghost" disabled={games.isFetching}
    onClick={() => void games.refetch({ cancelRefetch: false })}>
    <Codicon name="refresh" size={15} spinning={games.isFetching} />
  </Button>
}

export function LibraryTools({ view, total, refresh }) {
  const { options, update, filtered, clear, count } = view
  const search = useRef(null)
  return <div className="cs-library-tools" onFocus={event => event.currentTarget.scrollIntoView?.({ block: 'nearest' })}>
    <label className="cs-library-search">
      <Codicon name="search" size={15} />
      <input ref={search} type="search" aria-label="Search games" placeholder="Search games" value={options.search}
        onChange={event => update({ search: event.target.value })}
        onKeyDown={event => {
          if (event.key === 'Escape' && !event.nativeEvent.isComposing && options.search) {
            event.preventDefault()
            event.stopPropagation()
            update({ search: '' })
          }
        }} />
    </label>
    <select aria-label="Filter games" value={options.filter} onChange={event => update({ filter: event.target.value })}>
      <option value="all">All games</option>
      <option value="mine">My games</option>
      <option value="downloaded">Downloaded</option>
      <option value="ready">Ready</option>
      <option value="attention">Needs attention</option>
      <option value="unchecked">Unchecked</option>
    </select>
    <select aria-label="Sort games" value={options.sort} onChange={event => update({ sort: event.target.value })}>
      <option value="recent">Recent</option>
      <option value="az">Title A–Z</option>
      <option value="za">Title Z–A</option>
    </select>
    <span className="cs-library-count" role="status" aria-busy={total === null}>{total === null ? '…' : filtered ? count + ' / ' + total : total}</span>
    {filtered && <Button size="sm" variant="ghost" onClick={() => { clear(); search.current?.focus() }}>Clear filters</Button>}
    {refresh}
  </div>
}
