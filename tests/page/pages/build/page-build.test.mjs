import assert from 'node:assert/strict'

import { frogJumpMessages, frogPost, frogSprite, lamplight } from '../../frog-post-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-guided-flag',
    body: async ({ act, answered, buildScenario, check, dom, render, scenario, settle }) => {
      buildScenario({ selected: 'new' })
      const idea = 'A game about restoring lighthouses'
      scenario.storage.buildStartWith = 'plan'
      scenario.storage.buildNewGame = { idea, plan: true }
      scenario.games = answered({ games: [] })
      scenario.models = answered({ provider: 'test', model: 'script', providers: [{ slug: 'test', models: ['script'], authenticated: true }] })
      const starts = []
      const prompts = []
      scenario.byMethod['session.create'] = info => ({ info, session_id: 'rt', stored_session_id: 'st', messages: [] })
      scenario.byMethod['plugin.hermretro.build'] = params => { if (params.action === 'start') starts.push(params); return { ok: true } }
      scenario.byMethod['prompt.submit'] = params => { prompts.push(params.text); return { ok: true } }
      const form = () => dom.window.document.querySelector('.cs-b-new')
      const status = scenario.status.data
      scenario.status = answered({ ...status, flags: ['guided'], private_experiments: false })
      await render()
      await settle()
      check('a public gateway cannot expose Guided through an old flag or draft', () => {
        assert.ok(!form().querySelector('.cs-b-opts'))
        assert.equal(form().querySelector('textarea').value, idea)
        assert.equal(form().querySelector('.cs-b-send').getAttribute('aria-label'), 'Start building')
      })
      scenario.status = answered({ ...status, flags: ['guided'] })
      await render()
      assert.equal(form().querySelector('[data-mode="plan"]').getAttribute('aria-checked'), 'true')
      scenario.status = answered({ ...status, flags: [] })
      await render()
      await act(async () => { form().querySelector('.cs-b-send').click() })
      await settle()
      check('turning Guided off starts a saved Guided draft directly with the original idea', () => {
        assert.deepEqual(starts, [{ action: 'start', stored: 'st', name: null, plan: false }])
        assert.deepEqual(prompts, [idea])
        assert.equal(scenario.storage.buildStartWith, 'plan')
      })
    }
  },
  {
    name: 'page-build',
    body: async ({ buildScenario, act, dom, emit, scenario, page, click, tab, settle, holdTimers, button, typeInto, key, mount, check, answered, installAnswer, complete }) => {
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-two', title: 'Comet Drift' })
      scenario.install = installAnswer({ state: 'idle' })
      // The open-request poll (a 1.2 to 4 s timer) runs when clock.fire() says, not when a real clock gets there.
      const clock = holdTimers()

      // The games are a menu on the title: open it, take a copy, close it again.
      const gamesMenu = async view => {
        await act(async () => { view.node.querySelector('.cs-b-sw').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        const menu = view.node.querySelector('.cs-b-sw-pop').cloneNode(true)
        await key('keydown', 'Escape')
        return menu
      }
      const fire = (node, type, init = {}) => act(async () => { node.dispatchEvent(new dom.window.MouseEvent(type, { bubbles: true, cancelable: true, ...init })) })
      const editAGame = async view => {
        await fire(view.node.querySelector('.cs-b-sw'), 'click')
        const edit = [...view.node.querySelectorAll('.cs-b-sw-pop button')].find(node => /Edit a game/.test(node.textContent))
        await fire(edit, 'click')
      }
      // Edit a game's list: open the menu, go to the library, take a copy, back out with Escape twice.
      const libraryMenu = async view => {
        await editAGame(view)
        const menu = view.node.querySelector('.cs-b-sw-pop').cloneNode(true)
        await key('keydown', 'Escape'); await key('keydown', 'Escape')
        return menu
      }
      const pickFromLibrary = async (view, title) => {
        await editAGame(view)
        await fire([...view.node.querySelectorAll('.cs-b-sw-list button')].find(node => node.textContent.includes(title)), 'click')
        await settle()
      }
      buildScenario()
      scenario.status.data.flags = ['guided']
      const lib14 = [frogPost()]
      scenario.games = answered({ games: lib14, device: { hardwareEnabled: false, skipped: true } })
      const submits = []
      let created = 0
      scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
      scenario.byMethod['session.create'] = params => { created += 1; scenario.lastCreate = params; return { info: params, session_id: `rt-new-${created}`, stored_session_id: `st-new-${created}`, messages: [] } }
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, messages: [
        { role: 'user', content: 'make the frog jump' }, { role: 'assistant', content: [{ type: 'text', text: 'Added a jump.' }],
          tool_calls: [{ id: 't0', function: { name: 'chromatic_rom_build' } }] },
        { role: 'tool', tool_call_id: 't0', content: '{}' }, { role: 'user', text: 'secret', display_kind: 'hidden' }] })
      scenario.byMethod['session.interrupt'] = params => { scenario.interrupted = params; return { ok: true } }
      const buildCalls = []
      let buildAnswer = params => ({ ok: true })
      scenario.byMethod['plugin.hermretro.build'] = params => { buildCalls.push(params); return buildAnswer(params) }
      const build14 = await mount(page)
      await tab('Games')
      await click('Check studio connection')
      await tab('Build')
      let menu14 = await gamesMenu(build14)
      const shelf14 = await libraryMenu(build14)
      check('Build opens on New Game: one centred composer and two explained choices, no name field, genre chips or hardware choice', () => {
        const page = build14.node.querySelector('.cs-b-new')
        assert.match(page.querySelector('h1').textContent, /^What are we making\?$/)
        assert.ok(page.querySelector('.cs-b-comp textarea[aria-label="Your game idea"]'), 'the Build page composer')
        assert.ok(!page.querySelector('input'), 'no name field')
        const opts = [...page.querySelectorAll('[role="radiogroup"] [role="radio"]')]
        assert.deepEqual(opts.map(o => o.querySelector('b').textContent), ['Build it', 'Guided'])
        assert.deepEqual(opts.map(o => o.getAttribute('aria-checked')), ['true', 'false'], 'Build it is the default')
        assert.match(opts[0].textContent, /Build and refine your game directly in chat/)
        assert.match(opts[1].textContent, /Shape your game with choices and playtests/)
        assert.ok(!/Game Boy\b(?! Color)/.test(page.textContent.replace('Game Boy Color', '')), 'no hardware choice')
        assert.equal(build14.node.querySelector('.cs-b-sw h2').textContent, 'New game')
      })
      check('the menu lists only games being edited; the rest of the library is under Edit a game', () => {
        assert.match(menu14.textContent, /New gameEdit a game/)
        assert.ok(!/Frog Post/.test(menu14.textContent)); assert.ok(!/Editing now/.test(menu14.textContent))
        assert.match(shelf14.textContent, /Frog Post/); assert.ok(shelf14.querySelector('input[aria-label="Search your games"]'))
        assert.ok(!build14.node.querySelector('.cs-b-sw-pop'), 'Escape backs out of the list, then closes the menu')
      })
      await typeInto(build14.node.querySelector('textarea[aria-label="Your game idea"]'), 'a lighthouse keeper in a storm')
      build14.node.querySelector('[role="radio"][data-mode="plan"]').click()
      await settle()
      check('choosing Guided checks it and names the start button', () => {
        assert.equal(build14.node.querySelector('[data-mode="plan"]').getAttribute('aria-checked'), 'true')
        assert.equal(build14.node.querySelector('[data-mode="build"]').getAttribute('aria-checked'), 'false')
        assert.equal(build14.node.querySelector('.cs-b-new .cs-b-send').getAttribute('aria-label'), 'Start Guided mode')
      })
      build14.node.querySelector('[role="radio"][data-mode="build"]').click()
      await settle()
      // The real gateway answers a New Game's first message "queued" (its own queue, nothing ahead): it starts at once.
      const plainSubmit14 = scenario.byMethod['prompt.submit']
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { status: 'queued', forwarded: true } }
      build14.node.querySelector('.cs-b-new .cs-b-send').click()
      await settle()
      scenario.byMethod['prompt.submit'] = plainSubmit14
      check('a first message Hermes answers "queued" with no turn running stays in the conversation, not in the queue', () => {
        assert.ok(!build14.node.querySelector('.cs-b-user.queued'))
        assert.equal(build14.node.querySelector('.cs-b-user').textContent, 'a lighthouse keeper in a storm')
      })
      check('sending makes a hidden New game session, records it as a New Game with no name, then sends the idea as written', () => {
        assert.deepEqual(scenario.lastCreate, { hidden: true, source: 'gui', provider: 'test', model: 'script' })
        assert.deepEqual(buildCalls.at(-1), { action: 'start', stored: 'st-new-1', name: null, plan: false })
        assert.equal(submits.at(-1).session_id, 'rt-new-1'); assert.match(submits.at(-1).submission_id, /^[0-9a-f-]{36}$/)
        assert.equal(submits.at(-1).text, 'a lighthouse keeper in a storm', 'the backend tells the agent how to start')
      })
      menu14 = await gamesMenu(build14)
      check('the new game is listed as working, with its own conversation open and the user\'s words in a bubble', () => {
        assert.match(menu14.textContent, /Editing nowNew gameHermRetro is working/, 'unnamed until the agent creates the project')
        assert.ok(menu14.querySelector('.cs-b-spin'))
        assert.equal(build14.node.querySelector('.cs-b-sw h2').textContent, 'New game')
        assert.equal(build14.node.querySelector('.cs-b-user').textContent, 'a lighthouse keeper in a storm')
      })
      check('the current turn shows activity and the composer offers Stop', () => {
        assert.match(build14.node.querySelector('.cs-b-wk-head').textContent, /Working/)
        assert.ok(button('Stop'))
      })
      // Text streams in batches (one render per frame); everything else lands at once.
      const ev = (type, payload, extra = {}) => act(async () => { emit({ type, session_id: 'rt-new-1', payload, ...extra }); await new Promise(resolve => setTimeout(resolve, 80)) })
      await ev('message.start', { turn_id: 'T1' }, { seq: 1 })
      const work = build14.node.querySelector('.cs-b-wk-head')
      const timer = work.querySelector('.cs-b-dur')
      await ev('status.update', { kind: 'compacting', text: 'Internal progress' })
      check('compaction temporarily replaces Working on the same live line', () => {
        assert.match(work.textContent, /Compacting context…/)
        assert.ok(work.querySelector('.cs-b-spin'))
        assert.ok(timer && timer === build14.node.querySelector('.cs-b-wk-head .cs-b-dur'))
        assert.doesNotMatch(build14.node.textContent, /Internal progress|tidying up/)
      })
      await ev('status.update', { kind: 'compacted' })
      check('compaction finishes without leaving a step or message', () => {
        assert.match(work.textContent, /Working…/)
        assert.doesNotMatch(build14.node.textContent, /Compacting context|Internal progress/)
        assert.equal(build14.node.querySelectorAll('.cs-b-tr, .cs-b-agent').length, 0)
      })
      await ev('message.delta', { text: 'Making ', turn_id: 'T1', segment: 0, offset: 0 }, { seq: 2 })
      await ev('message.delta', { text: 'Making the project', turn_id: 'T1', segment: 0, offset: 0 }, { seq: 3 })
      await ev('message.delta', { text: 'ignored', turn_id: 'T1', segment: 0, offset: 0 }, { seq: 3 })
      check('words are not shown while they are still being written', () => {
        assert.ok(!build14.node.querySelector('.cs-b-agent'))
        assert.match(build14.node.querySelector('.cs-b-wk-head').textContent, /Working/)
      })
      await ev('reasoning.delta', { text: 'It needs a project first' }, { seq: 4 })
      await ev('reasoning.delta', { text: ', then a lamp.' }, { seq: 5 })
      await ev('tool.start', { tool_id: 'c0', name: 'tool_describe', args: {} }, { seq: 6 })
      await ev('tool.start', { tool_id: 'c1', name: 'chromatic_project_create', args: { name: 'Lamplight', content: 'x'.repeat(5000) } }, { seq: 8 })
      await act(async () => { emit({ type: 'message.delta', session_id: 'rt-other', payload: { text: 'not ours' } }) })
      const traceRows = () => [...build14.node.querySelectorAll('.cs-b-wk-body .cs-b-tr')]
      check('while the turn works its trace is open from the first row: each thought, then each step as it starts', () => {
        const head = build14.node.querySelector('.cs-b-wk-head')
        assert.equal(head.getAttribute('aria-expanded'), 'true'); assert.match(head.textContent, /Creating the project.*1 step.*\d:\d\d/)
        assert.deepEqual(traceRows().map(row => row.querySelector('.cs-b-tool').className.split(' ').at(-1)), ['cs-b-thought', 'cs-b-tool'])
        assert.equal(traceRows()[0].querySelector('.cs-b-said-text').textContent, 'It needs a project first, then a lamp.')
      })
      check('the stream lands in this conversation only, re-sent chunks are dropped, and steps read in plain words', () => {
        assert.equal(build14.node.querySelector('.cs-b-agent').textContent, 'Making the project')
        assert.ok(!build14.node.textContent.includes('not ours')); assert.ok(!build14.node.textContent.includes('ignored'))
        const rows = build14.node.querySelectorAll('.cs-b-tool[data-state]')
        assert.equal(rows.length, 1, 'plumbing such as tool_describe is not a step')
        assert.equal(rows[0].dataset.state, 'running'); assert.match(rows[0].textContent, /Creating the projectproject_create/, 'a step names its tool')
        assert.match(traceRows()[1].querySelector('.cs-b-tr-at').textContent, /^\d+:\d\d$/, 'each row leads with its time into the turn')
        assert.ok(!build14.node.querySelector('.cs-b-status'))
        assert.ok(!build14.node.querySelector('.cs-b-who'), 'no name over the reply, as in a chat thread')
      })
      // Questions reach the app as server requests: while the turn runs the page reads the open ones.
      let openRequests = [{ id: 'srq-1', method: 'clarify', params: { session_id: 'rt-new-1', questions: [
        { qid: 'q0', question: 'What is the core loop?', choices: ['Explore (Recommended)', 'Sneak'] }, { qid: 'q1', question: 'How long?', choices: ['Short', 'Long'] }] } }]
      const plainResume = scenario.byMethod['session.resume']
      scenario.byMethod['session.resume'] = params => (params.omit_messages ? { session_id: params.session_id, running: true, open_requests: openRequests } : plainResume(params))
      scenario.locks = []
      scenario.byMethod['clarify.lock'] = params => { scenario.locks.push(params); if (scenario.locks.length === 2) openRequests = []; return { status: 'ok', remaining: [] } }
      await clock.fire()
      menu14 = await gamesMenu(build14)
      check('a question is asked in the message box, with numbered choices and the suggested one marked', () => {
        assert.equal(build14.node.querySelectorAll('.cs-b-card.ask').length, 1)
        assert.ok(build14.node.querySelector('.cs-b-comp.asking .cs-b-card.ask'), 'in the box, not in the thread')
        assert.ok(!build14.node.querySelector('.cs-b-comp textarea'), 'the box is the question while it is open')
        const card = build14.node.querySelector('.cs-b-card.ask')
        assert.match(card.textContent, /What is the core loop\?.*Explore.*Suggested.*Sneak.*How long\?/)
        assert.ok(!card.textContent.includes('(Recommended)'))
        assert.ok(button('Send answer').disabled, 'every question needs an answer first')
        assert.match(build14.node.querySelector('.cs-b-status').textContent, /waiting for your answer/)
        assert.match(menu14.textContent, /Needs your answer/)
      })
      await key('keydown', '2')
      await typeInto(build14.node.querySelectorAll('.cs-b-own')[1], 'about ten minutes')
      await click('Send answer', build14.node)
      await settle()
      check('a number key picks a choice, Send answer locks each question, and the answers become a step', () => {
        assert.deepEqual(scenario.locks, [{ request_id: 'srq-1', question_id: 'q0', answer: 'Sneak' }, { request_id: 'srq-1', question_id: 'q1', answer: 'about ten minutes' }])
        assert.equal(build14.node.querySelectorAll('.cs-b-card.ask').length, 0)
        assert.match(build14.node.querySelector('.cs-b-wk').textContent, /You answeredSneakabout ten minutes/)
      })
      scenario.byMethod['session.resume'] = plainResume
      await ev('tool.complete', { tool_id: 'c1', name: 'chromatic_project_create', result: { ok: false, error: 'folder exists' } }, { seq: 9 })
      // A build that ran and stopped, as the engine answers it live: success false, the reason in a diagnostic.
      await ev('tool.start', { tool_id: 'b1', name: 'chromatic_rom_build', args: {} }, { seq: 10 })
      await ev('tool.complete', { tool_id: 'b1', name: 'chromatic_rom_build', result: { result: 'Operation failed (diagnostics: 1).', structuredContent: { success: false, diagnostics: [{ severity: 'error', message: 'Bank 3 is full.' }] } } }, { seq: 11 })
      await ev('message.complete', { text: 'Making the project', status: 'complete' }, { seq: 12 })
      check('a build that stopped, live, is a failed build card with its reason and no Play', () => {
        const card = build14.node.querySelector('.cs-b-bc')
        assert.ok(card?.classList.contains('bad')); assert.match(card.textContent, /didn’t finish.*Bank 3 is full/)
        assert.ok(![...card.querySelectorAll('button')].some(node => /^\s*Play\b/.test(node.textContent)), 'nothing to play from a build that stopped')
      })
      check('the moment the turn ends its trace folds into the steps line, above the one reply, and the status ends', () => {
        assert.equal(build14.node.querySelector('.cs-b-wk').dataset.open, 'false'); assert.equal(traceRows().length, 0)
        assert.match(build14.node.querySelector('.cs-b-wk-head').textContent, /^2 steps\d+s$/)
        assert.equal(build14.node.querySelectorAll('.cs-b-agent').length, 1); assert.ok(!button('Stop'))
        assert.ok(!build14.node.querySelector('.cs-b-status'))
      })
      await click('2 steps', build14.node)
      check('opened, the line shows the same trace in the order it happened, and a failed step says why', () => {
        assert.deepEqual(traceRows().map(row => row.textContent.replace(/^\d+:\d\d/, '').slice(0, 22)), ['It needs a project fir', 'Creating the project f', 'You answeredSneakabout', 'Building the game fail'])
        assert.match(build14.node.querySelector('.cs-b-tool[data-state="failed"]').textContent, /Creating the project failedproject_create.*folder exists/)
      })
      // The gateway restarted: a new replay epoch counts from 1 again and must not be dropped as seen.
      await ev('message.start', { turn_id: 'T2' }, { seq: 1, replay_epoch: 'E2' })
      await ev('message.delta', { text: 'After restart', turn_id: 'T2', segment: 0, offset: 0 }, { seq: 2, replay_epoch: 'E2' })
      check('after a gateway restart (new replay epoch) the stream is taken again: a new turn at work, the earlier one as it ended', () => {
        const turns = [...build14.node.querySelectorAll('.cs-b-turn')]

        assert.deepEqual(turns.map(turn => turn.getAttribute('data-live')), [null, 'true'])
        assert.ok(!turns[1].querySelector('.cs-b-agent'), 'its words wait until they are whole')
        assert.equal(build14.node.querySelectorAll('.cs-b-turn .cs-b-her').length, 2, 'the earlier turn stays in the conversation')
      })
      // A question found by the poll and then announced as an event is one card; settling it answers it.
      scenario.byMethod['session.resume'] = params => (params.omit_messages
        ? { session_id: params.session_id, running: true, open_requests: [{ id: 'ap-1', method: 'approval', params: { command: 'flash' } }] }
        : plainResume(params))
      await clock.fire()
      check('a question found by the poll lands the words written before it', () => {
        assert.equal(build14.node.querySelectorAll('.cs-b-card.warn').length, 1)
        assert.equal([...build14.node.querySelectorAll('.cs-b-agent')].at(-1).textContent, 'After restart')
      })
      await ev('approval.request', { request_id: 'ap-1', command: 'flash', description: 'Flash the cart' }, { seq: 3, replay_epoch: 'E2' })
      await clock.fire()
      check('an approval seen by the poll, as an event and by the poll again is one card', () => {
        assert.equal(build14.node.querySelectorAll('.cs-b-card.warn').length, 1)
        assert.match(build14.node.querySelector('.cs-b-comp.asking .cs-b-card.warn').textContent, /needs your OK/)
      })
      await ev('approval.settled', { request_id: 'ap-1' }, { seq: 4, replay_epoch: 'E2' })
      check('and once settled it is one answered row in its turn', () => {
        assert.equal([...build14.node.querySelectorAll('.cs-b-turn')].at(-1).textContent.match(/You answered an approval/g)?.length, 1)
      })
      scenario.byMethod['session.resume'] = plainResume
      // A second approval the turn never settles: when the turn ends it has expired and must not hold the message box.
      await ev('approval.request', { request_id: 'ap-2', command: 'flash', description: 'Flash again' }, { seq: 5, replay_epoch: 'E2' })
      await ev('error', { message: 'provider went away' }, { seq: 6, replay_epoch: 'E2' })
      check('an error frame ends the turn and says why in a card; an approval it left open no longer holds the box', () => {
        assert.match(build14.node.querySelector('.cs-b-card.bad').textContent, /Something went wrong.*provider went away/); assert.ok(!button('Stop'))
        assert.equal(build14.node.querySelectorAll('.cs-b-card.warn').length, 0)
        assert.ok(build14.node.querySelector('.cs-b-comp textarea')); assert.ok(!build14.node.querySelector('.cs-b-comp.asking'))
      })
      // The game the conversation made appears in the library: the conversation becomes that game's.
      scenario.games = answered({ games: [...lib14], pending: [{ storedId: 'st-new-1', name: 'Lamplight' }], device: { hardwareEnabled: false, skipped: true } })
      await build14.rerender(); await settle()
      menu14 = await gamesMenu(build14)
      check('until its project exists the New Game conversation is listed from the backend, once', () => {
        assert.equal((menu14.textContent.match(/Lamplight/g) ?? []).length, 1)
      })
      const replyDraft = 'Give the keeper a raincoat.'
      await typeInto(build14.node.querySelector('textarea[aria-label="Message Hermes"]'), replyDraft)
      lib14.push(lamplight())
      scenario.games = answered({ games: [...lib14], pending: [], device: { hardwareEnabled: false, skipped: true } })
      await build14.rerender(); await settle()
      menu14 = await gamesMenu(build14)
      check('once the backend binds the game it made, the conversation is that game\'s and stays selected', () => {
        assert.equal(menu14.textContent.match(/Lamplight/g).length, 1)
        assert.ok(!/Setting up/.test(menu14.textContent))
        assert.equal(build14.node.querySelector('.cs-b-head h2').textContent, 'Lamplight')
        assert.equal([...build14.node.querySelectorAll('.cs-b-agent')].at(-1).textContent, 'After restart')
        assert.match(build14.node.querySelector('.cs-b-turn .cs-b-bc.bad[data-build="1"]')?.textContent ?? '', /Bank 3 is full/, 'the first turn keeps its failed build')
        assert.equal(build14.node.querySelector('textarea[aria-label="Message Hermes"]').value, replyDraft)
      })
      const shelfLamp = await libraryMenu(build14)
      check('a game with its own conversation is not in the Edit a game list, and the list says it is open above', () => {
        assert.ok(!/Lamplight/.test([...shelfLamp.querySelectorAll('.cs-b-sw-list')].map(node => node.textContent).join('')))
        assert.match(shelfLamp.querySelector('.cs-b-sw-foot').textContent, /Lamplight is already open above\./)
      })
      await pickFromLibrary(build14, 'Frog Post')
      menu14 = await gamesMenu(build14)
      check('picking a game from Edit a game opens it, and it joins Editing now', () => {
        assert.equal(build14.node.querySelector('.cs-b-sw h2').textContent, 'Frog Post')
        assert.match(menu14.textContent, /Editing now.*Frog PostNew editing chat.*Lamplight/)
        assert.ok(!/Edit a game/.test(menu14.textContent), 'nothing left in the library: no Edit a game')
      })
      await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: '2', ctrlKey: true, bubbles: true, cancelable: true })) })
      await settle()
      menu14 = await gamesMenu(build14)
      check('Ctrl+2 switches to the second game in the menu; a game left without a conversation drops out of it', () => {
        assert.equal(build14.node.querySelector('.cs-b-sw h2').textContent, 'Lamplight')
        assert.ok(!/Frog Post/.test(menu14.textContent))
      })
      await pickFromLibrary(build14, 'Frog Post')
      check('a game with no conversation opens a blank one; nothing is created until the first message', () => {
        assert.equal(created, 1); assert.match(build14.node.textContent, /Tell HermRetro what to make or change in Frog Post/)
      })
      await typeInto(build14.node.querySelector('textarea[aria-label="Message Hermes"]'), 'add rain')
      await click('Send', build14.node.querySelector('.cs-b-comp'))
      await settle()
      check('the first message creates the conversation, binds it to the game in the backend, and sends what the user typed', () => {
        assert.equal(created, 2)
        assert.deepEqual(buildCalls.at(-1), { action: 'bind', game: 'fff666fff666', stored: 'st-new-2' })
        assert.equal(submits.at(-1).text, 'add rain')
        assert.equal([...build14.node.querySelectorAll('.cs-b-user')].at(-1).textContent, 'add rain')
      })
      // Stop editing (right-click a game being edited): the game is unbound and its old conversation un-hidden.
      scenario.byMethod['session.set_hidden'] = params => { scenario.unhidden = params; return { hidden: false } }
      const frogRow = () => [...build14.node.querySelectorAll('.cs-b-sw-list button')].find(node => node.textContent.includes('Frog Post'))
      await fire(build14.node.querySelector('.cs-b-sw'), 'click')
      await fire(frogRow(), 'contextmenu', { clientX: 60, clientY: 120 })
      check('right-clicking a game being edited offers Open in full chat and Stop editing, and nothing else', () => {
        const items = [...build14.node.querySelectorAll('.cs-b-ctx button')].map(node => node.textContent)
        assert.deepEqual(items, ['Open in full chat', 'Stop editing'])
        assert.ok(build14.node.querySelector('.cs-b-ctx button.danger').disabled, 'not while the agent works')
      })
      await key('keydown', 'Escape'); await key('keydown', 'Escape')
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-new-2', payload: { text: 'Raining now.' } }) })
      await settle()
      await fire(build14.node.querySelector('.cs-b-sw'), 'click')
      await fire(frogRow(), 'contextmenu', { clientX: 60, clientY: 120 })
      await fire(build14.node.querySelector('.cs-b-ctx button.danger'), 'click')
      await settle()
      menu14 = await gamesMenu(build14)
      const shelfAfter = await libraryMenu(build14)
      check('Stop editing unbinds the game, shows its old conversation in the Hermes sidebar, and puts it back under Edit a game', () => {
        assert.deepEqual(buildCalls.at(-1), { action: 'unbind', game: 'fff666fff666', stored: 'st-new-2' })
        assert.deepEqual(scenario.unhidden, { session_id: 'st-new-2', hidden: false })
        assert.equal(build14.node.querySelector('.cs-b-sw h2').textContent, 'New game')
        assert.ok(!/Frog Post/.test(menu14.textContent)); assert.match(shelfAfter.textContent, /Frog Post/)
      })
      await build14.close()
      buildAnswer = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
      lib14[0] = { ...lib14[0], session: null }
      scenario.games = answered({ games: [...lib14], device: { hardwareEnabled: false, skipped: true } })
      scenario.storage.buildSelected = 'fff666fff666'
      const build14o = await mount(page)
      await settle()
      const submitted = submits.length
      await typeInto(build14o.node.querySelector('textarea[aria-label="Message Hermes"]'), 'add snow')
      await click('Send', build14o.node.querySelector('.cs-b-comp'))
      await settle()
      check('a gateway without the build RPC refuses the first message with a notice', () => {
        assert.equal(submits.length, submitted)
        assert.equal(scenario.notices.at(-1).message, 'Could not start the conversation: unknown method')
      })
      await build14o.close()
      buildAnswer = () => ({ ok: true })
      // A bound game from an earlier visit resumes its stored conversation: history with timings, Hermes's
      // deferred tool_call unwrapped, and the images its steps made.
      lib14[0] = { ...lib14[0], session: { storedId: 'st-old' } }
      scenario.games = answered({ games: [...lib14], device: { hardwareEnabled: false, skipped: true } })
      scenario.storage.buildSelected = 'fff666fff666'
      scenario.byMethod['session.resume'] = params => (params.omit_messages ? plainResume(params) : { session_id: `rt-of-${params.session_id}`, running: false, messages: frogJumpMessages() })
      scenario.assetCalls = []
      scenario.byMethod['plugin.hermretro.asset'] = params => {
        scenario.assetCalls.push(params.path)
        return frogSprite(params.path)
      }
      // What the viewer shows beside a sprite: its animations (from the sidecar) and kept versions.
      scenario.byMethod['plugin.hermretro.asset_info'] = params => ({ ok: true, path: params.path, relative: 'assets/sprites/frog.png', kind: 'sprite',
        versions: [{ id: '1', at: 1000, file: params.path, current: true }],
        sprite: { name: 'Frog', id: 'frog', type: 'fixed_movement', flipLeft: false, canvasWidth: 16, canvasHeight: 16, animSpeed: 15, numTiles: 4,
          animations: [{ slot: 0, name: 'Idle', frames: [[{ x: 0, y: 0, sliceX: 0, sliceY: 0 }, { x: 8, y: 0, sliceX: 8, sliceY: 0 }]] }] },
        usedIn: [], scenes: [] })
      const build14b = await mount(page)
      await settle(100)
      await click('3 steps', build14b.node)
      check('a bound game resumes its stored session: history, plain-word steps from inside tool_call, and how long it took', () => {
        assert.match(build14b.node.textContent, /make the frog jump/); assert.match(build14b.node.textContent, /Added a jump\./)
        assert.ok(!build14b.node.textContent.includes('secret'))
        const steps = [...build14b.node.querySelectorAll('.cs-b-tool')].map(node => node.textContent)
        assert.equal(steps.length, 3, 'a call and its result row are one step; tool_call is its calls')
        assert.match(steps[0], /Looked at frog\.pngvision_analyze/); assert.match(steps[1], /Added art to the gameasset_import/); assert.match(steps[2], /Built the gamerom_build/)
        assert.match(build14b.node.querySelector('.cs-b-wk-head').textContent, /3 steps2m 47s/)
        assert.equal(build14b.node.querySelector('.cs-b-agent').textContent, 'On it.', 'the words before the first step come first')
      })
      await click('3 steps', build14b.node)
      check('the folded line shows what the turn made as a small stack and an \u201cN assets\u201d link (not pictures it only looked at)', () => {
        assert.deepEqual([...new Set(scenario.assetCalls)].sort(), ['/home/u/games/FrogPost/assets/sprites/frog.png', '/home/u/games/FrogPost/docs/art/frog.png'], 'each picture is fetched once')
        const link = build14b.node.querySelector('.cs-b-wk-row .cs-b-wk-assets')
        assert.ok(link); assert.match(link.textContent, /^1 asset$/)
        assert.equal(link.querySelectorAll('.cs-b-stack-i').length, 1)
        assert.ok(!/new images/.test(build14b.node.querySelector('.cs-b-wk-head').textContent))
      })
      await click('Details', build14b.node.querySelector('.cs-b-bc'))
      check('an unplayable build keeps its status visible and its title and number in Details', () => {
        const card = build14b.node.querySelector('.cs-b-bc')
        assert.ok(card); assert.equal(card.dataset.build, '1')
        assert.match(card.querySelector('.cs-b-bc-details').textContent, /^make the frog jumpBuild #1/)
        const frame = build14b.node.querySelector('.cs-b-pc.unplayable')
        assert.ok(frame && card.contains(frame), 'the play status belongs to the result'); assert.match(frame.textContent, /The playable copy is not ready yet/)
        assert.ok(!build14b.node.querySelector('.cs-ip'))
      })
      check('the header shows the build pill and a Builds menu', () => {
        assert.equal(build14b.node.querySelector('.cs-b-pill').textContent, 'Built · up to date')
        assert.ok(button('Builds'))
      })
      await act(async () => { build14b.node.querySelector('.cs-b-wk-assets').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle(50)
      check('the assets link opens the popup on the picture it made, without folding the steps open', () => {
        const popup = build14b.node.querySelector('.cs-v')
        assert.ok(popup); assert.equal(popup.querySelector('.cs-v-name').textContent, 'Frog')
        assert.equal(popup.querySelector('.cs-v-crumb').textContent, 'Sprites / Frog')
        assert.equal(build14b.node.querySelector('.cs-b-wk').dataset.open, 'false')
      })
      check('the popup lists the turn’s pictures and shows one animation of a sprite with no backgrounds or scenes', () => {
        const popup = build14b.node.querySelector('.cs-v')
        assert.deepEqual([...popup.querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['This turn'])
        assert.equal(popup.querySelectorAll('.cs-v-list .cs-v-row').length, 2)
        assert.ok(!popup.querySelector('.cs-v-views'), 'one view and one animation need no switch')
      })
      await key('keydown', 'Escape')
      await act(async () => { build14b.node.querySelector('.cs-b-wk-assets').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle(30)
      await typeInto(build14b.node.querySelector('.cs-v-input'), 'make it green')
      await click('Send', build14b.node.querySelector('.cs-v'))
      await settle()
      check('Send asks for the change from the popup, naming the image, and the popup stays open while it works', () => {
        assert.match(submits.at(-1).text, /^About \/home\/u\/games\/FrogPost\/[^\n]*frog\.png:\nmake it green$/)
        const bubble = [...build14b.node.querySelectorAll('.cs-b-user')].at(-1)
        assert.match(bubble.textContent, /frog\.png/); assert.match(bubble.textContent, /make it green$/)
        assert.ok(build14b.node.querySelector('.cs-v .cs-v-working'), 'the popup shows the agent working on it')
      })
      await key('keydown', 'Escape')
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Greener now.' } }) })
      await settle()
      await build14b.close()
    }
  },
  {
    name: 'page-build-opening',
    body: async ({ answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
      buildScenario({ selected: 'fff666fff666' })
      scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, web: { sha256: 'sha-frog' } })], device: { hardwareEnabled: false, skipped: true } })
      const resumed = Promise.withResolvers()
      const flag = Promise.withResolvers()
      scenario.byMethod['session.resume'] = () => resumed.promise
      scenario.byMethod['config.get'] = () => flag.promise

      const seen = { empty: false, playCard: false, turns: [] }
      const watcher = new dom.window.MutationObserver(() => {
        seen.empty ||= /what to make or change/.test(dom.window.document.body.textContent)
        seen.playCard ||= dom.window.document.querySelector('.cs-b-pc') !== null
        const turn = dom.window.document.querySelector('.cs-b-turn')
        if (turn) seen.turns.push(turn.textContent)
      })
      watcher.observe(dom.window.document.body, { childList: true, subtree: true, characterData: true })

      const view = await mount(page)
      await settle()
      check('a conversation being opened says so from its first frame, never as an empty one with its play card', () => {
        assert.match(view.node.textContent, /Opening the conversation…/)
        assert.equal(seen.empty, false); assert.equal(seen.playCard, false)
      })

      resumed.resolve({ session_id: 'rt-frog', running: false, messages: [
        { role: 'user', content: 'make a frog', timestamp: 1000 },
        { role: 'assistant', reasoning: 'A frog needs a pond.', content: 'Here is a frog.', timestamp: 1010 }] })
      await settle(50)
      check('its history stays undrawn while Hermes has not said whether its thoughts show', () => {
        assert.deepEqual(seen.turns, []); assert.match(view.node.textContent, /Opening the conversation…/)
      })
      flag.resolve({ key: 'show_reasoning', value: '1', scope: 'session' })
      await settle(50)
      check('then it is drawn once, with them', () => {
        assert.ok(seen.turns.length > 0); assert.match(seen.turns[0], /Thought/)
        assert.doesNotMatch(view.node.textContent, /Opening the conversation…/)
      })
      watcher.disconnect()
      await view.close()
    }
  },
  {
    name: 'page-build-select',
    body: async ({ buildScenario, act, dom, emit, scenario, page, click, settle, typeInto, mount, check, answered, holdTimers }) => {
      // Hermes Desktop turns selection off for its whole window (body { user-select: none }) and back on only in its own chat.


      const DESKTOP = 'body { user-select: none; } button { user-select: none; }'
      holdTimers()
      const desktop = dom.window.document.createElement('style')
      desktop.textContent = DESKTOP
      dom.window.document.head.prepend(desktop)
      buildScenario({ selected: frogPost().id })
      scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' } })], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [
        { role: 'user', content: 'make the frog jump', timestamp: 1000 },
        { role: 'assistant', content: [{ type: 'text', text: 'It jumps now.' }], timestamp: 1001 }] })
      scenario.byMethod['prompt.submit'] = () => ({ ok: true })
      const view = await mount(page)
      await settle()
      const selection = selector => {
        const node = view.node.querySelector(selector)
        return node ? dom.window.getComputedStyle(node).getPropertyValue('user-select') : `no ${selector}`
      }
      const during = async (type, payload) => { await act(async () => { emit({ type, session_id: 'rt-of-st-frog', payload }) }); await settle() }

      await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'which way?')
      await click('Send', view.node.querySelector('.cs-b-comp'))
      await settle()
      await during('clarify.request', { request_id: 'q-1', question: 'How should the frog jump?', choices: ['High', 'Far'] })
      const asking = ['.cs-b-user', '.cs-b-agent', '.cs-b-qt', '.cs-b-card.ask button'].map(selection)
      await during('error', { message: 'provider went away' })
      check('the messages, questions and card text are selectable; their buttons are not', () => {
        assert.deepEqual(asking, ['text', 'text', 'text', 'none'])
        assert.equal(selection('.cs-b-card.bad p'), 'text')
      })
    }
  },
  {
    name: 'page-build-redirect',
    body: async ({ act, answered, buildScenario, check, click, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
      holdTimers()
      const game = 'fff666fff666'
      const runtime = 'rt-frog'
      const ref = 'f'.repeat(32)
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{
        id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'changed', session: { storedId: 'st-frog' }
      }], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = { session_id: runtime, running: false, messages: [] }
      scenario.byMethod['plugin.hermretro.builds'] = { ok: true, builds: [{ id: '10', buildRefs: [ref], reason: 'build' }] }
      scenario.byMethod['prompt.submit'] = { status: 'streaming' }
      const view = await mount(page)
      await settle()
      const send = async text => {
        await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), text)
        await click('Send', view.node.querySelector('.cs-b-comp'))
      }
      const frame = (type, payload = {}) => act(async () => emit({ type, session_id: runtime, payload: { ...payload, turn_id: 'build-turn' } }))
      const call = { tool_id: 'rom', name: 'tool_call', args: { calls: [{ name: 'chromatic_rom_build', arguments: {} }] } }

      await send('Build the pond')
      await frame('message.start')
      await frame('tool.start', call)
      scenario.byMethod['session.steer'] = () => ({ status: 'queued' })
      await send('Make the water darker')
      await click('Send now', view.node.querySelector('.cs-b-user.queued'))
      await settle()
      check('the steered follow-up stays visible in the active turn', () => {
        assert.equal(view.node.querySelectorAll('.cs-b-turn').length, 1)
        assert.deepEqual([...view.node.querySelectorAll('.cs-b-turn .cs-b-user')].map(node => node.textContent), [
          'Build the pond', 'Make the water darker'
        ])
      })
      await frame('tool.progress', { ...call, percent: 50 })
      // No present_game event follows this compile. The new shelf data needs a refresh.
      const sha = 'b'.repeat(64)
      scenario.games = answered({ games: [{
        id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', rom: { sha256: sha }, web: { sha256: sha }, session: { storedId: 'st-frog' }
      }], device: { hardwareEnabled: false, skipped: true } })
      await frame('tool.complete', { ...call, result: { buildRef: ref, structuredContent: { success: true, sha256: sha } } })
      await frame('message.complete', { text: 'The pond is built.' })
      await settle()
      await click('Builds', view.node.querySelector('.cs-b-head'))
      await settle()
      check('one completed ROM step is attributed to the original request and keeps its exact snapshot', () => {
        const [row, ...other] = view.node.querySelectorAll('.cs-b-brow')
        assert.equal(other.length, 0)
        assert.match(row.textContent, /#1Build the pond/)
        assert.match(row.textContent, /Current/)
        assert.doesNotMatch(row.textContent, /Restore/)
        assert.match(view.node.querySelector('.cs-b-pill').textContent, /Build #1 · up to date/)
        assert.match(view.node.querySelector('.cs-b-wk-head').textContent, /1 step/)
      })
      await view.close()
    }
  },
  {
    name: 'page-build-shelf',
    body: async ({ buildScenario, act, dom, scenario, page, click, tab, settle, mount, check, answered }) => {
      const fire = (node, type) => act(async () => { node.dispatchEvent(new dom.window.MouseEvent(type, { bubbles: true, cancelable: true })) })
      buildScenario()
      // As the games RPC answers: most recently changed first, no updatedAt (it strips it).
      const game = (id, title, extra = {}) => ({ id, title, source: true, projectRoot: `/home/u/games/${id}`, kind: 'gbstudio', state: 'ready',
        rom: null, webExport: false, thumb: null, chat: null, error: null, ...extra })
      const library = [
        game('ccc333ccc333', 'Moon Courier'),
        game('bbb222bbb222', 'Frog Post', { session: { storedId: 'st-frog' } }),
        game('aaa111aaa111', 'Comet Drift', { session: { storedId: 'st-comet' }, imageVersion: 'comet-art', cover: true })
      ]
      scenario.games = answered({ games: library, device: { hardwareEnabled: false, skipped: true } })
      scenario.gameImage = key => key[3] === 'aaa111aaa111' ? answered({ ok: true, thumb: 'data:image/png;base64,AAAA', cover: true }) : undefined
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
      const view = await mount(page)
      await tab('Games')
      await click('Check studio connection')
      await tab('Build')
      await settle()
      const shelf = () => view.node.querySelector('nav.cs-b-shelf[aria-label="Your games"]')
      check('New Game shows the games being worked on as cartridges, newest first, under the form', () => {
        assert.ok(shelf(), 'the shelf is there')
        const carts = [...shelf().querySelectorAll('.cs-b-shelf-cart:not(.all)')]
        assert.deepEqual(carts.map(cart => cart.querySelector('b').textContent), ['Frog Post', 'Comet Drift'], 'games with a chat, in the library\'s newest-first order')
        assert.ok(!/Moon Courier/.test(shelf().textContent.replace('All games', '')), 'a game with no chat is not on the shelf')
        assert.equal(carts[1].querySelector('.cs-cart img').getAttribute('alt'), 'Comet Drift cover art', 'the cover is in the label')
        assert.equal(carts[0].querySelector('.cs-cart .ph').textContent, 'Frog PostTitle screen after first play', 'a placeholder label says why there is no picture')
        assert.match(carts[0].querySelector('.cs-cart').getAttribute('aria-label'), /^Frog Post, /, 'each cartridge is named by its game and status')
        assert.equal(shelf().getAttribute('data-at-flat'), '', 'the level keeps the ground under it flat')
        assert.ok(view.node.querySelector('.cs-b-new + .cs-b-shelf'), 'after the form: Tab reaches it after the composer')
      })
      check('the last tile counts the rest of the library', () => {
        const all = shelf().querySelector('.cs-b-shelf-more')
        assert.equal(all.textContent, '+1'); assert.equal(all.getAttribute('aria-label'), 'All games: 1 more')
      })
      await fire(shelf().querySelector('.cs-b-shelf-more'), 'click')
      await settle()
      check('All games opens the games menu at the rest of the library', () => {
        const pop = view.node.querySelector('.cs-b-sw-pop')
        assert.ok(pop, 'the menu is open'); assert.match(pop.textContent, /Moon Courier/)
        assert.ok(pop.querySelector('input[aria-label="Search your games"]'), 'the Edit a game list')
      })
      await fire([...view.node.querySelectorAll('.cs-b-sw-list button')].find(node => node.textContent.includes('Moon Courier')), 'click')
      await settle()
      check('picking from that menu opens the game with the menu closed, and it stays closed', () => {
        assert.equal(view.node.querySelector('.cs-b-sw h2').textContent, 'Moon Courier')
        assert.ok(!view.node.querySelector('.cs-b-sw-pop'), 'no menu in the conversation')
      })
      await fire(view.node.querySelector('.cs-b-sw'), 'click')
      await fire([...view.node.querySelectorAll('.cs-b-sw-pop button')].find(node => /New game/.test(node.textContent)), 'click')
      await settle()
      check('back on New Game the menu does not open again by itself', () => {
        assert.ok(view.node.querySelector('.cs-b-new'), 'New Game is shown')
        assert.ok(!view.node.querySelector('.cs-b-sw-pop'), 'the All games request was used up')
      })
      await fire(shelf().querySelector('.cs-b-shelf-cart .cs-cart'), 'click')
      await settle()
      check('a cartridge opens that game\'s chat', () => {
        assert.equal(view.node.querySelector('.cs-b-sw h2').textContent, 'Frog Post')
        assert.ok(!view.node.querySelector('.cs-b-shelf'), 'the shelf is only on New Game')
      })
      await view.close()
      scenario.games = answered({ games: [library[0]], device: { hardwareEnabled: false, skipped: true } })
      scenario.storage = { setup: { onboarded: true }, page: 'build' }
      const empty = await mount(page)
      await settle()
      check('with no game being worked on there is no shelf', () => {
        assert.ok(empty.node.querySelector('.cs-b-new'), 'New Game is shown')
        assert.ok(!empty.node.querySelector('.cs-b-shelf'))
      })
      await empty.close()
    }
  }
])
