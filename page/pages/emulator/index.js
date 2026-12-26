import { jsx } from '#sdk'
import { CHROMATIC_CSS, useUnseenRecording, watchChromatic } from '#areas/chromatic/index.js'
import { SideEmulatorRow } from './beside-chat/row.js'
import { watchBuilds } from './beside-chat/present.js'
import { Emulator, EmulatorOverPlayer } from './emulator-page.js'
import { EMULATOR_CSS } from './emulator.css.js'

function BelowPlayer({ shell, canMovePlayer }) {
  return jsx(SideEmulatorRow, { ctx: shell.ctx, game: shell.player.game, canMovePlayer })
}

function EmulatorBadge({ nav }) {
  if (useUnseenRecording()) return jsx('i', { 'aria-label': 'recording', className: 'live cs-chroma-dot', role: 'img' })

  return nav.playing && nav.page !== 'emulator' ? jsx('i', { 'aria-label': 'a game is loaded', className: 'live', role: 'img' }) : null
}

function register(ctx) {
  watchBuilds(ctx)
  watchChromatic(ctx)
}

export const EMULATOR_PAGE = {
  id: 'emulator',
  label: 'Emulator',
  Page: Emulator,
  Badge: EmulatorBadge,
  pad: 'flush',
  BelowPlayer,
  OverPlayer: EmulatorOverPlayer,
  css: [EMULATOR_CSS, CHROMATIC_CSS],
  register,
  events: {
    'emulator.presented':
      'The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversation to decide when to play.'
  },
  slots: {
    'emulator.barActions':
      "Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."
  }
}
