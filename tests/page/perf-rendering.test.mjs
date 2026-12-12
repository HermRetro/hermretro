import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { trackScrollPlace, placeLimit } = await import('../../page/pages/build/transcript/reading-place.js')

test('trackScrollPlace skips DOM scans when following the bottom and scans once when scrolled up', () => {
  let rectCalls = 0
  let queryCalls = 0
  const part = {
    getBoundingClientRect() {
      rectCalls += 1
      return { top: 140, bottom: 200 }
    }
  }
  const turn = {
    dataset: { turn: 't2' },
    getBoundingClientRect() {
      rectCalls += 1
      return { top: 120, bottom: 320 }
    },
    querySelectorAll() {
      return [part]
    }
  }
  const scroller = {
    getBoundingClientRect() {
      rectCalls += 1
      return { top: 100, bottom: 600 }
    },
    querySelectorAll() {
      queryCalls += 1
      return [turn]
    }
  }

  assert.equal(trackScrollPlace('st-perf', scroller, true), null)
  assert.equal(rectCalls, 0)
  assert.equal(queryCalls, 0)

  const anchor = trackScrollPlace('st-perf', scroller, false)
  assert.deepEqual(anchor, { node: part, offset: 40 })
  assert.equal(queryCalls, 1)
  assert.equal(rectCalls, 3, 'one rect each for scroller, turn, and part')
  assert.equal(placeLimit('st-perf', [{ key: 't1' }, { key: 't2' }, { key: 't3' }], 1), 2)

  // Returning to the bottom clears the kept place without touching layout.
  rectCalls = 0
  queryCalls = 0
  assert.equal(trackScrollPlace('st-perf', scroller, true), null)
  assert.equal(rectCalls, 0)
  assert.equal(queryCalls, 0)
  assert.equal(placeLimit('st-perf', [{ key: 't1' }, { key: 't2' }, { key: 't3' }], 1), null)
})

test('useNow pauses its timer while the document is hidden and resumes on visibilitychange', async () => {
  const dom = new JSDOM('<!doctype html><main></main>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true

  let visibilityState = 'visible'
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => visibilityState })

  const intervals = new Set()
  const realSetInterval = globalThis.setInterval
  const realClearInterval = globalThis.clearInterval
  globalThis.setInterval = (fn, ms) => {
    const token = { fn, ms }
    intervals.add(token)
    return token
  }
  globalThis.clearInterval = token => {
    intervals.delete(token)
  }

  const { act } = await import('react')
  const { createRoot } = await import('react-dom/client')
  const { jsx } = await import('react/jsx-runtime')
  const { useNow } = await import('../../page/shared/ui/time.js')

  const container = document.querySelector('main')
  const root = createRoot(container)
  const Probe = () => {
    useNow(true, 1000)
    return null
  }

  try {
    await act(async () => root.render(jsx(Probe, {})))
    assert.equal(intervals.size, 1, 'starts interval while visible')

    visibilityState = 'hidden'
    await act(async () => document.dispatchEvent(new dom.window.Event('visibilitychange')))
    assert.equal(intervals.size, 0, 'clears interval while hidden')

    visibilityState = 'visible'
    await act(async () => document.dispatchEvent(new dom.window.Event('visibilitychange')))
    assert.equal(intervals.size, 1, 'restarts interval when visible again')
  } finally {
    await act(async () => root.unmount())
    assert.equal(intervals.size, 0)
    globalThis.setInterval = realSetInterval
    globalThis.clearInterval = realClearInterval
    dom.window.close()
  }
})
