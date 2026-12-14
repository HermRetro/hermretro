import { Button, jsx, useRef } from '#sdk'
import { useDismiss } from '#shared/ui/pop.js'
import { ReleaseNotes } from './release-notes.js'
import { Fill, UpdateButton, UpdateFoot, UpdateHead, WaitLine } from './update-parts.js'

export function UpdateCard({ update }) {
  const root = useRef(null)
  const { card, later } = update

  useDismiss(Boolean(card), root, later)

  if (!card) {
    return null
  }

  return jsx('div', {
    className: 'cs-upd-card',
    ref: root,
    children: jsx('div', {
      'aria-label': 'hermretro update',
      className: 'cs-upd-dlg',
      role: 'dialog',
      children: [
        jsx(UpdateHead, { accent: 'ready', from: update.version, onClose: later, title: 'Update', to: update.latest }, 'h'),
        jsx(ReleaseNotes, { releases: update.notes }, 'n'),
        jsx(WaitLine, { text: update.blocked }, 'w'),
        jsx(UpdateFoot, { children: [jsx(Button, { onClick: later, size: 'sm', variant: 'ghost', children: 'Later' }, 'later'), jsx(Fill, {}, 'fill'), jsx(UpdateButton, { update }, 'go')] }, 'f')
      ]
    })
  })
}

