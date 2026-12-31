import { atom, Button, Codicon, host, useRef, useValue } from '#sdk'
import { routingVisit, studioConnection } from '#core/routing.js'
import { AttachmentChip } from '#pages/build/composer/attachment-chip.js'

export function RomChip({ rom, busy, ready, remove, retry }) {
  const transfer = useValue(rom.transfer)
  const name = rom.file.name
  return <div className="cs-b-chips">
    <AttachmentChip item={{ name, path: name }} disabled={busy} onRemove={remove}/>
    {busy ? <progress aria-label="Attaching ROM" max={rom.file.size} value={transfer.bytes}/>
      : transfer.failed && <button className="cs-v-b" type="button" disabled={!ready} onClick={retry}>Retry</button>}
  </div>
}

export function RomPicker({ disabled, select }) {
  const input = useRef(null)
  const choose = event => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file || disabled) return
    if (!/\.gbc?$/i.test(file.name) || !file.size || file.size > 8 * 1024 * 1024) {
      host.notify({ kind: 'error', message: 'Choose a nonempty .gb or .gbc file up to 8 MiB.' })
      return
    }
    select({ file, transfer: atom({ bytes: 0 }), visit: routingVisit(), connection: studioConnection() })
  }
  return <>
    <input hidden type="file" accept=".gb,.gbc" disabled={disabled} ref={input} onChange={choose}/>
    <Button aria-label="Attach ROM" title="Attach ROM" disabled={disabled} size="sm" variant="ghost" onClick={() => input.current.click()}>
      <Codicon name="attach" size={14}/>ROM
    </Button>
  </>
}
