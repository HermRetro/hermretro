import assert from 'node:assert/strict'

import { buildView, playable, playerUrl, presentation } from './build-player-fixture.mjs'
import { frogJumpMessages, frogPost, lamplight, resumeConversation, toolCall } from '../../../frog-post-fixture.mjs'
import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-player-presentation',
    body: async env => {
      async function presentPendingGame({ act, answered, buildScenario, check, emit, mount, page, scenario, settle, typeInto }, historyOnly = false) {
        const otherGame = playable(frogPost({ session: { storedId: 'st-frog' } }))
        const newGame = playable(lamplight())
        if (historyOnly) {
          newGame.id = 'ccc333ccc333'
          newGame.session = { storedId: 'st-history-first' }
        }
        const stored = newGame.session.storedId
        const runtime = historyOnly ? 'rt-history-first' : 'rt-new-1'
        const device = { hardwareEnabled: false, skipped: true }
        const idea = 'a lighthouse keeper in a storm'
        // Both runs share these checks: the second one's names say which run they are.
        const named = name => (historyOnly ? `${name} (its presentation only in history)` : name)
        buildScenario()
        scenario.games = answered({ games: [otherGame], pending: [], device })
        scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
        scenario.byMethod['session.create'] = info => ({ info, session_id: runtime, stored_session_id: stored, messages: [] })
        scenario.byMethod['plugin.hermretro.build'] = historyOnly ? { ok: true } : { ok: true, pending: { storedId: stored, name: null, createdAt: 100 } }
        let cursorAvailable = false
        if (historyOnly) {
          scenario.byMethod['plugin.hermretro.presentations'] = params => {
            if (params.cursorOnly && !cursorAvailable) throw new Error('Studio temporarily offline')
            return { ok: true, now: 900, presentations: params.cursorOnly ? [] : [{
              gameId: newGame.id, t: 899, sessionId: runtime, conversationId: stored, buildConversation: true
            }] }
          }
        }
        let acknowledge
        scenario.byMethod['prompt.submit'] = () => {
          emit({ type: 'message.start', session_id: runtime, payload: { turn_id: 'first-turn' } })
          emit({ type: 'tool.complete', session_id: runtime, payload: { tool_id: 'first-build', name: 'chromatic_rom_build', args: {}, result: { result: 'Completed.', ...(historyOnly ? {} : { buildRef: 'c'.repeat(32) }) } } })
          if (!historyOnly) emit(presentation(newGame, runtime, 101))
          return new Promise(resolve => { acknowledge = resolve })
        }
        const view = await mount(page)
        const build = buildView(view.node, act, scenario)
        await settle()

        await typeInto(view.node.querySelector('textarea[aria-label="Your game idea"]'), idea)
        await act(async () => { view.node.querySelector('button[aria-label="Start building"]').click() })
        await settle()
        assert.equal(typeof acknowledge, 'function', 'the first Send is awaiting acknowledgement')
        await build.selectGame(otherGame)
        await settle()
        check(named('another game can be selected while New Game waits for its first Send acknowledgement'), () => {
          build.assertSelected(otherGame.id, otherGame.title)
          build.assertClosed()
        })
        await act(async () => { acknowledge({ ok: true }) })
        scenario.games = answered({ games: [otherGame], pending: [{ storedId: stored, name: null }], device })
        await view.rerender()
        check(named('the acknowledged New Game is the selected pending conversation, working with no player open'), () => {
          build.assertSelected(`pending:${stored}`, 'New game')
          build.assertBusy(true)
          build.assertClosed()
        })

        if (!historyOnly) check('a presentation delivered before the first Send acknowledgement waits while Lamplight is pending', () => {
          build.assertSelected(`pending:${stored}`, 'New game')
          build.assertBusy(true)
          build.assertClosed()
          assert.equal(scenario.workspaces.length, 0)
        })

        // The library finally reports the binding. Hermes is still running the same turn.
        scenario.games = answered({ games: [newGame, otherGame], pending: [], device })
        await view.rerender()
        await settle()
        check(named('binding the game keeps the first turn running with no player open'), () => {
          build.assertSelected(newGame.id, newGame.title)
          assert.equal(view.node.querySelector('.cs-b-user')?.textContent, idea)
          build.assertBusy(true)
          build.assertClosed()
        })

        // A real shelf read can bind the project before its first build is playable.
        const unbuilt = { ...newGame, state: 'unbuilt', webExport: false, web: null }
        scenario.games = answered({ games: [unbuilt, otherGame], pending: [], device })
        await view.rerender()
        const refreshes = () => scenario.invalidated.filter(key => key?.[1] === 'games').length
        const before = refreshes()
        cursorAvailable = true
        await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { turn_id: 'first-turn', text: 'Lamplight is ready.' } }) })
        await settle()
        check(named('a presentation requests the finished build once without waiting for a poll'), () => {
          build.assertClosed()
          assert.equal(refreshes(), before + 1)
        })
        scenario.games = answered({ games: [newGame, otherGame], pending: [], device })
        await view.rerender()
        await settle()
        assert.equal(refreshes(), before + 1)
        build.assertClosed()
        await build.play()
        check(historyOnly ? 'New Game recovers its own first presentation after the cursor fails' : 'the pending presentation makes Lamplight playable on request', () => {
          build.assertSelected(newGame.id, newGame.title)
          build.assertBusy(false)
          build.assertPlaying(newGame)
          if (!historyOnly) assert.match(view.node.querySelector('.cs-ip')?.textContent ?? '', /Try Lamplight\./)
          assert.equal(scenario.workspaces.length, 0)
        })
        await view.close()
      }

      async function presentOnFirstEdit({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, typeInto }) {
        const game = playable(frogPost())
        const stored = 'st-first-edit'
        const runtime = `rt-of-${stored}`
        buildScenario({ selected: game.id })
        scenario.games = answered({ games: [game] })
        scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
        scenario.byMethod['session.create'] = info => ({ info, session_id: runtime, stored_session_id: stored, messages: [] })
        scenario.byMethod['plugin.hermretro.build'] = { ok: true }
        scenario.byMethod['prompt.submit'] = () => {
          const event = presentation(game, runtime, 102)
          event.payload.result.missing = ['cover']
          emit(event)
          return { ok: true }
        }
        const view = await mount(page)
        const build = buildView(view.node, act, scenario)
        await settle()
        build.assertClosed()
        await build.play()
        await settle()
        const ip = () => view.node.querySelector('.cs-ip')
        const frame = ip().querySelector('iframe').contentWindow
        const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
        frame.postMessage = cmd => {
          if (cmd.type === 'snap') post({ cs: 'snap', id: cmd.id, url: 'data:image/png;base64,AAAA' })
        }
        globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
        await act(async () => { post({ cs: 'state' }) })
        await act(async () => { ip().querySelector('[aria-label="More"]').click() })
        await click('Report issue', ip())
        await typeInto(ip().querySelector('textarea'), 'Do not send this yet')
        await click('Pinpoint', ip())
        await act(async () => { ip().querySelector('[aria-label="Place pin"]').click() })
        await click('Use frame', ip())
        await build.closePlayer()
        await settle()
        delete globalThis.getComputedStyle
        build.assertClosed()
        await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'show me how it plays')
        await click('Send', view.node.querySelector('.cs-b-comp'))
        await settle()
        check('a presentation delivered during the first edit waits for the new conversation', () => {
          assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.build'], { action: 'bind', game: game.id, stored })
          build.assertBusy(true)
          build.assertClosed()
        })
        await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Ready.' } }) })
        await settle()
        build.assertClosed()
        await build.play()
        check('the existing game plays its first presentation after its conversation is attached', () => build.assertPlaying(game))
        await click('Review (1)', ip())
        check('a first message from the composer preserves the unsent report and its pin', () => {
          assert.equal(scenario.paramsByMethod['prompt.submit'].text, 'show me how it plays')
          assert.match(ip().querySelector('.cs-pt-answer').textContent, /Do not send this yet/)
          assert.ok(ip().querySelector('.cs-pt-thumb .cs-pt-pin'))
        })
        await view.close()
      }

      async function reconnectBeforeBinding({ act, answered, buildScenario, check, emit, mount, notLoaded, page, scenario, settle, tab }) {
        const stored = 'st-reconnect'
        const runtime = `rt-of-${stored}`
        const game = playable({ ...lamplight(), session: { storedId: stored } })
        buildScenario({ selected: `pending:${stored}` })
        scenario.games = answered({ games: [], pending: [{ storedId: stored, name: game.title }] })
        const online = scenario.status
        const view = await mount(page)
        const build = buildView(view.node, act, scenario)
        const reconnect = async () => {
          scenario.status = notLoaded
          await view.rerender()
          assert.ok(view.node.querySelector('.cs-b-sw') === null, 'the outage unmounts Build')
          scenario.status = online
          await view.rerender()
        }
        await settle()
        await act(async () => {
          emit({ type: 'message.start', session_id: runtime, payload: { turn_id: 'before-outage' } })
          emit(presentation(game, runtime, 103))
          emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Ready to play.' } })
        })
        build.assertBusy(false)
        build.assertClosed()
        await reconnect()
        build.assertSelected(`pending:${stored}`, game.title)
        scenario.games = answered({ games: [game], pending: [] })
        await view.rerender()
        await settle()
        build.assertClosed()
        await build.play()
        check('reconnect keeps the finished presentation until the shelf lists its game', () => {
          build.assertSelected(game.id, game.title)
          build.assertPlaying(game)
          assert.equal(scenario.workspaces.length, 0)
        })
        await reconnect()
        check('reconnecting while the presented game is open restores its frame', () => build.assertPlaying(game))
        await build.closePlayer()
        await reconnect()
        check('another reconnect leaves a dismissed presentation closed', build.assertClosed)
        await build.play()
        build.assertPlaying(game)
        await tab('Games')
        await tab('Build')
        check('leaving Build ends the player visit even when the same game is selected on return', () => {
          build.assertSelected(game.id, game.title)
          build.assertClosed()
        })
        await view.close()
      }
      env.holdTimers()
      env.scenario.byMethod['session.resume'] = resumeConversation()
      env.scenario.byMethod['prompt.submit'] = { ok: true }
      // Deliver each presentation once through tool.complete. A turn-end lookup brings nothing newer.
      env.scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 1, presentations: [] }
      env.scenario.player = ([, , , gameId, sha]) => env.answered({ url: playerUrl(gameId), romSha256: sha })

      await presentPendingGame(env)
      await presentOnFirstEdit(env)
      await reconnectBeforeBinding(env)
      await presentPendingGame(env, true)
    }
  },
  {
    name: 'page-build-player-switching',
    body: async env => {
      async function switchAfterPresentation({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, typeInto }) {
        const frog = playable(frogPost({ session: { storedId: 'st-frog' } }))
        const comet = playable({
          id: 'abc123abc123', title: 'Comet Drift', kind: 'gbstudio', source: true, projectRoot: '/home/u/games/CometDrift', session: { storedId: 'st-comet' }
        })
        const runtime = 'rt-of-st-frog'
        const shown = presentation(frog, runtime, 100)
        scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 99, presentations: [] }
        buildScenario({ selected: comet.id })
        scenario.games = answered({ games: [frog, comet], device: { hardwareEnabled: false, skipped: true } })
        const view = await mount(page)
        const build = buildView(view.node, act, scenario)
        await settle()
        check('Comet Drift starts as an idle conversation with its player closed', () => {
          build.assertSelected(comet.id, comet.title)
          build.assertBusy(false)
          build.assertClosed()
          assert.ok(view.node.querySelector('.cs-b-pc-go'))
        })

        await build.selectGame(frog)
        await settle()
        await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'show me the game')
        await click('Send', view.node.querySelector('.cs-b-comp'))
        const preview = presentation(frog, runtime, 99.5)
        preview.payload.tool_id = 'early-preview'
        preview.payload.result.studio.preview = true
        preview.payload.args.unfinished = 'Try jumping'
        scenario.games = answered({ games: [{ ...frog, preview: true, presentedAt: 99.5 }, comet], device: { hardwareEnabled: false, skipped: true } })
        await act(async () => { emit(preview) })
        await settle()
        check('a live preview offers Play without taking the player', () => {
          build.assertBusy(true)
          build.assertClosed()
          assert.ok(view.node.querySelector('.cs-b-pc-go'))
        })
        let call = 0
        const open = openedAt => ({
          type: 'tool.complete', session_id: runtime,
          payload: {
            name: 'chromatic_web_preview', tool_id: `open-${++call}`, args: {},
            result: { desktopPreview: { gameId: frog.id, openedAt }, structuredContent: { success: true } }
          }
        })
        const opening = open(99.6)
        opening.payload.result = { truncated: true, output: JSON.stringify(opening.payload.result).slice(0, -8) }
        await act(async () => { emit(opening) })
        await settle()
        const visible = view.node.querySelector('.cs-ip iframe')
        check('an explicit ModRetro web preview opens the selected Build player while the turn is running', () => {
          build.assertBusy(true)
          build.assertPlaying(frog)
          assert.equal(scenario.workspaces.length, 0)
        })
        const commands = []
        const binding = { token: 'private-to-this-player' }
        scenario.byMethod['plugin.hermretro.player'] = { ok: true, desktopPreview: binding }
        visible.contentWindow.postMessage = command => commands.push(command)
        globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
        await act(async () => {
          dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: visible.contentWindow, data: { cs: 'state', ready: true } }))
        })
        await settle()
        check('the ready frame receives only the binding from its Studio gateway', () => {
          assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.player'], {
            id: frog.id, sessionId: 'st-frog', desktopPreview: true, previewAt: 99.6, previewPin: 'pinned-export'
          })
          assert.deepEqual(commands.find(command => command.type === 'preview')?.binding, { ...binding, recover: true })
        })
        await act(async () => {
          dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: visible.contentWindow, data: { cs: 'state', ready: true, history: true } }))
          view.node.querySelector('button[aria-label="More"]').click()
        })
        await click('Saved states', view.node.querySelector('.cs-ip-pop'))
        assert.ok(commands.some(command => command.type === 'press' && command.action === 'history'))
        await act(async () => { emit(open(99.7)) })
        await settle()
        assert.deepEqual(commands.filter(command => command.type === 'preview').at(-1)?.binding, binding, 'a second open does not recover over play')
        assert.ok(view.node.querySelector('.cs-ip iframe') === visible, 'reopening the same build preserves play')
        const reload = async data => act(async () => {
          dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: visible.contentWindow, data }))
        })
        const count = commands.filter(command => command.type === 'preview').length
        await reload({ cs: 'listening' })
        await reload({ cs: 'state', ready: true })
        await settle()
        assert.equal(commands.filter(command => command.type === 'preview').length, count + 1, 'Restart reattaches to the same worker')
        assert.deepEqual(commands.filter(command => command.type === 'preview').at(-1)?.binding, binding)
        await build.closePlayer()
        delete scenario.byMethod['plugin.hermretro.player']
        delete globalThis.getComputedStyle
        await act(async () => { emit(open(99.7)) })
        await settle()
        check('a duplicate preview leaves the dismissed player closed', build.assertClosed)
        await build.play()
        await settle()
        build.assertPlaying(frog)
        const frame = view.node.querySelector('.cs-ip iframe')
        await act(async () => { emit(shown) })
        await settle()
        check('a later presentation keeps the same playing frame', () => {
          assert.ok(view.node.querySelector('.cs-ip iframe') === frame, 'preview iframe retained')
        })
        await build.closePlayer()
        check('Frog Post receives a presentation while its turn is busy', () => {
          build.assertSelected(frog.id, frog.title)
          build.assertBusy(true)
          build.assertClosed()
          assert.equal(scenario.paramsByMethod['prompt.submit'].session_id, runtime)
        })
        await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Here it is.' } }) })
        await settle()
        build.assertClosed()
        await build.play()
        check('Frog Post opens when its turn ends', () => build.assertPlaying(frog))

        await build.selectGame(comet)
        await settle()
        check('switching from presented Frog Post to idle Comet Drift leaves Comet Drift closed', () => {
          build.assertSelected(comet.id, comet.title)
          build.assertBusy(false)
          build.assertClosed()
          assert.ok(view.node.querySelector('.cs-b-pc-go'))
        })
        await build.selectGame(frog)
        await settle()
        check('returning directly to Frog Post leaves its previously open frame closed', build.assertClosed)
        await build.selectGame(comet)
        await settle()
        await build.play()
        check('Play still opens Comet Drift by request', () => build.assertPlaying(comet))
        await build.closePlayer()
        check('Close returns Comet Drift to its Play card', () => {
          build.assertClosed()
          assert.ok(view.node.querySelector('.cs-b-pc-go'))
        })

        await build.selectGame(frog)
        await settle()
        check('returning to closed Frog Post does not open its previously seen presentation', () => {
          build.assertSelected(frog.id, frog.title)
          build.assertClosed()
        })
        await act(async () => { emit({ ...shown, replayed: true }); emit(shown) })
        check('gateway replay and duplicate delivery leave Frog Post closed', () => {
          build.assertClosed()
          assert.equal(scenario.workspaces.length, 0)
        })

        await build.selectGame(comet)
        await settle()
        const method = 'plugin.hermretro.presentations'
        let now = 200
        let cursor = () => ({ ok: true, now, presentations: [] })
        let lookup
        let reply
        const record = { gameId: frog.id, title: frog.title, sessionId: runtime, buildConversation: true }
        const answer = t => ({ ok: true, now, presentations: [{ ...record, t }] })
        scenario.byMethod[method] = params => params.cursorOnly ? cursor() : lookup()
        const holdLookup = async session => {
          reply = null
          lookup = () => new Promise(resolve => { reply = resolve })
          await act(async () => { emit({ type: 'message.complete', session_id: session, payload: {} }) })
          await settle()
          assert.equal(typeof reply, 'function', 'the completed turn requested presentations')
        }

        await holdLookup(runtime)
        const refreshes = () => scenario.invalidated.filter(key => key?.[1] === 'games').length
        let before
        const expectRefresh = (count, reason) => {
          build.assertClosed()
          assert.equal(refreshes() - before, count, reason)
        }
        const beforeSwitch = answer(200)
        now = 201
        await build.selectGame(frog)
        await settle()
        build.assertClosed()
        before = refreshes()
        await act(async () => { reply(beforeSwitch) })
        expectRefresh(0, 'stale fallback')
        check('a delayed fallback for a turn finished before the switch leaves the player closed', build.assertClosed)
        now = 202
        before = refreshes()
        lookup = () => answer(202)
        await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: {} }) })
        await settle()
        expectRefresh(1, 'fresh fallback')
        build.assertClosed()
        await build.play()
        check('the refreshed game opens on request', () => build.assertPlaying(frog))

        now = 500
        await build.selectGame(comet)
        await build.selectGame(frog)
        now = 600
        before = refreshes()
        lookup = () => answer(203)
        await act(async () => { emit({ type: 'message.complete', session_id: 'rt-elsewhere', payload: {} }) })
        await settle()
        expectRefresh(0, 'before selection')
        check('a later lookup skips a presentation recorded before the selection', build.assertClosed)
        await build.selectGame(comet)
        await holdLookup('rt-elsewhere')
        now = 601
        await build.selectGame(frog)
        await settle()
        now = 602
        before = refreshes()
        await act(async () => { reply(answer(602)) })
        expectRefresh(1, 'fresh pending lookup')
        build.assertClosed()
        await build.play()
        check('the fresh presentation from another lookup plays on request', () => build.assertPlaying(frog))

        await build.selectGame(comet)
        await holdLookup('rt-elsewhere')
        now = 603
        const captured = answer(603)
        now = 604
        await build.selectGame(frog)
        await settle()
        before = refreshes()
        await act(async () => { reply(captured) })
        expectRefresh(0, 'old pending lookup')
        check('another session’s reply captured before the switch cannot replay its presentation', build.assertClosed)

        before = refreshes()
        await act(async () => { emit(presentation(frog, runtime, 603.5)) })
        expectRefresh(0, 'old live tool')
        check('a delayed live tool completion from before selection leaves the game closed', build.assertClosed)

        await build.selectGame(comet)
        await holdLookup(runtime)
        now = 605
        let confirmSelection
        cursor = () => new Promise(resolve => { confirmSelection = resolve })
        await build.selectGame(frog)
        await settle()
        check('the previous game stays visible until the backend records the switch', () => {
          assert.equal(typeof confirmSelection, 'function')
          build.assertSelected(comet.id, comet.title)
        })
        await act(async () => { confirmSelection({ ok: true, now, presentations: [] }) })
        build.assertSelected(frog.id, frog.title)
        await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'show the new build')
        await click('Send', view.node.querySelector('.cs-b-comp'))
        build.assertBusy(true)
        now = 606
        await act(async () => { reply(answer(606)) })
        build.assertClosed()
        before = refreshes()
        lookup = () => answer(606)
        await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Done.' } }) })
        await settle()
        expectRefresh(1, 'next turn fallback')
        build.assertClosed()
        await build.play()
        check('a presentation discovered by a previous query plays on request once idle', () => build.assertPlaying(frog))
        now = 607
        cursor = () => ({ ok: true, now, presentations: [] })
        await build.selectGame(comet)
        await act(async () => { emit({ type: 'message.start', session_id: runtime, payload: { turn_id: 'busy-frog' } }) })
        cursor = () => new Promise(resolve => { confirmSelection = resolve })
        await build.selectGame(frog)
        await settle()
        now = 608
        await act(async () => { confirmSelection({ ok: true, now, presentations: [] }) })
        build.assertSelected(frog.id, frog.title)
        build.assertBusy(true)
        now = 609
        before = refreshes()
        lookup = () => answer(609)
        await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { turn_id: 'busy-frog', text: 'Ready to play.' } }) })
        await settle()
        expectRefresh(1, 'busy selection fallback')
        build.assertClosed()
        await build.play()
        check('a busy game can play on request after the new presentation', () => build.assertPlaying(frog))
        await build.selectGame(comet)
        await settle()
        await build.selectGame(frog)
        await act(async () => { confirmSelection({ ok: true, now, presentations: [] }) })
        check('choosing the current game cancels a slow switch and keeps its player open', () => {
          build.assertSelected(frog.id, frog.title)
          build.assertPlaying(frog)
        })
        await view.close()
      }
      env.holdTimers()
      env.scenario.byMethod['session.resume'] = resumeConversation()
      env.scenario.byMethod['prompt.submit'] = { ok: true }
      env.scenario.player = ([, , , gameId]) => env.answered({ url: playerUrl(gameId), previewPin: 'pinned-export' })
      await switchAfterPresentation(env)
    }
  },
  ...['exception', 'rejected'].map(failure => ({
    name: `page-build-preview-retry-${failure}`,
    liveQueries: ['player'],
    body: async ({ act, answered, buildScenario, check, click, emit, mount, page, scenario, settle }) => {
      const game = frogPost({ session: { storedId: 'st-frog' }, webExport: false, state: 'unbuilt' })
      buildScenario({ selected: game.id })
      scenario.games = answered({ games: [game] })
      scenario.byMethod['session.resume'] = resumeConversation()
      scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 80, presentations: [] }
      const attempts = []
      let openedAt = 81
      scenario.byMethod['plugin.hermretro.player'] = params => {
        if ('previewSince' in params) return { ok: true, preview: { gameId: game.id, openedAt, sessionId: 'st-frog' } }
        attempts.push(params.previewAt)
        if (params.previewAt !== 82) {
          if (failure === 'exception') throw new Error('Preview unavailable')
          return { ok: false, error: 'Preview expired' }
        }
        return { ok: true, url: playerUrl(game.id), previewPin: 'new' }
      }
      const view = await mount(page)
      await settle()
      const wake = async () => {
        await act(async () => { emit({ type: 'plugin.hermretro.preview', payload: {} }) })
        await settle()
      }
      await wake()
      assert.ok(view.node.querySelector('.cs-ip .cs-rp-note'))
      openedAt = 82
      await wake()
      assert.deepEqual(attempts, [81])
      await click('Refresh', view.node.querySelector('.cs-ip'))
      await settle()
      check(`Refresh opens the newer preview after the first failed (${failure})`, () => {
        assert.deepEqual(attempts, [81, 82])
        buildView(view.node, act, scenario).assertPlaying(game)
      })
      await view.close()
    }
  })),
  ...['event', 'turn-end'].map(signal => ({
    name: `page-build-player-explicit-preview-without-progress-${signal}`,
    liveQueries: ['player'],
    body: async ({ act, answered, buildScenario, check, click, emit, mount, page, scenario, settle, typeInto }) => {
      const game = frogPost({ session: { storedId: 'st-frog' }, webExport: false, state: 'unbuilt' })
      const runtime = 'rt-of-st-frog'
      buildScenario({ selected: game.id })
      scenario.games = answered({ games: [game] })
      scenario.byMethod['session.resume'] = resumeConversation()
      scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 80, presentations: [] }
      const preview = { gameId: game.id, openedAt: 81, sessionId: 'st-frog' }
      const requests = []
      scenario.byMethod['plugin.hermretro.player'] = params => {
        requests.push(params)
        return 'previewSince' in params ? { ok: true, preview } : { ok: true, url: playerUrl(game.id), previewPin: 'custom' }
      }
      const view = await mount(page)
      const build = buildView(view.node, act, scenario)
      await settle()
      build.assertClosed()
      await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'open my preview')
      await click('Send', view.node.querySelector('.cs-b-comp'))
      build.assertClosed()
      const completed = { type: 'message.complete', session_id: runtime, payload: { text: 'Ready.' } }
      const wake = { type: 'plugin.hermretro.preview', payload: {} }
      await act(async () => { emit({ ...wake, replayed: true }) })
      await settle()
      assert.equal(requests.length, 0)
      await act(async () => { emit(signal === 'event' ? wake : completed) })
      await settle()
      check(`a verified custom export opens without a shelf build or tool progress (${signal})`, () => {
        build.assertBusy(signal === 'event')
        assert.deepEqual(requests, [
          { id: game.id, sessionId: 'st-frog', previewSince: 80 },
          { id: game.id, sessionId: 'st-frog', previewAt: 81 }
        ])
        build.assertPlaying(game)
        assert.ok(!view.node.querySelector('.cs-b-pc-go'), 'the custom preview adds no shelf Play card')
      })
      await build.closePlayer()
      await act(async () => { emit({ type: 'message.complete', session_id: runtime, payload: { text: 'Same game.' } }) })
      await settle()
      check(`a repeat lookup leaves a dismissed player closed (${signal})`, build.assertClosed)
      await view.close()
    }
  })),
  {
    name: 'page-build-speed',
    body: async ({ buildScenario, act, dom, emit, scenario, page, click, settle, typeInto, key, mount, check, answered, holdTimers }) => {
      // The test ends turns via events. A real open-request poll can otherwise report idle early on a loaded runner.
      holdTimers()
      buildScenario({ selected: 'fff666fff666' })
      scenario.games = answered({ games: [{ id: 'fff666fff666', title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
      device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
      scenario.models = answered({ model: 'gpt-6.2-sol', provider: 'openai-codex', providers: [
        { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-opus-5-5'],
          capabilities: { 'claude-opus-5-5': { fast: true, reasoning: true } } },
        { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: 19, models: ['gpt-6.2-sol', 'gpt-5-mini', 'o3-mini'],
          capabilities: { 'gpt-6.2-sol': { fast: true, reasoning: true }, 'gpt-5-mini': { reasoning: true }, 'o3-mini': { reasoning: true } } },
        { slug: 'openai-api', name: 'OpenAI API', authenticated: true, models: ['gpt-6.2'], capabilities: { 'gpt-6.2': { fast: true, reasoning: true } } },
        { slug: 'gone', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
      scenario.sets = []
      scenario.byMethod['config.set'] = params => { scenario.sets.push(params); return { key: params.key, value: params.value } }
      scenario.byMethod['prompt.submit'] = () => ({ ok: true })

      const view = await mount(page)
      await settle()
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium', fast: false } }) })
      await settle()
      const chip = () => view.node.querySelector('.cs-b-mp-chip')
      const pop = () => view.node.querySelector('.cs-b-mp-pop')
      const open = async () => { await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const press = async node => { await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const speed = () => pop()?.querySelector('[aria-label="Speed"]')
      const row = name => [...pop().querySelectorAll('.cs-b-mp-row')].find(node => node.title.startsWith(`${name} `))
      const tile = label => pop().querySelector(`.cs-b-mp-rail [aria-label="${label}"]`)

      await open()
      check('the rail has Starred, one mark per signed-in provider, and connect another', () => {
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-rail button')].map(node => node.getAttribute('aria-label')),
          ['Starred', 'Anthropic', 'ChatGPT or Codex Subscription', 'OpenAI API', 'Connect another provider'])
        assert.equal(tile('ChatGPT or Codex Subscription').getAttribute('aria-pressed'), 'true', 'it opens on the conversation\u2019s provider')
        assert.equal(pop().querySelector('.cs-b-mp-head').textContent, 'ChatGPT or Codex Subscription· 19 models')
      })
      check('Effort is a list with the model\u2019s name, and a note on what the level is for', () => {
        assert.equal(pop().querySelector('.cs-b-mp-emodel').textContent, 'GPT-6.2 Sol')
        assert.equal(pop().querySelector('[aria-label="Effort"] [aria-checked="true"]').textContent, 'Medium')
        assert.equal(pop().querySelector('.cs-b-mp-enote').textContent, 'MediumMost changes')
      })
      check('a ChatGPT or Codex Subscription model with fast mode has Standard / Fast, Standard picked', () => {
        assert.deepEqual([...speed().querySelectorAll('button')].map(node => node.textContent), ['Standard', 'Fast'])
        assert.equal(speed().querySelector('[aria-checked="true"]').textContent, 'Standard')
        assert.ok(!chip().querySelector('.cs-b-mp-bolt'))
      })
      await click('Fast', speed())
      await settle()
      check('Fast turns fast mode on for this conversation only, and the button shows a bolt', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'fast', value: 'fast' })
        assert.equal(speed().querySelector('[aria-checked="true"]').textContent, 'Fast')
        assert.ok(chip().querySelector('.cs-b-mp-bolt'))
      })
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { fast: false } }) })
      await settle()
      check('the bolt follows what Hermes says the conversation runs on', () => { assert.ok(!chip().querySelector('.cs-b-mp-bolt')) })
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { fast: true } }) })
      await settle()

      // The toggle shows only on the tab of the Codex model in use: not on the other OpenAI tab, nor in a search.
      await press(tile('OpenAI API'))
      check('the OpenAI API tab has no toggle while a Codex model is in use', () => { assert.ok(!speed()) })
      await press(tile('ChatGPT or Codex Subscription'))
      const search = () => pop().querySelector('input[aria-label="Search models"]')
      await typeInto(search(), 'gpt')
      check('a search has no toggle, even from the Codex tab', () => { assert.ok(!speed()) })
      await typeInto(search(), '')
      check('clearing the search brings it back', () => { assert.ok(speed()) })

      // Stars: kept in the page's storage, listed under Starred with each model's provider.
      await press(row('gpt-6.2-sol').parentElement.querySelector('.cs-b-mp-star'))
      await press(tile('Anthropic'))
      check('another provider\u2019s tab lists its models without Standard / Fast; the conversation stays fast', () => {
        assert.equal(pop().querySelector('.cs-b-mp-head').textContent, 'Anthropic· 1 model')
        assert.ok(!speed(), 'no toggle on a provider whose models it does not apply to (even Anthropic with fast)')
        assert.ok(chip().querySelector('.cs-b-mp-bolt'), 'the button still shows the conversation is fast')
      })
      await press(row('claude-opus-5-5').parentElement.querySelector('.cs-b-mp-star'))
      await press(tile('Starred'))
      check('Starred lists the starred models of every provider, each with its provider, and remembers them', () => {
        assert.ok(!speed(), 'no toggle on Starred')
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-row .cs-b-mp-label')].map(node => node.textContent), ['Claude Opus 5.5Anthropic', 'GPT-6.2 SolChatGPT or Codex Subscription'])
        assert.deepEqual(scenario.storage.buildModelStars, ['openai-codex:gpt-6.2-sol', 'anthropic:claude-opus-5-5'])
      })
      await press(row('claude-opus-5-5').parentElement.querySelector('.cs-b-mp-star'))
      check('unstarring takes it off the list', () => {
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-row')].map(node => node.title), ['gpt-6.2-sol · ChatGPT or Codex Subscription'])
      })
      await typeInto(pop().querySelector('input[aria-label="Search models"]'), 'gpt')
      check('a search groups matches under each provider\u2019s name, drops the nonmatches and the tab\u2019s highlight', () => {
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-group')].map(node => node.textContent), ['ChatGPT or Codex Subscription', 'OpenAI API'])
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-row')].map(node => node.title),
          ['gpt-6.2-sol · ChatGPT or Codex Subscription', 'gpt-5-mini · ChatGPT or Codex Subscription', 'gpt-6.2 · OpenAI API'])
        assert.ok(!pop().querySelector('.cs-b-mp-rail [aria-pressed="true"]'))
      })
      await key('keydown', 'Escape')

      // Another provider while fast mode is on: back to standard, and no Standard / Fast.
      await open()
      await press(tile('Anthropic'))
      await press(row('claude-opus-5-5'))
      await settle()
      check('a model from another provider switches back to standard speed', () => {
        assert.deepEqual(scenario.sets.slice(-2).map(set => [set.key, set.value]), [['model', 'claude-opus-5-5 --provider anthropic --session'], ['fast', 'normal']])
        assert.ok(!chip().querySelector('.cs-b-mp-bolt'))
      })
      await open()
      check('and its panel has no Standard / Fast (even though Hermes lists fast for it), only Manage providers', () => {
        assert.ok(!speed()); assert.match(pop().querySelector('.cs-b-mp-bar').textContent, /Manage providers/)
      })
      await press(tile('ChatGPT or Codex Subscription'))
      await press(row('gpt-5-mini'))
      await settle()
      await open()
      check('nor does a Codex model without fast mode', () => { assert.ok(!speed()) })
      await press(tile('OpenAI API'))
      await press(row('gpt-6.2'))
      await settle()
      await open()
      check('an OpenAI API model with fast mode has Standard / Fast on its tab', () => { assert.ok(speed()) })
      await click('Fast', speed())
      await settle()
      check('and Fast turns fast mode on for the conversation', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'fast', value: 'fast' })
      })
      await click('Standard', speed())
      await settle()
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { fast: false } }) })
      await settle()
      await press(tile('ChatGPT or Codex Subscription'))
      await press(row('gpt-6.2-sol'))
      await settle()
      const before = scenario.sets.length

      // While HermRetro works, a speed pick waits for the turn to end, like model and effort.
      await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'add a boss')
      await click('Send', view.node.querySelector('.cs-b-comp'))
      await settle()
      await open()
      await click('Fast', speed())
      await settle()
      check('a speed picked while HermRetro works is held: the bar and the button say so', () => {
        assert.equal(scenario.sets.length, before)
        assert.match(pop().querySelector('.cs-b-mp-bar').textContent, /Switches when HermRetro finishes this turn/)
        assert.ok(chip().querySelector('.cs-b-mp-bolt')); assert.match(chip().textContent, /next message/)
      })
      await key('keydown', 'Escape')
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Boss added.' } }) })
      await settle()
      check('when the turn ends the held speed is applied', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'fast', value: 'fast' })
      })

      // A Fast still on its way must not carry over to a model without the switch.
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { fast: false } }) })
      await settle()
      let release
      const plainSet = scenario.byMethod['config.set']
      scenario.byMethod['config.set'] = params => {
        scenario.sets.push(params)
        return params.key === 'fast' && params.value === 'fast' && !release ? new Promise(done => { release = () => done({ key: 'fast', value: 'fast' }) }) : { key: params.key, value: params.value }
      }
      await open()
      await click('Fast', speed())
      await settle()
      await press(tile('Anthropic'))
      await press(row('claude-opus-5-5'))
      await settle()
      await act(async () => { release() })
      await settle()
      check('a model without fast mode picked while Fast is still on its way goes back to standard', () => {
        assert.deepEqual(scenario.sets.slice(-3).map(set => [set.key, set.value]), [['fast', 'fast'], ['model', 'claude-opus-5-5 --provider anthropic --session'], ['fast', 'normal']])
      })
      scenario.byMethod['config.set'] = plainSet
      await open()
      await press(tile('ChatGPT or Codex Subscription'))
      await press(row('gpt-6.2-sol'))
      await settle()

      // Standard / Fast and the Effort list are radio groups with one Tab stop, moved by arrow keys.
      await open()
      check('each radio group has one Tab stop: the picked choice', () => {
        assert.deepEqual([...speed().querySelectorAll('button')].map(node => node.tabIndex), [0, -1])
        assert.deepEqual([...pop().querySelectorAll('[aria-label="Effort"] button')].map(node => node.tabIndex).filter(index => index === 0).length, 1)
      })
      await act(async () => { speed().querySelector('[data-key="normal"]').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })) })
      await settle()
      check('an arrow key picks the next speed', () => { assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'fast', value: 'fast' }) })
      await act(async () => { pop().querySelector('[aria-label="Effort"] [data-key="medium"]').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })) })
      await settle()
      check('and the next effort level', () => { assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'reasoning', value: 'high' }) })
      await key('keydown', 'Escape')

      // The panel shows a change still on its way, so the next choice is judged against it.
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium', fast: false } }) })
      await settle()
      const waits = []
      scenario.byMethod['config.set'] = params => {
        scenario.sets.push(params)
        return new Promise(done => { waits.push(() => done({ key: params.key, value: params.value })) })
      }
      const releaseAll = async () => { while (waits.length) { await act(async () => { waits.shift()() }); await settle() } }
      await open()
      await press(tile('Anthropic'))
      await press(row('claude-opus-5-5'))
      await settle()
      await open()
      check('reopened before Hermes answers a model switch, the panel shows the new model and offers no Fast', () => {
        assert.match(chip().textContent, /Claude Opus 5\.5/)
        assert.ok(!speed())
      })
      await key('keydown', 'Escape')
      await releaseAll()
      check('so the switch ends on the new model without fast mode', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'model', value: 'claude-opus-5-5 --provider anthropic --session' })
        assert.ok(!scenario.sets.some(set => set.key === 'fast' && set.value === 'fast' && scenario.sets.indexOf(set) > scenario.sets.length - 3))
      })
      await open()
      await act(async () => { pop().querySelector('[aria-label="Effort"] [data-key="medium"]').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })) })
      await settle()
      await act(async () => { pop().querySelector('[aria-label="Effort"] [data-key="high"]').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true })) })
      await settle()
      check('two arrow presses before Hermes answers move from the focused level and come back to Medium', () => {
        assert.equal(pop().querySelector('[aria-label="Effort"] [aria-checked="true"]').getAttribute('data-key'), 'medium')
        assert.equal(dom.window.document.activeElement?.getAttribute('data-key'), 'medium')
      })
      await key('keydown', 'Escape')
      await releaseAll()
      check('and Medium is what is sent last', () => { assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-frog', key: 'reasoning', value: 'medium' }) })
      scenario.byMethod['config.set'] = plainSet
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium', fast: true } }) })
      await settle()
      await open()
      check('long provider and model names wrap instead of being cut', () => {
        // The rendered picker's own rules: a rule missing from the stylesheet fails.
        const css = el => dom.window.getComputedStyle(el)
        const prop = (el, name) => css(el).getPropertyValue(name).trim()
        assert.equal(prop(pop().querySelector('.cs-b-mp-head'), 'flex-wrap'), 'wrap', 'the head wraps provider and count')
        assert.equal(prop(pop().querySelector('.cs-b-mp-head b'), 'overflow-wrap'), 'anywhere', 'the provider name breaks')
        assert.equal(prop(pop().querySelector('.cs-b-mp-label'), 'overflow-wrap'), 'anywhere', 'a model name breaks')
        assert.equal(prop(pop().querySelector('.cs-b-mp-ehead'), 'flex-wrap'), 'wrap', 'the effort heading wraps')
        assert.equal(prop(pop().querySelector('.cs-b-mp-emodel'), 'overflow-wrap'), 'anywhere', 'the effort model name breaks')
      })
      await press(tile('Starred'))
      check('the starred list names each row\u2019s provider on a second line that wraps too', () => {
        const label = pop().querySelector('.cs-b-mp-label.two')
        assert.ok(label, 'the starred list mixes providers, so it names each row\u2019s')
        assert.equal(dom.window.getComputedStyle(label.querySelector('span')).getPropertyValue('overflow-wrap').trim(), 'anywhere')
      })
      await press(tile('ChatGPT or Codex Subscription'))
      await key('keydown', 'Escape')

      // A message sent right after a switch waits for it, the Standard reset included.
      const calls = []
      const later = []
      scenario.byMethod['config.set'] = params => {
        scenario.sets.push(params); calls.push(`${params.key}=${params.value}`)
        return new Promise(done => { later.push(() => done({ key: params.key, value: params.value })) })
      }
      scenario.byMethod['prompt.submit'] = params => { calls.push(`submit:${params.text}`); return { ok: true } }
      await open()
      await press(tile('Anthropic'))
      await press(row('claude-opus-5-5'))
      await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'make it rain')
      await click('Send', view.node.querySelector('.cs-b-comp'))
      await settle()
      check('a message sent while the switch is on its way waits for the model', () => { assert.deepEqual(calls, ['model=claude-opus-5-5 --provider anthropic --session']) })
      await act(async () => { later.shift()() }); await settle()
      check('then for the Standard reset', () => { assert.deepEqual(calls.slice(1), ['fast=normal']) })
      await act(async () => { later.shift()() }); await settle(60)
      check('and only then goes to Hermes', () => { assert.deepEqual(calls.slice(2), ['submit:make it rain']) })
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Rain added.' } }) })
      await settle()
      // A switch that fails keeps the message to send again.
      let refuse
      scenario.byMethod['config.set'] = params => { calls.push(`${params.key}=${params.value}`); return new Promise((_, fail) => { refuse = () => fail(new Error('provider refused')) }) }
      await open()
      await press(tile('ChatGPT or Codex Subscription'))
      await press(row('gpt-6.2-sol'))
      await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'add thunder')
      await click('Send', view.node.querySelector('.cs-b-comp'))
      await settle()
      await act(async () => { refuse() })
      await settle(80)
      check('when the switch fails the message is not sent, and the notice says so', () => {
        assert.ok(!calls.includes('submit:add thunder'))
        assert.match(view.node.querySelector('.cs-b-card.bad').textContent, /The model change did not go through/)
      })
      scenario.byMethod['config.set'] = plainSet; await click('Try again', view.node.querySelector('.cs-b-card.bad')); await settle(80)
      check('Try again on that notice sends the kept message', () => { assert.equal(calls.at(-1), 'submit:add thunder') })
      scenario.byMethod['prompt.submit'] = () => ({ ok: true })
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Thunder added.' } }) })
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium', fast: false } }) }); await settle()

      // No speed change while a model's cost question is open, and none reaches it after Use it.
      let costAsked = false
      scenario.byMethod['config.set'] = params => {
        scenario.sets.push(params)
        if (params.key === 'model' && !params.confirm_expensive_model) { costAsked = true; return { confirm_required: true, confirm_message: 'Opus costs more.' } }
        return { key: params.key, value: params.value }
      }
      await open()
      await press(tile('Anthropic'))
      await press(row('claude-opus-5-5'))
      await settle()
      check('while a model asks "Use it", Standard / Fast cannot be changed', () => {
        assert.ok(costAsked); assert.ok(pop().querySelector('.cs-b-mp-confirm'))
        assert.ok([...speed().querySelectorAll('button')].every(node => node.disabled))
      })
      const mark = scenario.sets.length
      await click('Fast', speed())
      await click('Use it', pop())
      await settle()
      check('so Use it switches without sending Fast to the new model', () => {
        assert.ok(!scenario.sets.slice(mark).some(set => set.key === 'fast' && set.value === 'fast'))
        assert.match(chip().textContent, /Claude Opus 5\.5/); assert.ok(!chip().querySelector('.cs-b-mp-bolt'))
      })
      await key('keydown', 'Escape')
      scenario.byMethod['config.set'] = plainSet
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium', fast: true } }) })
      await settle()

      // A narrow window: the Effort column narrows, drops its note, and the words shorten. The open panel follows a resize.
      const width = dom.window.innerWidth
      await open()
      check('the panel opens at its full width', () => { assert.ok(!pop().classList.contains('narrow')) })
      dom.window.innerWidth = 470
      await act(async () => { dom.window.dispatchEvent(new dom.window.Event('resize')) })
      check('a window made narrow while the panel is open narrows it at once', () => {
        assert.ok(pop().classList.contains('narrow')); assert.ok(!pop().classList.contains('tiny'))
        assert.ok(!pop().querySelector('.cs-b-mp-enote'))
        assert.equal(pop().querySelector('.cs-b-mp-head').textContent, 'ChatGPT or Codex Subscription· 19')
        assert.match(pop().querySelector('.cs-b-mp-manage').textContent, /^Providers$/)
      })
      await key('keydown', 'Escape')
      dom.window.innerWidth = 340
      await open()
      check('too narrow for three columns, Effort moves under the models', () => {
        const prop = (selector, name) => dom.window.getComputedStyle(pop().querySelector(selector)).getPropertyValue(name).trim()
        assert.equal(prop('.cs-b-mp-body', 'flex-wrap'), 'wrap', 'the columns wrap'); assert.equal(prop('.cs-b-mp-effort', 'flex-basis'), '100%', 'Effort takes a row of its own') })
      await key('keydown', 'Escape')
      dom.window.innerWidth = width
      await view.close()

      // New Game: the draft pick remembers fast mode and sends it with session.create, for Codex and OpenAI API models only.
      scenario.storage.buildSelected = 'new'
      scenario.storage.buildModel = { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'low' }
      const creates = []
      scenario.byMethod['session.create'] = params => {
        const n = creates.push(params)
        return { session_id: `rt-new-${n}`, stored_session_id: `st-new-${n}`, info: params, messages: [] }
      }
      const draft = await mount(page)
      await settle()
      await act(async () => { draft.node.querySelector('.cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('the draft picker shows the starred models too', () => {
        assert.ok(draft.node.querySelector('.cs-b-mp-item.starred'))
      })
      await click('Fast', draft.node.querySelector('[aria-label="Speed"]'))
      await typeInto(draft.node.querySelector('textarea[aria-label="Your game idea"]'), 'a frog racing game')
      await act(async () => { draft.node.querySelector('.cs-b-new .cs-b-send[aria-label="Start building"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('New Game makes its conversation with fast mode on, and remembers it', () => {
        assert.equal(creates.at(-1).fast, true); assert.equal(creates.at(-1).provider, 'openai-codex')
        assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'low', fast: true })
      })
      await draft.close()
      scenario.storage.buildSelected = 'new'
      scenario.storage.buildModel = { model: 'claude-opus-5-5', provider: 'anthropic', fast: true }
      const other = await mount(page)
      await settle()
      await typeInto(other.node.querySelector('textarea[aria-label="Your game idea"]'), 'a moth game')
      await act(async () => { other.node.querySelector('.cs-b-new .cs-b-send[aria-label="Start building"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('another provider never gets fast mode with session.create', () => { assert.ok(!('fast' in creates.at(-1))) })
      await other.close()
      scenario.storage.buildSelected = 'new'
      scenario.storage.buildModel = { model: 'gpt-6.2', provider: 'openai-api' }
      const api = await mount(page)
      await settle()
      await act(async () => { api.node.querySelector('.cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Fast', api.node.querySelector('[aria-label="Speed"]'))
      await typeInto(api.node.querySelector('textarea[aria-label="Your game idea"]'), 'a heron game')
      await act(async () => { api.node.querySelector('.cs-b-new .cs-b-send[aria-label="Start building"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('an OpenAI API draft with Fast makes its conversation with fast mode on', () => {
        assert.deepEqual([creates.at(-1).model, creates.at(-1).provider, creates.at(-1).fast], ['gpt-6.2', 'openai-api', true])
      })
      await api.close()
    }
  },
  ...['thumbnail', 'preview-built', 'preview-existing', 'preview-passed', 'preview-result', 'preview-status', 'recovered-preview', 'no-history', 'no-build'].map(mode => ({
    name: `page-build-player-${mode}`,
    body: async ({ act, answered, buildScenario, check, ctx, dom, emit, frameAnswersWait, mount, page, scenario, settle }) => {
      const game = frogPost({ rom: { sha256: 'w1' }, web: { sha256: 'w1' }, session: { storedId: 'st-old' }, presentedAt: 101 })
      const shelf = fields => answered({ games: [{ ...game, imageVersion: null, ...fields }] })
      buildScenario({ selected: game.id })
      const compile = !['preview-existing', 'preview-result'].includes(mode)
      const unfinished = { request: 'Show me now', notVerified: ['T1 has no result on this ROM.'] }
      const shown = { ok: true, studio: { gameId: game.id, note: null, presentedAt: 101 } }
      const args = mode.startsWith('preview-') && mode !== 'preview-result' ? { unfinished: unfinished.request } : {}
      if (mode === 'preview-result') shown.studio.preview = true
      if (mode === 'preview-built' || mode === 'preview-existing') shown.unfinished = unfinished
      const delivery = () => [
        { role: 'user', content: args.unfinished ?? 'Show the game', timestamp: 1000 },
        { role: 'assistant', content: '', timestamp: 1001, tool_calls: [
          ...(compile ? [toolCall('b', 'chromatic_rom_build')] : []), toolCall('p', 'chromatic_present_game', args)
        ] },
        ...(compile ? [{ role: 'tool', tool_call_id: 'b', content: JSON.stringify({ ok: true }), timestamp: 1010 }] : []),
        { role: 'tool', tool_call_id: 'p', content: JSON.stringify(shown), timestamp: 1011 },
        { role: 'assistant', content: 'Here it is.', timestamp: 1012 }
      ]
      const histories = {
        'preview-status': () => [
          ...delivery(),
          { role: 'user', content: 'Check browser status', timestamp: 1020 },
          { role: 'assistant', content: '', timestamp: 1021, tool_calls: [toolCall('s', 'chromatic_web_preview', { action: 'status' })] },
          { role: 'tool', tool_call_id: 's', content: JSON.stringify({ ok: true }), timestamp: 1022 },
          { role: 'assistant', content: 'Ready.', timestamp: 1023 }
        ],
        'no-history': () => [],
        'no-build': () => [{ role: 'user', content: 'What are the controls?' }, { role: 'assistant', content: 'D-pad.' }]
      }
      scenario.byMethod['session.resume'] = resumeConversation(histories[mode] ?? delivery)
      if (mode === 'recovered-preview') {
        scenario.byMethod['plugin.hermretro.presentations'] = params => params.cursorOnly
          ? { ok: true, now: 101, presentations: [] }
          : { ok: true, now: 103, presentations: [{ gameId: game.id, t: 102, buildConversation: true }] }
      }
      scenario.games = shelf(mode === 'thumbnail' ? { imageVersion: 'existing-cover' } : {})
      scenario.player = answered({ url: playerUrl(game.id), romSha256: 'w1' })
      const writes = []
      scenario.byMethod['plugin.hermretro.game_thumb'] = params => { writes.push(params); return { ok: true } }
      const captures = new Set()
      Object.defineProperty(dom.window.document, 'hidden', { configurable: true, value: false })
      const schedule = ctx.setTimeout
      ctx.setTimeout = (fn, ms) => {
        if (ms !== 3_000) return schedule(fn, ms)
        captures.add(fn)
        return () => captures.delete(fn)
      }
      const view = await mount(page)
      await settle(100)
      if (mode === 'recovered-preview') {
        // No progress events. The shelf and the last recorded step still describe an earlier delivery.
        await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Preview.' } }) })
        await settle(800)
        buildView(view.node, act, scenario).assertClosed()
      }
      await buildView(view.node, act, scenario).play()
      await settle()
      const frame = view.node.querySelector('.cs-ip iframe')
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      const message = data => act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame.contentWindow, data })))
      await act(async () => frame.dispatchEvent(new dom.window.Event('load')))
      await message({ cs: 'state', ready: true, paused: false })
      if (mode !== 'thumbnail') {
        check(`${mode} cannot supply the permanent thumbnail`, () => assert.equal(captures.size, 0))
        if (mode === 'preview-passed') {
          check('passing automatic checks leaves the preview free of warnings', () => {
            assert.ok(view.node.querySelector('.cs-b-bc'))
            assert.ok(!view.node.querySelector('.cs-b-bc-unfinished'))
          })
        }
        await view.close()
        return
      }
      check('inline capture waits for the existing artwork lookup', () => assert.equal(captures.size, 0))
      scenario.gameImage = { isError: true, error: new Error('Read failed') }
      await view.rerender()
      check('a failed lookup does not count as missing artwork', () => assert.equal(captures.size, 0))
      scenario.gameImage = answered({ ok: true, thumb: 'saved', cover: true })
      await view.rerender()
      check('an existing shelf image prevents inline capture', () => assert.equal(captures.size, 0))
      scenario.games = shelf({ imageVersion: 'rejected-cover' })
      scenario.gameImage = answered({ ok: true, thumb: null, cover: false })
      await view.rerender()
      check('a rejected cover with no fallback permits capture', () => assert.equal(captures.size, 1))
      scenario.games = shelf({ imageVersion: undefined })
      await view.rerender()
      check('an unknown artwork version cannot claim a frame', () => assert.equal(captures.size, 0))
      scenario.games = shelf({})
      await view.rerender()
      check('a playing build without artwork schedules one frame', () => assert.equal(captures.size, 1))
      scenario.games = shelf({ presentedAt: 102 })
      await view.rerender()
      check('a newer presentation on the shelf cancels a capture for the same ROM', () => assert.equal(captures.size, 0))
      scenario.games = shelf({})
      await view.rerender()
      assert.equal(captures.size, 1)
      scenario.games = shelf({ state: 'changed' })
      await view.rerender()
      check('a stale build cancels the pending capture', () => assert.equal(captures.size, 0))
      scenario.games = shelf({})
      await view.rerender()
      const png = 'data:image/png;base64,AAAA'
      globalThis.Image = class {
        set src(value) { queueMicrotask(() => value ? this.onload() : this.onerror()) }
      }
      dom.window.HTMLCanvasElement.prototype.getContext = () => ({ drawImage() {}, getImageData: () => ({ data: [0, 0, 0, 255, 1, 0, 0, 255] }) })
      dom.window.HTMLCanvasElement.prototype.toDataURL = () => png
      // This scenario supplies the reply. Keep the harness from expiring it between act calls.
      frameAnswersWait()
      let snap
      frame.contentWindow.postMessage = command => { if (command.type === 'snap') snap = command.id }
      await act(async () => { [...captures][0]() })
      await message({ cs: 'snap', id: snap, url: png })
      check('inline play saves a local thumbnail for this game', () => assert.deepEqual(writes, [{ id: game.id, png }]))
      await view.close()
    }
  })),
  {
    name: 'page-build-player-saves',
    body: async ({ act, answered, buildScenario, check, currentTab, dom, frameAnswersWait, mount, page, scenario, settle, tab }) => {
      // The Build player loads a rebuilt game by itself, and Studio's navigation leaves it, once the frame running the game
      // kept its battery save.
      const frog = frogPost({ rom: { sha256: 'w1' }, web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' } })
      const library = game => answered({ games: [{ ...game, session: { storedId: 'st-old' } }], device: { hardwareEnabled: false, skipped: true } })
      const url = 'http://127.0.0.1:4567/tok/fff666fff666/index.html'
      buildScenario({ selected: frog.id })
      scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
      scenario.byMethod['session.resume'] = resumeConversation(frogJumpMessages)
      scenario.games = library(frog)
      scenario.player = answered({ url, romSha256: 'w1', buildId: 'frog-build', title: 'Frog Post' })
      frameAnswersWait()
      const conversation = await mount(page)
      await settle(100)
      const inlineFrame = () => conversation.node.querySelector('.cs-ip iframe')
      await act(async () => { conversation.node.querySelector('.cs-b-pc-go').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()

      const flushes = []
      const says = (frame, data) => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame.contentWindow, data })) })
      const keepsSave = async frame => {
        frame.contentWindow.postMessage = command => command.type === 'flush' && flushes.push(command.id)
        globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
        await says(frame, { cs: 'listening', saves: true })
        delete globalThis.getComputedStyle
        return frame
      }
      const earlier = await keepsSave(inlineFrame())

      scenario.games = library({ ...frog, rom: { sha256: 'w2' }, web: { sha256: 'w2', builtAt: 2200, buildId: 'frog-build-2' } })
      await conversation.rerender()
      check('a rebuilt game waits for the running frame to keep its save', () => {
        assert.ok(inlineFrame() === earlier); assert.equal(flushes.length, 1)
      })
      await says(earlier, { cs: 'flushed', id: flushes[0], kept: true })
      scenario.player = answered({ url, romSha256: 'w2', buildId: 'frog-build-2', title: 'Frog Post' })
      await conversation.rerender()
      check('then the new build plays in a new frame', () => { assert.ok(inlineFrame()); assert.ok(inlineFrame() !== earlier) })

      const rebuilt = await keepsSave(inlineFrame())
      await tab('Games')
      check("Studio's navigation stays on Build until the playing frame kept its save", () => {
        assert.equal(currentTab(), 'Build'); assert.ok(inlineFrame() === rebuilt); assert.equal(flushes.length, 2)
      })
      await says(rebuilt, { cs: 'flushed', id: flushes[1], kept: true })
      await settle()
      check('then it opens the page', () => { assert.equal(currentTab(), 'Games'); assert.ok(!inlineFrame()) })
      await conversation.close()
    }
  },
  {
    name: 'page-build-play-artwork',
    body: async ({ act, answered, buildScenario, check, mount, page, scenario }) => {
      const game = frogPost({ imageVersion: 'art-version', web: { sha256: 'w1' } })
      buildScenario({ selected: game.id })
      scenario.games = answered({ games: [game] })
      const targets = new Set()
      let intersect
      globalThis.IntersectionObserver = class {
        constructor(callback) { intersect = target => callback([{ target, isIntersecting: true }]) }
        observe(node) { targets.add(node) }
        unobserve(node) { targets.delete(node) }
        disconnect() { targets.clear() }
      }

      const view = await mount(page)
      const play = () => view.node.querySelector('.cs-b-pc .cs-cart')
      const artwork = () => scenario.queries.filter(query => query.key === 'gameImage' && query.queryKey[3] === game.id).at(-1)
      const target = [...targets].find(node => play()?.contains(node))
      check('a Play card stands by with its image request disabled outside the viewport', () => {
        assert.ok(target)
        assert.equal(artwork().enabled, false)
        assert.ok(play().querySelector('img') === null, 'the Play control does not show an image')
      })

      const cover = 'data:image/png;base64,COVER'
      scenario.byMethod['plugin.hermretro.game_image'] = { ok: true, thumb: cover, cover: true }
      await act(async () => intersect(target))
      const answer = await scenario.fns.gameImage()
      scenario.gameImage = answered(answer)
      await view.rerender()
      check('the visible Play card reads and displays the versioned cover', () => {
        assert.equal(artwork().enabled, true)
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.game_image'], { id: game.id, version: game.imageVersion })
        assert.equal(play().querySelector('img').getAttribute('src'), cover)
        assert.equal(play().querySelector('img').alt, 'Frog Post cover art')
        const interval = artwork().refetchInterval
        assert.equal(interval({ state: { error: { code: 'UNAVAILABLE' } } }), 30_000)
        assert.equal(interval({ state: { error: null } }), false)
      })

      scenario.games = answered({ games: [{ ...game, imageVersion: null, cover: false }] })
      await view.rerender()
      check('a game without artwork shows no image and makes no artwork request', () => {
        assert.equal(artwork().enabled, false)
        assert.equal(play().querySelector('img') === null, true)
      })
      await view.close()
    }
  }
])
