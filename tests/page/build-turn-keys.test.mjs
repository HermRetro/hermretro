import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { deriveTurns } = await import('../../page/pages/build/transcript/turns.js')
const { trackScrollPlace, placeLimit, returnToPlace } = await import('../../page/pages/build/transcript/reading-place.js')

test('dropping a thought from an earlier turn leaves every turn its key', () => {
  const held = { kind: 'thought', text: 'hm', held: true }
  const items = [{ kind: 'user', text: 'one' }, held, { kind: 'assistant', text: 'done' }, { kind: 'end' }, { kind: 'user', text: 'two' }, { kind: 'assistant', text: 'ok' }]
  const keys = list => deriveTurns(list).map(turn => turn.key)

  assert.deepEqual(keys(items), ['t0', 't1'])
  assert.deepEqual(keys(items.filter(item => item !== held)), keys(items))
})

test('a turn at work with nothing to show yet is a turn of its own, under the key its first item will have', () => {
  const ended = [{ kind: 'user', text: 'one' }, { kind: 'assistant', text: 'done' }, { kind: 'end' }]
  const keys = (list, busy) => deriveTurns(list, busy).map(turn => turn.key)

  assert.deepEqual(keys(ended, true), ['t0', 't1'])
  assert.deepEqual(deriveTurns(ended, true)[1], { key: 't1', user: null, items: [], ended: false })
  assert.deepEqual(keys([...ended, { kind: 'assistant', text: 'more' }], true), ['t0', 't1'])
  assert.deepEqual(keys(ended, false), ['t0'])
  assert.deepEqual(keys([{ kind: 'user', text: 'one' }], true), ['t0'], 'a turn that has its message is the one at work')
  assert.deepEqual(keys([], true), ['t0'], 'a conversation attached while its first turn writes')
  assert.deepEqual(keys([], false), [])
})

const box = (top, bottom) => ({ getBoundingClientRect: () => ({ top, bottom }) })
// A scroller showing 100–500 px, with turns as [key, top, bottom].
const view = turns => ({ ...box(100, 500), scrollTop: 0, querySelectorAll: () => turns.map(([key, top, bottom]) => ({ ...box(top, bottom), querySelectorAll: () => [], dataset: { turn: key } })) })
const turns = count => Array.from({ length: count }, (_, index) => ({ key: `t${index}` }))

test('a conversation left above its end is returned to the turn at the top of its view', () => {
  trackScrollPlace('st-a', view([['t3', -200, 40], ['t4', 60, 300], ['t5', 300, 700]]), false)
  assert.equal(placeLimit('st-a', turns(50), 40), 46, 'enough turns to draw the one they read')
  assert.equal(placeLimit('st-a', turns(6), 40), 40)

  const later = view([['t4', 400, 640], ['t5', 640, 900]])

  returnToPlace('st-a', later)
  assert.equal(later.scrollTop, 340, 'that turn is back where it was in the view, whatever was added since')
})

test('the turn whose end fills the top of the view is the one kept, not the next one that starts in it', () => {
  trackScrollPlace('st-d', view([['t9', -900, 320], ['t10', 320, 900]]), false)
  assert.equal(placeLimit('st-d', turns(50), 40), 41, 't9 is drawn')

  const back = view([['t9', 2000, 3220], ['t10', 3220, 3800]])

  returnToPlace('st-d', back)
  assert.equal(back.scrollTop, 2900)
})

test('a turn that grew shorter while away is still what the reader comes back to', () => {
  trackScrollPlace('st-c', view([['t4', -500, 900]]), false)

  const folded = view([['t4', 300, 500], ['t5', 500, 2000]])

  returnToPlace('st-c', folded)
  assert.equal(folded.scrollTop, 336, 'its last 64 px are at the top of the view, not the turn after it')
})

test('one followed to its end, or whose turn is gone, opens at its end', () => {
  trackScrollPlace('st-a', view([['t4', 60, 300]]), true)
  assert.equal(placeLimit('st-a', turns(50), 40), null)
  trackScrollPlace('st-b', view([['t9', 60, 300]]), false)
  assert.equal(placeLimit('st-b', turns(3), 40), null)
})
