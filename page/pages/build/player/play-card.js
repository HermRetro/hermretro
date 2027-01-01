import { Codicon, jsx, jsxs } from '#sdk'
import { Slot } from '#core/slots.js'
import { Cartridge } from '#areas/games/index.js'
import { playableSha } from '#areas/player/index.js'
import { playtestRecord } from './playtest-records.js'
import { playtestChecks } from './use-playtest.js'

// A running frame can keep playing its ROM after the build becomes stale.
export function canPlayInBuild(game, mounted = false) {
  return Boolean((game?.webExport && playableSha(game)) || (mounted && game?.rom))
}

export function PlayCard({ ctx, game, stored, hardwareOn, build, report, onPlay, state }) {
  if (state === 'unplayable') {
    return jsx('span', { className: 'cs-b-pc unplayable', children: 'The playable copy is not ready yet' })
  }
  const { pending, items } = playtestChecks(ctx, playtestRecord(ctx, game, build, stored), report)
  const count = pending.length
  const title = game.displayTitle || game.title
  return jsxs('div', {
    className: 'cs-b-pc cs-b-pm-card cs-b-pm-ready',
    children: [
      jsx(Cartridge, { disabled: true, game, title }),
      jsxs('div', {
        className: 'cs-grow',
        children: [
          jsx('h3', { children: `${title} is ready` }),
          count ? jsx('span', { className: 'cs-small', children: `${count} playtest question${count === 1 ? '' : 's'} · ${items.length} check${items.length === 1 ? '' : 's'}` }) : null
        ]
      }),
      jsxs('div', {
        className: 'cs-b-pm-row',
        children: [
          onPlay ? jsxs('button', {
            className: 'cs-b-pc-go cs-b-pm-btn go', onClick: onPlay, type: 'button',
            children: [jsx(Codicon, { name: 'play', size: 14 }), count ? 'Play Test' : 'Play']
          }) : null,
          jsx(Slot, { name: 'emulator.barActions', props: { ctx, game, hardwareOn } })
        ]
      })
    ]
  })
}
