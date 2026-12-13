import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, button, check, click, holdTimers, render, scenario, settle, shows }) => {
  const clock = holdTimers()
  const pending = Promise.withResolvers()
  const attempts = []
  const first = {
    ok: true, state: 'installing', profile_state: 'owned', studio_route: false, installation: 'here',
    session: 'new', snapshot: 's', operation: 'op', admitted: true, build_ready: false,
    provider_decision: 'pending', image_decision: 'skipped'
  }
  const status = { ok: true, restart_needed: false }
  const progress = { ok: true, install: { state: 'running', run_id: 'op' } }
  scenario.routes = []
  scenario.byMethod['plugin.hermretro.status'] = status
  scenario.byMethod['plugin.hermretro.install'] = progress
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'finish_models') {
      attempts.push('installer')
      return pending.promise
    }
    return first
  }
  await render()
  await settle()
  await click('Skip for now')
  assert.deepEqual(attempts, ['installer'])

  const studio = { ...first, studio_route: true }
  scenario.routes = [{ profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }]
  scenario.requestProfileHook = (_route, method, params) => {
    if (method === 'plugin.hermretro.status') return status
    if (method === 'plugin.hermretro.install') return progress
    if (method === 'model.options') return { providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['one'] }] }
    assert.equal(method, 'plugin.hermretro.first_run')
    if (params.action === 'finish_models') {
      attempts.push('studio')
      studio.provider_decision = 'skipped'
    }
    return studio
  }
  await clock.fire()
  check('studio discovery during a skip keeps setup locked until the reply', () => {
    shows('Relay')
    assert.ok(button('Skip for now').matches(':disabled'))
  })
  await act(async () => pending.resolve({ ok: false, error: 'Could not save the decision' }))
  await settle()
  check('the failed skip shows its error and restores the controls', () => {
    shows('Could not save the decision')
    assert.ok(!button('Skip for now').matches(':disabled'))
  })
  await act(async () => button('Skip for now').click())
  await settle()
  check('retry finishes on the studio route without setting a model', () => {
    assert.deepEqual(attempts, ['installer', 'studio'])
    assert.ok(!button('Skip for now'))
    assert.equal(scenario.storage.buildModel, undefined)
  })
})
