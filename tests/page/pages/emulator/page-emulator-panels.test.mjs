import assert from 'node:assert/strict'

import { pageArt } from '../../art-fixture.mjs'
import { gamesStudio } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-emulator-side',
    body: async helpers => {
      // Play on the shelf loads Comet Drift first.
      const { act, dom, emit, host, plugin, scenario, ctx, page, click, tab, settle, button, key, mount, check, answered, complete } = helpers
      const { games, now2, studio } = await gamesStudio(helpers)
      scenario.status = answered({ ...complete, hardware_enabled: true })
      await studio.rerender()
      await tab('Games')
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
      await click('Play')

      const pageFrame = () => studio.node.querySelector('.cs-rp-stage iframe')
      const library13 = [
        { ...games[0], rom: { ...games[0].rom, sha256: 'native-one' }, web: { sha256: 'sha-one', builtAt: now2 - 60 } },
        games[1],
        { id: 'ccc333ccc333', title: 'Star Farm', source: true, projectRoot: '/home/u/ChromaticGames/StarFarm', kind: 'gbstudio', state: 'ready',
          rom: { path: '/x.gbc', sha256: 'native-star', size: 1, builtAt: now2 - 30 }, web: { sha256: 'web-star', builtAt: now2 - 30 },
          webExport: true, thumb: null, chat: { sessionId: 'stored-star', title: 'Star Farm' }, error: null }
      ]
      scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games: library13, device: { hardwareEnabled: true, skipped: false } })
      const buildStatus = id => ({ ok: true, game: library13.find(game => game.id === id), device: { hardwareEnabled: true } })
      scenario.byMethod['plugin.hermretro.game_build_status'] = params => buildStatus(params.id)
      let buildRefetches = 0
      let buildError = null
      let paneShown = true
      host.paneVisibility = () => ({ get: () => paneShown })
      scenario.gameBuildStatus = queryKey => ({
        ...answered(buildStatus(queryKey[3])),
        isError: Boolean(buildError),
        error: buildError,
        refetch: () => { buildRefetches += 1 }
      })
      // The backend answers with its own clock (here ahead of this one) and only presentations after `since`.
      const backendNow = Date.now() / 1000 + 50
      let shownByBackend = []
      scenario.byMethod['plugin.hermretro.presentations'] = params =>
        ({ ok: true, now: backendNow, presentations: shownByBackend.filter(item => params?.since == null || item.t > params.since) })
      scenario.games = answered({ games: library13, device: { hardwareEnabled: true, skipped: false } })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
      await studio.rerender()
      check('the Emulator page keeps Open beside the chat under the player, with no auto-open setting', () => {
        const row = studio.node.querySelector('.cs-rp-foot')
        assert.ok(row, 'row shown'); assert.ok(!row.querySelector('input[type=checkbox]'), 'no setting')
        assert.match(row.textContent, /when it is ready for you to try/)
        assert.ok([...row.querySelectorAll('button')].some(node => node.textContent.includes('Open beside the chat')))
        assert.ok(!/beside the chat/.test(studio.node.querySelector('.cs-rp-bar').textContent))
        assert.ok(pageFrame(), 'the page runs the game')
      })
      const finish = async (sessionId, name, result, extra = {}) => {
        await act(async () => { emit({ type: 'tool.complete', session_id: sessionId, payload: { tool_id: 't' + Math.random(), name, args: {}, result, ...extra } }) })
        await settle()
      }
      const built = { structuredContent: { success: true }, player: { ready: true }, nextStep: 'call chromatic_present_game' }
      const presented = (gameId, title, note = null, presentedAt = Math.random()) =>
        ({ ok: true, studio: { gameId, playerUrl: `http://127.0.0.1:4567/tok/${gameId}/index.html`, title, note, presentedAt }, message: 'Shown to the user beside the chat.' })
      await finish('rt-comet', 'chromatic_rom_build', { isError: true, error: 'compile failed' })
      await finish('rt-comet', 'chromatic_rom_build', built)
      await finish('rt-comet', 'chromatic_web_preview', { structuredContent: { success: true, url: 'http://e/' } })
      // A build result from an older backend that still names the Studio player opens nothing either.
      await finish('rt-comet', 'chromatic_rom_build', { ...built, studioGameId: 'aaa111aaa111', studioPlayerUrl: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html' })
      await finish('rt-comet', 'chromatic_present_game', { ok: false, code: 'BUILD_FIRST', error: 'Run chromatic_rom_build first.' })
      await finish('rt-comet', 'chromatic_present_game', presented('aaa111aaa111', 'Comet Drift'), { error: 'tool failed' })
      await finish('rt-comet', 'chromatic_emulator_step', presented('aaa111aaa111', 'Comet Drift'))
      check('build completion opens NOTHING (nor failed presents or other tools)', () => { assert.equal(scenario.workspaces.length, 0); assert.ok(pageFrame()) })
      await finish('rt-comet', 'chromatic_present_game', presented('aaa111aaa111', 'Comet Drift', 'Try the double jump on the second ledge.', 101))
      const tabs = () => scenario.workspaces.filter(tab => !tab.closed)
      check('chromatic_present_game opens one tab docked right of the chat, titled after the game', () => {
        assert.equal(scenario.workspaces.length, 1)
        const [tab] = scenario.workspaces
        assert.equal(tab.id, 'hermretro.emulator.aaa111aaa111'); assert.equal(tab.options.title, 'Emulator · Comet Drift')
        assert.deepEqual(tab.options.dock, { pane: 'workspace', pos: 'right' }); assert.equal(typeof tab.options.render, 'function')
      })
      const side = await mount({ render: scenario.workspaces[0].options.render })
      const sideFrame = () => side.node.querySelector('.cs-rp-stage iframe')
      const sideReload = () => scenario.queries.filter(query => query.key === 'player' && query.queryKey?.[2] === 'side').at(-1)?.queryKey?.[4]
      const sideRequest = () => scenario.queries.filter(query => query.key === 'player' && query.queryKey[2] === 'side').at(-1).queryKey
      const sideStatus = () => scenario.queries.filter(query => query.key === 'gameBuildStatus' && query.queryKey[2] === 'side').at(-1)
      const pageStatus = () => scenario.queries.filter(query => query.key === 'gameBuildStatus' && query.queryKey[2] !== 'side').at(-1)
      await studio.rerender()
      check('one live player: the presented tab runs the game, the page says where it is', () => {
        assert.ok(sideFrame(), 'the tab runs the player'); assert.equal(sideFrame().getAttribute('src'), 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html')
        assert.ok(!pageFrame(), 'the page dropped its frame'); assert.match(studio.node.textContent, /Playing beside the chat/)
        assert.equal(pageStatus().refetchInterval, false)
        assert.equal(pageStatus().enabled, true)
        assert.ok([...studio.node.querySelectorAll('button')].some(node => node.textContent.includes('Bring it here')))
        assert.match(side.node.textContent, /Ask Hermes/); assert.match(side.node.textContent, /Captures/); assert.match(side.node.textContent, /Keyboard/)
        const install = [...side.node.querySelectorAll('.cs-rp-bar button')].find(node => node.textContent.includes('Install'))
        assert.ok(install, 'the real Install contribution renders in the tab\u2019s bar'); assert.ok(!install.disabled, 'with hardware on and the game built')
      })
      check('the emulator tab covers the host artwork with the editor colour', () => {
        assert.equal(dom.window.getComputedStyle(side.node.querySelector('.cs-side')).background, 'var(--ui-bg-editor)')
      })
      check('the note appears as a slim line above the player in the tab', () => {
        const note = side.node.querySelector('.cs-side-note')
        assert.ok(note, 'note shown'); assert.match(note.textContent, /Try the double jump on the second ledge\./)
        const order = [...side.node.querySelector('.cs-side').children]
        assert.ok(order.indexOf(note) < order.indexOf(side.node.querySelector('.cs-rp-stage')), 'above the player')
      })
      check("the tab compares the web export's own ROM: a fresh build is not reported as rebuilt", () => { assert.ok(!side.node.textContent.includes('Hermes rebuilt')) })
      await side.rerender()
      await scenario.fns.gameBuildStatus()
      check('the tab polls only its own game', () => {
        assert.equal(sideStatus().enabled, true)
        assert.equal(sideStatus().refetchInterval, 5_000)
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.game_build_status'], { id: 'aaa111aaa111', summary: true })
        assert.ok(!scenario.queries.some(query => query.key === 'games' && query.queryKey[2] === 'side'))
      })
      const loadedFrame = sideFrame()
      const readyGame = library13[0]
      library13[0] = { ...readyGame, web: null, rom: { ...readyGame.rom, sha256: 'native-sha' } }
      await side.rerender()
      check('the tab keeps playing without a rebuild banner when only the native ROM is known', () => {
        assert.ok(!side.node.textContent.includes('Hermes rebuilt'))
        assert.ok(sideFrame() === loadedFrame, 'the side tab keeps its loaded iframe')
      })
      library13[0] = readyGame
      const firstSideRequest = sideRequest()
      const beforeInactive = buildRefetches
      await click('Bring it here', studio.node)
      check('Bring it here moves the game back to the page and the tab shows a placeholder', () => {
        assert.ok(pageFrame()); assert.ok(!sideFrame()); assert.match(side.node.textContent, /Playing in hermretro/)
        assert.equal(pageStatus().refetchInterval, 5_000)
      })
      await finish('rt-comet', 'chromatic_rom_build', built)
      check('a side tab without ownership neither polls nor refetches on builds', () => {
        assert.equal(sideStatus().enabled, false)
        assert.equal(sideStatus().refetchInterval, false)
        assert.equal(buildRefetches, beforeInactive)
      })
      await click('Bring it here', side.node)
      check('bringing playback back re-enables the side check and refreshes immediately', () => {
        assert.ok(sideFrame()); assert.ok(!pageFrame())
        assert.equal(sideStatus().enabled, true)
        assert.equal(buildRefetches, beforeInactive + 1)
        assert.notDeepEqual(sideRequest(), firstSideRequest, 'a returning frame asks for a fresh player URL')
      })
      paneShown = false
      await side.rerender()
      await finish('rt-comet', 'chromatic_rom_build', built)
      check('a hidden side tab does not poll or refetch while it owns playback', () => {
        assert.equal(sideStatus().enabled, false)
        assert.equal(sideStatus().refetchInterval, false)
        assert.equal(buildRefetches, beforeInactive + 1)
      })
      paneShown = true
      await side.rerender()
      check('showing the live side tab refreshes its status again', () => {
        assert.equal(sideStatus().refetchInterval, 5_000)
        assert.equal(buildRefetches, beforeInactive + 2)
      })
      await tab('Games'); await tab('Emulator')
      check('visiting the Emulator page again does not take (and restart) the game playing beside the chat', () => {
        assert.ok(sideFrame()); assert.ok(!pageFrame()); assert.match(studio.node.textContent, /Playing beside the chat/)
      })
      const sidePosted = []
      sideFrame().contentWindow.postMessage = message => sidePosted.push(message)
      await key('keydown', 'ArrowRight', dom.window.document.body)
      check('beside the chat, keys typed in the chat do not reach the game', () => { assert.equal(sidePosted.length, 0) })
      await act(async () => { side.node.querySelector('.cs-rp-bar').dispatchEvent(new dom.window.Event('pointerdown', { bubbles: true })) })
      await key('keydown', 'ArrowRight', dom.window.document.body)
      check('after a click in the tab, they do', () => { assert.deepEqual(sidePosted.filter(m => m.type === 'key').map(m => m.key), ['ArrowRight']) })
      check("what lies over the player is inside its stage", () => assert.ok(side.node.querySelector('.cs-rp-stage > .cs-rp-over') !== null, 'no layer in the stage'))
      await act(async () => { side.node.querySelector('.cs-side-note-x').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('the note can be dismissed', () => { assert.ok(!side.node.querySelector('.cs-side-note')) })
      const reloadBefore = sideReload()
      const frameBefore = sideFrame()
      const refetchBefore = buildRefetches
      library13[0] = { ...library13[0], web: { sha256: 'sha-two', builtAt: now2 } }
      await finish('rt-comet', 'chromatic_rom_build', built)
      await side.rerender()
      check('a rebuild without a presentation opens nothing and shows the rebuilt banner in the open tab, without reloading', () => {
        assert.equal(scenario.workspaces.length, 1); assert.equal(scenario.workspaces[0].fronted ?? 0, 0)
        assert.match(side.node.querySelector('.cs-rp-over').textContent, /Hermes rebuilt Comet Drift/); assert.match(side.node.textContent, /Load the new build/)
        assert.equal(sideReload(), reloadBefore); assert.ok(sideFrame() === frameBefore, 'the player frame is retained')
        assert.equal(buildRefetches, refetchBefore + 1)
      })
      const statusMethod = 'plugin.hermretro.game_build_status'
      scenario.byMethod[statusMethod] = { ok: false, code: 'UNAVAILABLE', error: 'could not read the ROM' }
      buildError = await scenario.fns.gameBuildStatus().catch(error => error)
      assert.match(buildError.message, /could not read the ROM/)
      await side.rerender()
      check('a failed side status refresh hides the cached rebuild action and keeps the frame', () => {
        assert.ok(!side.node.textContent.includes('Load the new build'))
        assert.ok(sideFrame() === frameBefore, 'the side tab keeps its iframe')
      })
      scenario.byMethod[statusMethod] = params => buildStatus(params.id)
      buildError = null
      await side.rerender()
      check('a successful side status refresh restores the rebuild action', () => { assert.match(side.node.textContent, /Load the new build/) })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-two', title: 'Comet Drift' })
      await finish('rt-comet', 'chromatic_present_game', presented('aaa111aaa111', 'Comet Drift', 'Now the ledge is lower: try it again.', 102))
      await side.rerender()
      check('presenting again fronts the same tab and loads the newest build directly, with the new note', () => {
        assert.equal(tabs().length, 1); assert.equal(scenario.workspaces.length, 1); assert.equal(scenario.workspaces[0].fronted, 1)
        assert.equal(sideReload(), reloadBefore + 1, 'player asked again'); assert.ok(sideFrame() !== frameBefore, 'new frame')
        assert.ok(!side.node.textContent.includes('Hermes rebuilt'), 'no banner: it is the newest build')
        assert.match(side.node.querySelector('.cs-side-note').textContent, /Now the ledge is lower/)
      })
      await finish('rt-comet', 'chromatic_present_game', presented('aaa111aaa111', 'Comet Drift', 'Now the ledge is lower: try it again.', 102))
      check('the same presentation heard twice is acted on once', () => { assert.equal(scenario.workspaces[0].fronted, 1); assert.equal(sideReload(), reloadBefore + 1) })
      await click('Open beside the chat', studio.node)
      check("the user's own Open beside the chat on the Emulator page still works", () => {
        assert.equal(tabs().length, 1); assert.equal(scenario.workspaces[0].fronted, 2)
      })
      await act(async () => { scenario.workspaces[0].close() })
      await side.close()
      await studio.rerender()
      check('closing the tab frees the game: the Emulator page takes it back', () => { assert.ok(pageFrame()); assert.equal(tabs().length, 0) })
      await finish('rt-comet', 'chromatic_rom_build', built)
      check('later builds never reopen a closed tab', () => { assert.equal(scenario.workspaces.length, 1) })
      await finish('stored-star', 'chromatic_present_game', presented('ccc333ccc333', 'Star Farm', null, backendNow + 0.25))
      check('presenting another game opens its own tab', () => {
        assert.equal(scenario.workspaces.length, 2); assert.equal(scenario.workspaces[1].options.title, 'Emulator · Star Farm')
      })
      const star = await mount({ render: scenario.workspaces[1].options.render })
      check('no note → no note line', () => { assert.ok(!star.node.querySelector('.cs-side-note')) })
      await act(async () => { scenario.workspaces[1].close() })
      await star.close()
      const openWorkspace = host.openWorkspace
      delete host.openWorkspace
      library13.push({ ...library13[2], id: 'ddd444ddd444', title: 'Moon Garden', chat: { sessionId: 'stored-moon' } })
      await finish('rt-moon', 'chromatic_present_game', presented('ddd444ddd444', 'Moon Garden', 'Hi', 104))
      await studio.rerender()
      check('on a desktop without openWorkspace nothing breaks: no tab, the page keeps its player, no Open beside the chat', () => {
        assert.equal(scenario.workspaces.length, 2); assert.ok(pageFrame()); assert.ok(!button('Open beside the chat'))
      })
      host.openWorkspace = openWorkspace
      // A gateway with tool progress off sends no tool.complete: turn ends ask `presentations` instead.
      plugin.register({ ...ctx, registerMany: () => {} })
      const opened = scenario.workspaces.length
      const turnEnd = async sessionId => { await act(async () => { emit({ type: 'message.complete', session_id: sessionId, payload: {} }) }); await settle() }
      await turnEnd('rt-x')
      check('a turn end with no new presentation opens nothing, and asks with a since timestamp', () => {
        assert.equal(scenario.workspaces.length, opened)
        assert.equal(typeof scenario.paramsByMethod['plugin.hermretro.presentations']?.since, 'number')
      })
      library13.push({ ...library13[2], id: 'eee555eee555', title: 'Night Owl', chat: { sessionId: 'stored-owl' }, web: { sha256: 'owl-1', builtAt: now2 + 5 } })
      library13[0] = { ...library13[0], web: { sha256: 'sha-three', builtAt: now2 + 6 } }
      await turnEnd('rt-owl')
      check('a turn end after a build alone (no presentation) opens nothing', () => { assert.equal(scenario.workspaces.length, opened) })
      shownByBackend = [{ gameId: 'eee555eee555', title: 'Night Owl', t: backendNow + 0.5, note: 'Find the owl', sessionId: 'rt-owl' }]
      await turnEnd('rt-owl')
      check('presentations fallback: a turn end that finds a presentation opens it beside the chat', () => {
        assert.equal(scenario.workspaces.length, opened + 1); assert.equal(scenario.workspaces.at(-1).options.title, 'Emulator · Night Owl')
        assert.equal(scenario.paramsByMethod['plugin.hermretro.presentations'].since, backendNow - 1, 'since follows the backend clock')
      })
      await turnEnd('rt-owl')
      check('the fallback never repeats a presentation it already acted on', () => {
        assert.equal(scenario.workspaces.length, opened + 1); assert.equal(scenario.workspaces.at(-1).fronted ?? 0, 0)
      })
      shownByBackend = [{ gameId: 'ccc333ccc333', title: 'Star Farm', t: backendNow + 0.25, note: null }]
      await turnEnd('rt-star')
      check('nor one first heard through tool.complete', () => { assert.equal(scenario.workspaces.length, opened + 1) })
      shownByBackend = [{ gameId: 'bbb222bbb222', title: 'Robo Run', t: backendNow + 0.75, note: null, sessionId: 'rt-other', thisProfile: false }]
      await turnEnd('rt-owl')
      check('a presentation made in another Hermes profile is not acted on here', () => {
        assert.equal(scenario.workspaces.length, opened + 1); assert.ok(!scenario.workspaces.some(tab => /Robo Run/.test(tab.options.title)))
      })
      // After a restart the page no longer knows which chats are Build conversations; the backend still does.
      shownByBackend = [{ gameId: 'ddd444ddd444', title: 'Ace Arena', t: backendNow + 0.8, note: null, sessionId: 'rt-ace', thisProfile: true, buildConversation: true }]
      await turnEnd('rt-ace')
      await finish('rt-ace2', 'chromatic_present_game', { ok: true, studio: { gameId: 'ddd444ddd444', title: 'Ace Arena', note: null, presentedAt: 202, buildConversation: true } })
      check("a game's own Build conversation presenting it opens nothing beside the chat (the Build page plays it)", () => {
        assert.equal(scenario.workspaces.length, opened + 1); assert.ok(!scenario.workspaces.some(tab => /Ace Arena/.test(tab.options.title)))
      })
      await act(async () => { scenario.workspaces.at(-1).close() })
      delete scenario.byMethod['plugin.hermretro.presentations']
      await turnEnd('rt-old')
      check('an older backend without the presentations RPC breaks nothing', () => { assert.equal(scenario.workspaces.length, opened + 1) })

      await click('Open beside the chat', studio.node)
      const asking = await mount({ render: scenario.workspaces.at(-1).options.render })
      const askingFrame = asking.node.querySelector('iframe').contentWindow
      askingFrame.postMessage = ({ type, id }) => {
        if (type === 'snap') {
          dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: askingFrame, data: { cs: 'snap', id } }))
        }
      }
      await studio.close()
      scenario.navigations.length = 0; scenario.calls.length = 0
      await click('Ask Hermes', asking.node)
      check('Ask Hermes beside the chat opens the game on Build, never a Hermes chat', () => {
        assert.deepEqual(scenario.navigations, ['/hermretro/'])
        assert.equal(scenario.storage.page, 'build'); assert.equal(scenario.storage.buildSelected, library13[0].id)
        assert.ok(!scenario.calls.some(call => ['openSession', 'newChat', 'insert'].includes(call[0])))
      })
      await asking.close()
    }
  },
  {
    name: 'page-emulator-tool-panel',
    body: async helpers => {
      // The emulator beside the chat as a tab of Hermes's tool panel; Play on the shelf loads Comet Drift first.
      const { act, answered, check, click, complete, dom, emit, frameAnswersWait, host, mount, scenario, settle, tab } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const watchers = []
      globalThis.ResizeObserver = class {
        constructor(report) { this.report = report; watchers.push(this) }
        observe() {}
        disconnect() { watchers.splice(watchers.indexOf(this), 1) }
      }
      const measure = async width => {
        await act(async () => { watchers.forEach(watcher => watcher.report([{ contentRect: { width } }])) })
        await settle()
      }
      dom.window.document.documentElement.dataset.shell = 'portal'
      scenario.status = answered({ ...complete, hardware_enabled: true })
      scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games, device: { hardwareEnabled: true, skipped: false } })
      scenario.gameBuildStatus = queryKey => ({ ...answered({ ok: true, game: games.find(game => game.id === queryKey[3]), device: { hardwareEnabled: true } }), refetch: () => {} })
      scenario.byMethod['plugin.hermretro.presentations'] = () => ({ ok: true, now: Date.now() / 1000, presentations: [] })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
      host.paneVisibility = () => ({ get: () => true })
      await studio.rerender()
      await tab('Games')
      await click('Play')
      const pageFrame = () => studio.node.querySelector('.cs-rp-stage iframe')
      const away = () => /Playing beside the chat/.test(studio.node.textContent)
      check('the Emulator page plays the game', () => { assert.ok(pageFrame()); assert.ok(!away()) })

      const playing = pageFrame()
      await act(async () => {
        emit({ type: 'tool.complete', session_id: 'rt-other', payload: { tool_id: 't-1', name: 'chromatic_present_game', args: {},
          result: { ok: true, studio: { gameId: games[0].id, playerUrl: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', title: 'Comet Drift', note: null, presentedAt: 1 } } } })
      })
      await settle()
      check('a game presented from a chat opens its tab in the tool panel', () => {
        assert.equal(scenario.workspaces.length, 1)
        const { dock, surface, tabLead } = scenario.workspaces[0].options
        assert.equal(surface, 'tool-panel'); assert.equal(dock, undefined); assert.equal(tabLead().props.name, 'play')
      })
      const side = await mount({ render: scenario.workspaces[0].options.render })
      await settle()
      const sideFrame = () => side.node.querySelector('.cs-rp-stage iframe')
      check('the mounted tab, not measured yet, leaves the game on the page', () => {
        assert.ok(pageFrame() === playing, 'the same frame'); assert.ok(!away()); assert.ok(!sideFrame())
      })
      await measure(0)
      check('a tab Hermes does not display leaves the game on the page', () => {
        assert.ok(pageFrame() === playing, 'the same frame'); assert.ok(!away()); assert.ok(!sideFrame())
      })
      await measure(352)
      await studio.rerender()
      check('once its box is on screen the tab takes the game', () => { assert.ok(sideFrame()); assert.ok(away()); assert.ok(!pageFrame()) })

      await measure(0)
      await click('Bring it here')
      check('Bring it here moves the game back to the page', () => { assert.ok(pageFrame()); assert.ok(!sideFrame()) })
      frameAnswersWait()
      const keeping = pageFrame()
      const flushes = []
      const frameSays = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: keeping.contentWindow, data })) })
      keeping.contentWindow.postMessage = command => command.type === 'flush' && flushes.push(command.id)
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      await frameSays({ cs: 'listening', saves: true })
      delete globalThis.getComputedStyle
      await click('Open beside the chat')
      check("Open beside the chat leaves the page once the game's battery save is kept", () => {
        assert.deepEqual([scenario.navigations, flushes.length], [[], 1]); assert.ok(pageFrame() === keeping)
      })
      await frameSays({ cs: 'flushed', id: flushes[0], kept: true })
      check('Open beside the chat goes to the chat, and the game stays until the tab is on screen', () => {
        assert.deepEqual(scenario.navigations, ['/']); assert.ok(pageFrame())
      })
    }
  },
  {
    name: 'page-chromatic-setup',
    body: async helpers => {
      const { scenario, dom, act, click, tab, settle, check } = helpers
      const { studio } = await gamesStudio(helpers)
      await tab('Games')
      const doc = dom.window.document
      const actions = []
      const download = { name: '@modretro/chromatic-cli-darwin-arm64', version: '1.2.1', sha256: 'a'.repeat(64), terms: 'https://modretro.com/eula', bytes: 3464189 }
      let plan = { ok: true, download, hardware_enabled: false }
      let install = () => ({ ok: false, error: 'Checksum mismatch' })
      let enable = false
      let scan
      scenario.byMethod['plugin.hermretro.device_install'] = params => {
        actions.push(params.action)
        if (params.action === 'prepare') return plan
        if (params.action === 'devices') return scan?.promise ?? { ok: true, session: 'one', devices: [{ choice: 'a', player: 1 }] }
        if (params.action === 'confirm') return { ok: true, title: 'Comet Drift', confirm: 'single-use', sha256: 'ab'.repeat(32), sizeBytes: 1024 }
        return { ok: true }
      }
      scenario.byMethod['plugin.hermretro.device_software'] = params => {
        actions.push(params.action)
        return install()
      }
      scenario.byMethod['plugin.hermretro.plugin_setting'] = params => {
        actions.push(params)
        return { ok: true, settings: { hardware_enabled: enable } }
      }
      const start = async () => {
        actions.length = 0
        const card = [...doc.querySelectorAll('.cs-gcard')].find(card => card.textContent.includes('Comet Drift'))
        await act(async () => card.querySelector('.caret').click())
        await click('Install on Chromatic', card)
        await settle()
      }
      const accept = async () => {
        await act(async () => doc.querySelector('input[type=checkbox]').click())
        await click('Accept & install')
        await settle()
      }
      await start()
      check('first use requires a separate hardware opt-in before acceptance', () => {
        assert.equal(doc.querySelector('input[type=checkbox]').checked, false)
        assert.ok([...doc.querySelectorAll('button')].find(button => button.textContent === 'Accept & install').disabled)
      })
      await click('Cancel', doc.querySelector('[role=dialog]'))
      assert.deepEqual(actions, ['prepare'])
      await start()
      await accept()
      check('a failed download leaves hardware off and never scans', () => {
        assert.deepEqual(actions, ['prepare', 'install'])
        assert.equal(scenario.notices.at(-1).message, 'Checksum mismatch')
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.device_software'], { action: 'install', reviewed: download, acceptVendorTerms: true })
      })
      const setting = { key: 'hardware_enabled', value: true }
      plan = { ...plan, download: null }
      await start()
      await click('Enable hardware tools')
      await settle()
      check('a verified copy needs no download and a switch that stays off prevents discovery', () => {
        assert.deepEqual(actions, ['prepare', setting])
      })
      plan = { ...plan, download }
      install = () => ({ ok: true, installed: true })
      enable = true
      await start()
      await accept()
      check('successful setup continues through discovery but still requires the separate game confirmation', () => {
        assert.deepEqual(actions, ['prepare', 'install', setting, 'devices', 'confirm'])
        assert.match(doc.querySelector('.cs-flash').textContent, /Comet Drift.*SHA-256.*erases/)
        assert.deepEqual(scenario.inserted, [])
      })
      await click('Cancel', doc.querySelector('[role=dialog]'))
      plan = { ok: true, hardware_enabled: true, download: null }
      await start()
      await act(async () => {
        scenario.connectionId = 'other'
        scenario.connectionId = null
      })
      await settle()
      check('returning to the same profile releases the old confirmation without writing', () => {
        assert.deepEqual(actions, ['prepare', 'devices', 'confirm', 'cancel'])
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.device_install'], { action: 'cancel', session: 'one' })
        assert.ok(!doc.querySelector('.cs-flash'))
      })
      scan = Promise.withResolvers()
      await start()
      await act(async () => { scenario.connectionId = 'elsewhere' })
      await act(async () => scan.resolve({ ok: true, session: 'late', devices: [{ choice: 'a' }] }))
      await settle()
      assert.deepEqual(actions, ['prepare', 'devices'], 'no cancellation on the other connection')
      await act(async () => { scenario.connectionId = null })
      await settle()
      check('a scan that finishes while away releases only its session on return', () => {
        assert.deepEqual(actions, ['prepare', 'devices', 'cancel'])
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.device_install'], { action: 'cancel', session: 'late' })
      })
      plan = { ok: true, hardware_enabled: false, download }
      const held = Promise.withResolvers()
      install = () => held.promise
      await start()
      await accept()
      await act(async () => {
        scenario.connectionId = 'other'
        scenario.connectionId = null
        held.resolve({ ok: true, installed: true })
      })
      await settle()
      check('switching away and back during the download cannot enable hardware or scan', () => {
        assert.deepEqual(actions, ['prepare', 'install'])
      })
      await studio.close()
    }
  },
  {
    name: 'page-emulator-side-art', liveQueries: ['page-art'],
    body: async ({ act, check, dom, emit, mount, scenario, settle, answered }) => {
      const PAGE_ART = 'plugin.hermretro.page_art'
      const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, state: 'ready', webExport: true }
      scenario.gameBuildStatus = answered({ ok: true, game, device: { hardwareEnabled: false } })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
      let answer
      scenario.byMethod[PAGE_ART] = () => new Promise(resolve => { answer = resolve })
      await act(async () => {
        emit({
          type: 'tool.complete',
          session_id: 'rt-side-art',
          payload: {
            tool_id: 't-side-art',
            name: 'chromatic_present_game',
            args: {},
            result: { ok: true, studio: { gameId: game.id, playerUrl: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', title: game.title, note: 'Check the jump.', presentedAt: 200 } }
          }
        })
      })
      await settle()
      assert.equal(scenario.workspaces.length, 1)
      const side = await mount({ render: scenario.workspaces[0].options.render })
      await settle()
      check('the side emulator holds behind Working while page_art is pending', () => {
        assert.equal(scenario.calls.filter(([, method]) => method === PAGE_ART).length, 1)
        assert.ok(side.node.querySelector('.cs-side > .cs-watch'))
        assert.ok(!side.node.querySelector('.cs-rp-bar'))
        assert.ok(!side.node.querySelector('.cs-side-note'))
        assert.ok(!side.node.querySelector('.cs-rp-stage'))
      })
      await act(async () => { answer(pageArt()) })
      await settle()
      check('the side emulator draws its bar, note, stage and deferred stylesheet once page_art arrives', () => {
        assert.ok(!side.node.querySelector('.cs-side > .cs-watch'))
        assert.ok(side.node.querySelector('.cs-rp-bar'))
        assert.ok(side.node.querySelector('.cs-side-note'))
        assert.ok(side.node.querySelector('.cs-rp-stage'))
        assert.ok((dom.window.document.getElementById('hermretro-page-style')?.textContent ?? '').includes('.cs-side{'))
      })
      await side.close()
    }
  }
])
