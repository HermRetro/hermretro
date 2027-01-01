import { Codicon, jsx, jsxs, useContext, useEffect, useMemo, useRef, useState } from '#sdk'
import { useAsset } from '#pages/build/assets/cache.js'
import { AssetImage, useImage, useSpriteTick } from '#pages/build/assets/images.js'
import { spriteAnimations, spriteFrameMs } from '#pages/build/assets/sprite.js'
import { assetCount, CatalogStatus, useAssetCatalog } from '#pages/build/assets/catalog.js'
import { useAssetInfo } from '#pages/build/viewer/info.js'
import { useInList } from '#pages/build/viewer/piece-list.js'
import { projectPiece, spriteStates, stateAnimation, stateDirections } from '#pages/build/viewer/pieces.js'
import { OpenAsset, SpriteFrameCanvas } from '#pages/build/viewer/stage.js'

const KINDS = [
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface']
]
const MIXED = ['all', 'new', 'noted']
const RAIL_ENTRIES = [
  ['all', 'All'],
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface'],
  null,
  ['new', 'New'],
  ['noted', 'Noted']
]

export const notesMessage = notes =>
  ['Notes on the art:', ...Object.entries(notes).map(([path, note]) => `- ${note.name} (${path}): ${note.text}`)].join('\n')

export const lastSaid = items => items?.findLast(item => item.kind === 'user' && !item.notice && !item.helperNotice)?.at ?? null

function artFilters(assets, notes, since) {
  const pieces = (assets || []).filter(asset => KINDS.some(([kind]) => kind === asset.kind))

  return {
    all: pieces,
    ...Object.fromEntries(KINDS.map(([kind]) => [kind, pieces.filter(asset => asset.kind === kind)])),
    new: pieces.filter(asset => since != null && asset.modifiedAt * 1000 > since),
    noted: pieces.filter(asset => notes[asset.path])
  }
}

function artMarks({ fresh, noted }) {
  return [fresh ? jsx('i', { children: 'New' }, 'new') : null, noted ? jsx('em', { 'aria-label': 'Noted' }, 'noted') : null]
}

function ArtRail({ catalog, lists, shown, onPick }) {
  return jsx('nav', {
    className: 'cs-b-pm-rail',
    role: 'tablist',
    children: RAIL_ENTRIES.map((entry, position) => {
      if (!entry) {
        return jsx('hr', {}, position)
      }

      const [filter, label] = entry
      const count = lists[filter].length

      return jsxs('button', {
        'aria-selected': filter === shown,
        className: filter === shown ? 'on' : '',
        disabled: !count,
        onClick: () => onPick(filter),
        role: 'tab',
        type: 'button',
        children: [label, jsx('i', { children: assetCount(catalog, count) })]
      }, filter)
    })
  })
}

function ArtTile({ asset, compact, awake = true, fresh, noted }) {
  const [ref, near] = useInList()
  const open = useContext(OpenAsset)
  const piece = projectPiece(asset)

  return jsxs('button', {
    className: `cs-b-pm-tile ${asset.kind}`,
    onClick: event => open({ assets: [piece], index: 0, opener: event.currentTarget }),
    ref,
    type: 'button',
    children: [
      jsxs('span', { className: 'cs-b-pm-pic', children: [near && awake ? jsx(AssetImage, { asset: piece }) : null, ...artMarks({ fresh, noted })] }),
      jsx('span', { className: 'cs-b-pm-name', children: compact ? [asset.name, jsx(Codicon, { name: 'zoom-in', size: 14 }, 'zoom')] : asset.name })
    ]
  })
}

function StateTile({ state, sprite, image, colors, tick, onOpen }) {
  const animation = stateAnimation(state, stateDirections(state)[0])
  const frames = animation?.frames ?? []
  const scale = Math.max(1, Math.floor(56 / Math.max(sprite.canvasWidth ?? 16, sprite.canvasHeight ?? 16)))

  return jsxs('button', {
    className: 'cs-b-pm-tile pose',
    onClick: event => onOpen(event.currentTarget),
    type: 'button',
    children: [
      jsx('span', {
        className: 'cs-b-pm-pic',
        children: image && frames.length
          ? jsx(SpriteFrameCanvas, { colors, flip: animation.flip, image, scale, sprite, tiles: frames[tick % frames.length] })
          : null
      }),
      jsx('span', { className: 'cs-b-pm-name', children: state.name || sprite.name })
    ]
  })
}

