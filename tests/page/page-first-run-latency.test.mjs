import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, shows, hides, act, click, settle, dom, holdTimers }) => {
  const clock = holdTimers(100)
  const progress = Promise.withResolvers()
  let attempts = 0, finished = false
  const first = {
    ok: true, state: 'installing', profile_state: 'owned', studio_route: true, installation: 'here',
    session: 'new', snapshot: 's', operation: 'op', admitted: false, build_ready: false,
    provider_decision: 'pending', image_decision: 'skipped'
  }
  scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
  scenario.byMethod['plugin.hermretro.install'] = params => {
    assert.equal(params.progress_only, true)
    if (finished) return {ok:false, error:'Offline'}
    if (first.admitted) return {ok:true, install:{state:'running', run_id:'op'}}
    return progress.promise
  }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'install') {
      assert.equal(params.operation, first.operation)
      if (++attempts === 1) return {ok:false, code:'NO_SPACE', error:'Insufficient space'}
      first.admitted = true
      return {ok:true, install:{state:'running', run_id:first.operation}}
    }
    if (params.action === 'finish_models') finished = true
    return finished ? {...first, provider_decision:'skipped'} : first
  }
  scenario.byMethod['model.options'] = {providers:[{slug:'one', name:'Example', authenticated:true, models:['example-model', 'second']}]}
  const doc = dom.window.document
  await render()
  await settle(30)
  check('provider selection does not wait for installer status or show speculative controls', () => {
    shows('Example')
    hides('Pause')
    assert.ok(!doc.querySelector('.cs-fr-progress'), 'no controls before status')
  })
  const model = () => doc.querySelectorAll('.cs-fr-field select')[1]
  await act(async () => {
    model().value = 'second'
    model().dispatchEvent(new dom.window.Event('change', { bubbles: true }))
  })
  await act(async () => progress.resolve({ok:true, install:{state:'idle'}}))
  await settle()
  check('refused admission keeps the selection and offers recovery', () => {
    assert.equal(model().value, 'second')
    shows('Insufficient space')
    shows('Check again')
    hides('Pause')
  })
  assert.equal(attempts, 1)
  await click('Check again')
  await settle()
  check('Check again retries admission once on the same operation', () => {
    assert.equal(attempts, 2)
    hides('Insufficient space')
    shows('Pause')
  })
  await click('Skip for now')
  await settle()
  check('skipping the default has no storage side effects', () => {
    assert.equal(finished, true)
    assert.equal(scenario.storage.buildModel, undefined)
  })
  check('a failed installer read keeps the draft and gates sending', () => {
    hides('Use for new games')
    shows('Check setup')
    assert.ok(doc.querySelector('.cs-b-new textarea'))
    assert.ok(doc.querySelector('.cs-b-send').disabled)
  })
  await click('Check setup')
  shows('Offline')
  shows('Check again')
  hides('Pause')
  await clock.fire()
  await settle()
  shows('Check setup')
})
