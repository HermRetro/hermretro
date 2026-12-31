import { jsx, jsxs, useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from '#sdk'
import { useVisibleInterval } from '#shared/ui/time.js'
import { useAsset, useAssetPreview } from './cache.js'
import { drawSpriteFrame, paintSheet, recolor, spriteFrameMs } from './sprite.js'

export function AssetThumb({ asset, onOpen, size = 'sm', fresh = false }) {
  const { state, asset: loaded } = useAssetPreview(asset.path, asset.version)

  if (state === 'none') {
    return null
  }

  if (state === 'loading') {
    return jsx('span', { 'aria-hidden': true, className: `cs-b-th ${size} loading` })
  }

  return jsx('button', {
    'aria-label': `Look closer at ${loaded.name}`,
    className: `cs-b-th ${size}${fresh ? ' fresh' : ''}`,
    onClick: event => {
      event.stopPropagation()
      onOpen?.(asset, event.currentTarget)
    },
    title: `${loaded.name} · ${loaded.width}×${loaded.height}`,
    type: 'button',
    children: jsx(SheetFrame, { animate: size === 'lg', loaded })
  })
}

export function useSpriteTick(moving, frameMs) {
  const [frame, setFrame] = useState(0)

  useVisibleInterval(moving, frameMs, () => setFrame(value => value + 1), { reducedMotion: true })

  return frame
}

/** Without the backend's tiles (an older backend) the sheet's first frame, still with the green cleared. */
function SpriteImage({ loaded, animate = false }) {
  const ref = useRef(null)
  const image = useImage(loaded)
  const sprite = loaded.sprite
  const moving = sprite.moving?.frames?.length > 1 ? sprite.moving : null
  const frames = animate && moving ? moving.frames : null
  const frame = useSpriteTick(Boolean(frames), spriteFrameMs(sprite.animSpeed))
  const tiles = frames ? frames[frame % frames.length] : sprite.standing?.tiles
  const flip = frames ? Boolean(moving.flip) : Boolean(sprite.standing?.flip)
  const width = sprite.canvasWidth ?? sprite.frameWidth ?? 16
  const height = sprite.canvasHeight ?? sprite.frameHeight ?? 16

  useLayoutEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext?.('2d')

    if (!context) return
    if (!image) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      return
    }

    const scale = canvasScale(width, height, 4)
    sizeCanvas(canvas, width, height, scale)
    context.imageSmoothingEnabled = false
    context.clearRect(0, 0, canvas.width, canvas.height)

    if (tiles?.length) {
      drawSpriteFrame(context, paintSheet(image, sprite.palette), tiles, { flip, height, left: 0, scale, top: 0, width })
    } else {
      context.drawImage(image, 0, 0, sprite.frameWidth ?? width, sprite.frameHeight ?? height, 0, 0, canvas.width, canvas.height)
      recolor(context, sprite.palette)
    }
  }, [image, tiles, flip, width, height, sprite.palette?.join(',')])

  return jsx('canvas', { 'aria-hidden': true, className: 'cs-b-spr', ref, style: { aspectRatio: `${width} / ${height}` } })
}

export function SheetFrame({ loaded, animate = false }) {
  return loaded.sprite ? jsx(SpriteImage, { animate, loaded }) : jsx('img', { alt: '', draggable: false, src: loaded.dataUrl })
}

export function AssetImage({ asset }) {
  const { state, asset: loaded } = useAsset(asset.path, asset.version)

  return state === 'ok' ? jsx(SheetFrame, { loaded }) : null
}

export function AssetStrip({ assets, onOpen, size = 'sm', freshFrom = null }) {
  if (!assets.length) {
    return null
  }

  const shown = assets.slice(-6)

  return jsxs('span', {
    className: 'cs-b-strip',
    children: [
      ...shown.map(asset => jsx(AssetThumb, { asset, fresh: freshFrom != null && asset.at != null && asset.at >= freshFrom, onOpen, size }, `${asset.path}#${asset.version}`)),
      assets.length > shown.length ? jsx('span', { className: 'cs-b-more', children: `+${assets.length - shown.length}` }) : null
    ]
  })
}

// A loaded asset → its decoded picture, for as long as the asset cache keeps that asset (its budget is the limit).
const decoded = new WeakMap()

// One decode per RPC result, including simultaneous thumbnails, scene actors and the stage.
// A failed decode stays distinct from an image still loading. Retry fetches a fresh owner.
export function watchImage(owner, listener) {
  if (!owner?.dataUrl) return () => {}
  let entry = decoded.get(owner)
  if (!entry) {
    const image = document.createElement('img')
    entry = { result: null, listeners: new Set() }
    decoded.set(owner, entry)
    const finish = result => {
      image.onload = image.onerror = null
      entry.result = result
      for (const notify of entry.listeners) notify(result)
      entry.listeners.clear()
    }
    image.onload = () => finish(image)
    image.onerror = () => finish(false)
    image.src = owner.dataUrl
  }

  if (entry.result !== null) listener(entry.result)
  else entry.listeners.add(listener)
  return () => entry.listeners.delete(listener)
}

export function useImage(owner) {
  const subscribe = useCallback(listener => watchImage(owner, listener), [owner])
  return useSyncExternalStore(subscribe, () => decoded.get(owner)?.result ?? null)
}

// The CSS size controls zoom. Keep each canvas below 4 megapixels even for a large scene.
export function canvasScale(width, height, scale) {
  return Math.min(scale, 4096 / Math.max(width, height), Math.sqrt(4194304 / (width * height)))
}

// Round down at the budget boundary and keep the buffer when only the frame changed.
export function sizeCanvas(canvas, width, height, scale) {
  const pixelsX = Math.max(1, Math.floor(width * scale))
  const pixelsY = Math.max(1, Math.floor(height * scale))
  if (canvas.width !== pixelsX) canvas.width = pixelsX
  if (canvas.height !== pixelsY) canvas.height = pixelsY
}

export function FrameCanvas({ image, frame, scale }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const canvas = ref.current

    if (!canvas || !image || !frame?.w || !frame?.h) {
      return
    }

    const context = canvas.getContext?.('2d')

    if (!context) {
      return
    }

    const ratio = canvasScale(frame.w, frame.h, scale)
    sizeCanvas(canvas, frame.w, frame.h, ratio)
    context.imageSmoothingEnabled = false
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, frame.x, frame.y, frame.w, frame.h, 0, 0, canvas.width, canvas.height)
  }, [image, frame?.x, frame?.y, frame?.w, frame?.h, scale])

  return jsx('canvas', { ref })
}
