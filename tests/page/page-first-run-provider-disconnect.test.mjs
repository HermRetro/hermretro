import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, button, check, click, dom, holdTimers, render, scenario, settle }) => {
  const clock = holdTimers()
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  const first = {
    ok: true, state: 'installing', profile_state: 'owned', studio_route: false, installation: 'here',
    session: 'new', snapshot: 's', operation: 'op', admitted: true, build_ready: false,
    provider_decision: 'pending', image_decision: 'skipped'
  }
  const progress = { ok: true, install: { state: 'running', run_id: 'op' } }
  const status = { ok: true, restart_needed: false }
  const saved = { provider: 'relay', model: 'one', effort: 'high' }
  const models = model => ({ providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: [model] }] })
  const reads = []
  let answer = models('one')
  scenario.storage.buildModel = { ...saved }
  scenario.routes = [route]
  scenario.byMethod['plugin.hermretro.first_run'] = first
  scenario.byMethod['plugin.hermretro.status'] = status
  const installer = Promise.withResolvers()
  let waiting = false
  scenario.byMethod['plugin.hermretro.install'] = () => {
    waiting = true
    return installer.promise
  }
  scenario.requestProfileHook = (_route, method, params) => {
    if (method === 'plugin.hermretro.first_run') return { ...first, studio_route: true }
    if (method === 'plugin.hermretro.install') return progress
    if (method === 'plugin.hermretro.status') return status
    assert.equal(method, 'model.options')
    reads.push(params)
    return answer
  }
  const model = () => dom.window.document.querySelectorAll('.cs-fr-field select')[1]
  const unavailable = () => {
    assert.ok(!model())
    assert.ok(!button('Use for new games'))
    assert.deepEqual(scenario.storage.buildModel, saved)
  }
  await render()
  await settle()
  assert.equal(model().value, 'one')
  assert.ok(!button('Use for new games').matches(':disabled'))

  const late = Promise.withResolvers()
  answer = late.promise
  await click('Refresh models')
  await settle()
  assert.deepEqual(reads, [{}, { refresh: true }])
  scenario.routes = []
  await clock.fire()
  check('losing the studio removes stale choices before the installer answers', () => {
    assert.ok(waiting)
    unavailable()
  })
  await act(async () => installer.resolve(progress))
  await settle()
  check('falling back to the installer allows refresh and skip', () => {
    unavailable()
    assert.ok(!button('Refresh models').matches(':disabled'))
    assert.ok(!button('Skip for now').matches(':disabled'))
  })
  await act(async () => late.resolve(models('one')))
  await settle()
  check('a late studio reply cannot restore the old choice', unavailable)

  const fresh = Promise.withResolvers()
  answer = fresh.promise
  scenario.routes = [route]
  await clock.fire()
  check('reconnecting waits for the new studio catalog', () => {
    assert.deepEqual(reads, [{}, { refresh: true }, {}])
    unavailable()
  })
  await act(async () => fresh.resolve(models('two')))
  await settle()
  check('only the newly confirmed model is offered and the missing default is not replaced', () => {
    assert.deepEqual([...model().options].map(option => option.value), ['', 'two'])
    assert.equal(model().value, '')
    assert.ok(button('Use for new games').matches(':disabled'))
    assert.deepEqual(scenario.storage.buildModel, saved)
  })
})
