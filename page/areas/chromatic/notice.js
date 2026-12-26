import { host } from '#sdk'
import { revealOrCopy } from '#shared/ui/links.js'

export function tell(ctx, kind, message, path) {
  const action = { label: 'Show in folder', onClick: () => void revealOrCopy(ctx, path, 'Path copied.') }
  host.notify({ kind, message, ...path && { action } })
}
