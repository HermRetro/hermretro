// An existing Build cache cannot bypass the welcome screen.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, nav, settle, holdTimers, act, dom }) => {
  let state = 'welcome', profile = 'missing', decision = null, admitted = false, install = 'idle'
  const methods = []
  let searchFails = true
  scenario.status = answered(complete)
  scenario.doctor = answered(doctor([]))
  const project = () => ({ ok: true, state, studio_route: profile === 'owned', profile_state: profile, installation: 'installation',
    manifest: { bytes: 62145617, disk_bytes: 210000000 }, completed: state === 'ready', admitted,
    provider_decision: decision, session: state === 'welcome' ? null : 'session', snapshot: 'snapshot', operation: 'run' })
  scenario.byMethod['model.options'] = () => {
    if (searchFails) throw new Error('Catalog offline')
    return { providers: [{ slug: 'arbitrary-plugin', name: 'Studio Relay', authenticated: true, models: ['relay-model'] }] }
  }
  scenario.byMethod['plugin.hermretro.status'] = params => {
    assert.equal(params.sync, false)
    return { ok: true, restart_needed: false }
  }
  scenario.byMethod['plugin.hermretro.first_run'] = async params => {
    const action = params.action ?? 'status'
    methods.push(action)
    if (action === 'begin') { state = 'installing'; decision = 'pending' }
    if (action === 'profile') profile = 'owned'
    if (action === 'install') { admitted = true; install = 'running'; return { ok: true, install: { state: install, run_id: 'run' } } }
    if (action === 'finish_models') {
      assert.deepEqual(Object.keys(params).sort(), ['action', 'operation', 'session', 'snapshot'])
      decision = 'skipped'
      throw new Error('Lost setup acknowledgement')
    }
    if (action === 'verify') {
      state = 'ready'
      throw new Error('Verification acknowledgement lost')
    }
    return project()
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: install, run_id: 'run', fraction: install === 'done' ? 1 : .32, current: 'cli' } })
  await render()
  check('fresh install is opt-in and a cached Build cannot appear', () => {
    assert.deepEqual(methods, ['status'])
    assert.equal(nav(), null)
    shows('Game tools'); shows('62.1 MB'); shows('210 MB')
    assert.ok(!scenario.calls.some(call => ['plugin.hermretro.doctor', 'plugin.hermretro.install'].includes(call[1])))
  })
  const clock = holdTimers(1500)
  await click('Setup HermRetro')
  await settle(40)
  check('model discovery failure can be skipped or retried', () => {
    for (const action of ['begin', 'profile', 'install']) assert.equal(methods.filter(item => item === action).length, 1)
    shows('Catalog offline')
    shows('Skip for now')
  })
  searchFails = false
  await click('Refresh models')
  await settle()
  shows('Studio Relay')
  await click('High')
  await click('Use for new games')
  await settle()
  await clock.fire()
  await settle()
  check('early Build shows the model selected during this setup', () => shows('relay-model · high'))
  install = 'done'
  await clock.fire()
  await settle()
  check('only a model preference is saved and setup verifies', () => {
    assert.deepEqual(scenario.storage.buildModel, { provider: 'arbitrary-plugin', model: 'relay-model', effort: 'high' })
    assert.ok(methods.includes('verify'))
    assert.ok(!methods.some(method => /provider|image|sign_in/.test(method)))
  })
  await clock.fire()
  await settle()
  check('a lost verification reply recovers without repeating the probe', () => {
    assert.equal(methods.filter(action => action === 'verify').length, 1)
    assert.ok(nav())
    assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
  })
})
