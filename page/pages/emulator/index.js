import { jsx } from '#sdk'
import { SideEmulatorRow } from './beside-chat/row.js'
import { watchBuilds } from './beside-chat/present.js'
import { Emulator, EmulatorOverPlayer } from './emulator-page.js'
import { EMULATOR_CSS } from './emulator.css.js'

function BelowPlayer({ shell, canMovePlayer }) {
  return jsx(SideEmulatorRow, { ctx: shell.ctx, game: shell.player.game, canMovePlayer })
}

function EmulatorBadge({ nav }) {
  return nav.playing && nav.page !== 'emulator' ? jsx('i', { 'aria-label': 'a game is loaded', className: 'live', role: 'img' }) : null
}

export const EMULATOR_PAGE = {
  id: 'emulator',
  label: 'Emulator',
  Page: Emulator,
  Badge: EmulatorBadge,
  pad: 'flush',
  BelowPlayer,
  OverPlayer: EmulatorOverPlayer,
  css: [EMULATOR_CSS],
  register: watchBuilds,
  events: {
    'emulator.presented':
      'A presentation carries gameId, seq, note, t, fromHistory and the presenting conversation. A live Desktop preview carries gameId, sessionId, desktopPreview and openedAt.'
  },
  slots: {
    'emulator.barActions':
      "Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."
  }
}
