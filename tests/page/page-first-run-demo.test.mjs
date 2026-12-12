import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, typeInto, click, dom, holdTimers, settle, shows }) => {
  buildScenario()
  const clock = holdTimers(500)
  let done = false, buildReady = false, paused = false, verified = false, timeout = false, installation = 'here'
  const opened = []
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (timeout) throw new Error('Status timed out')
    if (params.action === 'verify') verified = true
    return { ok: true, installation, state: verified ? 'ready' : 'installing', studio_route: buildReady || done, build_ready: buildReady, completed: verified,
      profile_state: 'owned', session: 'fresh', operation: 'one', admitted: true, provider_decision: 'empty', image_decision: 'skipped' }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: done ? 'done' : paused ? 'cancelled' : 'running', run_id: 'one', fraction: .25 } })
  scenario.byMethod['plugin.hermretro.player'] = params => {
    opened.push(params)
    return { ok: true, demo: true, url: 'http://127.0.0.1:1234/demo' }
  }
  const doc = dom.window.document
  await render()
  await settle()
  await typeInto(doc.querySelector('.cs-b-new textarea'), 'Moon maze')
  await click('Emulator')
  await settle(60)
  const frame = doc.querySelector('iframe')
  check('the installing route opens only the bundled demo on demand', () => {
    assert.deepEqual(opened, [{ id: 'demo' }])
    assert.ok(frame?.title.includes('Hello Color'))
    assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.games')))
  })
  buildReady = true
  await clock.fire()
  await click('Installing 25%')
  shows('Pause')
  paused = true
  await clock.fire()
  check('the demo keeps pause and retry available after compiler verification', () => {
    shows('Resume install')
    assert.ok(doc.querySelector('iframe') === frame, 'preserved demo frame')
  })
  done = true
  await clock.fire()
  await settle(60)
  check('setup can finish without interrupting play', () => {
    shows('Open New Game')
    assert.ok(doc.querySelector('iframe') === frame, 'preserved demo frame')
    assert.equal(opened.length, 1)
  })
  timeout = true
  await clock.fire()
  check('a lost status read leaves the verified demo running', () => {
    shows('Check setup')
    assert.ok(doc.querySelector('iframe') === frame, 'demo survived a failed read')
  })
  timeout = false
  await clock.fire()
  check('recovery keeps the same player and restores the handoff', () => {
    shows('Open New Game')
    assert.ok(doc.querySelector('iframe') === frame, 'demo survived recovery')
    assert.equal(opened.length, 1)
  })
  await click('Open New Game')
  await settle()
  check('returning to Build keeps the original draft', () => {
    assert.ok(!doc.querySelector('iframe'), 'demo closed')
    assert.equal(doc.querySelector('.cs-b-new textarea').value, 'Moon maze')
  })
  done = verified = buildReady = paused = false
  await clock.fire()
  await click('Emulator')
  await settle(60)
  assert.ok(doc.querySelector('iframe'), 'demo reopened during setup')
  installation = 'elsewhere'
  await clock.fire()
  check('a different installation retires the demo even with a matching session', () => {
    assert.ok(!doc.querySelector('iframe'))
    assert.ok(doc.querySelector('.cs-b-new textarea'))
  })
}, { liveQueries: ['setup-demo'] })
