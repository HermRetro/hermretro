import { Codicon, jsx, jsxs, memo, useEffect, useLayoutEffect, useRef, useState } from '#sdk'
import { useAsset } from '#pages/build/assets/cache.js'
import { CatalogStatus } from '#pages/build/assets/catalog.js'
import { AssetImage, SheetFrame } from '#pages/build/assets/images.js'
import { baseName } from '#core/paths.js'
import { stateAnimation } from './pieces.js'
import { SpriteFrameCanvas } from './stage.js'

const observers = new Map()

export function useInList(rootOf = node => node.parentElement) {
  const ref = useRef(null)
  const [near, setNear] = useState(typeof IntersectionObserver !== 'function')

  useEffect(() => {
    const node = ref.current

    if (!node || typeof IntersectionObserver !== 'function') {
      return undefined
    }

    const root = rootOf(node)
    if (!observers.has(root)) {
      const targets = new Map()
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) targets.get(entry.target)?.(entry.isIntersecting)
      }, { root, rootMargin: '120px' })
      observers.set(root, { observer, targets })
    }
    const { observer, targets } = observers.get(root)
    targets.set(node, setNear)
    observer.observe(node)

    return () => {
      targets.delete(node)
      observer.unobserve(node)
      if (!targets.size) {
        observer.disconnect()
        observers.delete(root)
      }
    }
  }, [])

  return [ref, near]
}

export function PieceThumb({ piece, near }) {
  return jsx('span', { 'aria-hidden': true, className: `cs-v-th${piece.kind === 'background' ? ' wide' : ''}`, children: near ? jsx(AssetImage, { asset: piece }) : null })
}

function PieceRow({ piece, on, noted, sprite, onPick }) {
  const [ref, near] = useInList()

  const { asset: loaded } = useAsset(near || on || sprite ? piece.path : null, piece.version)

  return jsxs('button', {
    'aria-pressed': on,
    className: `cs-v-row${on ? ' on' : ''}`,
    onClick: () => onPick(piece),
    ref,
    type: 'button',
    children: [
      piece.kind === 'sprite' ? jsx(Codicon, { name: sprite ? 'chevron-down' : 'chevron-right', size: 12 }) : null,
      jsx('span', { 'aria-hidden': true, className: `cs-v-th${piece.kind === 'background' ? ' wide' : ''}`, children: loaded ? jsx(SheetFrame, { loaded }) : null }),
      jsx('span', { className: 'cs-v-row-name', children: piece.name ?? loaded?.name ?? baseName(piece.path) }),
      noted ? jsx('em', { 'aria-label': 'Noted' }) : sprite?.states.length > 1 ? jsx('i', { children: sprite.states.length }) : null
    ]
  })
}

function StateRow({ sprite, state, position }) {
  const animation = stateAnimation(state, sprite.direction)
  const { canvasWidth, canvasHeight } = sprite.info
  const on = position === sprite.stateIndex

  return jsxs('button', {
    'aria-pressed': on,
    className: `cs-v-row sub${on ? ' on' : ''}`,
    onClick: () => sprite.onState(position),
    type: 'button',
    children: [
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-v-th small',
        children: sprite.image && animation
          ? jsx(SpriteFrameCanvas, { colors: sprite.colors, flip: animation.flip, image: sprite.image, scale: Math.max(1, Math.floor(24 / Math.max(canvasWidth, canvasHeight))), sprite: sprite.info, tiles: animation.frames[0] })
          : null
      }),
      jsx('span', { className: 'cs-v-row-name', children: state.name || sprite.info.name })
    ]
  })
}

export const PieceList = memo(function PieceList({ catalog, sections, selected, notes, sprite, onPick, follow }) {
  const list = useRef(null)
  useLayoutEffect(() => {
    const row = list.current?.querySelector('.cs-v-row.on')
    // Metadata may expand the selected row into states after keyboard focus first arrived.
    const focused = document.activeElement
    if (follow.current || (list.current?.contains(focused) && focused?.matches('.cs-v-row'))) {
      row?.focus({ preventScroll: true })
    }
    follow.current = false
    row?.scrollIntoView?.({ block: 'nearest' })
  }, [selected, sprite?.stateIndex])

  return jsx('nav', {
    'aria-label': 'Pieces',
    className: 'cs-v-list',
    ref: list,
    children: [jsx(CatalogStatus, { catalog }, 'status'), ...sections.map(([name, pieces]) => [
      jsx('small', { children: name }, `h:${name}`),
      ...pieces.flatMap(piece => {
        const on = piece === selected
        const expanded = on && sprite?.states.length > 1

        return [
          jsx(PieceRow, { noted: Boolean(notes?.[piece.path]), on: on && !expanded, onPick, piece, sprite: on ? sprite : null }, piece.key),
          ...(expanded ? sprite.states.map((state, position) => jsx(StateRow, { position, sprite, state }, `${piece.key}:${position}`)) : [])
        ]
      })
    ])]
  })
})
