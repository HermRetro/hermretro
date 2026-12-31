import assert from 'node:assert/strict'

import { libraryGames } from '../../games-fixture.mjs'
import { runScenario } from '../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, emit, render, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const [game] = libraryGames(Date.now() / 1000)
  game.imageVersion = null
  scenario.games = answered({ ok: true, games: [game], unavailable: [], pending: [] })
  scenario.gameUpdates = answered({ ok: true, checking: false })
  const job = { id: 'one', kind: 'publish', game: game.id, title: game.title, state: 'running', step: 'creating' }
  const rpc = 'plugin.hermretro.game_jobs'
  scenario.byMethod[rpc] = { ok: true, jobs: [] }
  await render()
  await settle()

  const client = scenario.queryClient
  const latest = () => scenario.queries.findLast(query => query.key === 'gameJobs')
  const { queryKey } = latest()
  const tell = payload => act(async () => emit({ type: 'plugin.hermretro.job', payload }))
  const busy = () => dom.window.document.querySelector('.cs-gcard .main').disabled
  // Count card renders through the image hook, even for a game with no image RPC.
  const images = () => scenario.queries.filter(query => query.key === 'gameImage').length
  const poll = async jobs => {
    scenario.byMethod[rpc] = { ok: true, jobs: structuredClone(jobs) }
    await act(async () => client.refetchQueries({ queryKey }))
    await settle()
  }

  let requests = 0
  scenario.byMethod[rpc] = () => { requests++; return { ok: true, jobs: [] } }
  scenario.byMethod['plugin.hermretro.game_share'] = { ok: true, manifest: [] }
  const buttons = selector => [...dom.window.document.querySelectorAll(selector + ' button')]
  await act(async () => buttons('.cs-gcard').find(b => b.textContent === 'Share').click())
  await settle()
  check('Share alongside Games reuses the existing jobs query', () => {
    assert.ok(dom.window.document.querySelector('.cs-share'))
    assert.equal(requests, 0)
  })
  await act(async () => buttons('.cs-share').find(b => b.textContent === 'Cancel').click())
  await settle()

  await tell(job)
  const before = images()
  assert.ok(before > 0 && busy())
  assert.equal(latest().refetchInterval, 2_000)
  await poll([job])
  const first = client.getQueryData(queryKey)
  await poll([job])
  check('polls still reconcile fresh replies without drawing the shelf again after a job event', () => {
    assert.ok(client.getQueryData(queryKey).askedAt > first.askedAt)
    assert.equal(images(), before)
    assert.ok(busy())
  })

  scenario.byMethod[rpc] = () => { throw new Error('connection dropped') }
  await act(async () => client.refetchQueries({ queryKey }))
  await settle()
  check('a dropped read keeps the busy card and polling', () => {
    assert.equal(client.getQueryState(queryKey).status, 'error')
    assert.ok(busy())
    assert.equal(latest().refetchInterval, 2_000)
    assert.equal(images(), before)
  })
  await poll([{ ...job, step: 'publishing' }])
  check('a step change still reaches the shelf', () => assert.ok(images() > before))

  const pending = Promise.withResolvers()
  scenario.byMethod[rpc] = pending.promise
  const late = client.refetchQueries({ queryKey })
  assert.equal(client.getQueryState(queryKey).fetchStatus, 'fetching')
  await tell({ ...job, state: 'failed', step: null })
  const ended = images()
  await act(async () => {
    pending.resolve({ ok: true, jobs: [job] })
    await late
  })
  await settle()
  check('a poll in flight when the job ended cannot bring it back', () => {
    assert.deepEqual(client.getQueryData(queryKey).jobs, [job])
    assert.equal(busy(), false)
    assert.equal(latest().refetchInterval, false)
    assert.equal(images(), ended)
  })

  const packing = { ...job, id: 'large', kind: 'export', step: 'packing' }
  await tell({ ...packing, percent: 1 })
  const packed = images()
  await tell({ ...packing, percent: 2 })
  await tell({ ...packing, percent: 3 })
  check('packing progress does not redraw the game shelf', () => assert.equal(images(), packed))
  await tell({ ...packing, state: 'succeeded', result: { path: '/games/large.zip' } })

  await poll([{ ...job, id: 'two' }])
  assert.ok(busy())
  await poll([])
  check('a new job is dropped after the gateway forgets it', () => {
    assert.equal(busy(), false)
    assert.equal(latest().refetchInterval, false)
  })
}, { liveQueries: ['gameJobs', 'gameImage'] })
