import assert from 'node:assert/strict'
import { runScenarios } from '../../../harness.mjs'

const catalog = ['Original ModRetro', 'HermRetro V3'].map((name, id) => ({
  name, available: true, pin: { id: 'example.' + id, version: '1.0' }
}))

await runScenarios(['both', 'play', 'one'].map(mode => ({
  name: 'page-engine-selection-' + mode,
  body: async ({ buildScenario, scenario, render, settle, check, click, dom, act, holdTimers }) => {
    buildScenario()
    holdTimers()
    const actions = []
    const state = {
      ok: true, state: 'installing', operation: 'original', profile_state: 'owned', studio_route: true,
      snapshot: 'studio', session: 'session', installation: 'local', admitted: false, completed: false,
      choosing_engines: true, engine_catalog: catalog, engine_step: true,
      provider_decision: 'pending', image_decision: 'skipped'
    }
    scenario.byMethod['plugin.hermretro.first_run'] = params => {
      if (params.action) actions.push(params)
      if (params.action === 'engines') return new Promise(() => {})
      return { ...state }
    }
    scenario.byMethod['plugin.hermretro.engines'] = () => ({ ok: true, installed: [], official: catalog, selected: [] })
    await render()
    await settle()
    const page = dom.window.document
    check('engine selection precedes downloading and provider selection', () => {
      assert.deepEqual(actions, [])
      assert.match(page.querySelector('.cs-fr-map [aria-current]').textContent, /Engines/)
      assert.equal(page.querySelectorAll('.cs-engine-line[aria-pressed=true]').length, 2)
      assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.install')))
    })
    if (mode === 'play') await click('Play only')
    if (mode === 'one') await act(async () => page.querySelector('.cs-engine-line').click())
    await click('Continue')
    await settle()
    check('the saved selection uses the current setup operation', () => {
      assert.deepEqual(actions, [{
        action: 'engines', session: 'session', snapshot: 'studio', operation: 'original',
        ids: mode === 'play' ? [] : mode === 'one' ? ['example.1'] : ['example.0', 'example.1']
      }])
    })
  }
})))
