// Its own file, not index.js, so a tab can import it.
import { jsx, jsxs, useMemo } from '#sdk'
import { Background } from '#core/background.js'
import { BuildNewGame } from './new-game/new-game.js'
import { chatless } from '#core/chat-insert.js'
import { studioTarget } from '#core/routing.js'
import { forwardsGameKey } from '#shared/player/bridge.js'
import { BuildPage } from './build-page.js'
import { StudioNeeded } from './studio-needed.js'

function blockRetainedControls(event) {
  if (event.target.closest?.('.cs-ip [data-player-local]')) return

  event.preventDefault()
  event.stopPropagation()
}

function blockRetainedKeys(event) {
  if (event.key === 'Tab' || event.key === 'Escape' || event.target.closest?.('.cs-ip-stage')) return

  if (event.target.closest?.('.cs-ip') && forwardsGameKey(event)) return

  blockRetainedControls(event)
}

export function Build({ shell }) {
  if (!shell.preparing) return jsx(ConnectedBuild, { shell })
  const pick = shell.setupModel
  const selected = pick?.model && pick.provider
  return jsx('div', { className: 'cs-b', children: jsxs('div', {
    className: 'cs-b-chat cs-b-attract',
    children: [
      jsx(Background, { id: 'platformer' }),
      jsx(BuildNewGame, { ctx: shell.ctx, draftFocus: shell.draftFocus, picker: selected && jsx('span', {
        className: 'cs-chip', children: [pick.model, pick.effort].filter(Boolean).join(' · ')
      }) })
    ]
  }) })
}

function ConnectedBuild({ shell }) {
  // A game without its source has no chat, so no place on Build: a selection or a go('build', id) of it, or one
  // remembered, falls back to New game as for a game that is gone.
  const games = useMemo(() => shell.gameList.filter(game => !chatless(game)), [shell.gameList])

  // Build chats run only in the hermretro profile: without it there is nothing to fall back to.
  if (!shell.retainingBuild && !studioTarget() && !shell.ambientStudio) {
    return jsx(StudioNeeded, { status: shell.status }, 'studio-needed')
  }
  const build = jsx(BuildPage, {
    ctx: shell.ctx,
    draftFocus: shell.draftFocus,
    canAttachRom: shell.retainingBuild || !shell.status.data ? null : shell.status.data.default_engine === 'gbstudio',
    hardwareOn: shell.hardwareOn,
    games,
    // A cached Build list may predate a download. Only a settled read can say the selected game is gone.
    loaded: Boolean(shell.games.data) && !shell.games.isPlaceholderData && !shell.games.isError &&
      !shell.games.isFetching && !shell.games.isPaused && !shell.retainingBuild,
    libraryError: shell.libraryError,
    localPending: shell.buildPending,
    changePending: shell.changeBuildPending,
    onLibraryChanged: shell.gamesChanged,
    onSelect: shell.selectBuild,
    onShowGames: () => shell.go('games'),
    pendingGames: shell.games.data?.pending ?? [],
    playerVisit: shell.buildPlayer,
    backendReady: !shell.retainingBuild,
    selection: shell.buildSelection,
    unavailable: shell.games.data?.unavailable,
    updating: shell.pluginUpdate?.phase === 'updating'
  }, 'build')

  // The retained game and its local controls stay interactive while Studio is unavailable.
  const block = shell.retainingBuild ? blockRetainedControls : undefined
  return jsx('div', {
    onClickCapture: block,
    onKeyDownCapture: shell.retainingBuild ? blockRetainedKeys : undefined,
    onSubmitCapture: block,
    style: { display: 'contents' },
    children: build
  })
}
