import { Button, Codicon, Dialog, useEffect, useRef, useState, useValue } from '#sdk'
import { activeVisit, routingVisit } from '#core/routing.js'
import { useFix } from './share-chat.js'
import { shareKey } from './share-draft.js'
import { SharePanel } from './share-panel.jsx'

export function ShareButton(props) {
  const { game } = props
  if (!game || game.install || game.imported) return null
  return <Launcher {...props} />
}

function Launcher({ ctx, game, busy, shelf = false, conversation, onShare }) {
  const resume = useFix(ctx, game, conversation)
  const [target, setTarget] = useState(null)
  const opener = useRef(null)

  function show(event) {
    opener.current = event.currentTarget
    const next = { visit: routingVisit(), key: shareKey(ctx, game) }
    if (onShare) onShare({ id: game.id, root: game.projectRoot, opener, resume, target: next })
    else setTarget(next)
  }

  const close = () => setTarget(null)
  const label = <><Codicon name="link-external" size={shelf ? 14 : 13} />{resume ? 'Return to checks' : 'Share'}</>
  return (
    <>
      {shelf
        ? <button className="secondary" data-shelf-action="share" type="button" disabled={busy} onClick={show}>{label}</button>
        : <Button variant="outline" size="sm" disabled={busy} onClick={show}>{label}</Button>}
      {target && <ShareDialog {...{ ctx, game, target, close, opener, resume }} />}
    </>
  )
}

// Subscribe only while open. A changed connection or a replacement cartridge
// must never inherit the previous game's review or approval.
export function ShareDialog({ ctx, game, target, close, ...props }) {
  const current = useValue(activeVisit) === target.visit && shareKey(ctx, game) === target.key
  useEffect(() => {
    if (!current) close()
  }, [current])
  if (!current) return null
  return <Dialog open onOpenChange={open => { if (!open) close() }}>
    <SharePanel {...props} ctx={ctx} game={game} close={close} />
  </Dialog>
}
