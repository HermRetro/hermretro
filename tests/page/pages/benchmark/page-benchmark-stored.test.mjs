import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-benchmark-stored', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkTranscript'],
    body: async helpers => {
      const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const result = { state: 'finished', seconds: 60, error: null, calls: 3, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 0, tool_calls: 2 }
      const ended = (place, chat) => ({ place, folder: `0${place}-x`, ...opus, state: 'finished', started: 1796528627, result, game: { title: null, made: false, playable: false }, chat, watch: chat })
      const batch = {
        id: '2026-12-05_19-23-47', state: 'finished', stop: false, started: 1796528627, prompt: { name: 'Rooftop', text: 'Make a cat platformer.' },
        runs: [ended(1, 'chat-1'), ended(2, 'chat-2'), ended(3, 'chat-3'), ended(4, 'chat-1')]
      }
      const at = 1796528700
      const body = '  tick();\n'.repeat(200)
      const whole = 'line\n'.repeat(100_000)
      const call = (id, name, args) => ({ id, type: 'function', function: { name, arguments: JSON.stringify(args) } })
      const messages = [
        { role: 'assistant', content: '', reasoning: 'Plan the loop.', timestamp: at + 1, tool_calls: [call('w1', 'write_file', { path: 'src/main.c', content: body })] },
        { role: 'tool', tool_call_id: 'w1', content: '{"ok":true}', timestamp: at + 2 },
        { role: 'assistant', content: '', timestamp: at + 3.5, tool_calls: [call('w1', 'read_file', { path: 'src/main.c' })] },
        { role: 'tool', tool_call_id: 'w1', content: whole.slice(0, 2000), timestamp: at + 4 },
        { role: 'assistant', content: 'The cat jumps.', timestamp: at + 6 }
      ]
      const rows = [
        { role: 'user', text: 'Make a cat platformer.', timestamp: at },
        { role: 'assistant', text: 'Rows only.', timestamp: at + 1, tool_calls: [{ id: 'w1', function: { name: 'write_file', arguments: '{"path":"src/main.c"}' } }] },
        { role: 'tool', tool_call_id: 'w1', tool_name: 'write_file', text: '{"ok":true}', timestamp: at + 2 }
      ]
      const pages = [
        { partial: true, messages: messages.slice(0, 3), cut: { '0:w1': { sent: 900_000 } }, seconds: { '0:w1': 0.2 }, next: 3 },
        { partial: true, messages: messages.slice(3), cut: { '1:w1': { returned: whole.length } }, seconds: { '1:w1': 0.1 }, next: null }
      ]
      const members = (content, more) => [{ arguments: { path: 'a.c', content }, name: 'write_file' }, { name: 'terminal', arguments: { command: 'make', ...more } }, { name: 'read_file', arguments: { path: 'a.c' } }]
      const batched = {
        partial: false, cut: { '0:b1': { sent: whole.length, members: [0, 1] } }, seconds: {}, next: null,
        messages: [{ role: 'assistant', content: '', timestamp: at + 1, tool_calls: [{ id: 'b1', type: 'function', function: { name: 'tool_call', arguments: { calls: members(`${whole.slice(0, 2000)}…`) } } }] }]
      }
      const asked = []

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
      scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
      scenario.byMethod[rpc('benchmark_transcript')] = params => {
        asked.push(params)
        if (params.call === '0:b1') return { ok: true, call: { name: 'tool_call', sent: JSON.stringify({ calls: members(whole, { timeout: 60 }) }), returned: null } }
        if (params.call) return { ok: true, call: { name: 'read_file', sent: '{"path":"src/main.c"}', returned: whole } }
        if (params.run === '04-x') return { ok: true, transcript: batched }
        return params.run === '02-x' ? { ok: false, code: 'STATE_UNAVAILABLE', error: 'no' } : { ok: true, transcript: pages[params.from === 3 ? 1 : 0] }
      }
      scenario.byMethod['session.transcript'] = params => params.session_id === 'chat-3' ? Promise.reject(new Error('not_found')) : ({ session_id: params.session_id, rows: params.cursor ? [] : rows, next_cursor: params.cursor ?? 'after-1', reset: !params.cursor })
      const view = () => document.querySelector('.cs-bm-batch')
      const chat = () => document.querySelector('.cs-bm-one .cs-bm-chat')
      const head = () => chat().querySelector('.cs-bm-chat-head')
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }
      const exchanges = () => [...chat().querySelectorAll('.cs-bm-io')]
      const pair = (exchange, label) => [...exchange.querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === label)
      const code = (exchange, label) => pair(exchange, label)?.querySelector('pre').textContent ?? null
      const technical = async () => {
        await act(async () => { head().querySelector('[role="radio"]:nth-child(2)').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        await settle()
      }
      const openRun = async place => {
        await act(async () => { view().querySelectorAll('.cs-cart')[place - 1].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-turn')))
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-shelf button')))
      await click('Rooftop', document.querySelector('.cs-bm-shelf'))
      await until('the batch is open', () => Boolean(view()?.querySelector('.cs-cart')))
      await openRun(1)

      check('Simple still reads the chat\'s rows', () => {
        assert.match(chat().textContent, /Rows only\./)
        assert.doesNotMatch(chat().textContent, /Model call|Partial/)
      })
      await technical()
      await until('Technical draws the stored turn', () => exchanges().length === 2)

      check('a partial stored turn says so in the chat\'s header', () => {
        assert.equal(head().querySelector('.cs-bm-partial')?.textContent, 'Partial')
      })
      check('each model call is a line, with how long the model took where the messages give it', () => {
        assert.deepEqual([...chat().querySelectorAll('.cs-bm-call')].map(line => line.textContent), ['Model call 1', 'Model call 2thought 1.5 s', 'Model call 3thought 2.0 s'])
        assert.match(chat().textContent, /Plan the loop\./)
        assert.match(chat().textContent, /The cat jumps\./)
        assert.doesNotMatch(chat().textContent, /Rows only\./)
      })
      check('each step shows its call\'s own seconds, what it sent and what came back', () => {
        const [writing, reading] = exchanges()
        assert.match(writing.querySelector('.cs-bm-io-meta').textContent, /took 0\.2 s/)
        assert.equal(code(writing, 'Returned'), '{\n  "ok": true\n}')
        assert.match(code(reading, 'Sent'), /"path": "src\/main\.c"/)
        assert.match(reading.querySelector('.cs-bm-io-meta').textContent, /took 0\.1 s.*returned 500k characters/)
      })
      check('nothing past a part\'s first lines is drawn before Show all', () => {
        for (const pre of chat().querySelectorAll('.cs-bm-code')) assert.ok(pre.textContent.length <= 601, pre.textContent.length)
        assert.equal(asked.filter(params => params.call).length, 0)
      })

      const reading = exchanges()[1]
      await act(async () => { pair(reading, 'Returned').querySelector('.cs-bm-all').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the whole result is drawn', () => code(exchanges()[1], 'Returned')?.length === whole.length)

      check('the stored turn is read in answers of a bounded size, and Show all asks for the one use of a call id it shows', () => {
        assert.deepEqual(asked.filter(params => params.run === '01-x' && !params.call).map(params => params.from), [0, 3])
        assert.deepEqual(asked.filter(params => params.call), [{ store: 'store-1', batch: batch.id, run: '01-x', call: '1:w1' }])
        assert.ok(!pair(exchanges()[1], 'Returned').querySelector('.cs-bm-all'), 'Show all is gone')
      })

      await click(`‹ Rooftop · `, document.querySelector('.cs-bm-one'))
      await until('the batch is open again', () => Boolean(view()?.querySelector('.cs-cart')))
      await openRun(2)
      await technical()
      await until('Technical draws the chat\'s rows', () => exchanges().length === 1)

      check('a run whose stored turn cannot be read keeps the chat\'s rows in Technical', () => {
        assert.match(chat().textContent, /Rows only\./)
        assert.doesNotMatch(chat().textContent, /Model call|Partial/)
        assert.equal(code(exchanges()[0], 'Sent'), '{\n  "path": "src/main.c"\n}')
      })

      await click(`‹ Rooftop · `, document.querySelector('.cs-bm-one'))
      await until('the batch is open again', () => Boolean(view()?.querySelector('.cs-cart')))
      await act(async () => { view().querySelectorAll('.cs-cart')[2].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the deleted chat\'s run shows its stored turn', () => Boolean(chat()))

      check('a run whose chat was deleted keeps its stored turn: Simple has the prompt alone, Technical the turn', () => {
        assert.ok(!document.querySelector('.cs-bm-one .cs-bm-steps'), 'not what happened')
        assert.match(chat().textContent, /Make a cat platformer\./)
        assert.doesNotMatch(chat().textContent, /Rows only\.|Model call/)
      })
      await technical()
      await until('Technical draws the stored turn', () => exchanges().length === 2)
      check('its Technical is the stored turn', () => assert.match(chat().textContent, /Model call 3.*The cat jumps\./s))

      await click(`‹ Rooftop · `, document.querySelector('.cs-bm-one'))
      await until('the batch is open again', () => Boolean(view()?.querySelector('.cs-cart')))
      await openRun(4)
      await technical()
      await until('Technical draws the wrapped call\'s members', () => exchanges().length === 3)
      const all = place => pair(exchanges()[place], 'Sent').querySelector('.cs-bm-all')
      check('a wrapped call cut in the answer keeps each member as its own step', () => {
        assert.deepEqual(exchanges().map(exchange => exchange.querySelector('code').textContent), ['write_file', 'terminal', 'read_file'])
        assert.equal(code(exchanges()[1], 'Sent'), '$ make')
      })
      check('a member the answer cut offers Show all however little of it is drawn, and one it did not cut offers none', () => {
        assert.deepEqual([0, 1, 2].map(place => Boolean(all(place))), [true, true, false])
      })
      await act(async () => { all(1).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the short member\'s whole arguments are drawn', () => /"timeout": 60/.test(code(exchanges()[1], 'Sent')))
      check('Show all on a member that looked whole draws what the answer left out', () => {
        assert.equal(code(exchanges()[1], 'Sent'), '{\n  "command": "make",\n  "timeout": 60\n}')
        assert.ok(!all(1), 'its Show all is gone')
      })
      await act(async () => { all(0).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the member\'s whole arguments are drawn', () => code(exchanges()[0], 'Sent')?.length > whole.length)
      check('Show all on a member reads its wrapped call whole and draws that member\'s own arguments', () => {
        assert.deepEqual(asked.filter(params => params.run === '04-x' && params.call).map(params => params.call), ['0:b1', '0:b1'])
        assert.match(code(exchanges()[0], 'Sent'), /"path": "a\.c"/)
        assert.equal(code(exchanges()[2], 'Sent'), '{\n  "path": "a.c"\n}')
      })
    }
  },
  {
    name: 'page-benchmark-stored-switch', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkTranscript'],
    body: async helpers => {
      const { act, answered, buildScenario, check, complete, dom, emit, holdTimers, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const at = 1796528700
      const long = JSON.stringify({ lines: Array.from({ length: 40 }, (_, index) => `line ${index}`) })
      const running = { place: 1, folder: '01-x', ...opus, state: 'running', started: at, result: null, game: { title: null, made: false, playable: false }, chat: null, watch: 'chat-1', live: { tokens: {}, calls: 1, cost: null, tools: {}, tool_errors: 0, builds: 0, tool_calls: 1 } }
      let batch = { id: '2026-12-05_19-23-47', state: 'running', stop: false, started: at, prompt: { name: 'Rooftop', text: 'Make a cat platformer.' }, runs: [running] }
      const call = { id: 'w1', function: { name: 'read_file', arguments: '{"path":"a.c"}' } }
      const rows = [
        { role: 'user', text: 'Make a cat platformer.', timestamp: at },
        { role: 'assistant', text: '', timestamp: at + 1, tool_calls: [call] },
        { role: 'tool', tool_call_id: 'w1', tool_name: 'read_file', text: long, timestamp: at + 2 }
      ]
      const messages = [
        { role: 'assistant', content: '', timestamp: at + 1, tool_calls: [call] },
        { role: 'tool', tool_call_id: 'w1', content: long, timestamp: at + 2 }
      ]

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
      scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
      scenario.byMethod[rpc('benchmark_transcript')] = () => ({ ok: true, transcript: { partial: false, messages, cut: { '0:w1': { returned: 90_000 } }, seconds: {}, next: null } })
      scenario.byMethod['session.transcript'] = params => ({ session_id: params.session_id, rows: params.cursor ? [] : rows, next_cursor: params.cursor ?? 'after-1', reset: !params.cursor })
      const view = () => document.querySelector('.cs-bm-batch')
      const chat = () => document.querySelector('.cs-bm-one .cs-bm-chat')
      const returned = () => [...chat().querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === 'Returned')
      const press = async node => { await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      holdTimers()
      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the running batch opens by itself', () => Boolean(view()?.querySelector('.cs-cart')))
      await press(view().querySelector('.cs-cart'))
      await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-turn')))
      await press(chat().querySelector('.cs-bm-chat-head [role="radio"]:nth-child(2)'))
      await until('Technical shows the step', () => Boolean(chat().querySelector('.cs-bm-io')))
      await press(returned().querySelector('.cs-bm-all'))
      check('the running run\'s result is shown whole', () => assert.ok(!returned().querySelector('.cs-bm-all'), 'Show all is gone'))

      batch = { ...batch, state: 'finished', runs: [{ ...running, state: 'finished', live: null, chat: 'chat-1', result: { state: 'finished', seconds: 60, calls: 1, cost: null, tokens: {}, tools: {}, tool_errors: 0, builds: 0, tool_calls: 1 } }] }
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: batch.id, place: 1, state: 'finished' } }) })
      await until('Technical reads the stored turn', () => /Model call 1/.test(chat()?.textContent ?? ''))

      check('the stored turn\'s cut result offers Show all again', () => {
        assert.ok(Boolean(returned().querySelector('.cs-bm-all')), 'Show all is offered')
        assert.match(chat().querySelector('.cs-bm-io-meta').textContent, /returned 90k characters/)
      })
    }
  },
  {
    name: 'page-benchmark-technical', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun'],
    body: async helpers => {
      const { act, answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const result = { state: 'finished', seconds: 60, error: null, calls: 5, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 5 }
      const batch = {
        id: '2026-12-05_19-23-47', state: 'finished', stop: false, started: 1796528627, prompt: { name: 'Rooftop', text: 'Make a cat platformer.' },
        runs: [{ place: 1, folder: '01-x', ...opus, state: 'finished', started: 1796528627, result, game: { title: null, made: false, playable: false }, chat: 'chat-1', watch: 'chat-1' }]
      }
      const at = 1796528700
      const wrapped = (id, calls) => ({ id, function: { name: 'tool_call', arguments: JSON.stringify({ calls }) } })
      const read = { name: 'read_file', arguments: { path: 'src/main.c' } }
      const build = { name: 'chromatic_rom_build', arguments: {} }
      const rows = [
        { role: 'user', text: 'Make a cat platformer.', timestamp: at },
        { role: 'assistant', text: '', timestamp: at + 1, tool_calls: [{ id: 'r1', function: { name: 'write_file', arguments: '{"path":"a.c"}' } }] },
        { role: 'tool', tool_call_id: 'r1', tool_name: 'write_file', text: '{"wrote":"a.c"}', timestamp: at + 2 },
        { role: 'assistant', text: '', timestamp: at + 3, tool_calls: [{ id: 'r1', function: { name: 'write_file', arguments: '{"path":"b.c"}' } }] },
        { role: 'tool', tool_call_id: 'r1', tool_name: 'write_file', text: '{"wrote":"b.c"}', timestamp: at + 4 },
        { role: 'assistant', text: '', timestamp: at + 5, tool_calls: [wrapped('w1', [read, build])] },
        { role: 'tool', tool_call_id: 'w1', tool_name: 'tool_call', args: { calls: [build] }, text: '{"buildRef":"built"}', timestamp: at + 6 },
        { role: 'tool', tool_call_id: 'w1', tool_name: 'tool_call', args: { calls: [read] }, text: '{"ok":true}', timestamp: at + 7 },
        { role: 'tool', tool_call_id: 'w1', tool_name: 'tool_call', text: '{"hidden":true}', display_kind: 'hidden', timestamp: at + 7.5 },
        { role: 'assistant', text: '', timestamp: at + 8, tool_calls: [{ id: 't1', function: { name: 'terminal', arguments: '{"command":"make","timeout":60}' } }] },
        { role: 'tool', tool_call_id: 't1', tool_name: 'terminal', text: 'built', timestamp: at + 9 }
      ]

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
      scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
      scenario.byMethod['session.transcript'] = params => ({ session_id: params.session_id, rows: params.cursor ? [] : rows, next_cursor: params.cursor ?? 'after-1', reset: !params.cursor })
      const view = () => document.querySelector('.cs-bm-batch')
      const chat = () => document.querySelector('.cs-bm-one .cs-bm-chat')
      const radios = () => [...chat().querySelectorAll('.cs-bm-chat-head [role="radio"]')]
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }
      const code = (exchange, label) => [...exchange.querySelectorAll('.cs-bm-io-pair')].find(node => node.firstChild.textContent === label)?.querySelector('pre').textContent ?? null

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-shelf button')))
      await click('Rooftop', document.querySelector('.cs-bm-shelf'))
      await until('the batch is open', () => Boolean(view()?.querySelector('.cs-cart')))
      await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the chat has read its rows', () => Boolean(chat()?.querySelector('.cs-b-wk')))

      check('the readings are one Tab stop, Simple first', () => {
        assert.deepEqual(radios().map(node => [node.textContent, node.getAttribute('aria-checked'), node.tabIndex]), [['Simple', 'true', 0], ['Technical', 'false', -1]])
      })
      await act(async () => { radios()[0].dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' })) })
      check('an arrow key picks the next reading', () => {
        assert.deepEqual(radios().map(node => [node.getAttribute('aria-checked'), node.tabIndex]), [['false', -1], ['true', 0]])
        assert.ok(document.activeElement === radios()[1], 'focus follows the pick')
      })

      check('a call id used twice keeps each call with what it sent and its own result', () => {
        const [first, second] = [...chat().querySelectorAll('.cs-bm-io')]
        assert.deepEqual([code(first, 'Sent'), code(first, 'Returned')], ['{\n  "path": "a.c"\n}', '{\n  "wrote": "a.c"\n}'])
        assert.deepEqual([code(second, 'Sent'), code(second, 'Returned')], ['{\n  "path": "b.c"\n}', '{\n  "wrote": "b.c"\n}'])
      })
      check('the members of one wrapped call each keep their own result, never a hidden row', () => {
        const [, , reading, building] = [...chat().querySelectorAll('.cs-bm-io')]
        assert.deepEqual([reading.querySelector('code').textContent, code(reading, 'Sent'), code(reading, 'Returned')], ['read_file', '{\n  "path": "src/main.c"\n}', '{\n  "ok": true\n}'])
        assert.deepEqual([building.querySelector('code').textContent, code(building, 'Sent'), code(building, 'Returned')], ['chromatic_rom_build', 'no arguments', '{\n  "buildRef": "built"\n}'])
        assert.ok(!/hidden/.test(chat().textContent))
      })
      check('a terminal call with more than its command shows every argument it sent', () => {
        const terminal = [...chat().querySelectorAll('.cs-bm-io')].at(-1)
        assert.equal(code(terminal, 'Sent'), '{\n  "command": "make",\n  "timeout": 60\n}')
        assert.equal(code(terminal, 'Returned'), 'built')
      })
    }
  },
  {
    name: 'page-benchmark-gone', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover', 'benchmarkTimeline'],
    body: async helpers => {
      const { act, answered, buildScenario, check, complete, dom, emit, holdTimers, mount, page, scenario, settle, tab } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const run = { place: 1, folder: '01-x', ...opus, state: 'running', started: Date.now() / 1000 - 90, result: null, game: { title: null, made: false, playable: false }, chat: null, watch: 'local-run-1', live: null }
      let batch = { id: '2026-12-05_19-23-47', state: 'running', stop: false, started: 1796528627, prompt: { name: 'Nous test', text: 'Make a cat platformer.' }, runs: [run] }
      const reads = []

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, models: [opus.model] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [opus], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
      scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
      scenario.byMethod[rpc('benchmark_timeline')] = () => ({ ok: true, more: 0, errors: {}, steps: [{ at: 4, tool: 'write_file', calls: 1, errors: 0, seconds: 1 }] })
      scenario.byMethod['session.transcript'] = () => new Promise((_, refuse) => reads.push(() => refuse(new Error('not_found'))))
      const view = () => document.querySelector('.cs-bm-batch')
      const one = () => document.querySelector('.cs-bm-one')
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      holdTimers()
      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the running batch opens by itself', () => Boolean(view()?.querySelector('.cs-cart')))
      await act(async () => { view().querySelector('.cs-cart').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await until('the chat is being read', () => reads.length === 1 && Boolean(one()?.querySelector('.cs-bm-chat')))

      batch = { ...batch, state: 'finished', runs: [{ ...run, state: 'finished', chat: 'local-run-1', result: { state: 'finished', seconds: 600, error: null, calls: 1, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 0, tool_calls: 1 } }] }
      await act(async () => { emit({ type: 'plugin.hermretro.benchmark', payload: { batch: batch.id, place: 1, state: 'finished' } }) })
      await until('the ended run reads its chat once more', () => reads.length === 2)
      await act(async () => { reads[1]() })
      await until('what happened shows in the chat\'s place', () => Boolean(one()?.querySelector('.cs-bm-under > .cs-bm-steps li')))
      await act(async () => { reads[0]() })
      await settle()
      check('the earlier read\'s refusal, arriving last, leaves what happened in place', () => {
        assert.ok(!one().querySelector('.cs-bm-chat'))
        assert.ok(one().querySelector('.cs-bm-under > .cs-bm-steps li'))
        assert.equal(reads.length, 2)
      })
    }
  }
])
