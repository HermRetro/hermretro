import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-benchmark-run', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'],
    body: async helpers => {
      const { act, answered, buildScenario, check, click, complete, dom, emit, mount, page, scenario, settle, tab, typeInto } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const sol = { provider: 'openai-codex', model: 'gpt-6.1-sol' }
      const saved = { id: 'a'.repeat(16), name: 'Racer', text: 'Make a racing game.', updated: 1 }
      const backend = { batches: [], away: false }
      const sent = { start: [], stop: [], runs: [] }
      const batch = (states, id = '2026-12-04_10-00-00') => ({
        id, state: states.includes('running') || states.includes('waiting') ? 'running' : 'finished', stop: false,
        started: 1796378400, prompt: { name: 'Racer', text: saved.text },
        runs: [opus, sol].map((pair, index) => ({
          place: index + 1, folder: `0${index + 1}-x`, ...pair, state: states[index], started: null, result: null, game: { title: null, made: false, playable: false }
        }))
      })

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] },
        { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: [sol.model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({
        ok: true, store: backend.store ?? 'store-1', prompts: backend.store ? [] : [saved], lineups: [],
        setup: { prompt: saved.id, text: saved.text, models: [opus, sol], effort: 'high' }
      })
      scenario.byMethod[rpc('benchmark_setup_save')] = params => ({ ok: true, setup: { prompt: null, text: params.text ?? saved.text, models: [opus, sol], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_prompt_save')] = () => ({ ok: false, code: 'INVALID', error: 'Another prompt is already called Racer.' })
      scenario.byMethod[rpc('benchmark_runs')] = params => { sent.runs.push(params.store); return { ok: true, batches: backend.batches } }
      scenario.byMethod[rpc('benchmark_run')] = params => {
        const found = backend.batches.find(item => item.id === params.batch)
        return found ? { ok: true, batch: found } : { ok: false, code: 'BATCH_UNKNOWN', error: 'That benchmark batch is not here.' }
      }
      scenario.byMethod[rpc('benchmark_run_start')] = params => {
        sent.start.push(params)
        if (backend.away) return { ok: false, code: 'HERMES_UNREACHABLE', error: 'Hermes could not be reached to run the benchmark.' }
        backend.batches = [batch(['running', 'waiting'], `2026-12-04_11-00-0${sent.start.length}`)]
        return { ok: true, batch: backend.batches[0] }
      }
      scenario.byMethod[rpc('benchmark_run_stop')] = params => {
        sent.stop.push(params)
        backend.batches = [{ ...batch(['stopped', 'not_run'], params.batch), state: 'stopped', stop: true }]
        return { ok: true, batch: backend.batches[0] }
      }
      const box = () => document.querySelector('.cs-bm-box')
      const refusal = () => document.querySelector('.cs-bm-setup > [role="alert"]')
      const shelf = () => document.querySelector('.cs-bm-shelf')
      const view = () => document.querySelector('.cs-bm-batch')
      const runButton = () => [...box().querySelectorAll('button')].find(node => node.textContent === 'Run')
      const stopButton = () => [...view().querySelectorAll('button')].find(node => node.textContent === 'Stop')
      const lines = () => [...(view()?.querySelectorAll('.cs-bm-board .cs-bm-row:not(.head)') ?? [])]
      const rows = () => lines().map(node => [node.querySelector('.cs-bm-model').textContent, node.querySelector('.cs-bm-state').textContent])
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the setup and the batches are read', () => Boolean(box()) && !runButton().disabled)
      check('with nothing run yet there is Run and no batch', () => assert.ok(!view(), 'no batch'))

      backend.batches = [batch(['running', 'waiting'])]
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: backend.batches[0].id, place: 1, state: 'running' } }) })
      await until('the other window\'s batch is found', () => runButton().disabled)
      check('a batch started in another window is found by its event: no second Run, and it is listed', () => {
        assert.match(shelf().textContent, /Racer.*Running/)
      })
      await click('Racer', shelf())
      await until('the batch is open', () => rows().length === 2)
      check('the open batch has Stop', () => assert.ok(!stopButton().disabled))
      backend.batches = [{ ...batch(['running', 'not_run']), stop: true }]
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
      await until('the stopped batch\'s answer is shown', () => rows()[1]?.[1] === 'Not run')
      check('Stop can be asked again while the run still runs', () => assert.ok(!stopButton().disabled))
      backend.batches = []
      await click('‹ Benchmark', view())
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: {} }) })
      await until('nothing runs any more', () => Boolean(box()) && !runButton().disabled)

      const prompt = () => document.querySelector('.cs-bm-prompt')
      await click('Racer', prompt())
      await click('Save as new', prompt())
      await typeInto(prompt().querySelector('.cs-bm-naming input'), 'Racer')
      await click('Save', prompt().querySelector('.cs-bm-naming'))
      await until('the name is refused', () => Boolean(prompt().querySelector('[role="alert"]')))
      await act(async () => { prompt().querySelector('textarea').dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })

      backend.away = true
      await click('Run', box())
      await until('the refusal is shown', () => Boolean(refusal()))
      check('a start Hermes could not take says so under the box, whatever a save was refused before, and opens nothing', () => {
        assert.match(refusal().textContent, /could not be reached/)
        assert.equal(document.querySelectorAll('.cs-bm-setup [role="alert"]').length, 1)
        assert.ok(!view(), 'no batch')
      })

      backend.away = false
      await click('Run', box())
      await until('the batch opens', () => rows().length === 2)
      check('Run sends the saved prompt by name, the models in order and the effort', () => {
        const { request, store, ...asked } = sent.start[1]
        assert.deepEqual(asked, { prompt: { name: 'Racer', text: saved.text }, models: [opus, sol], effort: 'high' })
        assert.equal(store, 'store-1')
        assert.match(request, /^[0-9a-f]{16}$/)
      })
      check('the start asked again carries the first one\'s request id', () => assert.equal(sent.start[1].request, sent.start[0].request))
      check('each model is shown with where it is, and how far the batch is', () => {
        assert.deepEqual(rows(), [['Claude Opus 5.5', 'Working'], ['GPT-6.1 Sol', 'Waiting']])
        assert.match(view().querySelector('.cs-bm-top').textContent, /Running · 1 of 2/)
      })
      check('a running batch shows no verdicts, no ranks, no sorting and no tool calls', () => {
        assert.ok(!view().querySelector('.cs-bm-wins'), 'no verdicts')
        assert.deepEqual(lines().map(row => row.querySelector('.cs-bm-rank').textContent), ['', ''])
        assert.ok(!view().querySelector('.cs-bm-row.head button'), 'no sorting')
        assert.ok(!view().querySelector('.cs-bm-kinds'), 'no tool calls')
      })

      await click('Stop', view())
      await until('the batch has stopped', () => !stopButton())
      check('Stop names the batch, and the batch says what each run became', () => {
        assert.equal(sent.stop[0].batch, '2026-12-04_11-00-02')
        assert.deepEqual(rows(), [['Claude Opus 5.5', 'Stopped'], ['GPT-6.1 Sol', 'Not run']])
      })
      check('a run that never ran is a row of dashes', () => {
        const never = lines()[1]
        assert.equal(never.dataset.state, 'not_run')
        assert.deepEqual([...never.querySelectorAll('.cs-bm-measure b')].map(node => node.textContent), ['—', '—', '—', '—', '—'])
      })

      await click('‹ Benchmark', view())
      await until('the setup is back', () => Boolean(box()) && !runButton().disabled)
      await typeInto(document.querySelector('.cs-bm-prompt textarea'), saved.text + ' With rain.')
      await click('Run', box())
      await until('the second batch is asked for', () => sent.start.length === 3)
      check('edited words run as typed, under no saved name and a new request id', () => {
        assert.deepEqual(sent.start[2].prompt, { name: null, text: saved.text + ' With rain.' })
        assert.notEqual(sent.start[2].request, sent.start[1].request)
      })

      await until('the second batch opens', () => Boolean(view()))
      await click('Stop', view())
      await until('it stopped', () => !stopButton())
      await click('‹ Benchmark', view())
      await until('the setup is back again', () => Boolean(box()))
      await typeInto(document.querySelector('.cs-bm-prompt textarea'), '   ')
      await settle()
      check('without words there is nothing to run', () => assert.ok(runButton().disabled))

      backend.store = 'store-2'
      backend.batches = []
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { reset: true } }) })
      await until('the emptied store is read', () => sent.runs.at(-1) === 'store-2')
      check('after a factory reset the page starts over from the store as it is now', () => {
        assert.ok(!shelf())
      })
    }
  },
  {
    name: 'page-benchmark-live', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover', 'benchmarkTimeline'],
    body: async helpers => {
      // The Benchmark page while a run works: its chat is read from Hermes's stored transcript, never attached.
      const { act, answered, buildScenario, check, click, complete, dom, emit, holdTimers, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const live = {
        tokens: { input: 610, output: 158_779, reasoning: 0, cache_read: 20_916_859, cache_write: 0 },
        calls: 127, cost: { usd: 11.31, status: 'estimated' },
        tools: { chromatic_rom_build: 3, write_file: 4 }, tool_errors: 1, builds: 3, tool_calls: 7
      }
      let batch = {
        id: '2026-12-05_19-23-47', state: 'running', stop: false, started: 1796528627, prompt: { name: 'Nous test', text: 'Make a cat platformer.' },
        runs: [{ place: 1, folder: '01-x', ...opus, state: 'running', started: Date.now() / 1000 - 90, result: null, game: { title: null, made: false, playable: false }, chat: null, watch: 'local-run-1', live }]
      }
      const at = 1796528700
      // Hermes's pages by cursor: `after-N` reads page N, and an empty page (caught up) keeps the cursor where it is.
      const described = JSON.stringify({ name: 'chromatic_rom_build', lines: Array.from({ length: 40 }, (_, index) => `line ${index + 1}`) })
      const pages = [
        [
          { row_kind: 'message', role: 'user', text: 'Make a cat platformer.', timestamp: at },
          { row_kind: 'message', role: 'assistant', text: 'Laying out the rooftop tiles first.', reasoning: 'The roof needs tiles before the cat.', timestamp: at + 1, tool_calls: [{ id: 'c1', function: { name: 'write_file', arguments: '{"path":"src/main.c"}' } }] },
          { row_kind: 'message', role: 'tool', tool_call_id: 'c1', tool_name: 'write_file', text: '{"ok":true}', timestamp: at + 2 },
          { row_kind: 'message', role: 'assistant', text: '', timestamp: at + 5, tool_calls: [
            { id: 'c2', function: { name: 'tool_describe', arguments: '{"name":"chromatic_rom_build"}' } },
            { id: 'c3', function: { name: 'terminal', arguments: '{"command":"ls art"}' } }
          ] },
          { row_kind: 'message', role: 'tool', tool_call_id: 'c2', tool_name: 'tool_describe', text: described, timestamp: at + 6 },
          { row_kind: 'message', role: 'tool', name: 'tool_call', tool_call_id: 'c4', args: { calls: [{ name: 'chromatic_game_info', arguments: { title: 'Rooftop Cat' } }] }, timestamp: at + 8 }
        ]
      ]
      const asked = []
      // The pages from `late` on are written as the run ends: read only once the page has been told it ended.
      const hermes = { late: Infinity, ended: false, deleted: false, failing: 0 }

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make a cat platformer.', models: [opus], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
      scenario.byMethod[rpc('benchmark_run')] = () => {
        hermes.ended = hermes.ended || batch.state === 'finished'
        return { ok: true, batch }
      }
      scenario.byMethod['session.transcript'] = params => {
        asked.push({ session: params.session_id, cursor: params.cursor ?? null })
        if (hermes.deleted) throw new Error('not_found')
        if (hermes.failing > 0) {
          hermes.failing -= 1
          throw new Error('The gateway did not answer in time.')
        }
        const page = params.cursor ? Number(params.cursor.slice('after-'.length)) : 0
        const rows = page >= hermes.late && !hermes.ended ? [] : pages[page] ?? []
        return { session_id: params.session_id, rows, next_cursor: `after-${rows.length ? page + 1 : page}`, reset: !params.cursor }
      }
      scenario.byMethod[rpc('benchmark_timeline')] = () => ({ ok: true, more: 0, errors: { chromatic_rom_build: 1 }, steps: [{ at: 4, tool: 'write_file', calls: 1, errors: 0, seconds: 1 }] })
      const view = () => document.querySelector('.cs-bm-batch')
      const one = () => document.querySelector('.cs-bm-one')
      const chat = () => one()?.querySelector('.cs-bm-chat')
      const named = () => [...chat().querySelectorAll('.cs-b-tool-id')].map(node => node.textContent)
      const reading = () => [...chat().querySelectorAll('.cs-bm-chat-head [role="radio"]')].map(node => [node.textContent, node.getAttribute('aria-checked')])
      const lists = () => [...one().querySelectorAll('.cs-bm-side .cs-bm-list')].map(table => [table.querySelector('caption').textContent, [...table.querySelectorAll('tr')].map(row => [...row.children].map(cell => cell.textContent))])
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      const clock = holdTimers()
      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the running batch opens by itself', () => Boolean(view()?.querySelector('.cs-cart')))
      check('a running run\'s row says its time and its cost so far', () => {
        const [time, cost] = [...view().querySelectorAll('.cs-bm-board .cs-bm-row:not(.head) .cs-bm-measure b')].map(node => node.textContent)
        assert.equal(time, '2 min')
        assert.equal(cost, '$11.31')
      })

      const cart = view().querySelector('.cs-cart')
      await act(async () => { cart.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-tool')))
      check('the run shows its numbers so far, its tokens and its tools', () => {
        const facts = Object.fromEntries([...one().querySelectorAll('.cs-bm-hero .cs-bm-stats > div')].map(node => [node.querySelector('small').textContent, node.querySelector('b').textContent]))
        assert.equal(facts['Cost, estimated'], '$11.31')
        assert.deepEqual([facts['Model calls'], facts['Tool calls'], facts.Mistakes, facts.Builds], ['127', '7', '1', '3'])
        assert.match(facts.Time, /min|s/)
        assert.deepEqual([...one().querySelectorAll('.cs-bm-stats > .bad small')].map(node => node.textContent), ['Mistakes'], 'mistakes made are marked')
        assert.deepEqual(lists().map(([label]) => label), ['Tokens', 'Tools'])
        assert.deepEqual(lists()[0][1][1], ['Output', '159k'])
        assert.deepEqual(lists()[1][1], [['write_file', '4'], ['rom_build', '3']])
      })
      check('the chat is the run\'s, read without a cursor first, with its prompt, replies and steps, and nothing to type in', () => {
        assert.deepEqual(asked.slice(0, 2), [{ session: 'local-run-1', cursor: null }, { session: 'local-run-1', cursor: 'after-1' }])
        assert.equal(chat().querySelector('.cs-b-user').textContent, 'Make a cat platformer.')
        assert.match(chat().textContent, /Laying out the rooftop tiles first\./)
        assert.ok(!one().querySelector('textarea, input[type="text"], [contenteditable="true"]'), 'no box to write in')
        assert.ok(![...one().querySelectorAll('button')].some(node => node.textContent === 'Open the chat'), 'not opened in the full chat while it runs')
      })

      check('the chat opens Simple: the Build chat\'s own trace, without the steps it hides and without the thoughts', () => {
        assert.deepEqual(reading(), [['Simple', 'true'], ['Technical', 'false']])
        assert.deepEqual(named(), ['write_file', 'terminal', 'game_info'])
        assert.equal(chat().querySelector('.cs-b-tool[data-state="running"] .cs-b-tool-id').textContent, 'terminal')
        assert.ok(!/The roof needs tiles/.test(chat().textContent))
        assert.ok(!chat().querySelector('.cs-bm-io'))
      })

      await click('Technical', chat())
      const exchanges = () => [...chat().querySelectorAll('.cs-bm-io')]
      const pair = (exchange, label) => [...exchange.querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === label)
      check('Technical shows every step and the model\'s thoughts and words', () => {
        assert.deepEqual(reading(), [['Simple', 'false'], ['Technical', 'true']])
        assert.deepEqual(named(), ['write_file', 'tool_describe', 'terminal', 'game_info'])
        assert.equal(chat().querySelector('.cs-b-thought').textContent, 'The roof needs tiles before the cat.')
        assert.match(chat().textContent, /Laying out the rooftop tiles first\./)
      })
      check('each step says what it sent and what came back, how long it took and how much', () => {
        const [wrote, describe, command, card] = exchanges()
        assert.deepEqual([...wrote.querySelector('.cs-bm-io-meta').children].map(node => node.textContent), ['write_file', 'took 1.0 s', 'returned 11 characters'])
        assert.equal(pair(wrote, 'Sent').querySelector('pre').textContent, '{\n  "path": "src/main.c"\n}')
        assert.equal(pair(wrote, 'Returned').querySelector('pre').textContent, '{\n  "ok": true\n}')
        assert.equal(pair(describe, 'Sent').querySelector('pre').textContent, '{\n  "name": "chromatic_rom_build"\n}')
        assert.equal(pair(command, 'Sent').querySelector('pre').textContent, '$ ls art')
        assert.match(command.querySelector('.cs-bm-io-meta').textContent, /^terminalrunning/)
        assert.ok(!pair(command, 'Returned'), 'nothing has come back yet')
        assert.equal(pair(card, 'Sent').querySelector('pre').textContent, '{\n  "title": "Rooftop Cat"\n}', 'a tool row Hermes stores alone sends what its own row says')
        assert.ok(!pair(card, 'Returned'), 'a row with no result says nothing came back')
      })
      const returned = () => pair(exchanges()[1], 'Returned')
      check('a long result shows only its first lines until Show all', () => {
        const shown = returned().querySelector('pre').textContent
        assert.equal(shown.split('\n').length, 6)
        assert.ok(shown.endsWith('…'))
        assert.ok(!/line 40/.test(shown))
      })
      await click('Show all', returned())
      check('Show all shows the whole result', () => {
        assert.equal(returned().querySelector('pre').textContent, JSON.stringify(JSON.parse(described), null, 2))
        assert.ok(![...returned().querySelectorAll('button')].length)
      })
      await click('Simple', chat())

      pages.push([{ row_kind: 'message', role: 'assistant', text: 'It builds. Playing the first level.', timestamp: at + 9 }])
      await clock.fire()
      await until('the chat read on from its cursor', () => /Playing the first level/.test(chat()?.textContent ?? ''))
      check('a later read goes on from where the last one ended and adds to what is shown', () => {
        assert.deepEqual(asked[2], { session: 'local-run-1', cursor: 'after-1' })
        assert.match(chat().textContent, /Laying out the rooftop tiles first\..*It builds\. Playing the first level\./s)
      })

      // The run ends with more written than ten pages hold: the read goes on from the cursor it had, to the end.
      hermes.late = pages.length
      pages.push(...Array.from({ length: 12 }, (_, index) => [{ row_kind: 'message', role: 'assistant', text: `Late reply ${index + 1}.`, timestamp: at + 20 + index }]))
      batch = {
        ...batch, state: 'finished',
        runs: [{
          ...batch.runs[0], state: 'finished', live: null, chat: 'local-run-1',
          result: { state: 'finished', seconds: 600, calls: 140, cost: { usd: 12.5, status: 'estimated' }, tokens: live.tokens, tools: live.tools, tool_errors: 1, builds: 3, tool_calls: 7 }
        }]
      }
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: batch.id, place: 1, state: 'finished' } }) })
      await until('the run shows it has ended', () => Boolean(one()) && Boolean(chat()) && !chat().querySelector('.cs-b-spin'))
      await until('the ended run read its chat to the end', () => /Late reply 12\./.test(chat()?.textContent ?? ''))
      check('once the run ends its chat is read on from where it was, every page to the end, and nothing read is lost', () => {
        assert.ok(asked.slice(1).every(read => read.cursor), 'only the first read starts without a cursor')
        assert.equal(chat().textContent.match(/Late reply \d+\./g).length, 12, 'each late reply once')
        assert.match(chat().textContent, /Laying out the rooftop tiles first\..*It builds\..*Late reply 1\..*Late reply 12\./s)
        assert.ok([...one().querySelectorAll('button')].some(node => node.textContent === 'Open the chat'), 'the ended run offers its chat')
      })
      await until('the mistakes by tool are read', () => lists().length === 3)
      check('an ended run with a chat keeps its chat in place of what happened, and adds its mistakes by tool beside it', () => {
        assert.ok(!one().querySelector('.cs-bm-steps'))
        assert.deepEqual(lists()[2], ['Mistakes', [['rom_build', '1']]])
      })

      // Hermes failing for a while as a finished run is opened: its chat is read again from where it got to, until it is
      // read to the end.
      await click('‹ Nous test · ', one())
      await until('back at the batch', () => Boolean(view()?.querySelector('.cs-cart')))
      hermes.failing = 6
      const reopened = asked.length
      await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the run is open again', () => Boolean(chat()))
      for (let turn = 0; turn < 8 && !/Late reply 12\./.test(chat().textContent); turn++) await clock.fire()
      check('a finished run whose chat Hermes fails to read for a while is read to the end once it answers', () => {
        assert.ok(asked.length - reopened > 6, 'tried again after each failure')
        assert.equal(chat().textContent.match(/Late reply \d+\./g)?.length, 12)
      })

      // Its chat deleted in Hermes: refused for good, it is not asked for again, and what happened shows in its place.
      await click('‹ Nous test · ', one())
      await until('back at the batch', () => Boolean(view()?.querySelector('.cs-cart')))
      hermes.deleted = true
      const deleted = asked.length
      await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('what happened shows in the chat\'s place', () => Boolean(one()?.querySelector('.cs-bm-under > .cs-bm-steps li')))
      for (let turn = 0; turn < 4; turn++) await clock.fire()
      check('a finished run whose chat Hermes no longer has asks for it once and shows what happened instead', () => {
        assert.equal(asked.length - deleted, 1)
        assert.ok(!chat())
        assert.deepEqual([...one().querySelectorAll('.cs-bm-steps li')].map(row => [...row.children].map(part => part.textContent)), [['0:04', 'Wrote a file']])
      })
    }
  },
  {
    name: 'page-benchmark-results', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'],
    body: async helpers => {
      const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const pairs = [
        { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
        { provider: 'openai-codex', model: 'gpt-6.1-sol' },
        { provider: 'claude-sub', model: 'claude-sonnet-5-5' },
        { provider: 'anthropic', model: 'claude-sonnet-5-5' },
        { provider: 'openai-codex', model: 'gpt-6-luna' }
      ]
      const result = more => ({
        state: 'finished', seconds: 1320, error: null, calls: 212, cost: { usd: 12.8, status: 'estimated' },
        tokens: { input: 1204, output: 171020, reasoning: null, cache_read: 31_400_000, cache_write: 702_000 },
        tools: { chromatic_rom_build: 1, terminal: 40 }, tool_errors: 4, builds: 1, tool_calls: 41, ...more
      })
      const ended = {
        id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, effort: 'high',
        runs: [
          { state: 'finished', result: result({ kind: 'gbdk' }), game: { title: 'Bolt Bounce', made: true, playable: true } },
          // Cheaper and slower, with no price reported for its mistakes' sake: zero mistakes is a number and counts.
          { state: 'finished', result: result({ seconds: 2040, kind: 'gbstudio', cost: { usd: 9.42, status: 'estimated' }, tool_errors: 0, builds: 4, tools: { chromatic_rom_build: 4, write_file: 9, web_search: 2 }, tool_calls: 15 }), game: { title: 'Bolt Bounce', made: true, playable: true } },
          // Failed sooner and cheaper than both: it is nobody's best.
          { state: 'failed', result: result({ state: 'failed', seconds: 60, cost: { usd: null, status: 'unknown' }, error: 'The provider refused the request.', tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: null, made: false, playable: false } },
          // Finished for nothing, without making a game: it wins nothing either.
          { state: 'finished', result: result({ seconds: 300, cost: { usd: 0, status: 'estimated' }, tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: null, made: false, playable: false } },
          { state: 'incomplete', result: result({ state: 'incomplete', seconds: 600, cost: { usd: 3, status: 'estimated' }, error: 'The chat ended before its game was presented.', tools: {}, tool_errors: 0, builds: 0, tool_calls: 0 }), game: { title: 'Bolt Bounce', made: true, playable: true } }
        ].map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], started: 1796378400, ...run }))
      }
      const backend = { batches: [ended] }
      const covers = []

      globalThis.IntersectionObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [pairs[0].model, pairs[2].model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: 'Make Bolt Bounce.', models: [pairs[0]], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: backend.batches })
      scenario.byMethod[rpc('benchmark_run')] = params => ({ ok: true, batch: backend.batches.find(item => item.id === params.batch) })
      scenario.byMethod[rpc('benchmark_cover')] = params => {
        covers.push(params.run)
        return { ok: true, cover: params.run === '01-x' ? 'data:image/png;base64,AAAA' : null }
      }
      const view = () => document.querySelector('.cs-bm-batch')
      const one = () => document.querySelector('.cs-bm-one')
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }
      const openRun = async name => {
        const cart = view().querySelector(`.cs-cart[aria-label="${name}"]`)
        assert.ok(cart, 'cartridge not found: ' + name)
        await act(async () => { cart.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      }
      const rows = () => [...view().querySelectorAll('.cs-bm-board .cs-bm-row:not(.head)')]
      const order = () => rows().map(row => row.querySelector('.cs-cart').getAttribute('aria-label'))
      const sorter = label => [...view().querySelectorAll('.cs-bm-row.head button')].find(node => node.textContent === label)
      const sorted = () => [...view().querySelectorAll('[role="columnheader"]')].map(node => node.getAttribute('aria-sort'))
      const cells = label => {
        const column = [...view().querySelectorAll('.cs-bm-row.head > *')].slice(3).findIndex(node => node.textContent === label)

        return rows().map(row => row.querySelectorAll('.cs-bm-measure')[column]).map(node => [node.querySelector('b').textContent, node.classList.contains('best')])
      }
      const facts = () => Object.fromEntries([...one().querySelectorAll('.cs-bm-hero .cs-bm-stats > div')].map(node => [node.querySelector('small').textContent, node.querySelector('b').textContent]))
      const kinds = () => [...view().querySelectorAll('.cs-bm-kinds tbody tr')].map(row => [...row.children].map(cell => cell.textContent))
      const press = async node => {
        assert.ok(node, 'nothing to press')
        await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-shelf button')))
      check('an ended batch is listed by its prompt with how many finished, and is not opened by itself', () => {
        assert.match(document.querySelector('.cs-bm-shelf').textContent, /Bolt Bounce.*3 of 5 finished/)
        assert.ok(!view(), 'no batch open')
      })

      await click('Bolt Bounce', document.querySelector('.cs-bm-shelf'))
      await until('the batch is open', () => Boolean(view()?.querySelector('.cs-bm-wins')))
      check('the prompt is under the title with the batch\'s totals over its runs', () => {
        assert.equal(view().querySelector('.cs-bm-asked p').textContent, 'Make Bolt Bounce.')
        assert.deepEqual(
          [...view().querySelectorAll('.cs-bm-asked dl > div')].map(node => [node.querySelector('dt').textContent, node.querySelector('dd').textContent]),
          [['Finished', '3 of 5'], ['Effort', 'High'], ['Time', '1 h 12 min'], ['Cost', '—']]
        )
      })
      check('the verdicts name only runs that finished with a game', () => {
        assert.deepEqual(
          [...view().querySelectorAll('.cs-bm-wins > div')].map(node => [...node.querySelectorAll(':scope > small, :scope > b, :scope > span')].map(part => part.textContent)),
          [['Fastest', 'Claude Opus 5.5', '22 min'], ['Cheapest to finish', 'GPT-6.1 Sol', '$9.42'], ['Fewest mistakes', 'GPT-6.1 Sol', '0']]
        )
      })
      check('the board ranks the runs that finished with a game by time, then the rest, a number not given last', () => {
        assert.deepEqual(order(), ['Claude Opus 5.5', 'GPT-6.1 Sol', 'GPT-6 Luna', 'claude-sonnet-5-5 · Claude Subscription', 'claude-sonnet-5-5 · anthropic'])
        assert.deepEqual(rows().map(row => row.querySelector('.cs-bm-rank').textContent), ['1', '2', '', '', ''])
        assert.ok(sorter('Time').classList.contains('on'), 'sorted by time')
      })
      check('the board is a table: a header per column, the sorted one said, and each row headed by its model', () => {
        assert.equal(view().querySelector('.cs-bm-board').getAttribute('role'), 'table')
        assert.deepEqual([...view().querySelectorAll('[role="columnheader"]')].map(node => node.textContent), ['', '', 'Model', 'Time', 'Cost', 'Tool calls', 'Mistakes', 'Builds', 'Your rating', ''])
        assert.deepEqual([...view().querySelectorAll('[role="columnheader"]')].slice(-2).map(node => node.getAttribute('aria-label')), ['Your rating', 'Play'])
        assert.deepEqual(sorted(), [null, null, null, 'ascending', 'none', 'none', 'none', 'none', null, null])
        assert.ok(rows().every(row => row.getAttribute('role') === 'row' && row.querySelectorAll(':scope > [role="cell"], :scope > [role="rowheader"]').length === row.children.length), 'every cell has its role')
        assert.deepEqual(rows().map(row => row.querySelector('[role="rowheader"] .cs-bm-model').textContent), order())
      })
      check('each column marks the best finished run, and a number Hermes did not give is a dash', () => {
        assert.deepEqual(cells('Time'), [['22 min', true], ['34 min', false], ['10 min', false], ['1 min', false], ['5 min', false]])
        assert.deepEqual(cells('Cost'), [['$12.80', false], ['$9.42', true], ['$3.00', false], ['—', false], ['$0.00', false]])
        assert.deepEqual(cells('Builds'), [['1', true], ['4', false], ['0', false], ['0', false], ['0', false]])
      })
      check('a run that made no game says what Hermes said in place of its stars and Play, one that made a game keeps them', () => {
        const failed = rows()[3]
        assert.equal(failed.querySelector('.cs-bm-error').textContent, 'The provider refused the request.')
        assert.equal(failed.querySelector('.cs-bm-error').getAttribute('aria-colspan'), '2')
        assert.ok(!failed.querySelector('.cs-bm-stars'), 'no stars')
        assert.deepEqual(rows().map(row => Boolean(row.querySelector('.cs-bm-stars'))), [true, true, true, false, true])
        assert.ok(!rows()[2].querySelector('.cs-bm-error') && [...rows()[2].querySelectorAll('button')].some(node => node.textContent === 'Play'), 'the run with a game keeps Play')
      })
      await press(sorter('Cost'))
      check('a column clicked sorts the board by it, the lowest first', () => {
        assert.deepEqual(order(), ['GPT-6.1 Sol', 'Claude Opus 5.5', 'GPT-6 Luna', 'claude-sonnet-5-5 · anthropic', 'claude-sonnet-5-5 · Claude Subscription'])
        assert.ok(sorter('Cost').classList.contains('on') && !sorter('Time').classList.contains('on'), 'sorted by cost')
      })
      await press(sorter('Cost'))
      const highest = ['Claude Opus 5.5', 'GPT-6.1 Sol', 'GPT-6 Luna', 'claude-sonnet-5-5 · anthropic', 'claude-sonnet-5-5 · Claude Subscription']
      check('clicked again it turns round, and a number not given stays last', () => {
        assert.deepEqual(order(), highest)
        assert.deepEqual(rows().map(row => row.querySelector('.cs-bm-rank').textContent), ['1', '2', '', '', ''])
        assert.ok(sorter('Cost').classList.contains('on') && !sorter('Time').classList.contains('on'), 'still sorted by cost')
        assert.deepEqual(sorted().slice(3, 5), ['none', 'descending'])
      })
      check('the tool calls are a row per kind of work, a column per model, a tool no kind names under Other', () => {
        assert.deepEqual(kinds(), [['Files and terminal', '40', '9', '', '', ''], ['Builds and playtests', '1', '4', '', '', ''], ['Other', '', '2', '', '', '']])
      })
      await click('Files and terminal', view().querySelector('.cs-bm-kinds'))
      check('a kind opens to its tools, the most used first', () => {
        assert.deepEqual(kinds().slice(0, 3), [['Files and terminal', '40', '9', '', '', ''], ['terminal', '40', '', '', '', ''], ['write_file', '', '9', '', '', '']])
        assert.equal(view().querySelector('.cs-bm-kind button').getAttribute('aria-expanded'), 'true')
      })
      check('two runs of one model are told apart by their provider, in the headings and on the cartridges', () => {
        const heads = [...view().querySelectorAll('.cs-bm-kinds thead th')].slice(1).map(node => node.textContent)
        assert.deepEqual(heads, ['Claude Opus 5.5', 'GPT-6.1 Sol', 'claude-sonnet-5-5 · Claude Subscription', 'claude-sonnet-5-5 · anthropic', 'GPT-6 Luna'])
        assert.deepEqual([...order()].sort(), [...heads].sort())
        assert.ok(rows().every(row => row.querySelectorAll('.cs-bm-measure').length === 5), 'a cell per number in every row')
      })
      await until('the covers were asked for and one is shown', () => covers.length === 3 && Boolean(view().querySelector('.cs-cart img')))
      check('a cover is asked only for a run that made a game, and shown on its cartridge', () => {
        assert.deepEqual([...covers].sort(), ['01-x', '02-x', '05-x'])
        assert.equal(rows()[0].querySelector('.cs-cart img').getAttribute('src'), 'data:image/png;base64,AAAA')
        assert.match(rows()[3].querySelector('.cs-cart').textContent, /No game/)
      })

      await press(rows()[1].querySelector('.cs-bm-measure'))
      await until('the run is open from its row', () => Boolean(one()))
      check('the whole row opens its run', () => {
        assert.match(one().querySelector('.cs-bm-model').textContent, /GPT-6.1 Sol/)
      })
      await click('‹ Bolt Bounce', one())
      await until('back at the batch', () => Boolean(view()))
      check('back from a run the batch is sorted and opened as it was left', () => {
        assert.deepEqual(order(), highest)
        assert.deepEqual(sorted().slice(3, 5), ['none', 'descending'])
        assert.equal(view().querySelector('.cs-bm-kind button').getAttribute('aria-expanded'), 'true')
      })

      await openRun('claude-sonnet-5-5 · Claude Subscription')
      await until('the run is open', () => Boolean(one()))
      check('a failed run says what Hermes said', () => {
        assert.equal(one().querySelector('[role="alert"]').textContent, 'The provider refused the request.')
        assert.match(one().querySelector('.cs-bm-hero .cs-bm-state').textContent, /Failed/)
        assert.equal(facts()['Made with'], undefined)
      })
      await click('‹ Bolt Bounce', one())
      await until('back at the batch', () => Boolean(view()))
      await openRun('Claude Opus 5.5')
      await until('the first run is open', () => Boolean(one()))
      check('one run shows its numbers, its tokens and its tools', () => {
        assert.deepEqual(facts(), { Time: '22 min', 'Cost, estimated': '$12.80', 'Model calls': '212', 'Tool calls': '41', Mistakes: '4', Builds: '1', 'Made with': 'GBDK' })
        const tables = [...one().querySelectorAll('.cs-bm-side .cs-bm-list')].map(table => [table.querySelector('caption').textContent, [...table.querySelectorAll('tr')].map(row => [...row.children].map(cell => cell.textContent))])
        assert.deepEqual(tables[0], ['Tokens', [['Input', '1,204'], ['Output', '171k'], ['Reasoning', '—'], ['Cache read', '31.4M'], ['Cache write', '702k']]])
        assert.deepEqual(tables[1], ['Tools', [['terminal', '40'], ['rom_build', '1']]])
      })

    }
  },
  {
    name: 'page-benchmark-play', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'],
    body: async helpers => {
      // Play on the Benchmark page: its frame is the URL `benchmark_play` answers, never the library's player.
      const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const pairs = [
        { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' },
        { provider: 'openai-codex', model: 'gpt-6.1-sol' }
      ]
      const result = { state: 'finished', seconds: 60, error: null, calls: 2, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 1 }
      const ended = {
        id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' },
        runs: [
          { game: { title: 'Bolt', made: true, playable: true } },
          // Its chat is still held: the game was made and cannot be played yet.
          { game: { title: 'Bolt Two', made: true, playable: false } }
        ].map((run, index) => ({ place: index + 1, folder: `0${index + 1}-x`, ...pairs[index], state: 'finished', started: 1796378400, result, ...run }))
      }
      const asked = []
      let answer = () => ({ ok: true, url: `http://127.0.0.1:4567/guest${asked.length}/rom-abc/index.html`, romSha256: 'abc', title: 'Bolt' })

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: pairs[0].model, provider: pairs[0].provider, providers: [] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [pairs[0]], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [ended] })
      scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch: ended })
      scenario.byMethod[rpc('benchmark_cover')] = () => ({ ok: true, cover: null })
      scenario.byMethod[rpc('benchmark_play')] = params => {
        asked.push(params)
        return answer()
      }
      scenario.byMethod[rpc('player')] = () => assert.fail('the library was asked for a benchmark game')
      const view = () => document.querySelector('.cs-bm-batch')
      const play = () => document.querySelector('.cs-bm-play')
      const frame = () => play()?.querySelector('.cs-rp-stage iframe')
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }
      const plays = scope => [...scope.querySelectorAll('button')].filter(node => node.textContent === 'Play')

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-shelf button')))
      await click('Bolt Bounce', document.querySelector('.cs-bm-shelf'))
      await until('the batch is open', () => Boolean(view()))
      check('Play is offered only under a run whose game can be played', () => {
        assert.deepEqual([...view().querySelectorAll('.cs-bm-board .cs-bm-row:not(.head)')].map(row => plays(row).length), [1, 0])
      })

      const clock = holdTimers()
      await click('Play', view())
      await until('the game is in its frame', () => Boolean(frame()))
      check('the frame is the URL the benchmark answered, under the game\'s title', () => {
        assert.deepEqual(asked, [{ store: 'store-1', batch: ended.id, run: '01-x' }])
        assert.equal(frame().getAttribute('src'), 'http://127.0.0.1:4567/guest1/rom-abc/index.html')
        assert.equal(frame().getAttribute('data-sandbox'), 'allow-scripts allow-downloads')
        assert.equal(play().querySelector('h2').textContent, 'Bolt')
        assert.ok(!view(), 'the batch gives its place to the player')
      })

      await clock.fire()
      await until('the wait for the game ran out', () => !frame())
      check('a frame that never reports its game says so, with Play to ask again', () => {
        assert.equal(play().querySelector('[role="alert"] .cs-eyebrow').textContent, 'The game did not start')
        assert.equal(plays(play()).length, 1)
      })
      await click('Play', play())
      await until('asked again, a new frame', () => Boolean(frame()))
      check('Play asks for the game again', () => {
        assert.equal(asked.length, 2)
        assert.equal(frame().getAttribute('src'), 'http://127.0.0.1:4567/guest2/rom-abc/index.html')
      })
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window) // the bridge reads the app's colours for the frame
      await act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { data: { cs: 'state', paused: false, muted: false }, source: frame().contentWindow }))
      })
      await clock.fire()
      await settle()
      check('a frame that reported its game stays', () => { assert.ok(frame()) })
      const running = frame()
      await act(async () => { await scenario.queryClient.invalidateQueries() })
      await settle()
      check('reading the page\'s queries again asks for no new URL: the game is not restarted', () => {
        assert.equal(asked.length, 2)
        assert.ok(frame() === running)
      })
      // The player's own Restart loads the URL again in the same frame: here one the gateway no longer serves, so the
      // page that loads is not the player and says nothing.
      const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { data, source: frame().contentWindow }))
      const boots = () => { post({ cs: 'listening' }); post({ cs: 'state', paused: false, muted: false }) }
      // A page replaced before it finished loading spoke and never loaded: it speaks for no later page.
      await act(async () => { boots(); boots(); frame().dispatchEvent(new dom.window.Event('load')) })
      await clock.fire()
      check('a load of the player\'s own page keeps the frame', () => { assert.ok(frame() === running) })
      // The load event and the page's word that it is the player come in either order.
      await act(async () => { frame().dispatchEvent(new dom.window.Event('load')) })
      await act(async () => { boots() })
      await clock.fire()
      check('a page heard from after its load event keeps the frame too', () => { assert.ok(frame() === running) })
      await act(async () => { frame().dispatchEvent(new dom.window.Event('load')) })
      check('a page that has not spoken yet is given time', () => { assert.ok(frame() === running) })
      await clock.fire()
      await until('the dead page gave way', () => !frame())
      check('a load that is not the player says the game did not start, with Play', () => {
        assert.equal(play().querySelector('[role="alert"] .cs-eyebrow').textContent, 'The game did not start')
      })

      await click('‹ Bolt Bounce', play())
      await until('back at the batch', () => Boolean(view()) && !play())

      answer = () => ({ ok: false, code: 'NO_GAME', error: 'This run has no game to play.' })
      await click('Play', view())
      await until('the refusal is shown', () => /no game/.test(play()?.querySelector('.cs-rp-msg')?.textContent ?? ''))
      check('a run whose game is gone says why, with no frame and nothing that opens a chat', () => {
        assert.match(play().querySelector('.cs-rp-msg').textContent, /This run has no game to play\./)
        assert.ok(!frame())
        assert.ok(![...play().querySelectorAll('button')].some(node => /chat/i.test(node.textContent)))
      })
      await click('‹ Bolt Bounce', play())
      await until('back at the batch again', () => Boolean(view()))

      // From one run's own view, Play leads back to that run.
      await act(async () => { view().querySelector('.cs-cart[aria-label="Claude Opus 5.5"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the run is open', () => Boolean(document.querySelector('.cs-bm-one')))
      answer = () => ({ ok: true, url: 'http://127.0.0.1:4567/guest9/rom-abc/index.html', romSha256: 'abc', title: 'Bolt' })
      await click('Play', document.querySelector('.cs-bm-one'))
      await until('the game is in its frame, from the run', () => Boolean(frame()))
      await click('‹ Claude Opus 5.5', play())
      await until('back at the run', () => Boolean(document.querySelector('.cs-bm-one')) && !play())
      check('going back from a game opened in a run leads to that run', () => { assert.ok(!view()) })
    }
  }
])
