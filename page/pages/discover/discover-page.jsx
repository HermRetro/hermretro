import { Button, Codicon, useEffect, useRef, useState } from '#sdk'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { PageHead } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { ChoiceDialog, useJobs } from '#pages/games/index.js'
import { results, useCatalogue, useImage } from './catalogue.js'
import { GameDetail } from './game-detail.jsx'

function Cover({ game, viaProfile, open }) {
  const [ref, visible] = useOnScreen()
  const image = useImage(viaProfile, game.id, game.cover.sha256, visible)
  return <button type="button" className="cs-dis-cover" ref={ref} onClick={event => open(game, event.currentTarget)}>
    {image.data ? <img className="cs-screen" alt="" draggable={false} src={image.data}/> :
      <span className="cs-screen ph">{image.isError ? <Codicon name="file-media" size={24}/> : null}</span>}
    <strong>{game.title}</strong>
    <span className="cs-dis-meta"><span>@{game.repository.split('/')[0]}</span><span>{game.genre}</span></span>
  </button>
}

export function DiscoverPage({ shell }) {
  const { ctx, viaProfile, gameList } = shell
  const catalogue = useCatalogue(viaProfile)
  const games = catalogue.data ?? []
  const jobs = useJobs(ctx, viaProfile, gameList)
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('')
  const [sort, setSort] = useState('title')
  const [selected, select] = useState(null)
  const previous = useRef(null)
  const grid = useRef(null)
  const genres = [...new Set(games.map(game => game.genre))].sort()
  const found = results(games, search, genre, sort)
  const chosen = games.find(game => game.id === selected)
  useEffect(() => {
    if (chosen || !previous.current) return
    const button = grid.current?.querySelectorAll('button')[previous.current.index]
    button?.focus()
    previous.current = null
  }, [chosen])

  function open(game, button) {
    previous.current = { index: [...grid.current.querySelectorAll('button')].indexOf(button) }
    select(game.id)
  }

  return <section className="cs-dis">
    {chosen ? <GameDetail key={chosen.commit} game={chosen} shell={shell} jobs={jobs} back={() => select(null)}/> :
      <>
        <PageHead title="Discover">
          <Button size="sm" variant="outline" disabled={catalogue.isFetching} onClick={() => void catalogue.refetch()}>
            <Codicon name="refresh" size={14}/>Refresh
          </Button>
        </PageHead>
        <div className="cs-dis-tools">
          <label><Codicon name="search" size={16}/>
            <input type="search" aria-label="Search games" placeholder="Search games" value={search} onChange={event => setSearch(event.target.value)}/>
          </label>
          <select aria-label="Genre" value={genre} onChange={event => setGenre(event.target.value)}>
            <option value="">All genres</option>
            {genres.map(name => <option key={name}>{name}</option>)}
          </select>
          <select aria-label="Sort by" value={sort} onChange={event => setSort(event.target.value)}>
            <option value="title">Title A–Z</option><option value="reverse">Title Z–A</option>
            <option value="creator">Creator</option><option value="genre">Genre</option>
          </select>
        </div>
        {catalogue.isError ? <p role="alert" className="cs-error">{catalogue.error?.message || 'Could not load Discover.'}</p> :
          catalogue.isPending ? <Working quiet>Loading games…</Working> :
          !found.length ? <p role="status">{games.length ? 'No matching games' : 'No games yet'}</p> :
          <div ref={grid} className="cs-dis-grid">
            {found.map(game => <Cover key={game.id} game={game} viaProfile={viaProfile} open={open}/>)}
          </div>}
      </>}
    {shell.games.data ? <ChoiceDialog ctx={ctx} jobs={jobs} games={gameList}/> : null}
  </section>
}
