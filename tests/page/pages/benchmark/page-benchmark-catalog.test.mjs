import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-benchmark-catalog', liveQueries: ['benchmark', 'benchmarkModels'],
    body: async helpers => {
      const { act, answered, buildScenario, check, complete, dom, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const FULL = ['gpt-6.2-sol', 'gpt-6.2-astra', 'gpt-6.1-sol']
      const SHORT = ['gpt-6.1-sol']
      const gated = { provider: 'openai-codex', model: 'gpt-6.2-sol' }
      const again = new Map()
      const realSetInterval = globalThis.setInterval
      const realClearInterval = globalThis.clearInterval
      let listed = SHORT
      let total = null
      let reads = 0
      let next = 2_000_000
      let ahead = 0
      const realNow = Date.now

      Date.now = () => realNow() + ahead
      try {

      globalThis.setInterval = (fn, ms, ...args) => {
        if (ms !== 5_000) return realSetInterval(fn, ms, ...args)
        next += 1; again.set(next, fn); return next
      }
      globalThis.clearInterval = id => (again.delete(id) ? undefined : realClearInterval(id))

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => {
        reads += 1
        return { model: 'gpt-6.1-sol', provider: 'openai-codex', providers: [
          { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: total ?? listed.length, models: listed }] }
      }
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a racing game.', models: [gated], effort: 'high' } })

      const pill = () => document.querySelector('.cs-bm-box > .cs-bm-foot button[aria-haspopup="dialog"]')
      const sheet = () => document.querySelector('.cs-bm-sheet')
      const rows = () => [...sheet().querySelectorAll('.cs-b-mp-row')].map(node => node.title.split(' · ')[0])
      const head = () => sheet().querySelector('.cs-b-mp-head').textContent
      const marked = () => Boolean(sheet().querySelector('.cs-bm-chip [aria-label="Not available"]'))
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }
      const askAgain = async () => {
        const due = [...again.values()]
        const before = reads

        ahead += 5_000
        await act(async () => { for (const run of due) run() })
        await until('the catalog was read again', () => reads > before)
        await settle()
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the setup and the catalog are read', () => Boolean(pill()) && reads === 1)
      await act(async () => { pill().click() })
      await until('the lineup is open', () => Boolean(sheet()) && rows().length > 0)
      check('the first answer is shown as it came and is asked again', () => {
        assert.deepEqual(rows(), SHORT)
        assert.ok(marked())
        assert.ok(again.size > 0)
      })

      listed = FULL
      await askAgain()
      check('the second answer brings the models the first one left out, and is not asked again', () => {
        assert.deepEqual(rows(), FULL)
        assert.equal(head(), 'ChatGPT or Codex Subscription· 3 models')
        assert.ok(!marked())
        assert.equal(reads, 2)
        assert.equal(again.size, 0)
      })

      const readNow = async () => {
        const before = reads

        await act(async () => { await scenario.queryClient.invalidateQueries({ predicate: query => query.queryKey[1] === 'benchmarkModels' }) })
        await until('the catalog was read', () => reads > before)
        await settle()
      }

      listed = SHORT
      await readNow()
      check('a later answer that leaves models out keeps them listed until it is asked again', () => {
        assert.deepEqual(rows(), FULL)
        assert.equal(head(), 'ChatGPT or Codex Subscription· 3 models')
        assert.ok(!marked())
        assert.ok(again.size > 0)
      })

      await readNow()
      check('a read before the five seconds are over keeps them too, and the answer is still asked again', () => {
        assert.deepEqual(rows(), FULL)
        assert.ok(!marked())
        assert.equal(reads, 4)
        assert.ok(again.size > 0)
      })

      await askAgain()
      check('models the second answer leaves out too are gone', () => {
        assert.deepEqual(rows(), SHORT)
        assert.ok(marked())
        assert.equal(reads, 5)
        assert.equal(again.size, 0)
      })

      listed = [...SHORT, 'gpt-5.6-sol']
      await readNow()
      await askAgain()
      listed = SHORT
      total = 2
      await readNow()
      check('an answer that lists only some of its models keeps the others listed and rules no model out', () => {
        assert.deepEqual(rows(), [...SHORT, 'gpt-5.6-sol'])
        assert.equal(head(), 'ChatGPT or Codex Subscription· 2 models')
        assert.ok(!marked())
      })

      listed = []
      await readNow()
      await askAgain()
      await askAgain()
      check('a provider that lists none of the models it reports rules no model out either', () => {
        assert.equal(again.size, 0)
        assert.ok(!marked())
      })
      } finally {
        Date.now = realNow
      }
    }
  },
  {
    name: 'page-benchmark-catalog-saved', liveQueries: ['benchmark', 'benchmarkModels'],
    body: async ({ act, answered, buildScenario, check, complete, dom, mount, page, scenario, settle, tab }) => {
      const document = dom.window.document
      const FULL = ['gpt-6.2-sol', 'gpt-6.1-sol']
      const SHORT = ['gpt-6.1-sol']
      const row = models => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: models.length, models })
      let reads = 0

      buildScenario()
      scenario.storage.modelCatalogs = [['app-gateway', [{ slug: 'openai-codex', models: FULL }]]]
      scenario.connectionId = 'app-gateway'
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => {
        reads += 1
        return { model: 'gpt-6.1-sol', provider: 'openai-codex', providers: [row(SHORT)] }
      }
      scenario.byMethod['plugin.hermretro.benchmark'] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a racing game.', models: [{ provider: 'openai-codex', model: 'gpt-6.2-sol' }], effort: 'high' } })

      const pill = () => document.querySelector('.cs-bm-box > .cs-bm-foot button[aria-haspopup="dialog"]')
      const sheet = () => document.querySelector('.cs-bm-sheet')
      const rows = () => [...sheet().querySelectorAll('.cs-b-mp-row')].map(node => node.title.split(' · ')[0])
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the setup and the catalog are read', () => Boolean(pill()) && reads === 1)
      await act(async () => { pill().click() })
      await until('the lineup is open', () => Boolean(sheet()) && rows().length > 0)
      check('the first answer after the page starts keeps the models saved for its gateway', () => {
        assert.deepEqual(rows(), FULL)
        assert.equal(Boolean(sheet().querySelector('.cs-bm-chip [aria-label="Not available"]')), false)
      })
    }
  },
  {
    name: 'page-benchmark-entry', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'],
    body: async helpers => {
      const { answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab, typeInto } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const pair = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const run = more => ({ place: 1, folder: '01-x', ...pair, state: 'finished', started: Date.now() / 1000 - 125, result: null, game: { title: null, made: false, playable: false }, ...more })
      // A later name on purpose: the running batch is found by its state, not by the order of the names.
      const older = { id: '2026-12-05_09-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Earlier one', text: 'Make a maze.' }, runs: [run({})] }
      const live = {
        id: '2026-12-04_12-00-00', state: 'running', stop: false, started: 1796378400, prompt: { name: null, text: 'Make a racing game with rain.' },
        // One model through three providers, two sharing a name and the third named like the first's id.
        runs: ['lab-east', 'lab-west', 'lab-test'].map((provider, index) => run({ place: index + 1, folder: `0${index + 1}-x`, provider, model: 'qwen3', state: index ? 'waiting' : 'running' }))
      }
      const backend = { batches: [older], lost: true }
      const sent = []

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: pair.model, provider: pair.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pair.model] },
        { slug: 'lab-east', name: 'Local', authenticated: true, models: ['qwen3'] },
        { slug: 'lab-west', name: 'Local', authenticated: true, models: ['qwen3'] },
        { slug: 'lab-test', name: 'lab-east', authenticated: true, models: ['qwen3'] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a maze.', models: [pair], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
      scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
      scenario.byMethod[rpc('benchmark_prompt_save')] = params => ({ ok: true, prompts: [{ id: 'b'.repeat(16), name: params.name, text: params.text, updated: 2 }], prompt: 'b'.repeat(16) })
      scenario.byMethod[rpc('benchmark_setup_save')] = params => ({ ok: true, setup: { prompt: params.prompt ?? null, text: params.text ?? 'Make a maze.', models: [pair], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_run_start')] = params => {
        sent.push(params)
        if (backend.lost) throw new Error('The connection dropped.')
        return { ok: true, batch: older }
      }
      const view = () => document.querySelector('.cs-bm-batch')
      const box = () => document.querySelector('.cs-bm-box')
      const shelf = () => document.querySelector('.cs-bm-shelf')
      const prompt = () => document.querySelector('.cs-bm-prompt')
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the setup is up with its shelf', () => Boolean(box()) && Boolean(shelf()?.querySelector('.cs-bm-stack')))
      check('with no batch running the setup stays', () => assert.ok(!view(), 'no batch open'))

      await click('Run', box())
      await until('the lost start says so', () => Boolean(document.querySelector('.cs-bm-setup > [role="alert"]')))
      // The same words saved under a name meanwhile are still the same start.
      await click('Unsaved prompt', prompt())
      await click('Save as new', prompt())
      await typeInto(prompt().querySelector('.cs-bm-naming input'), 'Maze')
      await click('Save', prompt().querySelector('.cs-bm-naming'))
      await until('the prompt is saved', () => prompt().querySelector('.cs-bm-name').textContent === 'Maze')
      await click('Earlier one', shelf())
      await until('the earlier batch is open', () => Boolean(view()))
      await click('‹ Benchmark', view())
      await until('the setup is back', () => Boolean(box()))
      backend.lost = false
      await click('Run', box())
      await until('the start is asked again', () => sent.length === 2)
      check('a start still unanswered keeps its request id through a visit to a batch and a save of its words', () => {
        assert.equal(sent[1].request, sent[0].request)
        assert.deepEqual([sent[0].prompt.name, sent[1].prompt.name], [null, 'Maze'])
      })
      await until('the answered batch opens', () => Boolean(view()))
      await click('‹ Benchmark', view())
      await until('the setup is back again', () => Boolean(box()))

      backend.lost = true
      await click('Run', box())
      await until('another start is lost', () => sent.length === 3)
      await typeInto(document.querySelector('.cs-bm-prompt textarea'), 'Make a maze with keys.')
      await click('Run', box())
      await until('the edited setup is asked for', () => sent.length === 4)
      check('a changed setup is another batch: it does not carry the lost start\'s id', () => {
        assert.notEqual(sent[2].request, sent[1].request)
        assert.notEqual(sent[3].request, sent[2].request)
      })

      await tab('Games')
      backend.batches = [older, live]
      await tab('Benchmark')
      await until('the running batch opens', () => Boolean(view()))
      check('a batch started while the page was away is opened on return, named by the start of its prompt', () => {
        assert.match(view().querySelector('.cs-bm-top').textContent, /Make a racing game with rain\..*Running · 1 of 3/)
        const first = view().querySelector('.cs-bm-board .cs-bm-row:not(.head)')
        assert.equal(first.querySelector('.cs-bm-state').textContent, 'Working')
        assert.equal(first.querySelector('.cs-bm-measure b').textContent, '2 min')
      })
      check('no two runs of a batch share a name, however their providers are named', () => {
        assert.deepEqual([...view().querySelectorAll('.cs-cart')].map(node => node.getAttribute('aria-label')), ['qwen3 · lab-east · 1', 'qwen3 · lab-west', 'qwen3 · lab-test'])
      })
    }
  }
])
