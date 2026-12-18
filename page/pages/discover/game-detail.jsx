import { Button, Codicon, useEffect, useLayoutEffect, useQuery, useRef, useState } from '#sdk'
import { ID } from '#core/ids.js'
import { Working } from '#shared/ui/working.js'
import { CartridgeButton } from '#areas/games/index.js'
import { callStudioOnly } from '#core/backend.js'
import { RPC_GAME_INSTALL } from '#core/rpc.js'
import { running, startJob, useStarted } from '#pages/games/index.js'
import { useImage } from './catalogue.js'

function Screenshot({ viaProfile, game, shot, index }) {
  const image = useImage(viaProfile, game.id, shot.sha256)
  return image.data ? <img className="cs-screen" src={image.data} alt={game.title + ' screenshot ' + (index + 1)}/> :
    <span className="cs-screen ph">{image.isError ? 'Image unavailable' : null}</span>
}

function AddGame({ game, shell, jobs }) {
  const { ctx, gameList } = shell
  const source = 'discover:' + game.id
  const installed = gameList.find(item => item.install?.origin === source)
  const record = installed?.install
  const matches = record && (record.commit === game.commit ||
    (record.version === game.version && (record.romSha256 ?? installed.rom?.sha256) === game.rom.sha256))
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState(null)
  const [request, setRequest] = useState(null)
  const active = useRef(false)
  const ours = useStarted(ctx)
  const job = jobs[request]
  const busy = checking || running(job) || Boolean(request && !job && ours[request])
  const added = Boolean((matches && !record.repair) || job?.state === 'succeeded')
  const label = added ? 'View in Games' : matches ? 'Restore ROM' : installed ? 'Update' : 'Add to Games'

  useEffect(() => {
    active.current = true
    return () => { active.current = false }
  }, [])

  async function add() {
    if (busy) return
    if (added) return shell.go('games')
    setChecking(true)
    setRequest(null)
    setError(null)
    try {
      const answer = await callStudioOnly(RPC_GAME_INSTALL, {
        action: 'discoverPreview', id: game.id, sha256: game.rom.sha256
      }, 90_000)
      if (!active.current) return
      if (!answer?.ok || !answer.modes?.game?.ok) {
        throw new Error(answer?.error || answer?.modes?.game?.problems?.[0]?.message || 'Could not verify this game.')
      }
      if (answer.source?.url !== source || answer.commit !== game.commit || answer.rom?.sha256 !== game.rom.sha256) {
        throw new Error('This game changed. Refresh Discover and try again.')
      }
      if (answer.conflict) throw new Error('Another game in Games has this identity.')
      const holder = answer.alreadyInstalled?.find(item => item.sameSource)
      const started = await startJob(ctx, RPC_GAME_INSTALL, {
        reviewedSource: answer.source, identity: answer.id, title: answer.title, commit: answer.commit, mode: 'game',
        ...(holder ? { holder: holder.id, reviewedMode: true } : {})
      })
      if (started.error) throw new Error(started.error)
      setRequest(started.job?.id ?? started.requestId)
    } catch (failure) {
      setError(failure.message || 'Could not add this game.')
    } finally {
      setChecking(false)
    }
  }

  const problem = error || job?.error?.error
  return <>
    <Button size="sm" variant="outline" disabled={busy} onClick={add}>
      <Codicon name={busy ? 'loading' : added ? 'check' : 'add'} size={15} spinning={busy}/>
      {checking ? 'Verifying…' : busy ? 'Installing…' : label}
    </Button>
    {problem ? <p className="cs-error" role="alert">{problem}</p> : null}
  </>
}

export function ListingDetail({ entry, snapshot, shell, jobs, back }) {
  const { id } = entry
  const listing = useQuery({
    queryKey: [ID, 'discoverDetail', shell.viaProfile, id, snapshot.revision],
    enabled: Boolean(snapshot.cards),
    queryFn: async () => {
      const answer = await callStudioOnly(RPC_GAME_INSTALL, { action: 'discoverDetail', id }, 30_000)
        .catch(error => ({ code: 'DISCOVER_UNAVAILABLE', error: error.message }))
      if (!answer?.ok || answer.game?.id !== id) {
        throw Object.assign(new Error(answer?.error || 'Could not load this game.'), { code: answer?.code })
      }
      return answer.game
    },
    staleTime: Infinity,
    retry: false
  })
  // The parent keys this component by profile and game. An unrelated revision
  // or a temporary outage must not retire an independently verified install.
  const [previous, setPrevious] = useState(null)
  // A refetch error can carry stale data, even for an explicit delisting.
  const detail = listing.isSuccess ? listing.data : null
  const current = snapshot.cards ? detail : entry
  const retain = snapshot.cards && (listing.isPending || listing.error?.code === 'DISCOVER_UNAVAILABLE')
  const game = retain ? previous : current
  useLayoutEffect(() => {
    if (!retain) setPrevious(current)
  }, [retain, current])
  if (game) return <GameDetail key={game.commit} game={game} shell={shell} jobs={jobs} back={back}/>
  return <>
    <button type="button" className="cs-dis-back" onClick={back}>
      <Codicon name="arrow-left" size={16}/>Discover
    </button>
    {listing.isError ? <p role="alert" className="cs-error">{listing.error.message}</p> : <Working quiet>Loading game…</Working>}
  </>
}

function GameDetail({ game, shell, jobs, back }) {
  const { viaProfile } = shell
  const cover = useImage(viaProfile, game.id, game.cover.sha256)
  const header = useRef(null)

  useEffect(() => {
    header.current?.focus()
    header.current?.scrollIntoView?.({ block: 'start' })
  }, [])

  return <>
    <button type="button" className="cs-dis-back" ref={header} onClick={back}>
      <Codicon name="arrow-left" size={16}/>Discover
    </button>
    <article className="cs-dis-game">
      <CartridgeButton title={game.title} image={{ thumb: cover.data, cover: true }} pending={cover.isPending} disabled/>
      <div className="cs-dis-info">
        <span className="cs-eyebrow">{game.genre} · v{game.version}</span>
        <h2 className="cs-word cs-title">{game.title}</h2>
        <span className="cs-dis-author">@{game.repository.split('/')[0]}</span>
        <p className="cs-lede">{game.description}</p>
        <div className="cs-row">
          <AddGame game={game} shell={shell} jobs={jobs}/>
        </div>
      </div>
    </article>
    <div className="cs-dis-shots">
      {game.screenshots.map((shot, index) => <Screenshot key={shot.path} viaProfile={viaProfile} game={game} shot={shot} index={index}/>)}
    </div>
    {game.changelog ? <div className="cs-col">
      <h3 className="cs-eyebrow">What's new</h3>
      <p className="cs-lede">{game.changelog}</p>
    </div> : null}
  </>
}
