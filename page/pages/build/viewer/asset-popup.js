import { Codicon, jsx, jsxs, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { CompareVersions } from './compare-versions.jsx'
import { assetVisit, useAsset, useAssetRetry, usePutBack } from '#pages/build/assets/cache.js'
import { canSendAssetChange } from '#pages/build/assets/changes.js'
import { useImage } from '#pages/build/assets/images.js'
import { KIND_NAMES } from '#pages/build/assets/kinds.js'
import { spriteAnimations, spriteFrameMs } from '#pages/build/assets/sprite.js'
import { CatalogStatus, useAssetCatalog } from '#pages/build/assets/catalog.js'
import { useVisibleInterval } from '#shared/ui/time.js'
import { baseName } from '#core/paths.js'
import { CoverInGame, SceneCanvas } from './in-game.js'
import { useAssetInfo } from './info.js'
import { HintBar, NoteBar, PlaybackBar, PreviewFailure } from './bars.js'
import { BackgroundStrip, OnBackground, SCREEN } from './on-background.js'
import { PieceList } from './piece-list.js'
import { isCurrent, livelyState, pieceSections, sectionName, spriteStates, stateAnimation, stateDirections } from './pieces.js'
import { usePopupKeys } from './popup-keys.js'
import { fitScale, ImageStage, SpriteFrameCanvas, StageViewport, useBoxSize, zoomIn, zoomOut } from './stage.js'

const ON_BACKGROUND = 'On a background'

function Segment({ className = '', labels, value, onPick }) {
  return jsx('span', {
    className: `cs-v-seg ${className}`,
    children: labels.map((label, position) =>
      jsx('button', { 'aria-pressed': position === value, className: `cs-v-b${position === value ? ' on' : ''}`, onClick: () => onPick(position), type: 'button', children: label }, position)
    )
  })
}

// Discard the opener synchronously on navigation, before a new game's first render can use it.
export function useAssetPopup(game, stored, root) {
  const scope = JSON.stringify([assetVisit(), stored, game?.id, game?.gameIdentity, root])
  const [opened, change] = useState(null)
  const open = useCallback(value => change(value && { scope, value }), [scope])
  if (opened && opened.scope !== scope) change(null)
  return [opened?.scope === scope ? opened.value : null, open]
}

export function AssetPopup({ inline = false, review, onStale, assets, index, state: openState = null, opener, chat, game, notes, onNotes, onSend, onClose }) {
  const catalog = useAssetCatalog(game)
  const project = catalog.items
  const lastChange = chat?.lastAssetChange
  const [changed, setChanged] = useState(() => ({ last: lastChange, paths: new Set() }))

  if (lastChange && changed.last !== lastChange) {
    setChanged({ last: lastChange, paths: new Set(changed.paths).add(lastChange.path) })
  }

  const sections = useMemo(() => pieceSections(assets, assets[index], project, changed.paths), [assets, index, project, changed.paths])
  const pieces = useMemo(() => sections.flatMap(([, list]) => list), [sections])
  const [picked, setPicked] = useState(() => ({ key: `turn:${assets[index].path}`, path: assets[index].path, version: assets[index].version, state: openState }))
  const piece = useMemo(() => pieces.find(entry => entry.key === picked.key) ?? pieces.find(entry => entry.path === picked.path) ?? null, [pieces, picked])
  const path = picked.path

  const version = changed.paths.has(path) ? null : picked.version
  const { state, asset: loaded } = useAsset(path, version, true)
  const retryImage = useAssetRetry(version)
  const image = useImage(loaded)
  const refresh = [chat?.lastCompleteAt ?? 0, usePutBack()].join(':')
  const metadata = useAssetInfo(path, refresh)
  const { info } = metadata
  const kind = info?.kind ?? (loaded?.sprite ? 'sprite' : loaded?.kind) ?? 'image'
  const sprite = kind === 'sprite' ? (info?.sprite ?? null) : null
  const states = useMemo(() => spriteStates(spriteAnimations(sprite)), [sprite])
  const scenes = info?.scenes ?? []
  const backgrounds = useMemo(() => pieces.filter(entry => entry.kind === 'background'), [pieces])
  const views = kind === 'sprite'
    ? ['Alone', ...(sprite && backgrounds.length ? [ON_BACKGROUND] : []), ...(scenes.length ? ['In game'] : [])]
    : kind === 'cover' ? ['Image', 'In game'] : kind === 'background' ? ['Image', ...(scenes.length ? ['In game'] : [])] : []
  const [view, setView] = useState(null)
  const shownView = views.includes(view) ? view : (views[0] ?? 'Image')
  const [stateIndex, setStateIndex] = useState(null)
  const [direction, setDirection] = useState(null)
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [zoom, setZoom] = useState('fit')
  const [backdropKey, setBackdropKey] = useState(null)
  const [sceneIndex, setSceneIndex] = useState(0)
  const dialog = useRef(null)
  const inputRef = useRef(null)
  const stageRef = useRef(null)
  const shownState = states[stateIndex] ?? states.find(entry => entry.name === picked.state) ?? states[livelyState(states)] ?? null
  const directions = stateDirections(shownState)
  const facing = directions.includes(direction) ? direction : (directions[0] ?? '')
  const animation = stateAnimation(shownState, facing)
  const frames = animation?.frames ?? []
  const shownFrame = frames.length ? frame % frames.length : 0
  const animating = (shownView === 'Alone' || shownView === ON_BACKGROUND) && frames.length > 1
  const sideFrames = shownView === 'Alone' && frames.length > 1
  const colors = info?.palette?.colors ?? null
  const backdrop = backgrounds.find(entry => entry.key === backdropKey) ?? backgrounds[0] ?? null
  const scene = scenes[sceneIndex] ?? scenes[0] ?? null
  const working = chat?.assetChange?.path === path
  const planning = Boolean(onNotes)
  const current = isCurrent(loaded, info)
  const [comparing, compare] = useState(null)
  const previous = inline && current ? info.versions[info.versions.findIndex(entry => entry.current) - 1] : null
  const comparingNow = Boolean(previous && comparing === path)
  const box = useBoxSize(stageRef, !comparingNow)
  const canWrite = current && (planning || Boolean(onSend && canSendAssetChange(chat)))
  const name = piece?.name ?? loaded?.name ?? baseName(path)
  const spriteName = sprite?.name || name
  const title = kind === 'sprite' ? [spriteName, states.length > 1 ? shownState?.name : ''].filter(Boolean).join(' ') : name

  useLayoutEffect(() => {
    setView(null)
    setZoom('fit')
    setFrame(0)
    setStateIndex(null)
    setSceneIndex(0)
    setPlaying(true)
  }, [path, picked.version])

  useEffect(() => setFrame(0), [stateIndex, facing])

  useVisibleInterval(animating && playing && Boolean(image) && !comparingNow, spriteFrameMs(sprite?.animSpeed) / speed, () => {
    setFrame(value => (value + 1) % frames.length)
  })

  useLayoutEffect(() => {
    const previous = opener ?? document.activeElement
    const element = dialog.current

    element?.focus({ preventScroll: true })

    return () => {
      const active = document.activeElement

      if (previous?.isConnected && (element?.contains(active) || active === document.body)) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [opener])

  let size = [image?.naturalWidth ?? 0, image?.naturalHeight ?? 0, 48]

  if (shownView === ON_BACKGROUND) {
    size = [SCREEN.width, SCREEN.height, 48]
  } else if (shownView === 'In game' && scene) {
    size = [(Number(scene.width) || 20) * 8, (Number(scene.height) || 18) * 8, 48]
  } else if (animation) {
    size = [sprite.canvasWidth, sprite.canvasHeight, 140]
  }

  const scale = zoom === 'fit' ? fitScale(box, ...size) : zoom
  const zoomable = !comparingNow && (shownView !== 'In game' || kind !== 'cover')
  const showView = next => {
    setView(next)
    setZoom('fit')
  }
  const chooseBackdrop = useCallback(entry => setBackdropKey(entry.key), [])
  const follow = useRef(false)
  const pick = useCallback(next => {
    follow.current = Boolean(document.activeElement?.closest?.('.cs-v-list'))
    setPicked({ key: next.key, path: next.path, version: next.version })
  }, [])
  const listSprite = useMemo(() => sprite && states.length
    ? { colors, direction: facing, image, info: sprite, onState: setStateIndex, stateIndex: states.indexOf(shownState), states }
    : null, [sprite, states, colors, facing, image, shownState])
  const stepPiece = delta => pick(pieces[(pieces.indexOf(piece) + delta + pieces.length) % pieces.length])
  const stepFrame = delta => {
    setPlaying(false)
    setFrame((shownFrame + delta + frames.length) % frames.length)
  }
  const moving = pieces.length > 1 && piece

  usePopupKeys({
    background: views.includes(ON_BACKGROUND) ? () => showView(shownView === ON_BACKGROUND ? 'Alone' : ON_BACKGROUND) : null,
    close: onClose,
    note: canWrite ? () => inputRef.current?.focus() : null,
    piece: moving ? stepPiece : null,
    edge: moving ? end => pick(pieces.at(end)) : null,
    play: animating ? () => setPlaying(value => !value) : null,
    side: sideFrames ? stepFrame : moving ? stepPiece : null,
    zoom: zoomable ? delta => {
      const next = delta > 0 ? zoomIn(scale) : zoomOut(scale)
      if (next !== scale) setZoom(next)
    } : null
  }, inputRef, inline ? dialog : null)

  let stage

  if (state === 'loading' || (image === null && state !== 'none')) {
    stage = jsx('span', { className: 'cs-b-th lg loading' })
  } else if (!image) {
    stage = jsx(PreviewFailure, { message: 'This picture could not be loaded.', retry: () => {
      retryImage(path)
      metadata.retry()
    } })
  } else if (shownView === ON_BACKGROUND) {
    stage = jsx(OnBackground, { animation, background: backdrop, colors, image, scale, sprite, tiles: frames[shownFrame] })
  } else if (shownView === 'In game' && kind === 'cover') {
    stage = jsx(CoverInGame, { game, image })
  } else if (shownView === 'In game' && scene) {
    stage = jsx(SceneCanvas, { highlight: sprite?.id ?? null, refresh, scale, scene })
  } else if (animation) {
    stage = jsx(SpriteFrameCanvas, { colors, flip: animation.flip, image, scale, sprite, tiles: frames[shownFrame] })
  } else {
    stage = jsx(ImageStage, { image, scale })
  }

  let options = null

  if (shownView === 'In game' && kind !== 'cover' && scenes.length > 1) {
    options = jsx(Segment, { labels: scenes.map(entry => entry.name), onPick: setSceneIndex, value: scenes.indexOf(scene) })
  } else if (shownView !== 'In game' && directions.length > 1) {
    options = jsx(Segment, { labels: directions, onPick: position => setDirection(directions[position]), value: directions.indexOf(facing) })
  }

  const statePicker = shownView !== 'In game' && states.length > 1
    ? jsx(Segment, { className: 'cs-v-states', labels: states.map(entry => entry.name || spriteName), onPick: setStateIndex, value: states.indexOf(shownState) })
    : null

  const saveNote = text => {
    const { [path]: _gone, ...rest } = notes

    onNotes(text ? { ...rest, [path]: { name, text } } : rest)

    if (inline) onClose()
    return true
  }

  return jsx('div', {
    className: inline ? 'cs-gd-viewer' : 'cs-b-dim',
    onClick: inline ? undefined : onClose,
    children: jsxs('div', {
      'aria-label': title,
      'aria-modal': inline ? undefined : 'true',
      className: 'cs-v',
      onClick: event => event.stopPropagation(),
      ref: dialog,
      role: inline ? 'region' : 'dialog',
      tabIndex: -1,
      children: [
        jsxs('div', {
          className: 'cs-v-top',
          children: [
            jsx('span', { className: 'cs-v-crumb', children: kind === 'sprite' ? `Sprites / ${spriteName}` : (sectionName(kind) ?? KIND_NAMES[kind] ?? 'Image') }),
            jsx('h2', { className: 'cs-v-name', title: path, children: title }),
            jsx('span', { className: 'cs-grow' }),
            previous ? jsx('button', { type: 'button', className: 'cs-v-b', onClick: () => compare(comparingNow ? null : path), children: comparingNow ? 'Back' : 'Compare' }) : null,
            jsx('button', { 'aria-label': 'Close', className: 'cs-b-x', onClick: onClose, type: 'button', children: jsx(Codicon, { name: 'close', size: 16 }) })
          ]
        }),
        jsxs('div', {
          className: 'cs-v-cols',
          children: [
            jsx(PieceList, {
              notes,
              onPick: pick,
              sections,
              selected: piece,
              follow, sprite: listSprite
            }),
            jsxs('div', {
              className: 'cs-v-main',
              children: [
                jsx(CatalogStatus, { catalog, retryFocus: dialog }),
                metadata.failed && image ? jsx(PreviewFailure, { message: 'Details unavailable', retry: metadata.retry }) : null,
                views.length > 1 || options || statePicker
                  ? jsxs('div', {
                      className: 'cs-v-views',
                      children: [views.length > 1 ? jsx(Segment, { labels: views, onPick: position => showView(views[position]), value: views.indexOf(shownView) }) : null, statePicker, jsx('span', { className: 'cs-grow' }), options]
                    })
                  : null,
                comparingNow ? jsx(CompareVersions, { path, previous, current: loaded, game, review, onStale, onClose }, `compare:${path}`) : jsx(StageViewport, {
                  dark: shownView === ON_BACKGROUND,
                  frameTag: sideFrames ? `Frame ${shownFrame + 1} / ${frames.length}` : null,
                  onStep: moving ? stepPiece : null,
                  scale,
                  setZoom,
                  stageRef,
                  working,
                  zoomable,
                  children: stage
                }),
                shownView === ON_BACKGROUND ? jsx(BackgroundStrip, { backgrounds, onPick: chooseBackdrop, picked: backdrop }) : null,
                sideFrames
                  ? jsx(PlaybackBar, { frame: shownFrame, frames: frames.length, onFrame: value => { setPlaying(false); setFrame(value) }, onPlaying: setPlaying, onSpeed: setSpeed, onStep: stepFrame, playing, speed })
                  : null,
                planning
                  ? jsx(NoteBar, { path, action: 'Save note', disabled: !canWrite, initial: notes[path]?.text ?? '', inputRef, onSubmit: saveNote, placeholder: 'Note on this piece' }, 'note')
                  : jsx(NoteBar, { path, action: 'Send', disabled: !canWrite, inputRef, onSubmit: text => Boolean(text) && onSend(text, text, [{ path, name: loaded?.name ?? baseName(path) }]), placeholder: 'Ask for a change' }, 'change'),
                jsx(HintBar, {
                  hints: [
                    moving ? ['↑ ↓', 'Pieces'] : null,
                    sideFrames ? ['← →', 'Frames'] : moving ? ['← →', 'Pieces'] : null,
                    animating ? ['Space', 'Play'] : null,
                    zoomable ? ['+ −', 'Zoom'] : null,
                    views.includes(ON_BACKGROUND) ? ['B', 'Background'] : null,
                    canWrite ? ['N', planning ? 'Note' : 'Change'] : null,
                    ['Esc', 'Close']
                  ].filter(Boolean)
                })
              ]
            })
          ]
        })
      ]
    })
  })
}
