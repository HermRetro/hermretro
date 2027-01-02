import assert from 'node:assert/strict'
import { runScenarios } from '../../../harness.mjs'

const catalog = ['Original ModRetro', 'HermRetro Engine'].map((name, id) => ({
  name, available: true, pin: { id: 'example.' + id, version: '1.0' }
}))

await runScenarios(['both', 'play', 'one', 'download', 'failure', 'retry', 'cancel', 'stalled'].map(mode => ({
  name: 'page-engine-selection-' + mode,
  body: async ({ buildScenario, scenario, render, settle, check, click, dom, act, holdTimers }) => {
    buildScenario()
    holdTimers()
    const actions = []
    const transfers = []
    const remote = ['download', 'failure', 'retry', 'cancel', 'stalled'].includes(mode)
    let interrupted = false
    let finishChunk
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
      if (params.action === 'download') {
        if (mode === 'cancel') return new Promise(resolve => { finishChunk = resolve })
        if (mode === 'retry' && params.id === 'example.1' && !interrupted) {
          interrupted = true
          throw new Error('Interrupted')
        }
        if (mode === 'stalled' && transfers.length === 1) return { ok: true, token: 'staged', offset: 0, size: 1234567 }
        return { ok: true, token: 'staged', offset: 1234567, size: 1234567 }
      }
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
      if (mode === 'retry') await act(async () => page.querySelectorAll('.cs-engine-line')[0].click())
      await act(async () => page.querySelectorAll('.cs-engine-line')[1].click())
      assert.deepEqual(transfers, [])
    }
    if (mode === 'play') await click('Play only')
    if (mode === 'one') await act(async () => page.querySelector('.cs-engine-line').click())
    await click('Continue')
    await settle()
    if (mode === 'cancel') {
      await click('Cancel')
      await act(async () => finishChunk({ ok: true, token: 'staged', offset: 1234567, size: 1234567 }))
      await settle()
      check('cancelling an in-flight request never installs the completed transfer', () => {
        assert.deepEqual(transfers.map(call => call.action), ['download', 'cancel'])
        assert.deepEqual(actions, [])
      })
      return
    }
    if (mode === 'stalled') {
      check('a stalled transfer stops without sending another request', () => {
        assert.equal(transfers.length, 1)
        assert.deepEqual(actions, [])
        assert.match(page.querySelector('.cs-engines [role=alert]').textContent, /Transfer changed/)
      })
      return
    }
    if (mode === 'retry') {
      assert.deepEqual(actions, [])
      await click('Continue')
      await settle()
      check('retry resumes the missing release and commits both choices only after success', () => {
        assert.deepEqual(transfers.map(call => call.action), ['download', 'install', 'download', 'download', 'install'])
        assert.deepEqual(transfers.filter(call => call.id).map(call => call.id), ['example.0', 'example.1', 'example.1'])
        assert.deepEqual(actions[0].ids, ['example.0', 'example.1'])
      })
      return
    }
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
