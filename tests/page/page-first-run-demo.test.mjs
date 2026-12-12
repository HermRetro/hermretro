import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, typeInto, click, dom, holdTimers, settle, shows }) => {
  buildScenario()
  const clock = holdTimers()
  let done = false, verified = false
  const opened = []
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'verify') verified = true
    return { ok: true, state: verified ? 'ready' : 'installing', studio_route: done, completed: verified,
      profile_state: 'owned', session: 'fresh', operation: 'one', admitted: true, provider_decision: 'empty', image_decision: 'skipped' }
  }
  scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: done ? 'done' : 'running', run_id: 'one', fraction: .25 } })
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
  done = true
  await clock.fire()
  await settle(60)
  check('setup can finish without interrupting play', () => {
    shows('Open New Game')
    assert.ok(doc.querySelector('iframe') === frame, 'preserved demo frame')
    assert.equal(opened.length, 1)
  })
  await click('Open New Game')
  await settle()
  check('returning to Build keeps the original draft', () => {
    assert.ok(!doc.querySelector('iframe'), 'demo closed')
    assert.equal(doc.querySelector('.cs-b-new textarea').value, 'Moon maze')
  })
}, { liveQueries: ['setup-demo'] })
