import { useQuery, useRef } from '#sdk'
import { callStudio, studioError } from '#core/backend.js'
import { ID } from '#core/ids.js'
import { RPC_CAPTURES } from '#core/rpc.js'
import { Small } from '#shared/ui/text.jsx'
import { GifButton } from './gif-button.jsx'

function Capture({ ctx, game, instance, path, url }) {
  const video = useRef(null)

  return <figure>
    {/\.(png|gif)$/i.test(path) ? <img alt="" src={url} /> : <video controls ref={video} src={url} />}
    <figcaption>
      <span title={path}>{path.split('/').pop()}</span>
      {/\.mp4$/i.test(path) && <GifButton ctx={ctx} from={() => video.current.currentTime} game={game} instance={instance} url={url} />}
    </figcaption>
  </figure>
}

export function Captures({ ctx, game, open }) {
  const captures = useQuery({
    queryKey: [ID, 'captures', game?.id ?? null],
    queryFn: () => callStudio(RPC_CAPTURES, { id: game.id }),
    enabled: Boolean(open && game),
    refetchInterval: open ? 5_000 : false,
    retry: false
  })
  if (!open) return null
  const list = captures.data?.captures ?? []

  return <div className="cs-rp-caps">
    {captures.isError
      ? <Small>{studioError(captures.error, 'list captures')}</Small>
      : list.length
        ? list.map(({ path, url }) => (
          <Capture ctx={ctx} game={game} instance={captures.data.instance} key={path} path={path} url={url} />
        ))
        : <Small>Screenshots and videos you take with the camera and video buttons beside the device land here and in the game's captures folder.</Small>}
  </div>
}
