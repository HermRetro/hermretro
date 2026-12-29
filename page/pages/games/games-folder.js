import { Button, Codicon, jsx, jsxs } from '#sdk'
import { baseName } from '#core/paths.js'
import { revealOrCopy } from '#shared/ui/links.js'

export function GamesFolder({ ctx, path, recovery = false }) {
  if (typeof path !== 'string' || !path) {
    return null
  }

  const copied = recovery ? 'Recovery folder path copied.' : 'The games folder is on the computer running Hermes. Its path is copied.'
  const name = recovery ? baseName(path) : path
  return jsxs('div', {
    className: 'cs-gfolder',
    role: recovery ? 'alert' : undefined,
    children: [
      recovery ? jsx('strong', { children: 'Game recovery needed' }) : jsx('span', { className: 'cs-faint', children: 'Games folder' }),
      jsx('span', { className: 'cs-mono', title: path, children: name }),
      jsxs(Button, {
        'aria-label': recovery ? `Open recovery folder for ${name}` : undefined,
        onClick: () => void revealOrCopy(ctx, path, copied),
        size: 'sm',
        variant: recovery ? 'outline' : 'ghost',
        children: [jsx(Codicon, { name: 'folder-opened', size: 14 }), recovery ? 'Open recovery folder' : 'Open games folder']
      })
    ]
  })
}
