import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, typeInto, key, click, dom, holdTimers, settle, shows, hides }) => {
  buildScenario({ selected: 'old' })
  scenario.storage.page = 'games'
  scenario.storage.buildModel = { provider: 'example', model: 'Example 1', effort: 'high' }
  scenario.models = { data: { provider: 'example', model: 'Example 1',
    providers: [{ slug: 'example', name: 'Example', authenticated: true, models: ['Example 1'] }] } }
  const clock = holdTimers()
  const sent = []
  let pausedParts = {
    gbdk: { state: 'done', status: 'prepared' },
    cli: { state: 'failed', status: 'cancelled', error: 'Download aborted' },
    uv: { state: 'failed', status: 'not-run', error: 'cancelled' },
    emulator: { state: 'failed', status: 'not-run', error: 'cancelled' }
  }
  let operation = 'one', state = 'running', verified = false
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action) sent.push(params.action)
    if (params.action === 'retry_install') {
      assert.equal(params.operation, operation)
      operation += 'x'
      state = 'running'
    }
    if (params.action === 'verify') verified = true
    return { ok: true, state: verified ? 'ready' : 'installing', studio_route: true, completed: verified,
      profile_state: 'owned', session: 'fresh', operation, admitted: true, provider_decision: 'skipped',
      image_decision: 'skipped', installation: 'install', snapshot: 'snapshot' }
  }
  scenario.byMethod['plugin.hermretro.install'] = params => {
    if (params.action === 'cancel') {
      assert.equal(params.run_id, operation)
      state = 'cancelled'
    }
    const components = state === 'cancelled' ? pausedParts : {
      gbdk: { state: 'done' }, cli: { state: state === 'failed' ? 'failed' : 'running', error: 'Compiler interrupted' }
    }
    return { ok: true, install: { state, run_id: operation, fraction: .32,
      error: state === 'cancelled' ? 'The install was cancelled.' : null,
      run: { components } } }
  }
  const doc = dom.window.document
  const field = () => doc.querySelector('.cs-b-new textarea')
  const idea = 'A fox collects lost keys'
  await render()
  await settle()
  await typeInto(field(), idea)
  await click('Plan first')
  await key('keydown', 'Enter', field())
  check('after Skip early Build hides the previous studio’s model, saves the draft and cannot submit', () => {
    hides('Example 1')
    assert.ok(doc.querySelector('.cs-b-send').disabled)
    assert.ok([...doc.querySelectorAll('.cs-seg button')].find(b => b.textContent === 'Games').disabled)
    assert.deepEqual(Object.entries(scenario.storage).find(([name]) => name.startsWith('buildNewGame:'))?.[1], { idea, plan: true })
    assert.deepEqual(sent, [])
    assert.ok(!scenario.calls.some(call => ['plugin.hermretro.games', 'plugin.hermretro.player', 'model.options', 'chat.send'].includes(call[1])))
  })
  await click('Installing 32%')
  await click('Pause')
  await settle()
  check('a user pause distinguishes the stopped download from later steps', () => {
    shows('GBDKReady')
    shows('GB StudioPaused')
    shows('uvWaiting')
    shows('Python and PyBoyWaiting')
    hides('Install failed')
    hides('Retry GB Studio')
    assert.ok(!doc.querySelector('.cs-fr-install [role=alert]'))
  })
  await click('Resume install')
  await settle()
  pausedParts = {
    gbdk: { state: 'failed', status: 'failed', error: 'GBDK download failed' },
    cli: { state: 'failed', status: 'blocked', error: 'gbdk did not become ready' },
    uv: { state: 'failed', status: 'cancelled', error: 'Download aborted' },
    emulator: { state: 'failed', status: 'not-run', error: 'cancelled' }
  }
  await click('Installing 32%')
  await click('Pause')
  await settle()
  check('pausing a later download keeps earlier failures and blocked dependencies visible', () => {
    assert.equal(doc.querySelector('.cs-fr-chip').textContent, 'Paused')
    shows('GBDKFailed')
    shows('GB StudioBlocked')
    shows('uvPaused')
    shows('Python and PyBoyWaiting')
    assert.equal(doc.querySelector('.cs-fr-install [role=alert]')?.textContent, 'GBDK download failed')
    shows('Resume install')
    hides('Retry GBDK')
  })
  await click('Resume install')
  await settle()
  state = 'failed'
  await clock.fire()
  await click('Install failed')
  shows('Compiler interrupted')
  shows('GBDKReady')
  await click('Retry GB Studio')
  await settle()
  check('pause, resume and retry preserve the idea and prior decisions', () => {
    assert.equal(field().value, idea)
    assert.deepEqual(sent, ['retry_install', 'retry_install', 'retry_install'])
    hides('Compiler interrupted')
  })
  field().focus()
  field().setSelectionRange(2, 5)
  state = 'done'
  await clock.fire()
  await settle(60)
  check('verification restores the cursor, idea and mode without sending', () => {
    assert.equal(field().value, idea)
    assert.ok(doc.activeElement === field(), 'focus restored to the idea')
    assert.deepEqual([field().selectionStart, field().selectionEnd], [2, 5])
    assert.equal(doc.querySelector('[data-mode=plan]').getAttribute('aria-checked'), 'true')
    assert.equal(doc.querySelector('.cs-b-send').disabled, false)
    assert.deepEqual(sent, ['retry_install', 'retry_install', 'retry_install', 'verify'])
    assert.ok(!scenario.calls.some(call => call.includes('chat.send')))
  })
})
