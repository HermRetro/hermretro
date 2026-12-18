import assert from 'node:assert/strict'
import { runScenario } from '../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, holdTimers, render, scenario, settle, tab, typeInto }) => {
  const clock = holdTimers(30_000)
  const { window } = dom
  const doc = window.document
  let visibility = 'visible'
  Object.defineProperty(doc, 'visibilityState', { get: () => visibility })
  const send = async (target, type) => {
    await act(async () => { target.dispatchEvent(new window.Event(type)) })
    await settle()
  }
  buildScenario()
  scenario.status.data.flags = ['discover']
  scenario.games = answered({ ok: true, games: [] })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const game = { id: '1', title: 'Sky', genre: 'Racing', description: 'Race', repository: 'pilot/sky', cover: { sha256: 'a'.repeat(64) } }
  const revision = 'b'.repeat(64)
  let result = { ok: true, games: [game], revision }
  const revisions = []
  let reads = 0
  scenario.byMethod['plugin.hermretro.game_install'] = params => {
    assert.equal(params.action, 'discoverList')
    revisions.push(params.since)
    reads++
    return result
  }
  await render()
  await tab('Discover')
  await settle()
  const titles = () => [...doc.querySelectorAll('.cs-dis-cover strong')].map(node => node.textContent)
  assert.deepEqual(titles(), ['Sky'])
  const scheduled = base => assert.ok(clock.delays().some(ms => ms >= base && ms < base * 1.2), clock.delays().join(', '))
  scheduled(30_000)
  await typeInto(doc.querySelector('.cs-dis input'), 'sky')
  result = { ok: true, unchanged: true, revision }
  await clock.fire()
  scheduled(60_000)
  assert.deepEqual(revisions, [undefined, revision])
  const key = scenario.queries.find(query => query.key === 'discoverList').queryKey
  assert.equal(scenario.queryClient.getQueryState(key).status, 'success')
  assert.deepEqual(titles(), ['Sky'])
  result = { ok: true, games: [game, { ...game, id: '2', title: 'Sky II' }, { ...game, id: '3', title: 'Land' }] }
  await clock.fire()
  check('a visible check adds a new match without clearing search', () => {
    assert.equal(reads, 3)
    assert.deepEqual(titles(), ['Sky', 'Sky II'])
  })
  scheduled(30_000)
  visibility = 'hidden'
  await send(doc, 'visibilitychange')
  await send(window, 'focus')
  await clock.fire()
  assert.equal(reads, 3)
  const pending = Promise.withResolvers()
  result = pending.promise
  visibility = 'visible'
  await send(doc, 'visibilitychange')
  await send(window, 'focus')
  await clock.fire()
  assert.equal(reads, 4)
  await act(async () => pending.resolve({ ok: false }))
  await settle()
  scheduled(60_000)
  check('a failed return check keeps the filtered catalogue', () => assert.deepEqual(titles(), ['Sky', 'Sky II']))
  await click('Refresh')
  await settle()
  assert.match(doc.querySelector('.cs-dis [role=alert]').textContent, /Could not load Discover/)
  assert.deepEqual(titles(), ['Sky', 'Sky II'])
  await clock.fire()
  assert.match(doc.querySelector('.cs-dis [role=alert]').textContent, /Could not load Discover/)
  result = { ok: true, games: [game] }
  await send(window, 'focus')
  scheduled(30_000)
  assert.ok(!doc.querySelector('.cs-dis [role=alert]'), 'success clears the manual error')
  assert.deepEqual(titles(), ['Sky'])
  assert.equal(revisions.at(-1), undefined, 'a legacy response clears the previous revision')
  await click('Refresh')
  await settle()
  assert.equal(reads, 8)
  await tab('Games')
  await send(window, 'focus')
  await clock.fire()
  check('leaving Discover stops automatic reads', () => assert.equal(reads, 8))
}, { liveQueries: ['discoverList'] })
