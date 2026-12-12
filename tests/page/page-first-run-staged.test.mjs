import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, typeInto, click, dom, holdTimers, settle, shows }) => {
  buildScenario({ selected: 'old' })
  scenario.storage.page = 'games'
  scenario.storage.buildModel = { provider: 'example', model: 'Example 1', reasoning: 'high' }
  const clock = holdTimers(500)
  let operation = 'one', state = 'running', build = false, verified = false, compiler = false
  const actions = []
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action) actions.push(params.action)
    if (params.action === 'verify_build') {
      assert.equal(params.operation, operation)
      build = true
    }
    if (params.action === 'verify') verified = true
    if (params.action === 'retry_install') {
      operation = 'two'
      state = 'running'
    }
    return { ok: true, state: verified ? 'ready' : 'installing', studio_route: true, completed: verified, build_ready: build && !verified,
      profile_state: 'owned', session: 'fresh', operation, admitted: true, provider_decision: 'imported',
      provider_ids: ['example'], image_decision: 'set', installation: 'install', snapshot: 'snapshot' }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: {
    state, run_id: operation, fraction: .55, play_only: operation === 'two',
    run: { components: {
      gbdk: {state:'done'}, cli: {state:compiler ? 'done' : 'running'}, uv: {state:'done'},
      emulator: {state:state === 'failed' ? 'failed' : 'running', error: 'Playtesting interrupted'}
    }}
  }})
  const doc = dom.window.document
  const field = () => doc.querySelector('.cs-b-new textarea')
  const idea = 'Find the last firefly'
  await render()
  await settle()
  await typeInto(field(), idea)
  assert.ok(doc.querySelector('.cs-b-send').disabled)
  compiler = true
  await clock.fire()
  await settle(80)
  check('compiler verification opens the same draft while the emulator installs', () => {
    assert.deepEqual(actions, ['verify_build'])
    assert.equal(field().value, idea)
    assert.equal(doc.querySelector('.cs-b-send').disabled, false)
    shows('Installing 55%')
    assert.ok(!scenario.calls.some(call => ['plugin.hermretro.doctor', 'chat.send'].includes(call[1])))
  })
  const original = field()
  state = 'failed'
  await clock.fire()
  await click('Install failed')
  shows('Playtesting interrupted')
  await click('Retry Python and PyBoy')
  await settle()
  check('retry preserves the enabled composer and requires no new provider choice', () => {
    assert.ok(field() === original, 'composer remains mounted')
    assert.equal(doc.querySelector('.cs-b-send').disabled, false)
    assert.deepEqual(actions, ['verify_build', 'retry_install'])
  })
  state = 'done'
  await clock.fire()
  await settle(60)
  check('final verification keeps the composer mounted without submitting', () => {
    assert.ok(field() === original, 'composer remains mounted')
    assert.equal(field().value, idea)
    assert.deepEqual(actions, ['verify_build', 'retry_install', 'verify'])
    assert.ok(!scenario.calls.some(call => call.includes('chat.send')))
    assert.ok(!doc.querySelector('.cs-fr-install'))
  })
})
