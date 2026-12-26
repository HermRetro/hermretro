// A recording on its way to the disk: in order, asked again when no answer came, given up when it is refused.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { registerAliases } from '../../aliases.mjs'

registerAliases()

const { scenario } = await import('../../sdk-stub.mjs')
const { studioBinding } = await import('#core/binding.js')
const { createClip } = await import('#areas/chromatic/clip.js')

const settle = () => new Promise(resolve => setImmediate(resolve))
const SAVED = { ok: true, path: '/games/frog/captures/clip.mp4' }

/** `append` answers a piece, or throws. */
function backend(append = () => ({ ok: true })) {
  const asked = []
  scenario.byMethod['plugin.hermretro.device_recording'] = params => {
    asked.push(params)
    return { begin: () => ({ ok: true, clip: 'c1' }), append, finish: () => SAVED }[params.action](params)
  }
  return asked
}
const pieces = asked => asked.filter(({ action }) => action === 'append').map(({ at, data }) => [at, Buffer.from(data, 'base64').toString()])
const begin = refused => createClip(studioBinding(), { id: 'frog' }, { refused })

test('pieces are stored one after the other, a large one in parts', async () => {
  const answers = []
  const asked = backend(() => new Promise(resolve => answers.push(() => resolve({ ok: true }))))
  const clip = await begin()
  const large = 'x'.repeat(512 * 1024) + 'rest'
  clip.add(new Blob(['one']))
  clip.add(new Blob([large]))
  const finished = clip.finish()
  for (let turn = 0; turn < 3; turn++) {
    while (answers.length === turn) await settle()
    assert.equal(answers.length, turn + 1, 'the next one waits for the answer')
    answers[turn]()
  }
  assert.deepEqual(await finished, { path: SAVED.path, problem: undefined })
  assert.deepEqual(pieces(asked).map(([at, data]) => [at, data.length]), [[0, 3], [3, 512 * 1024], [3 + 512 * 1024, 4]])
  assert.deepEqual(asked.at(-1), { action: 'finish', id: 'frog', clip: 'c1' })
})

test('a piece whose answer was lost, or that came while the game was busy, is sent again the same way', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] })
  const answers = [() => { throw new Error('timed out') }, () => ({ ok: false, code: 'BUSY', error: 'busy' }), () => ({ ok: true })]
  const asked = backend(() => answers.shift()())
  const clip = await begin()
  clip.add(new Blob(['one']))
  const finished = clip.finish()
  for (let turn = 0; turn < 20; turn++) {
    await settle()
    t.mock.timers.tick(500)
  }
  assert.equal((await finished).problem, undefined)
  assert.deepEqual(pieces(asked), [[0, 'one'], [0, 'one'], [0, 'one']])
})

test('one nobody answers for half a minute, or that is refused, ends it, and what was stored is saved', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] })
  for (const [answer, reason, seconds] of [
    [() => { throw new Error('timed out') }, 'timed out', 31],
    [() => ({ ok: false, code: 'OVER', error: 'The recording is too large.' }), 'The recording is too large.', 0]
  ]) {
    const asked = backend(({ at }) => at ? answer() : { ok: true })
    const refused = []
    const began = Date.now()
    const clip = await begin(() => refused.push(Math.round((Date.now() - began) / 1000)))
    for (const piece of ['one', 'two', 'three']) clip.add(new Blob([piece]))
    for (let turn = 0; turn < 40; turn++) {
      await settle()
      t.mock.timers.tick(1000)
    }
    assert.deepEqual(await clip.finish(), { path: SAVED.path, problem: reason })
    assert.deepEqual(refused, [seconds])
    assert.deepEqual(new Set(pieces(asked).map(([, piece]) => piece)), new Set(['one', 'two']), 'nothing after it is sent')
  }
})

test('with nothing stored, the reason is what kept it out', async () => {
  backend(() => ({ ok: false, code: 'IO_ERROR', error: 'The disk is full.' }))
  const clip = await begin()
  clip.add(new Blob(['one']))
  const answer = scenario.byMethod['plugin.hermretro.device_recording']
  scenario.byMethod['plugin.hermretro.device_recording'] = params =>
    params.action === 'finish' ? { ok: false, code: 'NOTHING', error: 'Nothing was recorded.' } : answer(params)
  await assert.rejects(clip.finish(), /The disk is full\./)
})

test('when the studio connection changed, what was stored is among the captures, and nothing is asked', async t => {
  t.after(() => { scenario.connectionId = null })
  for (const [stored, answer] of [
    [['one'], { problem: 'The recording stopped. Its video will be in the game’s captures.' }],
    [[], new Error('The studio connection changed.')]
  ]) {
    scenario.connectionId = null
    const asked = backend()
    const clip = await begin()
    for (const piece of stored) clip.add(new Blob([piece]))
    while (pieces(asked).length < stored.length) await settle()
    scenario.connectionId = 'another'
    clip.add(new Blob(['too late']))
    assert.deepEqual(await clip.finish().catch(error => error), answer)
    assert.deepEqual(asked.map(({ action }) => action), ['begin', ...stored.map(() => 'append')])
  }
})

test('it goes on for as long as its pieces are stored', async () => {
  const asked = backend()
  const clip = await begin(() => assert.fail('it was refused'))
  for (let second = 1; second <= 100; second++) {
    clip.add(new Blob(['x']))
    while (pieces(asked).length < second) await settle()
  }
  assert.deepEqual(await clip.finish(), { path: SAVED.path, problem: undefined })
})

test('it ends when more than half a minute waits to be stored', async () => {
  backend(() => new Promise(() => {}))
  let refused = 0
  const clip = await begin(() => { refused += 1 })
  for (let number = 0; number < 30; number++) clip.add(new Blob(['one']))
  assert.equal(refused, 0)
  clip.add(new Blob(['one']))
  clip.add(new Blob(['one']))
  assert.equal(refused, 1)
})
