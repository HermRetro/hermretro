import { Codicon, jsx, jsxs, useLayoutEffect, useRef } from '#sdk'
import { useAsset } from '#pages/build/assets/cache.js'
import { SheetFrame } from '#pages/build/assets/images.js'
import { KIND_NAMES } from '#pages/build/assets/kinds.js'
import { assetCount, CatalogStatus } from '#pages/build/assets/catalog.js'
import { AGENT } from '#core/ids.js'

export const MENTION_AT = /(^|\s)@([^\s@]{0,40})$/

export const PAGE_SIZE = 8

export function MentionPicker({ id, catalog, items, query, index, onPick, onHover }) {
  const start = index - index % PAGE_SIZE
  const end = Math.min(start + PAGE_SIZE, items.length)
  const count = assetCount(catalog, items.length)
  const selected = useRef(null)
  const page = (label, icon, position) => jsx('button', {
    'aria-label': label,
    className: 'cs-v-b',
    disabled: position < 0 || position >= items.length,
    onMouseDown: event => event.preventDefault(),
    onClick: () => onHover(position),
    type: 'button',
    children: jsx(Codicon, { name: icon, size: 14 })
  })
  useLayoutEffect(() => {
    selected.current?.scrollIntoView?.({ block: 'nearest' })
  }, [index, items.length])

  return jsxs('div', {
    className: 'cs-b-mention',
    children: [
      jsxs('div', { className: 'cs-b-mention-head', children: [
        jsx('span', { className: 'cs-eyebrow', children: 'Assets' }),
        items.length ? jsx('span', { className: 'cs-faint', children: items.length > PAGE_SIZE
          ? `${start + 1}–${end} of ${count}`
          : query ? `${count} matching` : `${count} in this game` }) : null,
        items.length > PAGE_SIZE ? jsxs('span', { children: [
          page('Previous assets', 'chevron-left', start - PAGE_SIZE),
          page('Next assets', 'chevron-right', end)
        ] }) : null
      ] }),
      jsx(CatalogStatus, { catalog, empty: items.length ? null : query ? 'No asset matches that.' : `No pictures yet. They show up here as ${AGENT} draws them.` }),
      jsx('div', {
        'aria-label': 'Assets', id, role: 'listbox',
        children: items.slice(start, end).map((item, offset) => {
          const position = start + offset
          return jsxs('button', {
            'aria-selected': position === index,
            className: 'cs-b-mention-row',
            id: `${id}-${position}`,
            onClick: () => onPick(item),
            onMouseDown: event => event.preventDefault(),
            onMouseMove: () => onHover(position),
            ref: position === index ? selected : null,
            role: 'option',
            tabIndex: -1,
            type: 'button',
            children: [jsx(AssetTile, { asset: { path: item.path, version: `list:${item.modifiedAt}` } }), jsx('b', { children: item.name }), jsx('span', { className: 'cs-faint', children: KIND_NAMES[item.kind] ?? 'Image' })]
          }, item.path)
        })
      })
    ]
  })
}

/** Not a button: it sits inside one. */
function AssetTile({ asset }) {
  const { state, asset: loaded } = useAsset(asset.path, asset.version)

  return jsx('span', {
    'aria-hidden': true,
    className: `cs-b-th sm${state === 'loading' ? ' loading' : ''}`,
    children: state === 'ok' ? jsx(SheetFrame, { loaded }) : null
  })
}
