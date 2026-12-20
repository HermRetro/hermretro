import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([{
  name: 'page-benchmark-trials',
  liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'],
  body: async helpers => {
    const { answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab, typeInto, until } = helpers
    const document = dom.window.document
    const rpc = name => `plugin.hermretro.${name}`
    const model = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
    const starts = []
    const batches = []
    const setup = { prompt: null, text: 'Test', models: [model], effort: 'high' }

    buildScenario()
    scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
    scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
    scenario.byMethod['model.options'] = () => ({ ...model, providers: [{ slug: model.provider, name: 'Claude', authenticated: true, models: [model.model] }] })
    scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup })
    scenario.byMethod[rpc('benchmark_setup_save')] = params => ({ ok: true, setup: { ...setup, text: params.text } })
    scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches })
    scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch: batches[0] })
    scenario.byMethod[rpc('benchmark_run_start')] = params => {
      starts.push(params)
      if (starts.length !== 3) return { ok: false, code: 'HERMES_UNREACHABLE', error: 'Unavailable' }
      const batch = {
        ...params, id: '2026-12-04_10-00-00', turns: 333, state: 'finished',
        runs: ['gbdk', 'hermretro', 'gbstudio', 'hermretro_no_components'].map((condition, index) => ({
          ...model, condition, folder: '0' + (index + 1) + '-game', place: index + 1,
          state: index === 3 ? 'not_run' : 'failed', game: { made: false },
          result: index === 3 ? null : { state: 'failed', seconds: 42, metrics: { partial: true, first: { build: 7 } } }
        }))
      }
      batches.push(batch)
      return { ok: true, batch }
    }
    const box = () => document.querySelector('.cs-bm-box')
    const trial = () => document.querySelector('.cs-bm-trial')
    const ready = label => [...(box()?.querySelectorAll('button') ?? [])].some(node => node.textContent === label && !node.disabled)

    await mount(page)
    await settle()
    await tab('Benchmark')
    await until('the batch list is loaded and Run is enabled', () => ready('Run'))
    await click('Run', box())
    await until('the initial start is refused', () => starts.length === 1 && ready('Run'))
    await click('Compare engines', box())
    await click('Run 4 chats', box())
    await until('the comparison start is refused', () => starts.length === 2 && ready('Run 4 chats'))
    check('switching modes gives the same prompt a new request and sends the original lineup', () => {
      assert.notEqual(starts[0].request, starts[1].request)
      assert.equal(starts[0].trial, undefined)
      assert.equal(starts[1].trial, true)
      assert.deepEqual(starts[1].models, [model])
    })
    await click('Game brief', box())
    check('six editable briefs', () => assert.equal(box().querySelectorAll('[role="menuitemradio"]').length, 6))
    await click('Chute', box())
    const field = box().querySelector('textarea')
    check('the preset fills the prompt', () => assert.match(field.value, /skydiving/))
    const text = field.value + ' Add wind.'
    await typeInto(field, text)
    await click('Run 4 chats', box())
    await until('the finished comparison opens', () => Boolean(trial()))
    check('the edited brief and measurements survive a failed run', () => {
      assert.deepEqual(starts[2].prompt, { name: null, text })
      assert.match(trial().textContent, /ModRetro.*HermRetro.*no components.*From Scratch/)
      assert.match(trial().textContent, /First build.*7 s/)
      assert.equal(document.querySelectorAll('.cs-bm-wins').length, 0)
      assert.equal(new Set([...document.querySelectorAll('.cs-bm-board .cs-bm-model')].map(node => node.textContent)).size, 4)
    })
    await click('Run again · 4 chats', document.querySelector('.cs-bm-batch'))
    await until('rerun requested', () => starts.length === 4)
    check('Run again expands once and preserves the mode and limits', () => {
      assert.deepEqual(starts[3].models, [model])
      assert.equal(starts[3].turns, 333)
      assert.equal(starts[3].trial, true)
      assert.equal(starts[3].effort, 'high')
      assert.deepEqual(starts[3].prompt, starts[2].prompt)
    })
  }
}])
