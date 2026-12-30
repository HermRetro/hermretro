import { Button, Codicon, useEffect, useQuery, useQueryClient, useRef, useState } from '#sdk'
import { callStudio, studioError } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { studioConnection } from '#core/routing.js'
import { RPC_CAPTURES } from '#core/rpc.js'
import { watchCaptures } from '#shared/player/capture-events.js'
import { Small } from '#shared/ui/text.jsx'
import { GifButton } from './gif-button.jsx'

const PAGE = 8
const timestamp = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit' })

function Capture({ ctx, game, listing, path, url, createdAt, playing, onPlayback }) {
  const video = useRef(null)
  const [failed, setFailed] = useState(false)
  const name = path.split('/').pop()
  const taken = Date.parse(createdAt)
  // An update can leave the previous gateway serving videos until a build finishes.
  const canMakeGif = Boolean(listing.instance) && typeof listing.epoch === 'string' && /\.(mp4|webm)$/i.test(path)

  useEffect(() => {
    const clip = video.current
    if (!clip) return
    const pause = () => { if (!clip.paused) clip.pause() }
    const hide = () => { if (document.hidden) pause() }
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      pause()
      if (playing.current === clip) {
        playing.current = null
        onPlayback(false)
      }
    }
  }, [failed, onPlayback, playing])

  const start = event => {
    if (playing.current !== event.currentTarget) playing.current?.pause()
    playing.current = event.currentTarget
    onPlayback(true)
  }
  const stop = event => {
    if (playing.current !== event.currentTarget) return
    playing.current = null
    onPlayback(false)
  }
  const fail = () => setFailed(true)
  return <figure>
    {failed ? <Button size="sm" variant="outline" onClick={() => setFailed(false)}>Retry</Button>
      : /\.(png|gif)$/i.test(path) ? <img alt={name} decoding="async" loading="lazy" src={url} onError={fail} />
      : <video aria-label={name} controls preload="metadata" ref={video} src={url} onError={fail}
        onPlay={start} onPause={stop} onEnded={stop} />}
    <figcaption>
      <span title={path}>{Number.isFinite(taken) ? timestamp.format(taken) : name}</span>
      {canMakeGif && !failed && <GifButton ctx={ctx} from={() => video.current.currentTime} game={game} listing={listing} url={url} />}
    </figcaption>
  </figure>
}

async function listCaptures(id) {
  const result = await callStudio(RPC_CAPTURES, { id })
  if (!result?.ok || !Array.isArray(result.captures)) throw new Error(result?.error || 'Could not load captures.')
  return result
}

export function Captures({ ctx, game, onPlayback }) {
  const client = useQueryClient()
  const playing = useRef(null)
  const [page, setPage] = useState(0)
  const captures = useQuery({
    queryKey: [ID, 'captures', game.id, studioConnection(), ctx.workspace, game.projectRoot],
    queryFn: () => listCaptures(game.id),
    refetchOnMount: 'always',
    retry: false
  })
  useEffect(() => watchCaptures(id => {
    if (id === game.id) void client.invalidateQueries({ queryKey: [ID, 'captures', id] })
  }), [client, game.id])

  const list = captures.data?.captures ?? []
  const pages = Math.ceil(list.length / PAGE)
  const current = Math.max(0, Math.min(page, pages - 1))
  return <div className="cs-rp-caps">
    {captures.isError && <Small>{studioError(captures.error, 'list captures')}</Small>}
    {captures.isPending ? <Small>Loading…</Small> : <>
      <Button aria-label="Refresh captures" size="sm" variant="ghost" disabled={captures.isFetching}
        onClick={() => void captures.refetch()}><Codicon name="refresh" size={14} /></Button>
      {pages > 1 && <>
        <Button aria-label="Newer captures" size="sm" variant="ghost" disabled={!current}
          onClick={() => setPage(current - 1)}><Codicon name="chevron-left" size={14} /></Button>
        <Small>{current + 1} / {pages}</Small>
        <Button aria-label="Older captures" size="sm" variant="ghost" disabled={current + 1 >= pages}
          onClick={() => setPage(current + 1)}><Codicon name="chevron-right" size={14} /></Button>
      </>}
      {list.length ? <div className="cs-rp-strip" key={current}>
        {list.slice(current * PAGE, (current + 1) * PAGE).map(({ path, url, createdAt }) => (
          <Capture ctx={ctx} game={game} key={url} createdAt={createdAt} listing={captures.data} path={path} url={url} playing={playing} onPlayback={onPlayback} />
        ))}
      </div> : !captures.isError && <Small>Screenshots and videos you take with the camera and video buttons beside the device land here and in the game's captures folder.</Small>}
    </>}
  </div>
}
