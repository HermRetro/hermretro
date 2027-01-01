// Its own file, not index.js, so a tab can import it.
import { jsx, useContext } from '#sdk'
import { PlayerNotice, StudioPlayerTarget } from '#areas/player/index.js'
import { EmulatorBar } from './emulator-bar.js'
import { OverPlayer } from './over-player.js'

export function Emulator({ shell }) {
  const { ctx, hardwareOn, player } = shell
  const { actionsReady } = useContext(StudioPlayerTarget)

  return [
    jsx(
      EmulatorBar,
      {
        capturesOpen: player.capturesOpen,
        onPlayback: player.onPlayback,
        backendReady: shell.backend === 'ok' && actionsReady,
        ctx,
        focused: player.focused,
        frame: player.frame,
        game: player.game,
        hardwareOn,
        onAsk: player.ask,
        onFull: player.fullScreen,
        onToggleCaptures: player.toggleCaptures,
        player: player.query,
        visible: !shell.optionsOpen
      },
      'bar'
    ),
    jsx(PlayerNotice, { game: player.game, gameError: player.gameError, onRefresh: player.refresh, player: player.query, refreshing: player.query.isFetching }, 'notice')
  ]
}

export function EmulatorOverPlayer({ shell }) {
  const { player } = shell

  return jsx(OverPlayer, { game: player.game, onLater: player.later, onReload: player.reload, rebuilt: player.rebuilt })
}
