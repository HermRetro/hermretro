import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, scenario, render, check, buildScenario, dom, holdTimers, settle }) => {
  buildScenario()
  const clock = holdTimers()
  const actions = []
  let operation = 'net'
  const connectivity = state => dom.window.dispatchEvent(new dom.window.Event(state))
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action) actions.push([params.action, params.automatic])
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', session: 'fresh',
      operation, admitted: true, provider_decision: 'skipped', image_decision: 'skipped', installation: 'i', snapshot: 's' }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: {
    state: 'failed', code: 'NETWORK', retry_network: true, run_id: operation
  } })
  await render()
  await settle()
  assert.deepEqual(actions, [])
  connectivity('online')
  connectivity('offline')
  await clock.fire()
  check('a second outage clears a pending retry', () => assert.deepEqual(actions, []))
  connectivity('online')
  operation = 'replacement'
  await clock.fire()
  check('reconnect evidence cannot cross operations', () => assert.deepEqual(actions, []))
  await act(async () => { scenario.gateway = 'closed' })
  connectivity('online')
  await act(async () => { scenario.gateway = 'open' })
  await settle()
  check('a reconnect survives gateway reopening for this operation', () => {
    assert.deepEqual(actions, [['retry_install', true]])
  })
  connectivity('online')
  await clock.fire()
  check('another event cannot spend a second retry', () => {
    assert.deepEqual(actions, [['retry_install', true]])
  })
})
