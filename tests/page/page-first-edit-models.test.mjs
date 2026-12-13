import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { frogPost } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, key, mount, page, scenario, settle, typeInto }) => {
  const game = frogPost()
  buildScenario({ selected: game.id })
  scenario.games = answered({ games: [game] })
  const selected = { provider: 'relay', model: 'workshop' }
  const offered = { ...selected, providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['workshop'] }] }
  let answer = offered
  let reads = 0
  scenario.byMethod['model.options'] = () => { reads++; return answer }
  const before = await mount(page)
  await settle()
  assert.equal(reads, 1)
  const old = Promise.withResolvers()
  answer = old.promise
  await act(async () => before.node.querySelector('.cs-b-mp-chip').click())
  assert.equal(reads, 2)
  await before.close()
  const wait = Promise.withResolvers()
  answer = wait.promise
  const view = await mount(page)
  await settle()
  old.resolve(offered)
  await settle()
  const box = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
  const send = () => view.node.querySelector('.cs-b-send')
  await typeInto(box(), 'Plant a tree')
  await key('keydown', 'Enter', box())
  check('a first edit waits for this visit’s catalog even without a window focus event', () => {
    assert.equal(reads, 3)
    assert.ok(send().disabled)
    assert.equal(box().value, 'Plant a tree')
  })
  wait.resolve({ providers: [] })
  await settle()
  await key('keydown', 'Enter', box())
  check('the previous visit cannot authorize a first edit after sign-out', () => {
    assert.ok(send().disabled)
    assert.ok(!scenario.calls.some(call => call.includes('session.create')))
    assert.equal(scenario.notices.length, 0)
  })
  const open = async () => {
    await act(async () => view.node.querySelector('.cs-b-mp-chip').click())
    await settle()
  }
  const models = scenario.queryClient.getQueryCache().findAll().find(query => query.queryKey[1] === 'models' && query.isActive())
  await act(async () => models.setState({ status: 'error', error: new Error('Catalog unavailable') }))
  await settle()
  answer = offered
  await open()
  check('opening the picker retries a failed catalog and enables the saved draft', () => {
    assert.equal(reads, 4)
    assert.equal(box().value, 'Plant a tree')
    assert.ok(!send().disabled)
  })
  await view.close()
}, { liveQueries: ['models'] })
