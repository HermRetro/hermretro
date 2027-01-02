import assert from 'node:assert/strict'
import { runScenarios } from '../../../harness.mjs'

const catalog = ['Original ModRetro', 'HermRetro V3'].map((name, id) => ({
  name, available: true, pin: { id: 'example.' + id, version: '1.0' }
}))

await runScenarios(['both', 'play', 'one', 'download', 'failure'].map(mode => ({
  name: 'page-engine-selection-' + mode,
  body: async ({ buildScenario, scenario, render, settle, check, click, dom, act, holdTimers }) => {
    buildScenario()
    holdTimers()
    const actions = []
    const transfers = []
    const remote = mode === 'download' || mode === 'failure'
    const rows = () => catalog.map(row => remote
      ? { ...row, available: transfers.some(call => call.action === 'install' && call.sha256 === row.pin.id),
        sha256: row.pin.id, bytes: 1234567, downloadable: true }
      : row)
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
    scenario.byMethod['plugin.hermretro.engines'] = params => {
      if (params.action === 'list') return { ok: true, installed: [], official: rows(), selected: [] }
      transfers.push(params)
      if (mode === 'failure') throw new Error('Unavailable')
      if (params.action === 'download') return { ok: true, token: 'staged', offset: 10, size: 10 }
      return { ok: true }
    }
    await render()
    await settle()
    const page = dom.window.document
    check('engine selection precedes downloading and provider selection', () => {
      assert.deepEqual(actions, [])
      assert.match(page.querySelector('.cs-fr-map [aria-current]').textContent, /Engines/)
      assert.equal(page.querySelectorAll('.cs-engine-line[aria-pressed=true]').length, remote ? 1 : 2)
      assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.install')))
    })
    if (remote) {
      await act(async () => page.querySelectorAll('.cs-engine-line')[1].click())
      assert.deepEqual(transfers, [])
    }
    if (mode === 'play') await click('Play only')
    if (mode === 'one') await act(async () => page.querySelector('.cs-engine-line').click())
    await click('Continue')
    await settle()
    if (remote) {
      check('only requested engines download and only verified packages are activated', () => {
        assert.deepEqual(transfers.map(call => call.action), mode === 'failure' ? ['download'] : ['download', 'install'])
        assert.equal(transfers[0].id, 'example.1')
        assert.equal(transfers[0].url, undefined)
        if (mode === 'failure') assert.deepEqual(actions, [])
        else assert.deepEqual(actions[0].ids, ['example.1'])
      })
      return
    }
    check('the saved selection uses the current setup operation', () => {
      assert.deepEqual(actions, [{
        action: 'engines', session: 'session', snapshot: 'studio', operation: 'original',
        ids: mode === 'play' ? [] : mode === 'one' ? ['example.1'] : ['example.0', 'example.1']
      }])
    })
  }
})))
