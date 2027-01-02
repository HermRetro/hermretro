import { ShareButton } from './share/share-button.jsx'
import { Codicon, Fragment, jsx, jsxs, Tip, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { chatless, openGameChat } from '#core/chat-insert.js'
import { buildPrompt, CartridgeButton, fixPrompt, gameMeta, useVisibleGameImage } from '#areas/games/index.js'
import { useFlag } from '#core/feature-flags.js'
import { AGENT } from '#core/ids.js'
import { Slot } from '#core/slots.js'
import { revealOrCopy } from '#shared/ui/links.js'
import { installBlocked } from './device/flash.js'
import { flashLabel, writing } from './device/use-device-ops.js'
import { jobLabel, running } from './install/use-jobs.js'
import { fromDiscover, missingRom, updateLabel } from './install/use-updates.js'

export const COVER_PROMPT =
  'Make this game\u2019s card: draw a 160x144 pixel-art cover in the game\u2019s own palette and write its tagline, description and genres, with chromatic_game_info.'

const GAME_STATUS = {
  ready: ['good', 'Ready'],
  changed: ['warn', 'Changed'],
  failed: ['bad', 'Build failed'],
  unbuilt: ['quiet', 'Not built'],
  romChanged: ['bad', 'ROM changed']
}

function hasBuild(game) {
  return !missingRom(game) && !['failed', 'unbuilt', 'romChanged'].includes(game.state)
}

function primaryAction(ctx, game, onPlay, changes, canUpdate) {
  // Make a missing download recoverable from the card. Always show its existing review first.
  const install = game.install
  if (missingRom(game) && canUpdate && (install.local || install.origin?.startsWith('https://github.com/'))) {
    return { icon: 'refresh', label: 'Reinstall', tone: 'outline', title: 'Missing ROM', run: () => changes.preview(game) }
  }

  if (missingRom(game) && ['ready', 'unchecked'].includes(game.state)) {
    return { icon: 'play', label: 'Play', disabled: true, title: 'Missing ROM' }
  }

  if (game.state === 'romChanged') {
    return { icon: 'play', label: 'Play', tone: 'outline', disabled: true, title: 'ROM changed since it was installed', run: () => null }
  }

  if (chatless(game) && !['ready', 'unchecked'].includes(game.state)) {
    return { icon: 'play', label: 'Play', tone: 'outline', disabled: true, title: 'No ROM to play', run: () => null }
  }

  if (game.state === 'failed') {
    return { icon: 'tools', label: 'Fix in chat', tone: 'outline', title: 'Puts the build error in its chat, not sent', run: () => openGameChat(ctx, game, fixPrompt(game)) }
  }

  if ((game.install || game.imported) && game.state === 'unbuilt') {
    return { icon: 'folder-opened', opensProject: true, label: game.install ? 'Open project' : 'Edit', title: 'Open project', run: () => openGameChat(ctx, game) }
  }

  if (game.state === 'unbuilt') {
    return { icon: 'play', label: 'Build', title: 'Puts a build prompt in its chat, not sent', run: () => openGameChat(ctx, game, buildPrompt(game)) }
  }

  if (game.state === 'changed') {
    return { icon: 'play', label: 'Rebuild', title: `Edited since its last build: puts a build prompt in its chat, not sent. ${AGENT} shows it beside the chat when it is built.`, run: () => openGameChat(ctx, game, buildPrompt(game)) }
  }

  return { icon: 'play', label: 'Play', title: `Play ${game.displayTitle || game.title} on the Emulator page`, run: () => onPlay(game.id) }
}

function changeRows(ctx, game, changes, item, canUpdate) {
  const install = game.install
  const needsRom = !game.rom && ['unbuilt', 'failed'].includes(game.state)

  if (changes && game.imported && !install && game.source && needsRom) return [item('tools', 'Build ROM', () => changes.build(game))]
  if (!install || !changes) {
    return []
  }

  const back = install.previous
  const previous = back?.mode && back.mode !== install.mode ? (back.mode === 'game' ? 'Game only' : 'Source') : back?.playable === false ? 'Source only' : null
  const backLabel = [back?.version, previous].filter(Boolean).join(' · ')
  const repo = install.origin?.startsWith('https://github.com/') ? install.origin.replace(/\.git$/, '') : null
  return [
    install.mode === 'game+source' && needsRom ? item('tools', 'Build ROM', () => changes.build(game)) : null,
    install.mode === 'game+source' ? item('repo-forked', 'Create remix', () => changes.remix(game)) : null,
    repo || install.local ? item('cloud-download', install.local ? 'Import another version' : install.mode === 'game' ? 'Download source' : 'Review download', () => changes.preview(game, Boolean(repo && install.mode === 'game'))) : null,
    repo ? item('github', 'View on GitHub', () => ctx.os.openExternal(repo)) : null,
    repo ? item('history', 'Version history', () => ctx.os.openExternal(repo + '/commits/' + encodeURIComponent(install.branch || 'HEAD'))) : null,
    canUpdate && install.update?.available ? item('cloud-download', 'Update', () => changes.update(game)) : null,
    back ? item('history', backLabel ? `Go back to ${backLabel}` : 'Go back', () => changes.goBack(game)) : null,
    canUpdate && install.repair ? item('refresh', 'Reinstall', () => repo || install.local ? changes.preview(game) : changes.reinstall(game)) : null
  ]
}

function GameMenu({ title, children }) {
  const menu = useRef(null)

  useLayoutEffect(() => {
    const panel = menu.current
    const actions = panel.closest('.cs-split')
    const shelf = panel.closest('.cs-studio-scroll')
    const header = shelf?.querySelector('.cs-top')
    const place = () => {
      const bounds = shelf?.getBoundingClientRect()
      const row = actions.getBoundingClientRect()
      const above = row.top - Math.max(0, bounds?.top ?? 0, header?.getBoundingClientRect().bottom ?? 0)
      const below = Math.min(window.innerHeight, bounds?.bottom ?? window.innerHeight) - row.bottom
      panel.classList.toggle('above', above > below)
      panel.style.maxHeight = Math.max(0, Math.max(above, below) - 12) + 'px'
    }

    place()
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null
    if (shelf) observer?.observe(shelf)
    if (header) observer?.observe(header)
    observer?.observe(actions)
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [])

  return jsx('div', { ref: menu, 'aria-label': `${title} actions`, className: 'cs-gmenu', role: 'menu', children })
}

function GameActions({ ctx, game, image, busy, canUpdate, changes, deviceOp, hardwareOn, onInstall, onCheck, onDelete, onPlay, onMakeCover, manageEngines }) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const more = useRef(null)
  const wrap = useRef(null)
  const title = game.displayTitle || game.title
  const action = manageEngines && game.playerRelease && game.state === 'unbuilt'
    ? { icon: 'settings-gear', label: 'Repair player', run: manageEngines }
    : primaryAction(ctx, game, onPlay, changes, canUpdate)
  const built = hasBuild(game)
  const card = game.card ?? null
  const cover = image?.cover ?? game.cover
  const complete = card?.complete && (game.imageVersion ? cover : true)
  const chat = !chatless(game)
  const edit = chat && game.section !== 'downloaded'
  const blocked = installBlocked(game, { busy })

  useEffect(() => {
    if (!open) return undefined
    if (busy) {
      setOpen(false)
      return undefined
    }

    const items = () => [...(wrap.current?.querySelectorAll?.('.cs-gmenu button:not(:disabled)') ?? [])]
    const onDown = event => {
      if (wrap.current && !wrap.current.contains(event.target)) {
        setOpen(false)
      }
    }
    const onKey = event => {
      if (event.defaultPrevented || (event.target !== window && !wrap.current?.contains(event.target))) return
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
        more.current?.focus()
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        items().at(event.key === 'Home' ? 0 : -1)?.focus()
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const list = items()
        const at = list.indexOf(document.activeElement)

        event.preventDefault()
        list[(at + (event.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length]?.focus?.()
      }
    }

    items()[0]?.focus?.()
    window.addEventListener('mousedown', onDown)
    // Desktop consumes Escape as it bubbles. Handle it first only inside this open menu.
    window.addEventListener('keydown', onKey, true)

    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [open, busy])

  const run = async fn => {
    setOpen(false)
    setPending(true)

    try {
      await fn()
    } finally {
      setPending(false)
    }
  }

  const item = (icon, label, fn, { disabled = false, why, danger } = {}) =>
    jsxs(
      'button',
      {
        className: danger ? 'danger' : undefined,
        disabled,
        onClick: () => void run(fn),
        role: 'menuitem',
        title: why,
        type: 'button',
        children: [jsx(Codicon, { name: icon, size: 13 }), jsx('span', { children: label }), why && disabled ? jsx('em', { children: why }) : null]
      },
      label
    )

  const showInFolder = () => {
    more.current?.focus({ preventScroll: true })
    return revealOrCopy(ctx, game.projectRoot, 'The game is on the computer running Hermes. Its folder path is copied.')
  }

  const rows = open && !busy && [
    ...changeRows(ctx, game, changes, item, canUpdate),
    game.state === 'changed' && game.webExport ? item('play', 'Play last build', () => onPlay(game.id)) : null,
    manageEngines && (game.engineRelease || game.playerRelease) ? item('settings-gear', 'Manage engines', manageEngines) : null,
    built && !game.playerRelease ? item('desktop-download', 'Install on Chromatic', () => onInstall(game), { disabled: Boolean(blocked), why: blocked ?? undefined }) : null,
    deviceOp?.outcome === 'unknown' && onCheck ? item('question', 'Check', () => onCheck(game)) : null,
    chat && !edit ? item('comment-discussion', 'Open its chat', () => openGameChat(ctx, game)) : null,
    chat && !complete && onMakeCover ? item('sparkle', cover ? 'Finish card' : 'Make cover art', () => onMakeCover(game)) : null,
    game.projectRoot ? item('folder-opened', 'Show in folder', showInFolder) : null,
    onDelete ? item('trash', 'Delete', () => onDelete(game), { danger: true, disabled: busy, why: busy ? 'Busy' : undefined }) : null,
    jsx(Slot, { name: 'games.cardMenu', props: { ctx, game, hardwareOn, item } }, 'more')
  ].filter(Boolean)

  const tone = action.tone ?? 'solid'
  return jsxs('div', {
    className: 'cs-split',
    children: [
      jsxs('div', {
        className: 'cs-gprimary',
        ref: wrap,
        onBlur: event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        },
        children: [
          jsx(Tip, {
            label: action.title,
            children: jsxs('button', {
              className: `main ${tone}`,
              disabled: busy || pending || action.disabled === true,
              onClick: () => void run(action.run),
              type: 'button',
              children: [!edit || built ? jsx(Codicon, { name: action.icon, size: 14 }) : null, action.label]
            })
          }),
          jsx('button', {
            ref: more,
            'aria-expanded': open,
            'aria-haspopup': 'menu',
            'aria-label': `More for ${title}`,
            className: `caret ${tone}`,
            disabled: busy,
            onClick: () => setOpen(!open),
            type: 'button',
            children: jsx(Codicon, { name: open ? 'chevron-up' : 'chevron-down', size: 16 })
          }),
          open && !busy && jsx(GameMenu, { title, children: rows })
        ]
      }),
      edit && !action.opensProject && jsxs('button', {
        className: 'secondary',
        'data-shelf-action': 'edit',
        disabled: busy || pending,
        onClick: () => openGameChat(ctx, game),
        type: 'button',
        children: [jsx(Codicon, { name: 'edit', size: 14 }), 'Edit']
      }),
      !game.playerRelease && game.kind !== 'playback' && jsx(ShareButton, { ctx, game, busy: busy || pending, shelf: true, onShare: changes.share })
    ]
  })
}

function LayoutTag({ layout }) {
  const findings = [...(layout?.problems ?? []), ...(layout?.warnings ?? [])]

  if (!findings.length) {
    return null
  }

  return jsxs('span', { className: `cs-gst ${layout.problems?.length ? 'bad' : 'warn'}`, title: findings.map(item => item.message || item.path || item.code).join('\n'), children: [jsx('i', {}), 'Layout'] })
}

function DuplicateTag({ folders }) {
  if (!folders?.length) {
    return null
  }

  return jsxs('span', { className: 'cs-gst warn', title: folders.join('\n'), children: [jsx('i', {}), 'Same id'] })
}

const FLASH_TONE = { succeeded: 'good', failed: 'bad', refused: 'bad', unknown: 'bad' }

function ChangeTag({ game, job, deviceOp, canUpdate }) {
  if (running(job)) {
    return jsxs('span', { className: 'cs-gst change warn', children: [jsx('i', {}), jobLabel(job)] })
  }

  const flashed = flashLabel(deviceOp)
  const tag = (tone, label) => jsxs('span', { className: `cs-gst change ${tone}`, children: [jsx('i', {}), label] })

  if (writing(deviceOp)) {
    return tag('warn', flashed)
  }

  if (deviceOp?.outcome === 'unknown') {
    return tag('bad', flashed)
  }

  if (missingRom(game)) return tag('bad', 'Missing ROM')

  if (canUpdate && game.install?.update?.available) {
    return tag('good', updateLabel(game.install.update))
  }

  return flashed ? tag(FLASH_TONE[deviceOp.outcome] ?? 'bad', flashed) : null
}

export function GameCard({ ctx, game, job = null, changes = null, deviceOp = null, hardwareOn, onInstall, onCheck, onDelete, onPlay, onMakeCover, manageEngines }) {
  const canUpdate = useFlag('discover') || !fromDiscover(game.install)
  const [imageRef, image, pending] = useVisibleGameImage(game)
  const title = game.displayTitle || game.title
  const card = game.card ?? null
  const summary = card?.tagline || card?.description
  const busy = running(job) || writing(deviceOp)
  const playable = hasBuild(game) && !busy
  const [tone, status] = missingRom(game) || game.state === 'unchecked' ? [] : GAME_STATUS[game.state] ?? GAME_STATUS.unbuilt
  const meta = status ? gameMeta(game, { kind: false }) : []
  const built = meta[meta.length - 1]
  const releases = [game.engineRelease, game.playerRelease].filter(Boolean)

  return jsxs(Fragment, {
    children: [
      jsx(CartridgeButton, {
        disabled: !playable,
        image,
        imageRef,
        pending,
        label: playable ? `Play ${title}` : title,
        note: missingRom(game) ? null : hasBuild(game) ? 'Title screen after first play' : 'No build yet',
        onClick: () => onPlay(game.id),
        play: playable,
        title
      }),
      jsxs('div', {
        className: 'info',
        children: [
          jsx('h3', { title, children: title }),
          game.state === 'failed' && game.error
            ? jsx('p', { className: 'cs-gtag bad', title: game.error, children: game.error })
            : summary
              ? jsx('p', { className: 'cs-gtag', title: [card.description || card.tagline, card.genres?.length ? card.genres.join(' · ') : null].filter(Boolean).join('\n'), children: summary })
              : jsx('p', { className: 'cs-gtag none', children: 'No description yet' }),
          jsxs('div', {
            className: 'cs-gline',
            title: meta.join(' · '),
            children: [
              status ? jsxs('span', { className: `cs-gst ${tone}`, children: [jsx('i', {}), status] }) : null,
              jsx('span', { children: built }),
              ...releases.map(pin => jsx('span', { title: pin.sha256, children: pin.id + ' ' + pin.version }, pin.sha256)),
              jsx(ChangeTag, { deviceOp, game, job, canUpdate }),
              !game.playerRelease && jsx(LayoutTag, { layout: game.layout }),
              jsx(DuplicateTag, { folders: game.duplicateId })
            ]
          })
        ]
      }),
      jsx(GameActions, { ctx, game, image, busy, canUpdate, changes, deviceOp, hardwareOn, onCheck, onDelete, onInstall, onMakeCover, onPlay, manageEngines })
    ]
  })
}
