import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { CartridgeButton } from '#areas/games/index.js'
import { modelName } from '#areas/models/index.js'
import { batchDate, batchTitle, STATES } from '#pages/benchmark/numbers.js'
import { useCover } from '#pages/benchmark/run-cart.js'
import { useOnScreen } from '#shared/ui/on-screen.js'
import { watchSize } from '#shared/ui/watch-size.js'

const STACK_MOST_CARTS = 5
const STACK_SLOT = 212
const SHELF_GAP = 40
const SHELF_MOST_STACKS = 6

export const stacksThatFit = width => Math.max(0, Math.min(SHELF_MOST_STACKS, Math.floor((width + SHELF_GAP) / STACK_SLOT) - 1))

function batchState(batch) {
  const finished = batch.runs.filter(run => run.state === 'finished').length

  return {
    state: batch.state === 'finished' && finished < batch.runs.length ? 'incomplete' : batch.state,
    told: batch.state === 'running' ? 'Running' : batch.state === 'stopped' ? STATES.stopped : `${finished} of ${batch.runs.length} finished`
  }
}

function BatchState({ batch }) {
  const { state, told } = batchState(batch)

  return jsx('span', { className: 'cs-bm-state', 'data-state': state, children: told })
}

function StripCart({ target, store, batch, run, onScreen }) {
  const ended = !['waiting', 'running', 'not_run'].includes(run.state)
  const cover = useCover({ target, store, batch, folder: run.folder, enabled: onScreen && ended })
  const { name } = modelName(run.model)

  return jsx(CartridgeButton, { className: cover ? '' : 'ghost', disabled: true, image: cover ? { thumb: cover, cover: true } : null, label: name, title: name })
}

export function BatchRow({ target, store, batch, ticked, onTick, onOpen }) {
  const [ref, onScreen] = useOnScreen()
  const title = batchTitle(batch)
  const date = batchDate(batch)

  return jsxs('li', {
    className: onTick ? 'cs-bm-listed picking' : 'cs-bm-listed',
    ref,
    children: [
      onTick
        ? jsx('input', { 'aria-label': `Choose ${title}, ${date}`, checked: ticked, disabled: batch.state === 'running', onChange: onTick, type: 'checkbox' })
        : null,
      jsxs('button', { className: 'cs-bm-open', onClick: onOpen, type: 'button', children: [jsx('b', { children: title }), jsx('span', { children: date })] }),
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-bm-strip',
        children: batch.runs.map(run => jsx(StripCart, { batch: batch.id, onScreen, run, store, target }, run.folder))
      }),
      jsx(BatchState, { batch })
    ]
  })
}

function BatchStack({ target, store, batch, onOpen }) {
  const [ref, onScreen] = useOnScreen()
  const title = batchTitle(batch)

  return jsxs('div', {
    className: 'cs-bm-stack',
    ref,
    children: [
      jsx('span', {
        'aria-hidden': true,
        className: 'cs-bm-strip',
        children: batch.runs.slice(0, STACK_MOST_CARTS).map(run => jsx(StripCart, { batch: batch.id, onScreen, run, store, target }, run.folder))
      }),
      jsxs('button', {
        'aria-label': `${title}, ${batchDate(batch)}, ${batchState(batch).told}`,
        className: 'cs-bm-open',
        onClick: onOpen,
        title,
        type: 'button',
        children: [jsx('b', { children: title }), jsx(BatchState, { batch })]
      })
    ]
  })
}

export function BatchShelf({ target, store, batches, onOpen, onAll }) {
  const box = useRef(null)
  const [width, setWidth] = useState(5 * STACK_SLOT)

  useEffect(() => {
    const area = box.current?.parentElement

    if (!area || typeof ResizeObserver !== 'function') {
      return undefined
    }

    const measure = () => setWidth(area.clientWidth)

    measure()

    return watchSize(measure, area)
  }, [])

  return jsxs('nav', {
    'aria-label': 'Earlier',
    className: 'cs-bm-shelf',
    'data-at-flat': '',
    ref: box,
    children: [
      ...batches.slice(0, stacksThatFit(width)).map(batch => jsx(BatchStack, { batch, onOpen: () => onOpen(batch.id), store, target }, batch.id)),
      jsxs('button', {
        'aria-label': `All batches (${batches.length})`,
        className: 'cs-bm-all-open',
        onClick: onAll,
        type: 'button',
        children: [jsx('span', { 'aria-hidden': true, className: 'cs-bm-all-tile', children: batches.length }), jsx('b', { children: 'All batches' })]
      }, 'all')
    ]
  })
}
