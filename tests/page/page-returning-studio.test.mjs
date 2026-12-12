import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { frogPost, resumeConversation } from './frog-post-fixture.mjs'

await runScenario(async ({ act, buildScenario, check, complete, doctor, holdTimers, installAnswer, mount, page, scenario, settle, typeInto }) => {
  const game = frogPost({ session: { storedId: 'conversation' } })
  buildScenario({ selected: game.id })
  const ready = { ok: true, state: 'ready', studio_route: true, profile_state: 'owned', installation: 'here',
    completed: true, session: 'one', operation: 'original', snapshot: 'identity' }
  const clock = holdTimers()
  scenario.install = installAnswer({ state: 'done', run_id: 'original' })
  scenario.connectionId = 'home'
  scenario.routes = [{ connectionId: 'other', profile: 'hermretro' }, { connectionId: 'home', profile: 'hermretro' }]
  scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...ready, studio_route: false, state: 'connect' })
  const status = Promise.withResolvers()
  const seen = []
  let answer = ready
  scenario.requestProfileHook = (route, method, params) => {
    assert.equal(route.connectionId, 'home')
    seen.push(method)
    if (method === 'plugin.hermretro.first_run') return answer
    if (method === 'plugin.hermretro.status') {
      assert.equal(params.sync, false)
      return status.promise
    }
    if (method === 'plugin.hermretro.games') return { ok: true, games: [game] }
    if (method === 'plugin.hermretro.doctor') return doctor([])
    if (method === 'session.resume') return resumeConversation()(params)
    return { ok: true }
  }
  const view = await mount(page)
  const count = method => seen.filter(name => name === method).length
  const field = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
  await settle()
  check('the confirmed studio loads status and games together before any chat opens', () => {
    assert.equal(count('plugin.hermretro.status'), 1)
    assert.equal(count('plugin.hermretro.games'), 1)
    assert.equal(count('session.resume'), 0)
    assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === 'plugin.hermretro.status'))
  })
  status.resolve(complete)
  await settle()
  await settle()
  check('a completed verified operation needs no doctor worker on reopen', () => {
    assert.ok(field())
    assert.ok(count('session.resume') > 0)
    assert.equal(count('plugin.hermretro.doctor'), 0)
    for (const name of ['status', 'games']) {
      const rule = scenario.queries.findLast(query => query.key === name && query.enabled)
      assert.equal(rule.refetchInterval({ state: { data: { ok: true } } }), 150_000)
      assert.equal(rule.refetchInterval({ state: { error: true } }), 30_000)
    }
  })
  await typeInto(field(), 'Keep the lighthouse')
  check('only the unsent text goes into the workspace history', () => {
    assert.deepEqual(scenario.storage.buildDrafts.map(item => item.text), ['Keep the lighthouse'])
    assert.deepEqual(Object.keys(scenario.storage.buildDrafts[0]).sort(), ['key', 'text'])
  })
  const hold = Promise.withResolvers()
  answer = hold.promise
  await act(async () => { scenario.gateway = 'closed' })
  await act(async () => { scenario.gateway = 'open' })
  await settle()
  check('the shell waits for a live answer after reconnecting to the same gateway', () => {
    assert.ok(view.node.querySelector('nav'))
    assert.ok(!field())
    assert.equal(scenario.queries.findLast(query => query.key === 'status').enabled, false)
  })
  answer = { ...ready, operation: 'repaired', snapshot: 'reboot' }
  scenario.install = installAnswer({ state: 'done', run_id: 'repaired' })
  hold.resolve(answer)
  await settle()
  await settle()
  check('a repair and a reboot preserve the same workspace draft', () => {
    assert.equal(field()?.value, 'Keep the lighthouse')
    assert.equal(count('plugin.hermretro.doctor'), 0)
  })
  scenario.install = installAnswer({ state: 'done', run_id: 'later' })
  await view.rerender()
  await settle()
  check('a different completed run still requests verification', () => assert.equal(count('plugin.hermretro.doctor'), 1))
  answer = { ...ready, session: 'replacement' }
  scenario.storage.buildSelected = game.id
  await clock.fire()
  await settle()
  check('a new studio using the same game and conversation ids starts with an empty draft', () => {
    assert.equal(field()?.value, '')
    assert.equal(scenario.storage.buildDrafts[0].text, 'Keep the lighthouse')
  })
  await view.close()

  const key = scenario.queries.findLast(query => query.key === 'doctor').queryKey
  scenario.queryClient.setQueryData(key, doctor(['cli']))
  scenario.install = installAnswer({ state: 'done', run_id: 'original' })
  const before = count('plugin.hermretro.doctor')
  const again = await mount(page)
  await settle()
  check('an incomplete cached tool report is retried on reopen', () => {
    assert.equal(count('plugin.hermretro.doctor'), before + 1)
  })
  await again.close()
}, { liveQueries: ['status', 'games', 'doctor'] })
