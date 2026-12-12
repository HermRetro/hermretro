import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, click, dom, holdTimers, settle, shows, hides }) => {
  buildScenario()
  const clock = holdTimers(500)
  const actions = []
  let welcome = true, cancelled = true, operation = 'initial'
  let activity = { stage: 'downloading', bytes: 3000000, total: 12000000, rate: 1500000 }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action) actions.push(params.action)
    if (welcome) return { ok: true, state: 'welcome', blocker: { error: '750 MB required · 25 MB free' } }
    if (params.action === 'retry_install') {
      assert.equal(params.automatic, true)
      assert.equal(params.operation, operation)
      operation = 'replacement'
    }
    return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', session: 'fresh',
      operation, admitted: true, provider_decision: 'skipped', image_decision: 'skipped', installation: 'i', snapshot: 's' }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: operation === 'initial'
    ? { state: 'interrupted', run_id: operation, resumable: !cancelled, cancel_requested_at: cancelled ? 1 : null }
    : { state: 'running', run_id: operation, active: ['uv'], fraction: .85, run: { staged: true,
        components: { uv: {state: 'running', activity} } } } })
  await render()
  await settle()
  check('insufficient space disables consent before creating a profile', () => {
    shows('750 MB required')
    assert.ok(dom.window.document.querySelector('.cs-fr-primary').disabled)
  })
  welcome = false
  await clock.fire()
  await settle()
  check('an interrupted cancellation waits for explicit resume', () => assert.deepEqual(actions, []))
  cancelled = false
  await clock.fire()
  await settle(60)
  check('a matching interrupted operation resumes once', () => {
    assert.deepEqual(actions, ['retry_install'])
    shows('Downloading uv')
    hides('85%')
  })
  await click('Downloading uv')
  shows('3.0 MB / 12.0 MB')
  shows('1.5 MB/s')
  assert.equal(dom.window.document.querySelector('.cs-fr-install progress').value, 25)
  activity = { stage: 'extracting' }
  await clock.fire()
  await settle()
  check('extraction replaces the byte meter with an indeterminate indicator', () => {
    shows('Extracting uv')
    hides('1.5 MB/s')
    assert.ok(!dom.window.document.querySelector('.cs-fr-install progress').hasAttribute('value'))
    assert.deepEqual(actions, ['retry_install'])
  })
})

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
