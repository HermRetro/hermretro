import { Button, Codicon, Tip, useState } from '#sdk'
import { ConnectDialog } from './connect-dialog.jsx'
import { canRecord } from './encoder.js'
import { useChromatic } from './session.js'

export function ChromaticButton({ ctx, game, disabled }) {
  const chromatic = useChromatic(game)
  const [connecting, setConnecting] = useState(false)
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
