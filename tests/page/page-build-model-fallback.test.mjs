import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, complete, dom, notLoaded, render, scenario, settle, typeInto }) => {
  const status = 'plugin.hermretro.status'
  const a = { profile: 'hermretro', connectionId: 'A' }
  const b = { profile: 'hermretro', connectionId: 'B' }
  const pending = Promise.withResolvers()
  const selected = Promise.withResolvers()
  const created = []
  let switching = false, reads = 0
  buildScenario({ selected: 'new' })
  scenario.connectionId = 'A'
  scenario.games = answered({ games: [], pending: [] })
  scenario.models = answered({ provider: 'local', model: 'example', providers: [
    { slug: 'local', authenticated: true, name: 'Local', models: ['example'] }
  ] })
  scenario.routes = [a]
  scenario.byMethod[status] = () => {
    if (switching) throw notLoaded.error
    return { ...complete, profile: { is_studio: false, studio: { installed: true } } }
  }
  scenario.requestProfileHook = (route, method) => {
    if (method === 'session.create') created.push(route.connectionId)
    if (method !== status) return
    if (route === a && switching) throw notLoaded.error
    if (route === b && ++reads > 1) {
      selected.resolve()
      return pending.promise
    }
    return complete
  }
  await render()
  const healthy = await scenario.fns.status()
  assert.equal(healthy.doctorTarget.route, a)
  scenario.status = answered(healthy)
  await render()
  const doc = dom.window.document
  await typeInto(doc.querySelector('.cs-b-new textarea'), 'a tiny train')
  const start = doc.querySelector('.cs-b-new .cs-b-send')
  assert.equal(start.disabled, false)
  switching = true
  scenario.routes = [b]
  const switched = scenario.fns.status()
  await Promise.race([selected.promise, switched.then(() => assert.fail('B was not held'))])
  await act(async () => start.click())
  await settle()
  check('a draft from A cannot start a chat on the newly selected B', () => {
    assert.deepEqual(created, [])
    assert.equal(doc.querySelector('.cs-b-new textarea').value, 'a tiny train')
  })
  pending.resolve(complete)
  scenario.status = answered(await switched)
  assert.equal(scenario.status.data.doctorTarget.route, b)
  scenario.models = answered({ providers: [] })
  await render()
  const url = '/settings?panel=settings&full=1&tab=agent%3Aproviders&agentProfile=hermretro&pview=accounts&connection=B'
  await click('Open provider settings')
  check('the provider notice opens accounts for the studio on B', () => assert.deepEqual(scenario.navigations, [url]))
  await act(async () => doc.querySelector('.cs-b-mp-chip').click())
  await act(async () => doc.querySelector('[aria-label="Connect another provider"]').click())
  check('the model picker opens the same accounts', () => assert.deepEqual(scenario.navigations, [url, url]))
})
