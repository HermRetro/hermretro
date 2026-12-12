import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, shows, hides, act, click, settle, dom, holdTimers }) => {
  const clock = holdTimers(100)
  const progress = Promise.withResolvers()
  const inventory = Promise.withResolvers()
  let admitted = false
  let committed = false, finished = false, refreshed = false
  const first = {
    ok: true, state: 'installing', profile_state: 'owned', studio_route: true, installation: 'here',
    session: 'new', snapshot: 's', operation: 'op', admitted: true, build_ready: false,
    provider_decision: 'pending', image_decision: 'skipped'
  }
  const providers = [{provider:'one', label:'Example', sources:[{id:'k', kind:'api_key', profile:'work', models:[]}]}]
  scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
  scenario.byMethod['plugin.hermretro.install'] = params => {
    assert.equal(params.progress_only, true)
    if (finished) return {ok:false, error:'Offline'}
    if (admitted) return {ok:true, install:{state:'running', run_id:'op'}}
    return progress.promise
  }
  scenario.byMethod['plugin.hermretro.first_run'] = params => {
    if (params.action === 'install') return {ok:false, code:'DISK_SPACE', error:'Insufficient space'}
    if (params.action === 'manage_providers') return {...first, visit:'v'}
    if (params.action === 'discover_providers') {
      if (committed) return inventory.promise
      return {ok:true, providers, connections:[], model_revision:'before'}
    }
    if (params.action === 'import_providers') {
      committed = true
      return {ok:true, connected:true}
    }
    if (params.action === 'finish_providers') {
      assert.equal(params.default_model.revision, 'after')
      finished = true
    }
    return finished ? {...first, provider_decision:'imported', provider_ids:['one']} : first
  }
  scenario.byMethod['model.options'] = params => {
    if (committed && params.refresh) refreshed = true
    return {providers:[{slug:'one', authenticated:true, models:['example-model']}]}
  }
  const doc = dom.window.document
  await render()
  await settle(30)
  check('provider selection does not wait for installer status or show speculative controls', () => {
    shows('Example')
    hides('Pause')
    assert.ok(!doc.querySelector('.cs-fr-progress'), 'no controls before status')
  })
  await act(async () => doc.querySelector('[aria-label="Add Example"]').click())
  await act(async () => progress.resolve({ok:true, install:{state:'idle'}}))
  await settle()
  check('refused admission keeps the selection and offers recovery', () => {
    shows('Insufficient space')
    shows('Check again')
    hides('Pause')
    assert.ok(doc.querySelector('[aria-label="Remove Example"]'))
  })
  admitted = true
  await click('Check again')
  await settle()
  hides('Insufficient space')
  shows('Pause')
  await click('Import 1 provider')
  await settle()
  check('the destination catalog loads while the post-import scan is pending', () => {
    assert.ok(refreshed)
    hides('Save defaults')
  })
  await act(async () => inventory.resolve({ok:true, providers, model_revision:'after',
    connections:[{provider:'one',label:'Example',method:'api_key',profile:'work'}]}))
  await settle()
  await click('Save defaults')
  await settle()
  check('a failed installer read cannot bring back a finished picker', () => {
    assert.ok(finished)
    hides('Save defaults')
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
