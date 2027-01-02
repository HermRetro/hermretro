import { Button, Codicon, jsx, jsxs, memo, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { useDeviceSetup } from '#areas/setup/index.js'
import { emit } from '#core/events.js'
import { Art } from '#shared/ui/art.js'
import { AsyncButton, PageHead } from '#shared/ui/page.js'
import { LibraryTools, RefreshGames, useLibraryView } from './library-view.jsx'
import { GamesFolder } from './games-folder.js'
import { Lede } from '#shared/ui/text.jsx'
import { Working } from '#shared/ui/working.js'
import { COVER_PROMPT } from './game-card.js'
import { ShelfCard } from './shelf-card.jsx'
import { ShareDialog } from './share/share-button.jsx'
import { askDelete, DeleteDialog } from './delete/delete-dialog.jsx'
import { FlashDialog } from './device/flash-dialog.js'
import { installBlocked, startFlash } from './device/flash.js'
import { flashLabel, useDeviceOps, writing } from './device/use-device-ops.js'
import { gameDrop } from './install/import.jsx'
import { DownloadDialog } from './install/download.jsx'
import { Downloaded, gameChanges } from './install/downloaded.js'
import { jobFor, running, useJobs } from './install/use-jobs.js'
import { useUpdateCheck } from './install/use-updates.js'

function DeviceStrip({ hardwareOn, onSetUpDevice }) {
  return hardwareOn
    ? jsxs('div', { className: 'cs-dev on', children: [jsx('span', { className: 'dot' }), jsx('span', { className: 'nm', children: 'Chromatic hardware tools are on' })] })
    : jsxs('div', {
        className: 'cs-dev',
        children: [
          jsx('span', { className: 'dot' }),
          jsx('span', { className: 'nm', children: 'Playing in the emulator.' }),
          jsx('span', { className: 'cs-grow' }),
          jsx(Button, { onClick: onSetUpDevice, size: 'sm', variant: 'outline', children: 'Set up my Chromatic' })
        ]
      })
}

export function InstallButton({ ctx, game, label = 'Install' }) {
  const setup = useDeviceSetup(ctx)
  const { ops } = useDeviceOps(ctx, [game])
  const blocked = installBlocked(game, { busy: running(game.job) || writing(ops[game.id] ?? game.deviceOp) })

  return [
    jsx(AsyncButton, { disabled: Boolean(blocked), icon: 'desktop-download', run: () => setup.start(game, target => startFlash(game, 'bar', target)), title: blocked ?? undefined, variant: 'outline', children: label }, 'install'),
    jsx(FlashDialog, { surface: 'bar' }, 'dialog'),
    setup.dialog
  ]
}

function DeviceChip({ hardwareOn, onSetUpDevice }) {
  return hardwareOn
    ? jsxs('span', { className: 'cs-hwchip on', children: [jsx('i', {}), 'Chromatic tools on'] })
    : jsxs('button', { className: 'cs-hwchip', onClick: onSetUpDevice, type: 'button', children: [jsx('i', {}), 'Emulator only · Set up my Chromatic'] })
}

const FlashAnnouncer = memo(function FlashAnnouncer({ games, ops }) {
  const said = games.map(game => [game, flashLabel(ops[game.id] ?? game.deviceOp)]).filter(([, label]) => label)

  return jsx('div', { 'aria-live': 'polite', className: 'cs-sr', children: said.map(([game, label]) => `${game.displayTitle || game.title}: ${label}`).join('. ') })
})

function NewGameCard({ onNewGame }) {
  return jsxs('article', {
    className: 'cs-gcard',
    children: [
      jsx('button', {
        'aria-label': 'New game',
        className: 'cs-cart ghost',
        onClick: onNewGame,
        type: 'button',
        children: jsx('span', {
          className: 'slot',
          children: jsxs('span', {
            className: 'cs-col',
            style: { alignItems: 'center', gap: 8 },
            children: [jsx(Codicon, { name: 'add', size: 26 }), jsx('span', { className: 'cs-eyebrow', children: 'New game' })]
          })
        })
      }),
      jsxs('div', {
        className: 'info',
        children: [
          jsx('h3', { style: { color: 'var(--ui-text-tertiary)' }, children: 'Blank cartridge' }),
          jsx('p', { className: 'cs-gtag none', children: 'Make a new game with Hermes' })
        ]
      })
    ]
  })
}

// Device handlers close over the current setup and status. Let memoized cards call the
// latest handlers without changing every card's props when a dialog or poll updates.
function useCardActions(ctx, go, setup, device, open, share) {
  const latest = useRef(null)
  useLayoutEffect(() => { latest.current = { setup, device } })
  return useMemo(() => ({
    changes: { ...gameChanges(ctx, open), share },
    onCheck: game => latest.current.device.check(game),
    onInstall: game => latest.current.setup.start(game, target => startFlash(game, 'shelf', target)),
    onDelete: askDelete,
    onMakeCover: game => {
      emit('games.coverRequested', { game, prompt: COVER_PROMPT })
      go('build', game.id)
    }
  }), [ctx, go, open, share])
}

// Polls need every reply's askedAt, but the cards only need the resulting jobs and the current shell.
const GamesPage = memo(function GamesPage({ shell, jobs }) {
  const { ctx, games, hardwareOn, play: onPlay } = shell
  const unavailable = games.data?.unavailable
  const partialError = Array.isArray(unavailable) && unavailable.length ? 'Some games could not be read.' : null
  const libraryError = shell.libraryError || partialError
  const device = useDeviceOps(ctx, games.data?.games)
  const partial = games.data?.partial
  useUpdateCheck(shell.viaProfile, partial ? undefined : games.data?.games)

  const onNewGame = () => shell.go('build', 'new')
  const setup = useDeviceSetup(ctx)
  const onSetUpDevice = () => void setup.start()
  const list = games.data?.games
  const refresh = jsx(RefreshGames, { games }, 'refresh')
  const folder = jsx(GamesFolder, { ctx, path: games.data?.gamesDir }, 'folder')
  const recovery = Array.isArray(games.data?.recoveryFolders)
    ? games.data.recoveryFolders.map(path => jsx(GamesFolder, { ctx, path, recovery: true }, path))
    : []
  const [dialog, open] = useState(null)
  const [reviewing, setReviewing] = useState(null)
  const [sharing, share] = useState(null)
  const actions = useCardActions(ctx, shell.go, setup, device, open, share)
  const pending = useMemo(() => Object.values(jobs).filter(job =>
    job.kind === 'install' && running(job) && job.game !== reviewing), [jobs, reviewing])
  const view = useLibraryView(shell.libraryVisit, list, unavailable, pending, partial)

  // A refresh can move the card out of the filter. Keep its dialog only for the same project.
  const shared = sharing && list?.find(game => game.id === sharing.id && game.projectRoot === sharing.root && !game.install && !game.imported)
  useLayoutEffect(() => {
    if (!sharing) return
    if (!shared) share(null)
    else if (!sharing.opener.current?.isConnected) sharing.opener.current = view.root.current?.querySelector('input[type=search]')
  }, [shared, sharing, view.root, view.mine])


  const addGame = jsxs(Button, { onClick: event => open({ opener: event.currentTarget }), size: 'sm', variant: 'outline', children: [jsx(Codicon, { name: 'cloud-download', size: 14 }), 'Add game'] }, 'add')
  const newGame = jsxs(Button, { onClick: onNewGame, size: 'sm', variant: 'default', children: [jsx(Codicon, { name: 'add', size: 14 }), 'New game'] }, 'new')
  const dialogs = [
    shared ? jsx(ShareDialog, { ctx, game: shared, target: sharing.target, opener: sharing.opener, resume: sharing.resume, close: () => share(null) }, 'share') : null,
    dialog ? jsx(DownloadDialog, { ctx, initial: dialog, games: list ?? [], jobs, onPlay, onReview: setReviewing, close: () => { open(null); setReviewing(null) } }, 'download') : null,
    jsx(FlashDialog, { surface: 'shelf' }, 'flash'),
    setup.dialog,
    jsx(DeleteDialog, { ctx }, 'delete'),
    jsx(FlashAnnouncer, { games: list ?? [], ops: device.ops }, 'announce')
  ]
  const card = game =>
    jsx(ShelfCard, {
      ctx,
      game,
      deferred: list.length > 32,
      job: jobFor(jobs, game),
      ...actions,
      manageEngines: shell.manageEngines,
      deviceOp: device.ops[game.id] ?? game.deviceOp ?? null,
      hardwareOn,
      onPlay
    }, game.id)
  const { mine } = view
  const downloaded = jsx(Downloaded, { ctx, complete: !partial && !libraryError, installing: view.installing, cards: view.downloads.map(card), games: list ?? [], jobs }, 'downloaded')

  const notice = libraryError ? jsxs('div', {
    className: 'cs-actions',
    children: [
      jsx('div', { role: 'alert', children: jsx(Lede, { children: libraryError }) }),
      view.missing.length ? jsx('span', { className: 'cs-missing-games', children: view.missing.join(', ') }) : null,
      jsx(Button, { disabled: games.isFetching, onClick: () => void games.refetch({ cancelRefetch: false }), size: 'sm', variant: 'outline', children: 'Retry' })
    ]
  }, 'err') : null

  const library = children => jsx('div', {
    className: 'cs-library',
    ref: view.root,
    onKeyDown: view.move,
    onFocus: view.onFocus,
    onBlur: view.onBlur,
    onDragOver: event => {
      if (event.dataTransfer.types.includes('Files')) event.preventDefault()
    },
    onDrop: event => {
      if (!event.dataTransfer.types.includes('Files')) return
      event.preventDefault()
      if (!dialog && event.currentTarget.contains(event.target)) open({ drop: gameDrop(event.dataTransfer), opener: event.currentTarget.ownerDocument.activeElement })
    },
    children
  })

  if (libraryError && !list?.length) {
    return library([
      jsx(PageHead, { title: 'Your games' }, 'head'),
      jsxs('div', {
        className: 'cs-col',
        style: { gap: 12, maxWidth: '72ch' },
        children: [
          notice,
          ...recovery,
          jsx('div', { className: 'cs-actions', children: [addGame, newGame] }),
          folder
        ]
      }, 'err'),
      downloaded,
      ...dialogs
    ])
  }

  if (!list) {
    return library([jsx(PageHead, { title: 'Your games' }, 'head'), jsx(Working, { quiet: true, children: 'Reading your games…' }, 'wait'), ...dialogs])
  }

  if (!list.length && !pending.length && !recovery.length && !partial) {
    return library([
      jsx(DeviceStrip, { hardwareOn, onSetUpDevice }, 'dev'),
      jsxs(
        'div',
        {
          className: 'cs-empty',
          children: [
            jsxs('div', {
              className: 'cs-col',
              children: [
                jsx('h2', { className: 'cs-word cs-title', children: 'No games yet' }),
                jsx(Lede, {
                  children: 'Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic.'
                }),
                jsx('div', {
                  className: 'cs-actions',
                  children: [addGame, jsx(Button, { onClick: onNewGame, size: 'sm', variant: 'default', children: 'Create a new game' }, 'create'), refresh]
                }),
                jsx('p', { className: 'cs-faint', children: 'Already have a GB Studio project? Ask Hermes to select it and it shows up here.' }),
                folder
              ]
            }),
            jsx(Art, {})
          ]
        },
        'empty'
      ),
      downloaded,
      ...dialogs
    ])
  }

  return library([
    jsx(PageHead, { title: 'Your games', children: [jsx(DeviceChip, { hardwareOn, onSetUpDevice }, 'hw'), addGame, newGame] }, 'head'),
    jsx(LibraryTools, { view, total: partial ? null : list.length + pending.length, refresh: notice ? null : refresh }, 'tools'),
    notice,
    ...recovery,
    view.filtered && !view.count && !partial ? jsx('p', { className: 'cs-dl-title', role: 'status', children: 'No matching games' }, 'no-match') : null,
    mine.length || !view.filtered ? jsxs('section', {
      'aria-label': 'My games',
      className: 'cs-mine',
      children: [
        jsx('h3', { className: 'cs-dl-title', children: 'My games' }),
        jsxs('div', { className: 'cs-shelf', children: [...mine.map(card), view.filtered ? null : jsx(NewGameCard, { onNewGame }, 'new')] })
      ]
    }, 'mine') : null,
    downloaded,
    folder,
    ...dialogs
  ])
})

export function Games({ shell }) {
  const jobs = useJobs(shell.ctx, shell.viaProfile, shell.games.data?.games)
  return jsx(GamesPage, { shell, jobs }, shell.libraryVisit.scope)
}
