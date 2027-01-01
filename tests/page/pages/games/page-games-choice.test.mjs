import assert from 'node:assert/strict'

import { runScenario } from '../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, ctx, dom, emit, frameAnswersWait, render, scenario, tab, until }) => {
  buildScenario()
  frameAnswersWait()
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  const id = 'aaa111aaa111'
  const rom = { sha256: 'a'.repeat(64), size: 32768 }
  const baseline = { mode: 'game', commit: 'b'.repeat(40), edited: true }
  const install = { ...baseline, previous: { version: '1' } }
  const game = { id, title: 'Comet Drift', state: 'ready', webExport: true, rom, install }
  const expect = { baseline, previous: 'c'.repeat(40), saveWarning: 'restore' }
  const starts = []
  scenario.storage.page = 'games'
  scenario.games = answered({ ok: true, games: [game], unavailable: [], pending: [] })
  scenario.gameBuildStatus = answered({ ok: true, game })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.byMethod['plugin.hermretro.player'] = { url: 'http://127.0.0.1:4567/tok/game/index.html', romSha256: rom.sha256 }
  scenario.byMethod['plugin.hermretro.game_go_back'] = params => {
    starts.push(params)
    return { ok: true, job: { id: params.requestId, game: id, kind: 'go_back', state: 'running' } }
  }
  const doc = dom.window.document
  const frame = () => doc.querySelector('.cs-rp-stage iframe')
  const dialog = () => doc.querySelector('.cs-dl-choice')
  const confirm = () => [...dialog().querySelectorAll('button')].find(button => button.textContent === 'Keep both')
  const sent = []
  const count = type => sent.filter(command => command.type === type).length
  const says = data => act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data })))
  const flushed = kept => says({ cs: 'flushed', id: sent.findLast(command => command.type === 'flush').id, kept })
  const tell = payload => act(async () => emit({ type: 'plugin.hermretro.job', payload }))
  await render()
  await click('Play', doc.querySelector('.cs-gcard'))
  await until('the library player opened', frame)
  const original = frame()
  original.contentWindow.postMessage = command => sent.push(command)
  await says({ cs: 'listening', saves: true })
  await tab('Games')
  await act(async () => doc.querySelector('button[aria-label="More for Comet Drift"]').click())
  await click('Go back to 1', doc.querySelector('.cs-gmenu'))
  await flushed(true)
  const review = { id: starts[0].requestId, game: id, kind: 'go_back', state: 'needsChoice', expect }
  await tell(review)
  const saved = scenario.storage.gameJobs[review.id]
  const flushes = count('flush')
  await act(async () => {
    const button = confirm()
    button.click()
    button.click()
  })
  check('two immediate clicks request one save and retain the original confirmation', () => {
    assert.equal(count('flush'), flushes + 1)
    assert.ok(confirm().disabled)
    assert.deepEqual(scenario.storage.gameJobs, { [review.id]: saved })
    assert.equal(starts.length, 1)
  })
  await flushed(false)
  check('a failed player save allows retrying the same decision', () => {
    assert.ok(!confirm().disabled)
    assert.ok(frame() === original)
    assert.equal(starts.length, 1)
    assert.deepEqual(scenario.storage.gameJobs, { [review.id]: saved })
  })
  const set = ctx.storage.set
  const replacements = []
  let full = true
  ctx.storage.set = (key, value) => {
    if (key === 'gameJobs') {
      if (full) throw new Error('Storage full')
      replacements.push(Object.keys(value))
    }
    set(key, value)
  }
  await click('Keep both', dialog())
  const resumes = count('resume')
  await flushed(true)
  check('storage failure releases the player without losing the choice', () => {
    assert.equal(count('resume'), resumes + 1)
    assert.equal(starts.length, 1)
    assert.ok(!confirm().disabled)
    assert.match(scenario.notices.at(-1).message, /Could not save the request/)
    assert.deepEqual(scenario.storage.gameJobs, { [review.id]: saved })
  })
  full = false
  await click('Keep both', dialog())
  scenario.gameJobs = answered({ ok: true, jobs: [structuredClone(review)], askedAt: Date.now() })
  await render()
  assert.ok(confirm().disabled)
  await flushed(true)
  ctx.storage.set = set
  const replacement = starts[1]
  check('a refresh during the retry preserves the review and replaces it without an empty storage write', () => {
    assert.equal(starts.length, 2)
    assert.ok(!dialog())
    assert.equal(replacement.choice, 'keep_both')
    assert.deepEqual(replacement.expect, expect)
    assert.ok(replacements.length)
    for (const ids of replacements) assert.deepEqual(ids, [replacement.requestId])
  })
  await tell({ ...review, state: 'running' })
  await tell(review)
  assert.ok(!dialog())

  // A new review can be dismissed while the save is still outstanding.
  const next = { ...review, id: replacement.requestId }
  await tell(next)
  await click('Keep both', dialog())
  await click('Cancel', dialog())
  const resumed = count('resume')
  await flushed(true)
  await tell(next)
  check('a late successful save and a repeated review cannot replay a cancelled choice', () => {
    assert.equal(starts.length, 2)
    assert.equal(count('resume'), resumed + 1)
    assert.ok(!dialog())
    assert.deepEqual(scenario.storage.gameJobs, {})
    assert.ok(frame() === original)
  })
}, { liveQueries: ['player'] })
