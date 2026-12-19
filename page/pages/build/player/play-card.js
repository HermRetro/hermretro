import { Codicon, jsx, jsxs } from '#sdk'
import { useVisibleGameImage } from '#areas/games/index.js'
import { playableSha } from '#areas/player/index.js'
import { Screen } from '#shared/ui/screen.js'

// A running frame can keep playing its ROM after the build becomes stale.
export function canPlayInBuild(game, mounted = false) {
  return Boolean((game?.webExport && playableSha(game)) || (mounted && game?.rom))
}

function PlayScreen({ game }) {
  const [ref, image] = useVisibleGameImage(game)

  return jsx('span', {
    className: 'cs-b-pc-img',
    ref,
    children: jsx(Screen, { className: 'cs-b-pc-img', game, image })
  })
}

export function PlayCard({ game, state, onPlay, compact = false }) {
  const ready = state === 'ready'

  const play = ready
    ? jsxs('button', { className: 'cs-b-pc-go', onClick: onPlay, type: 'button', children: [jsx(Codicon, { name: 'play', size: 13 }), 'Play'] })
    : jsx('span', { className: 'cs-b-pc-wait', children: 'The playable copy is not ready yet' })

  if (compact) return jsx('div', { className: `cs-b-pc compact ${state}`, children: play })

  return jsxs('div', {
    className: `cs-b-pc ${state}`,
    children: [
      jsx('button', {
        'aria-label': ready ? `Play ${game?.title ?? 'the game'}` : undefined,
        className: 'cs-b-pc-screen',
        disabled: !ready,
        onClick: onPlay,
        tabIndex: -1,
        type: 'button',
        children: jsx(PlayScreen, { game })
      }),
      play
    ]
  })
}
