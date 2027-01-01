import { Button, Codicon, jsx, jsxs } from '#sdk'
import { baseName } from '#core/paths.js'
import { revealOrCopy } from '#shared/ui/links.js'

function recoveryName(path) {
  const name = baseName(path)
  const match = /^(.+)-(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z(?:-(\d{1,3}))?$/.exec(name)
  if (!match) return name
  const [, title, year, month, day, hour, minute, second, copy] = match
  const at = new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}Z`)
  if (!Number.isFinite(at.getTime())) return name
  const stamp = at.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
  return `${title} · ${stamp}${copy ? ` (${copy})` : ''}`
}

export function GamesFolder({ ctx, path, recovery = false }) {
  if (typeof path !== 'string' || !path) {
    return null
  }

  const copied = recovery ? 'Recovery folder path copied.' : 'The games folder is on the computer running Hermes. Its path is copied.'
  const name = recovery ? recoveryName(path) : path
  return jsxs('div', {
    className: 'cs-gfolder',
    role: recovery ? 'alert' : undefined,
    children: [
      recovery
        ? jsxs('strong', { children: [jsx(Codicon, { name: 'warning', size: 15 }), 'Game recovery needed'] })
        : jsx('span', { className: 'cs-faint', children: 'Games folder' }),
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
