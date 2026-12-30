import { Button, Codicon, useLayoutEffect, useMemo, useRef, useState } from '#sdk'

const initial = { search: '', filter: 'all', sort: 'recent' }
const compare = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
const title = game => game.displayTitle || game.title
const fold = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim()

function indexGame(game) {
  const { card } = game
  return fold([title(game), game.title, card?.title, card?.tagline, card?.description, ...(card?.genres ?? [])].filter(Boolean).join(' '))
}

function matches(game, filter) {
  switch (filter) {
    case 'mine': return game.section !== 'downloaded'
    case 'downloaded': return game.section === 'downloaded'
    case 'ready': return game.state === 'ready'
    case 'unchecked': return game.state === 'unchecked'
    case 'attention': return ['unbuilt', 'failed', 'changed', 'romChanged'].includes(game.state) ||
      Boolean(game.install?.repair || game.layout?.problems?.length || game.duplicateId?.length)
    default: return true
  }
}

// The catalog already arrives in most recently updated order. Preserve that order for equal titles.
function results(games, index, { search, sort, filter }) {
  const words = fold(search).split(/\s+/).filter(Boolean)
  const rows = games.filter((game, i) => matches(game, filter) && words.every(word => index[i].includes(word)))
  if (sort !== 'recent') rows.sort((a, b) => compare.compare(title(a), title(b)) * (sort === 'az' ? 1 : -1))
  return rows
}

const focusable = '.cs-cart:not(:disabled), .main:not(:disabled), .caret:not(:disabled)'

function move(event) {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
  const from = event.target.closest?.('[data-shelf-id]')
  if (!from || !event.currentTarget.contains(from) || event.target.closest('.cs-gmenu, [role=dialog]')) return
  const by = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -1, ArrowDown: 1 }
  const key = event.key
  if (!by[key] && key !== 'Home' && key !== 'End') return
  const cards = [...event.currentTarget.querySelectorAll('[data-shelf-id]')]
  const at = cards.indexOf(from)
  let next = key === 'Home' ? 0 : key === 'End' ? cards.length - 1 : at + by[key]
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const direction = by[key]
    const row = from.getBoundingClientRect()
    // Read only the intervening cards. Grid columns change with the window and the section.
    while (cards[next] && cards[next].getBoundingClientRect().top === row.top) next += direction
    let closest = cards[next]?.getBoundingClientRect()
    while (closest && cards[next + direction]) {
      const candidate = cards[next + direction].getBoundingClientRect()
      if (candidate.top !== closest.top || Math.abs(candidate.left - row.left) >= Math.abs(closest.left - row.left)) break
      next += direction
      closest = candidate
    }
  }
  event.preventDefault()
  const target = cards[next]
  if (!target) return
  const same = event.target.closest('.caret') ? '.caret' : event.target.closest('.main') ? '.main' : '.cs-cart'
  const button = target.querySelector(same + ':not(:disabled)') ?? target.querySelector(focusable) ?? target
  button.focus({ preventScroll: true })
  target.scrollIntoView?.({ block: 'nearest' })
}

// Keep navigation in the mounted studio. Never write searches, game names or scroll events to disk.
export function useLibraryView(visit, games, unavailable) {
  // Remember names for unreadable entries only until the next confirmed removal.
  const missing = useMemo(() => {
    if (!Array.isArray(unavailable)) return []
    return unavailable.map(id => visit.titles?.get(id)).filter(Boolean)
  }, [visit, unavailable])
  useLayoutEffect(() => {
    if (!games) return
    const titles = new Map(games.map(game => [game.id, title(game)]))
    if (Array.isArray(unavailable)) {
      for (const id of unavailable) {
        if (visit.titles?.has(id)) titles.set(id, visit.titles.get(id))
      }
    }
    visit.titles = titles
  }, [visit, games, unavailable])

  const root = useRef(null)
  const [options, choose] = useState(() => visit.options ?? initial)
  const searching = Boolean(options.search.trim())
  const index = useMemo(() => searching ? games?.map(indexGame) : null, [games, searching])
  const shown = useMemo(() => games ? results(games, index, options) : [], [games, index, options])
  const available = Boolean(games?.length)
  useLayoutEffect(() => {
    visit.options = options
  }, [visit, options])
  useLayoutEffect(() => {
    const library = root.current
    const scroller = library?.closest('.cs-studio-scroll')
    if (!available || !scroller) return
    const last = visit.place
    const cards = () => [...library.querySelectorAll('[data-shelf-id]')]
    if (last) {
      const anchor = cards().find(card => card.dataset.shelfId === last.id)
      scroller.scrollTop = anchor ? scroller.scrollTop + anchor.getBoundingClientRect().top - scroller.getBoundingClientRect().top - last.offset : last.scroll
    }
    return () => {
      const top = scroller.getBoundingClientRect().top
      const header = scroller.querySelector('.cs-top')?.getBoundingClientRect().bottom ?? top
      const anchor = scroller.scrollTop ? cards().find(card => card.getBoundingClientRect().bottom > header) : null
      visit.place = { id: anchor?.dataset.shelfId, offset: (anchor?.getBoundingClientRect().top ?? top) - top, scroll: scroller.scrollTop }
      scroller.scrollTop = 0
    }
  }, [available, visit])

  const filtered = searching || options.filter !== 'all'
  const update = patch => choose(current => ({ ...current, ...patch }))
  const clear = () => update({ search: '', filter: 'all' })
  return { root, move, shown, missing, options, update, filtered, clear }
}

export function RefreshGames({ games }) {
  return <Button aria-label="Refresh games" size="sm" variant="ghost" disabled={games.isFetching}
    onClick={() => void games.refetch({ cancelRefetch: false })}>
    <Codicon name="refresh" size={15} spinning={games.isFetching} />
  </Button>
}

export function LibraryTools({ view, total, refresh }) {
  const { options, update, filtered, clear, shown } = view
  const search = useRef(null)
  return <div className="cs-library-tools">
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
    <span className="cs-library-count" role="status">{filtered ? shown.length + ' / ' : ''}{total}</span>
    {filtered && <Button size="sm" variant="ghost" onClick={() => { clear(); search.current?.focus() }}>Clear filters</Button>}
    {refresh}
  </div>
}
