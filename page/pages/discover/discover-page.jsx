import { Button, Codicon, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { GameSearch } from '#shared/ui/game-search.jsx'
import { PageHead } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { ChoiceDialog, useJobs } from '#pages/games/index.js'
import { results, useCatalogue, useImage } from './catalogue.js'
import { coverLoader } from './covers.js'
import { ListingDetail } from './game-detail.jsx'

const BATCH = 20

function Cover({ game, viaProfile, open, batch }) {
  const [ref, visible] = useOnScreen()
  const image = useImage(viaProfile, game.id, game.cover.sha256, visible, batch)
  return <button type="button" className="cs-dis-cover" ref={ref} data-game={game.id} onClick={() => open(game)}>
    {image.data ? <img className="cs-screen" alt="" draggable={false} src={image.data}/> :
      <span className="cs-screen ph">{image.isError ? <Codicon name="file-media" size={24}/> : null}</span>}
    <strong>{game.title}</strong>
    <span className="cs-dis-meta"><span>@{game.repository.split('/')[0]}</span><span>{game.genre}</span></span>
  </button>
}

export function DiscoverPage({ shell }) {
  const { ctx, viaProfile, gameList } = shell
  const jobs = useJobs(ctx, viaProfile, gameList)
  const [search, setSearch] = useState('')
  const catalogue = useCatalogue(viaProfile, Boolean(search.trim()))
  const games = catalogue.data?.games ?? []
  const batch = useMemo(coverLoader, [])
  const [genre, setGenre] = useState('')
  const [sort, setSort] = useState('title')
  const [limit, setLimit] = useState(BATCH)
  const [selected, select] = useState(null)
  const [manualError, setManualError] = useState(false)
  const previous = useRef(null)
  const grid = useRef(null)
  const input = useRef(null)
  const genres = [...new Set([...games.map(game => game.genre), genre].filter(Boolean))].sort()
  const found = useMemo(() => results(games, search, genre, sort), [games, search, genre, sort])
  // Keep matching covers mounted while the catalogue adds descriptions.
  const loading = catalogue.isPending || (!found.length && catalogue.needsDescriptions && !catalogue.isError)
  const chosen = games.find(game => game.id === selected)
  useLayoutEffect(() => {
    if (chosen || !previous.current) return
    const index = found.findIndex(game => game.id === previous.current)
    if (index >= limit) {
      setLimit(Math.ceil((index + 1) / BATCH) * BATCH)
      return
    }
    const buttons = [...(grid.current?.querySelectorAll('button') || [])]
    const button = buttons.find(item => item.dataset.game === previous.current)
    if (button) button.focus()
    else input.current?.focus()
    button?.scrollIntoView?.({ block: 'nearest' })
    previous.current = null
  }, [chosen, limit, found])

  useLayoutEffect(() => {
    if (!catalogue.isError) setManualError(false)
  }, [catalogue.isError])

  async function refresh() {
    catalogue.retryImages()
    const answer = await catalogue.refetch({ cancelRefetch: false })
    setManualError(answer.isError)
  }

  function open(game) {
    previous.current = game.id
    select(game.id)
  }

  function more() {
    previous.current = found[limit].id
    setLimit(limit + BATCH)
  }

  function filter(set, value) {
    set(value)
    setLimit(BATCH)
  }

  function clear() {
    filter(setSearch, '')
    setGenre('')
    input.current?.focus()
  }

  return <section className="cs-dis">
    {chosen ?
      <ListingDetail key={JSON.stringify([viaProfile, chosen.id])} entry={chosen} snapshot={catalogue.data}
        shell={shell} jobs={jobs} back={() => select(null)}/> :
      <>
        <PageHead title="Discover">
          {search || genre ? <Button size="sm" variant="ghost" onClick={clear}>Clear filters</Button> : null}
          <Button size="sm" variant="outline" disabled={catalogue.isFetching} onClick={() => void refresh()}>
            <Codicon name="refresh" size={15} spinning={catalogue.isFetching}/>Refresh
          </Button>
        </PageHead>
        <div className="cs-dis-tools cs-game-filters">
          <GameSearch inputRef={input} value={search} onChange={text => filter(setSearch, text)}/>
          <select aria-label="Genre" value={genre} onChange={event => filter(setGenre, event.target.value)}>
            <option value="">All genres</option>
            {genres.map(name => <option key={name}>{name}</option>)}
          </select>
          <select aria-label="Sort by" value={sort} onChange={event => filter(setSort, event.target.value)}>
            <option value="title">Title A–Z</option><option value="reverse">Title Z–A</option>
            <option value="creator">Creator</option><option value="genre">Genre</option>
          </select>
        </div>
        {catalogue.isError && (!catalogue.data || manualError || catalogue.needsDescriptions) ?
          <p role="alert" className="cs-error">{catalogue.error?.message || 'Could not load Discover.'}</p> : null}
        {catalogue.isError && !catalogue.data ? null : loading ? <Working quiet>Loading games…</Working> :
          !found.length && catalogue.needsDescriptions ? null :
          !found.length ? <p role="status">{games.length ? 'No matching games' : 'No games yet'}</p> :
          <div ref={grid} className="cs-dis-grid" aria-busy={catalogue.isFetching}>
            {found.slice(0, limit).map(game => <Cover key={game.id} game={game} viaProfile={viaProfile} open={open}
              batch={catalogue.data.batchCovers ? batch : undefined}/>)}
          </div>}
        {!loading && limit < found.length ?
          <Button size="sm" variant="outline" onClick={more}>Show more</Button> : null}
      </>}
    {shell.games.data ? <ChoiceDialog ctx={ctx} jobs={jobs} games={gameList}
      complete={!shell.libraryError && !shell.games.data.partial && !shell.games.data.unavailable?.length}/> : null}
  </section>
}
