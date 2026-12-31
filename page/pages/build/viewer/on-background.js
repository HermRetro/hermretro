import { jsx, jsxs, memo, useLayoutEffect, useRef } from '#sdk'
import { useAsset, useAssetRetry } from '#pages/build/assets/cache.js'
import { useImage } from '#pages/build/assets/images.js'
import { drawSpriteFrame, paintSheet } from '#pages/build/assets/sprite.js'
import { PreviewFailure } from './bars.js'
import { PieceThumb, useInList } from './piece-list.js'

export const SCREEN = { width: 160, height: 144 }

export function OnBackground({ background, sprite, image, colors, animation, tiles, scale }) {
  const ref = useRef(null)
  const retry = useAssetRetry(background.version)
  const { state, asset: loaded } = useAsset(background.path, background.version, true)
  const backdrop = useImage(loaded)
  const { canvasWidth: width, canvasHeight: height } = sprite

  useLayoutEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext?.('2d')

    if (!context || !backdrop) return

    // The game screen has a fixed pixel grid. Zoom the finished frame in CSS, so playback
    // never allocates another backing buffer or resamples the sheet on a zoom change.
    context.imageSmoothingEnabled = false
    context.clearRect(0, 0, SCREEN.width, SCREEN.height)
    context.drawImage(backdrop, 0, 0, SCREEN.width, SCREEN.height, 0, 0, SCREEN.width, SCREEN.height)

    if (image && tiles) {
      const left = Math.floor((SCREEN.width - width) / 2)
      const top = Math.floor((SCREEN.height - height) / 2)

      drawSpriteFrame(context, paintSheet(image, colors), tiles, { flip: animation?.flip, height, left, scale: 1, top, width })
    }
  }, [backdrop, image, tiles, animation, colors?.join(','), width, height])

  if (state === 'none' || backdrop === false) {
    return jsx(PreviewFailure, { message: 'Background unavailable', retry: () => retry(background.path) })
  }
  if (!backdrop) return jsx('span', { className: 'cs-b-th lg loading' })
  return jsx('div', {
    className: 'cs-v-screen',
    children: jsx('canvas', {
      className: 'cs-v-px', ref, ...SCREEN,
      style: { width: SCREEN.width * scale, height: SCREEN.height * scale }
    })
  })
}

function BackgroundChoice({ background, on, onPick }) {
  const [ref, near] = useInList()

  return jsxs('button', {
    'aria-pressed': on,
    className: `cs-v-bg${on ? ' on' : ''}`,
    onClick: () => onPick(background),
    ref,
    type: 'button',
    children: [jsx(PieceThumb, { near: near || on, piece: background }), jsx('span', { children: background.name })]
  })
}

export const BackgroundStrip = memo(function BackgroundStrip({ backgrounds, picked, onPick }) {
  return jsxs('div', {
    className: 'cs-v-bgs',
    children: [
      jsx('span', { className: 'cs-v-crumb', children: 'Background' }),
      ...backgrounds.map(background => jsx(BackgroundChoice, { background, on: background === picked, onPick }, background.key))
    ]
  })
})
