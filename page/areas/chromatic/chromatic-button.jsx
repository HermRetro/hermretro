import { Button, Codicon, Tip, useEffect, useState } from '#sdk'
import { bindingCurrent, studioBinding } from '#core/binding.js'
import { ConnectDialog } from './connect-dialog.jsx'
import { canRecord } from './encoder.js'
import { useChromatic } from './session.js'

const OPEN_TIMEOUT = 30_000
// The Emulator page and the tab beside the chat can both be on screen.
const buttons = new Set()
let pending = null

/** The install notice can outlive its page. Find the game's button at click time, or open its emulator. */
export function recordAction(id, open) {
  if (!canRecord()) return undefined
  const binding = studioBinding()

  function onClick() {
    if (!bindingCurrent(binding)) return
    pending = null
    const button = [...buttons].find(({ game }) => game === id)
    if (button) return button.ask()
    pending = { game: id, binding, until: Date.now() + OPEN_TIMEOUT }
    open()
  }

  return { label: 'Record', onClick }
}

/** `visible` is false while something else is shown in the place of the player. */
export function ChromaticButton({ ctx, game, disabled, visible }) {
  const chromatic = useChromatic(game)
  const connected = Boolean(chromatic)
  const [connecting, setConnecting] = useState(false)

  useEffect(() => {
    if (!visible || disabled) return
    const button = { game: game.id, ask: () => setConnecting(!connected) }
    if (pending?.game === game.id) {
      if (Date.now() < pending.until && bindingCurrent(pending.binding)) button.ask()
      pending = null
    }
    buttons.add(button)
    return () => buttons.delete(button)
  }, [game?.id, visible, disabled, connected])
  if (!canRecord()) return null

  return <>
    <Tip label="Chromatic">
      <span style={{ display: 'inline-flex' }}>
        <Button aria-label="Chromatic" aria-pressed={connected} disabled={disabled && !connected} onClick={() => connected ? chromatic.disconnect() : setConnecting(true)}
          size="sm" variant={connected ? 'secondary' : 'ghost'}>
          <Codicon name="game" size={14} /><span className="cs-lbl">Chromatic</span>
        </Button>
      </span>
    </Tip>
    {connecting && <ConnectDialog ctx={ctx} game={game} onClose={() => setConnecting(false)} />}
  </>
}
