import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, typeInto, click, dom, holdTimers, settle, shows }) => {
  buildScenario({ selected: 'old' })
  scenario.storage.page = 'games'
  scenario.storage.buildModel = { provider: 'example', model: 'Example 1', reasoning: 'high' }
  scenario.models = { data: { provider: 'example', model: 'Example 1',
    providers: [{ slug: 'example', name: 'Example', authenticated: true, models: ['Example 1'] }] } }
  const clock = holdTimers(500)
  let operation = 'one', state = 'running', build = false, verified = false, compiler = false
  const actions = []
  let statusReads = 0
  const submitted = () => scenario.calls.some(call => ['session.create', 'prompt.submit'].includes(call.at(-1)))
  let failure = null
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action) actions.push(params.action)
    else statusReads++
    if (params.action === 'verify_build') {
      assert.equal(params.operation, operation)
      build = true
    }
    if (params.action === 'verify') {
      if (failure === 'lost') throw new Error('Lost reply')
      if (failure) return { ok: false, code: 'VERIFY_UNAVAILABLE', error: 'Check unavailable' }
      verified = true
    }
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
  const beforeCompiler = statusReads
  compiler = true
  await clock.fire()
  await settle(80)
  check('compiler verification opens the same draft while the emulator installs', () => {
    assert.deepEqual(actions, ['verify_build'])
    assert.equal(statusReads, beforeCompiler + 1, 'no extra status round trip after verification')
    assert.equal(field().value, idea)
    assert.equal(doc.querySelector('.cs-b-send').disabled, false)
    shows('Installing 55%')
    assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.doctor')))
    assert.ok(!submitted())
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
  failure = 'unavailable'
  await clock.fire()
  await settle()
  await click('Check setup')
  shows('Check unavailable')
  assert.ok(field() === original, 'a failed check leaves Build mounted')
  failure = 'lost'
  await click('Check again')
  await settle()
  await clock.fire()
  check('reconciling a lost reply preserves the same enabled composer', () => {
    assert.ok(field() === original, 'same composer after lost reply')
    assert.equal(doc.querySelector('.cs-b-send').disabled, false)
    shows('Lost reply')
  })
  failure = null
  await click('Check again')
  await settle(60)
  check('final verification keeps the composer mounted without submitting', () => {
    assert.ok(field() === original, 'composer remains mounted')
    assert.equal(field().value, idea)
    assert.deepEqual(actions, ['verify_build', 'retry_install', 'verify', 'verify', 'verify'])
    assert.ok(!submitted())
    assert.ok(!doc.querySelector('.cs-fr-install'))
  })
})
