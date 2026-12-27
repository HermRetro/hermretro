import { Button, Codicon, host, useRef } from '#sdk'
import { routingVisit, studioConnection } from '#core/routing.js'

export function RomPicker({ disabled, select }) {
  const input = useRef(null)
  const choose = event => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file || disabled) return
    if (!/\.gbc?$/i.test(file.name) || !file.size || file.size > 8 * 1024 * 1024) {
      select(null)
      host.notify({ kind: 'error', message: 'Choose a nonempty .gb or .gbc file up to 8 MiB.' })
      return
    }
    select({ file, visit: routingVisit(), connection: studioConnection() })
  }
  return <>
    <input hidden type="file" accept=".gb,.gbc" disabled={disabled} ref={input} onChange={choose}/>
    <Button aria-label="Attach ROM" title="Attach ROM" disabled={disabled} size="sm" variant="ghost" onClick={() => input.current.click()}>
      <Codicon name="attach" size={14}/>ROM
    </Button>
  </>
}