function SpriteSet({ asset, awake }) {
  const open = useContext(OpenAsset)
  const piece = projectPiece(asset)
  const [asked, setAsked] = useState(awake)

  if (awake && !asked) {
    setAsked(true)
  }

  const { info } = useAssetInfo(asked ? asset.path : null, asset.modifiedAt)
  const { asset: loaded } = useAsset(awake ? piece.path : null, piece.version)
  const image = useImage(loaded)
  const sprite = info?.sprite ?? null
  const states = useMemo(() => spriteStates(spriteAnimations(sprite)), [sprite])
  const moving = awake && states.some(state => Object.values(state.byDirection).some(animation => animation.frames.length > 1))
  const tick = useSpriteTick(moving, spriteFrameMs(sprite?.animSpeed))

  return jsx('div', {
    className: 'cs-b-pm-states',
    children: states.length
      ? states.map((state, position) =>
          jsx(StateTile, {
            colors: info?.palette?.colors ?? null,
            image,
            onOpen: opener => open({ assets: [piece], index: 0, opener, state: state.name }),
            sprite,
            state,
            tick
          }, position)
        )
      : jsx(ArtTile, { asset, awake })
  })
}

function SpriteRow({ asset, awake, fresh, noted }) {
  const [ref, near] = useInList()

  return jsx('div', {
    className: 'cs-b-pm-set',
    ref,
    children: [
      jsxs('b', { children: [jsx('span', { children: asset.name }, 'name'), ...artMarks({ fresh, noted })] }, 'name'),
      near ? jsx(SpriteSet, { asset, awake }, 'states') : null
    ]
  })
}

export function ArtCard({ game, notes, since, guided }) {
  const catalog = useAssetCatalog(game)
  const assets = catalog.items
  const [expanded, expand] = useState(false)
  const [filter, setFilter] = useState('all')
  const [card, awake] = useInList(() => null)
  const scroller = useRef(null)
  const lists = useMemo(() => artFilters(assets, notes, since), [assets, notes, since])
  const total = assetCount(catalog, lists.all.length)
  const status = jsx(CatalogStatus, { catalog, empty: lists.all.length ? null : 'No artwork yet' })
  const fresh = new Set(lists.new.map(asset => asset.path))
  const marks = asset => ({ asset, awake, fresh: fresh.has(asset.path), noted: Boolean(notes[asset.path]) })

  if (filter !== 'all' && !lists[filter].length) {
    setFilter('all')
  }

  useEffect(() => {
    if (scroller.current) {
      scroller.current.scrollTop = 0
    }
  }, [filter])

  if (guided && !expanded && lists.all.length) {
    const cast = [...lists.sprite, ...lists.background, ...lists.ui].slice(0, 4)
    return jsxs('div', {
      ref: card,
      children: [
        jsx('div', { className: 'cs-gd-tiles', children: cast.map(asset => jsx(ArtTile, { ...marks(asset), compact: true }, asset.path)) }),
        jsx('button', { className: 'cs-gd-all-art', onClick: () => expand(true), children: 'All pieces (' + total + ')' }),
        status
      ]
    })
  }
  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-artcard',
    ref: card,
    children: [
      guided && expanded ? jsx('button', { className: 'cs-gd-all-art', onClick: () => expand(false), children: 'Back to cast' }) :
      jsx('span', { className: 'cs-b-pm-eyebrow', children: lists.all.length ? `Art · ${total} pieces` : 'Art' }),
      status,
      lists.all.length
        ? jsxs('div', {
            className: 'cs-b-pm-art',
            children: [
              jsx(ArtRail, { catalog, lists, onPick: setFilter, shown: filter }),
              jsx('div', {
                className: 'cs-b-pm-art-scroll',
                ref: scroller,
                role: 'tabpanel',
                children: KINDS.flatMap(([kind, name]) => {
                  const list = lists[filter].filter(asset => asset.kind === kind)

                  return list.length
                    ? [
                        MIXED.includes(filter) ? jsx('small', { children: name }, `h:${kind}`) : null,
                        ...list.map(asset => jsx(kind === 'sprite' ? SpriteRow : ArtTile, marks(asset), asset.path))
                      ]
                    : []
                })
              })
            ]
          })
        : null
    ]
  })
}
