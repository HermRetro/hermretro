import { atom, Button, Codicon, Tip, useEffect, useState, useValue } from '#sdk'
import { ConnectDialog } from './connect-dialog.jsx'
import { canRecord } from './encoder.js'
import { useChromatic } from './session.js'

// The game to record next: its button opens the dialog by itself, once.
const NEXT = atom(null)

/** The action of a notice about the game `id` on a Chromatic, where one can be shown. `open` brings its emulator. */
export const recordAction = (id, open) => canRecord() ? {
  label: 'Record',
  onClick: () => {
    open?.(id)
    NEXT.set(id)
  }
} : undefined

export function ChromaticButton({ ctx, game, disabled }) {
  const chromatic = useChromatic(game)
  const next = useValue(NEXT)
  const [connecting, setConnecting] = useState(false)

  useEffect(() => {
    if (!next || NEXT.get() !== game?.id) return
    NEXT.set(null)
    setConnecting(!chromatic)
  }, [next, game?.id])
  if (!canRecord()) return null

  return <>
    <Tip label="Chromatic">
      <span style={{ display: 'inline-flex' }}>
        <Button aria-label="Chromatic" aria-pressed={Boolean(chromatic)} disabled={disabled && !chromatic} onClick={() => chromatic ? chromatic.disconnect() : setConnecting(true)}
          size="sm" variant={chromatic ? 'secondary' : 'ghost'}>
          <Codicon name="game" size={14} /><span className="cs-lbl">Chromatic</span>
        </Button>
      </span>
    </Tip>
    {connecting && <ConnectDialog ctx={ctx} game={game} onClose={() => setConnecting(false)} />}
  </>
}
