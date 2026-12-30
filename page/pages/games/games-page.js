import { Button, Codicon, jsx, jsxs, memo, useState } from '#sdk'
import { useDeviceSetup } from '#areas/setup/index.js'
import { emit } from '#core/events.js'
import { Art } from '#shared/ui/art.js'
import { AsyncButton, PageHead } from '#shared/ui/page.js'
import { LibraryTools, RefreshGames, useLibraryView } from './library-view.jsx'
import { GamesFolder } from './games-folder.js'
import { Lede } from '#shared/ui/text.jsx'
import { Working } from '#shared/ui/working.js'
import { COVER_PROMPT, GameCard } from './game-card.js'
import { askDelete, DeleteDialog } from './delete/delete-dialog.js'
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

function FlashAnnouncer({ games, ops }) {
  const said = games.map(game => [game, flashLabel(ops[game.id] ?? game.deviceOp)]).filter(([, label]) => label)

  return jsx('div', { 'aria-live': 'polite', className: 'cs-sr', children: said.map(([game, label]) => `${game.displayTitle || game.title}: ${label}`).join('. ') })
}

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

// Polls need every reply's askedAt, but the cards only need the resulting jobs and the current shell.
const GamesPage = memo(function GamesPage({ shell, jobs }) {
  const { ctx, games, hardwareOn, play: onPlay } = shell
  const unavailable = games.data?.unavailable
  const partialError = Array.isArray(unavailable) && unavailable.length ? 'Some games could not be read.' : null
  const libraryError = shell.libraryError || partialError
  const device = useDeviceOps(ctx, games.data?.games)
  useUpdateCheck(shell.viaProfile, games.data?.games)

  const onNewGame = () => shell.go('build', 'new')
  // Goes into that game's Build conversation (Build listens), not sent.
  const onMakeCover = game => {
    emit('games.coverRequested', { game, prompt: COVER_PROMPT })
    shell.go('build', game.id)
  }
  const setup = useDeviceSetup(ctx)
  const onSetUpDevice = () => void setup.start()
  const list = games.data?.games
  const view = useLibraryView(shell.libraryVisit, list, unavailable)
  const refresh = jsx(RefreshGames, { games }, 'refresh')
  const folder = jsx(GamesFolder, { ctx, path: games.data?.gamesDir }, 'folder')
  const [dialog, open] = useState(null)
  const [reviewing, setReviewing] = useState(null)
  const changes = gameChanges(ctx, open)
  const addGame = jsxs(Button, { onClick: event => open({ opener: event.currentTarget }), size: 'sm', variant: 'outline', children: [jsx(Codicon, { name: 'cloud-download', size: 14 }), 'Add game'] }, 'add')
  const newGame = jsxs(Button, { onClick: onNewGame, size: 'sm', variant: 'default', children: [jsx(Codicon, { name: 'add', size: 14 }), 'New game'] }, 'new')
  const dialogs = [
    dialog ? jsx(DownloadDialog, { ctx, initial: dialog, games: list ?? [], jobs, onPlay, onReview: setReviewing, close: () => { open(null); setReviewing(null) } }, 'download') : null,
    jsx(FlashDialog, { surface: 'shelf' }, 'flash'),
    setup.dialog,
    jsx(DeleteDialog, { ctx }, 'delete'),
    jsx(FlashAnnouncer, { games: list ?? [], ops: device.ops }, 'announce')
  ]
  const card = game =>
    jsx(GameCard, {
      ctx,
      game,
      deferred: view.shown.length > 32,
      job: jobFor(jobs, game),
      changes,
      deviceOp: device.ops[game.id] ?? game.deviceOp ?? null,
      hardwareOn,
      onCheck: device.check,
      onDelete: askDelete,
      onInstall: game => setup.start(game, target => startFlash(game, 'shelf', target)),
      onMakeCover,
      onPlay
    }, game.id)
  const mine = view.shown.filter(game => game.section !== 'downloaded')
  const downloaded = jsx(Downloaded, { ctx, reviewing, cards: view.shown.filter(game => game.section === 'downloaded').map(card), games: list ?? [], jobs }, 'downloaded')

  const notice = libraryError ? jsxs('div', {
    className: 'cs-actions',
    children: [
      jsx('div', { role: 'alert', children: jsx(Lede, { children: libraryError }) }),
      view.missing.length ? jsx('span', { className: 'cs-missing-games', children: view.missing.join(', ') }) : null,
      jsx(Button, { disabled: games.isFetching, onClick: () => void games.refetch({ cancelRefetch: false }), size: 'sm', variant: 'outline', children: 'Retry' })
    ]
  }, 'err') : null

  if (libraryError && !list?.length) {
    return [
      jsx(PageHead, { title: 'Your games' }, 'head'),
      jsxs('div', {
        className: 'cs-col',
        style: { gap: 12, maxWidth: '72ch' },
        children: [
          notice,
          jsx('div', { className: 'cs-actions', children: [addGame, newGame] }),
          folder,
          ...dialogs
        ]
      }, 'err')
    ]
  }

  if (!list) {
    return [jsx(PageHead, { title: 'Your games' }, 'head'), jsx(Working, { quiet: true, children: 'Reading your games…' }, 'wait')]
  }

  const library = children => jsx('div', {
    className: 'cs-library',
    ref: view.root,
    onKeyDown: view.move,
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

  if (!list.length) {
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
    jsx(LibraryTools, { view, total: list.length, refresh: notice ? null : refresh }, 'tools'),
    notice,
    view.filtered && !view.shown.length ? jsx('h3', { className: 'cs-dl-title', children: 'No matching games' }, 'no-match') : null,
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
