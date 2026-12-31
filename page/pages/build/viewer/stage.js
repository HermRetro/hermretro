import { Codicon, createContext, jsx, jsxs, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { AGENT } from '#core/ids.js'
import { canvasScale, FrameCanvas } from '#pages/build/assets/images.js'
import { drawSpriteFrame, paintSheet } from '#pages/build/assets/sprite.js'
import { watchSize } from '#shared/ui/watch-size.js'

export const OpenAsset = createContext(() => {})

const ZOOM_STEPS = [1, 2, 3, 4, 6, 8, 12, 16]

export const zoomIn = scale => ZOOM_STEPS.find(step => step > scale) ?? 16

export const zoomOut = scale => [...ZOOM_STEPS].reverse().find(step => step < scale) ?? 1

export function useBoxSize(ref) {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const element = ref.current

    if (!element) {
      return undefined
    }

    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight })

    measure()

    return watchSize(measure, element)
  }, [])

  return size
}

export function fitScale(box, width, height, pad = 48) {
  if (!box.width || !box.height || !width || !height) {
    return 1
  }

  const fit = Math.min((box.width - pad) / width, (box.height - pad) / height)

  return fit >= 1 ? Math.min(16, Math.floor(fit)) : Math.max(0.1, fit)
}

export function ImageStage({ image, scale }) {
  const width = image.naturalWidth
  const height = image.naturalHeight

  return jsx('div', {
    className: 'cs-v-canvas',
    style: { height: `${height * scale}px`, width: `${width * scale}px` },
    children: jsx(FrameCanvas, { frame: { x: 0, y: 0, w: width, h: height }, image, scale })
  })
}

export function SpriteFrameCanvas({ image, sprite, tiles, flip, scale, colors, under = null }) {
  const ref = useRef(null)
  const width = sprite?.canvasWidth ?? 16
  const height = sprite?.canvasHeight ?? 16

  useLayoutEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext?.('2d')

    if (!context || !image) {
      return
    }

    const ratio = canvasScale(width, height, scale)
    const pxWidth = Math.max(1, Math.round(width * ratio))
    const pxHeight = Math.max(1, Math.round(height * ratio))

    if (canvas.width !== pxWidth) canvas.width = pxWidth
    if (canvas.height !== pxHeight) canvas.height = pxHeight
    context.imageSmoothingEnabled = false
    context.clearRect(0, 0, canvas.width, canvas.height)

    const sheet = paintSheet(image, colors)

    if (under) {
      context.globalAlpha = 0.28
      drawSpriteFrame(context, sheet, under, { flip, height, left: 0, scale: ratio, top: 0, width })
      context.globalAlpha = 1
    }

    drawSpriteFrame(context, sheet, tiles, { flip, height, left: 0, scale: ratio, top: 0, width })
  }, [image, tiles, under, flip, scale, colors?.join(','), width, height])

  return jsx('canvas', { className: 'cs-v-px', ref, style: canvasScale(width, height, scale) === scale ? undefined : { width: width * scale, height: height * scale } })
}

function ZoomControl({ scale, setZoom }) {
  return jsxs('div', {
    className: 'cs-v-float br cs-v-seg',
    children: [
      jsx('button', { 'aria-label': 'Zoom out', className: 'cs-v-b', onClick: () => setZoom(zoomOut(scale)), type: 'button', children: '−' }),
      jsx('button', { className: 'cs-v-b wide', onClick: () => setZoom('fit'), title: 'Fit', type: 'button', children: `${Math.round(scale * 10) / 10}×` }),
      jsx('button', { 'aria-label': 'Zoom in', className: 'cs-v-b', onClick: () => setZoom(zoomIn(scale)), type: 'button', children: '+' })
    ]
  })
}

export function StageViewport({ children, dark, frameTag, onStep, scale, setZoom, stageRef, working, zoomable }) {
  const pan = useRef(null)

  useEffect(() => {
    const element = stageRef.current

    if (!element || !zoomable) {
      return undefined
    }

    const onWheel = event => {
      event.preventDefault()
      setZoom(event.deltaY < 0 ? zoomIn(scale) : zoomOut(scale))
    }

    element.addEventListener('wheel', onWheel, { passive: false })

    return () => element.removeEventListener('wheel', onWheel)
  }, [zoomable, scale])

  return jsxs('div', {
    className: `cs-v-stage${dark ? ' dark' : ''}`,
    children: [
      jsx('div', {
        className: 'cs-v-scroll',
        onPointerDown: event => {
          const element = stageRef.current

          if (event.button !== 0 || !element || (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight)) {
            return
          }

          pan.current = { x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop }
          element.setPointerCapture?.(event.pointerId)
        },
        onPointerMove: event => {
          const element = stageRef.current

          if (pan.current && element) {
            element.scrollLeft = pan.current.left - (event.clientX - pan.current.x)
            element.scrollTop = pan.current.top - (event.clientY - pan.current.y)
          }
        },
        onPointerUp: () => {
          pan.current = null
        },
        ref: stageRef,
        children: jsx('div', { className: 'cs-v-stage-in', children })
      }),
      onStep
        ? [
            jsx('button', { 'aria-label': 'Previous piece', className: 'cs-v-arrow left', onClick: () => onStep(-1), type: 'button', children: jsx(Codicon, { name: 'chevron-left', size: 18 }) }, 'left'),
            jsx('button', { 'aria-label': 'Next piece', className: 'cs-v-arrow right', onClick: () => onStep(1), type: 'button', children: jsx(Codicon, { name: 'chevron-right', size: 18 }) }, 'right')
          ]
        : null,
      frameTag ? jsx('span', { className: 'cs-v-float tl cs-v-tag', children: frameTag }) : null,
      zoomable ? jsx(ZoomControl, { scale, setZoom }) : null,
      working
        ? jsxs('div', { className: 'cs-v-working', children: [jsx('span', { className: 'cs-b-spin' }), jsx('span', { children: `${AGENT} is working on it` })] })
        : null
    ]
  })
}
