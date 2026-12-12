import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, dom, holdTimers, settle }) => {
  buildScenario()
  const clock = holdTimers()
  const actions = []
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action) actions.push([params.action, params.automatic])
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', session: 'fresh',
      operation: 'net', admitted: true, provider_decision: 'skipped', image_decision: 'skipped', installation: 'i', snapshot: 's' }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: {
    state: 'failed', code: 'NETWORK', retry_network: true, run_id: 'net'
  } })
  await render()
  await settle()
  assert.deepEqual(actions, [])
  dom.window.dispatchEvent(new dom.window.Event('online'))
  await clock.fire()
  await settle()
  dom.window.dispatchEvent(new dom.window.Event('online'))
  await clock.fire()
  await settle()
  check('reconnection automatically retries an eligible network failure just once', () => {
    assert.deepEqual(actions, [['retry_install', true]])
  })
})
