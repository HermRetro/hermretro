import assert from 'node:assert/strict'

import { registerAliases } from '../../aliases.mjs'
import { gamesStudio } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-emulator',
    body: async helpers => {
      registerAliases()
      const { EMULATOR_CSS } = await import('#pages/emulator/emulator.css.js')
      const { act, dom, plugin, scenario, page, text, click, nav, tab, currentTab, settle, button, key, check, answered, notLoaded, complete } = helpers
      const { games, studio } = await gamesStudio(helpers)
      scenario.status = answered({ ...complete, hardware_enabled: true })
      await studio.rerender()
      // The Emulator never shows an empty page: with nothing of the user's to play it loads the demo cartridge.
      scenario.games = answered({ games: [], demo: { id: 'demo', title: 'Hello Color', kind: 'gbdk', note: 'ModRetro example' }, device: { hardwareEnabled: true, skipped: false } })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/demo/index.html', romSha256: 'sha-demo', title: 'Hello Color', demo: true })
      scenario.byMethod['plugin.hermretro.player'] = params => ({ url: `http://127.0.0.1:4567/tok/${params.id}/index.html` })
      await tab('Emulator')
      check('an empty library still shows the player: the demo cartridge in a sandboxed frame', () => {
        const demoFrame = dom.window.document.querySelector('.cs-rp-stage iframe')
        assert.ok(demoFrame, 'the player frame is shown')
        assert.equal(demoFrame.getAttribute('src'), 'http://127.0.0.1:4567/tok/demo/index.html')
        assert.equal(demoFrame.getAttribute('data-sandbox'), 'allow-scripts allow-downloads')
      })
      await scenario.fns.player()
      check('the player RPC is asked for the demo id', () => { assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.player'], { id: 'demo' }) })
      check('the bar above the player holds only its controls: no profile line, and no Install for the demo', () => {
        assert.ok(!dom.window.document.querySelector('.cs-top-profile')); assert.ok(!button('Install')); assert.match(text(), /Ask Hermes/)
      })
      check('every bar button keeps an accessible name when a narrow pane hides its label (.cs-lbl)', () => {
        const bar = dom.window.document.querySelector('.cs-rp-bar')
        for (const name of ['Ask Hermes', 'Captures', 'Full screen']) {
          assert.ok(bar.querySelector(`button[aria-label="${name}"]`), `${name} has an aria-label`)
        }
        assert.ok([...bar.querySelectorAll('.cs-lbl')].some(node => node.textContent === 'Captures'))
      })
      scenario.player = notLoaded
      await tab('Games')
      await tab('Emulator')
      check('an old backend without the player RPC: a compact notice with the reason and Refresh, above an empty device area', () => {
        const note = dom.window.document.querySelector('.cs-rp-note')
        assert.ok(note, 'notice shown')
        assert.match(note.textContent, /This profile is running an older copy of the hermretro backend\. Reload the plugin \(Hermes Market › Plugins, switch it off and on\) and press Refresh\./)
        assert.ok([...note.querySelectorAll('button')].some(node => node.textContent.includes('Refresh')))
        const stage = dom.window.document.querySelector('.cs-rp-stage')
        assert.ok(note.compareDocumentPosition(stage) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING, 'the notice sits above the device area')
        assert.ok(stage.querySelector('.cs-rp-void')); assert.ok(!stage.querySelector('iframe'))
      })
      scenario.player = { isError: true, isFetching: false, error: new Error('gateway timed out') }
      await studio.rerender()
      check('any other player failure shows its real reason in the same notice', () => {
        assert.match(dom.window.document.querySelector('.cs-rp-note').textContent, /gateway timed out/)
      })
      delete scenario.byMethod['plugin.hermretro.player']
      scenario.player = { isPending: true }
      await tab('Games')
      scenario.games = answered({ games, gamesDir: '/home/u/.hermes/hermretro/games', device: { hardwareEnabled: true, skipped: false } })
      await studio.rerender()

      // Emulator: Play on the shelf opens ModRetro's player in a sandboxed frame.
      await tab('Games')
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
      await click('Play')
      const frame = () => dom.window.document.querySelector('.cs-rp-stage iframe')
      check('Play switches to the Emulator page and loads the player RPC url in a sandboxed frame', () => {
        assert.equal(currentTab(), 'Emulator')
        assert.equal(frame().getAttribute('src'), 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html')
        assert.equal(frame().getAttribute('data-sandbox'), 'allow-scripts allow-downloads')
        assert.match(text(), /Ask Hermes/); assert.match(text(), /Captures/); assert.match(text(), /Keyboard/)
        assert.ok(!text().includes('Hermes rebuilt'))
        // A user game gets the bar's Install contribution; the demo cartridge above does not.
        assert.ok([...dom.window.document.querySelectorAll('.cs-rp-bar button')].some(node => node.textContent.includes('Install')))
      })
      const stage = () => dom.window.document.querySelector('.cs-rp-stage')
      const says = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data })) })
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      check('the loading frame stays unseen behind the starting line', () => {
        assert.equal(stage().dataset.shown, undefined); assert.match(stage().textContent, /Starting the player for Comet Drift/)
      })
      const starting = frame()
      await says({ cs: 'listening' })
      check('a frame that only listens is not shown yet', () => assert.equal(stage().dataset.shown, undefined))
      await says({ cs: 'state', paused: false })
      check('the frame is shown once its player is drawn, without loading again', () => {
        assert.equal(stage().dataset.shown, 'true'); assert.doesNotMatch(stage().textContent, /Starting the player/); assert.ok(frame() === starting)
      })
      const toggleSettings = () => act(async () => { dom.window.document.querySelector('.cs-opt-gear').click() })
      await toggleSettings()
      check('Settings overlays the same visible player without giving it input', () => {
        assert.equal(currentTab(), 'Emulator')
        assert.ok(frame() === starting && frame().closest('[inert]'))
        assert.equal(dom.window.getComputedStyle(frame()).visibility, 'visible')
      })
      await toggleSettings()
      assert.ok(frame() === starting && !frame().closest('[inert]'), 'closing Settings keeps the game loaded')
      const unseen = helpers.holdTimers(8_000)
      await says({ cs: 'listening' })
      check('a new document in the same frame starts unseen again, hidden at once', () => {
        assert.equal(stage().dataset.shown, undefined)
        assert.doesNotMatch(EMULATOR_CSS.match(/\.cs-rp-stage > iframe \{[^}]*\}/)[0], /transition/)
        assert.match(EMULATOR_CSS.match(/\.cs-rp-stage\[data-shown\] > iframe \{[^}]*\}/)[0], /transition: opacity/)
      })
      await unseen.fire()
      check('a silent frame stays behind a retry action until the player reports', () => {
        assert.equal(stage().dataset.shown, undefined)
        assert.ok(button('Retry', stage()))
      })
      await says({ cs: 'state', paused: false })
      check('a late report leaves the shown frame as it is', () => { assert.equal(stage().dataset.shown, 'true'); assert.ok(frame() === starting) })
      assert.ok(!button('Retry', stage()))
      helpers.frameAnswersWait()
      await says({ cs: 'listening', saves: true })
      const commands = []
      frame().contentWindow.postMessage = command => commands.push(command)
      await unseen.fire()
      await click('Retry', stage())
      const flush = commands.find(command => command.type === 'flush')
      assert.ok(flush && frame() === starting)
      await says({ cs: 'flushed', id: flush.id, kept: false })
      await settle()
      check('a refused save leaves the original player and a working retry', () => {
        assert.ok(frame() === starting)
        assert.ok(!button('Retry', stage()).disabled)
      })
      await click('Retry', stage())
      const retryId = commands.findLast(command => command.type === 'flush').id
      assert.notEqual(retryId, flush.id)
      await says({ cs: 'flushed', id: retryId, kept: true })
      await settle()
      check('retry replaces just the stalled frame, even when the server returns the same URL', () => {
        assert.ok(frame() && frame() !== starting)
        assert.equal(stage().dataset.shown, undefined)
      })
      await says({ cs: 'state' })
      delete globalThis.getComputedStyle
      const loadedFrame = frame()
      const unreadable = { ok: true, game: { ...games[0], web: null, rom: { sha256: 'native-sha' } } }
      scenario.gameBuildStatus = answered(unreadable)
      await studio.rerender()
      check('an unreadable web ROM never compares the native ROM with the playing web copy', () => {
        assert.ok(!text().includes('Hermes rebuilt'))
        assert.ok(frame() === loadedFrame, 'the player keeps its loaded iframe')
      })
      const unavailable = { ok: false, code: 'UNAVAILABLE', error: 'Could not read the web build.' }
      scenario.byMethod['plugin.hermretro.game_build_status'] = unavailable
      await assert.rejects(scenario.fns.gameBuildStatus(), /Could not read the web build/)
      scenario.gameBuildStatus = undefined
      const posted = []
      frame().contentWindow.postMessage = message => posted.push(message)
      await key('keydown', 'ArrowLeft', dom.window.document.body); await key('keyup', 'ArrowLeft', dom.window.document.body)
      await key('keydown', 'q', dom.window.document.body)
      check('game keys typed on the page reach the frame; other keys do not', () => {
        assert.deepEqual(posted.filter(message => message.type === 'key').map(message => [message.key, message.down]), [['ArrowLeft', true], ['ArrowLeft', false]])
      })
      const video = dom.window.document.createElement('video')
      video.controls = true
      dom.window.document.body.append(video)
      await key('keydown', 'ArrowRight', video)
      await key('keydown', 'ArrowUp', dom.window.document.body)
      await act(async () => dom.window.document.dispatchEvent(new dom.window.Event('fullscreenchange')))
      await key('keyup', 'ArrowUp', dom.window.document.body)
      check('media controls keep their keys and fullscreen releases held keys exactly once', () => {
        assert.deepEqual(posted.filter(message => message.type === 'key').slice(2).map(message => [message.key, message.down]),
          [['ArrowUp', true], ['ArrowUp', false]])
      })
      const kept2 = frame()
      await tab('Games')
      check('leaving the Emulator keeps the frame loaded but hidden, and holds the game', () => {
        assert.ok(frame() === kept2, 'the player frame is retained'); assert.ok(dom.window.document.querySelector('.cs-rp-stage.off'))
        assert.deepEqual(posted.at(-1), { cs: 'cmd', type: 'hold' })
        assert.ok(nav().querySelector('.live'), 'the Emulator tab shows that a game is loaded')
        const status = scenario.queries.filter(query => query.key === 'gameBuildStatus').at(-1)
        assert.equal(status.enabled, true)
        assert.equal(status.refetchInterval, false)
      })
      await tab('Emulator')
      check('coming back releases it, without reloading the frame', () => {
        assert.ok(frame() === kept2, 'the player frame is retained'); assert.deepEqual(posted.at(-1), { cs: 'cmd', type: 'release' })
      })
      scenario.byMethod['plugin.hermretro.capture_image'] = params => ({ path: `/home/u/ChromaticGames/CometDrift/captures/${params.id}.png` })
      scenario.calls.length = 0; scenario.inserted.length = 0
      await act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data: {
          cs: 'annotate', target: { name: 'Sprite 1; tile 00', role: 'game-sprite', metadata: { oam: 1, tile: 0 } }, note: 'The jump is too low', image: 'data:image/png;base64,AAAA' } }))
      })
      await settle()
      const composer = () => dom.window.document.querySelector('textarea[aria-label="Message Hermes"]')?.value ?? ''
      check("an annotation is saved through capture_image and opens the game on Build with the note and screenshot path, not sent", () => {
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.capture_image'], { id: 'aaa111aaa111', png: 'data:image/png;base64,AAAA' })
        assert.ok(!scenario.calls.some(call => ['openSession', 'newChat', 'insert'].includes(call[0])), 'no Hermes chat')
        assert.equal(currentTab(), 'Build')
        const value = composer()
        assert.match(value, /I marked Sprite 1; tile 00 \(sprite\)/); assert.match(value, /The jump is too low/)
        assert.match(value, /"oam":1/); assert.match(value, /Screenshot: \/home\/u\/ChromaticGames\/CometDrift\/captures\/aaa111aaa111\.png/)
      })
      const drafted = composer()
      scenario.byMethod['plugin.hermretro.capture_image'] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
      await tab('Emulator')
      scenario.notices.length = 0
      await act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data: { cs: 'annotate', target: { name: 'Background' }, note: 'too dark', image: 'data:image/png;base64,AAAA' } }))
      })
      await settle()
      check('without capture_image the note still reaches the chat and the missing screenshot is reported', () => {
        assert.ok(composer().startsWith(drafted), 'the unsent draft is still there after leaving Build')
        assert.match(composer().slice(drafted.length), /too dark/); assert.ok(!/Screenshot:/.test(composer().slice(drafted.length)))
        assert.ok(scenario.notices.some(notice => notice.kind === 'warning' && /cannot save screenshots yet/.test(notice.message)))
      })
      await act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: dom.window, data: { cs: 'annotate', target: { name: 'spoof' } } }))
      })
      await settle()
      check('messages that do not come from the player frame are ignored', () => { assert.doesNotMatch(composer(), /spoof/) })
      await tab('Emulator')
      const rebuilt = { ok: true, game: { id: games[0].id, title: games[0].title, imageVersion: null, web: { sha256: 'sha-two' } } }
      scenario.gameBuildStatus = answered(rebuilt)
      scenario.byMethod['plugin.hermretro.game_build_status'] = rebuilt
      await studio.rerender()
      check('a rebuild in chat (new ROM hash) shows the banner', () => { assert.match(text(), /Hermes rebuilt Comet Drift/); assert.match(text(), /Load the new build/) })
      const over = () => dom.window.document.querySelector('.cs-rp-stage:not(.off) > .cs-rp-over')
      check("the banner is in the layer that lies over the foot of the player's stage", () => assert.ok(over().querySelector('.cs-reload')))
      await click('Captures')
      check('the captures strip opens under the bar, outside the stage', () => {
        const strip = dom.window.document.querySelector('.cs-rp-caps')
        assert.equal(strip.previousElementSibling.className, 'cs-rp-bar'); assert.ok(strip.closest('.cs-rp-stage') === null, 'the strip is inside the stage')
      })
      await click('Captures')
      const status = await scenario.fns.gameBuildStatus()
      check('the Emulator polls only the selected game summary every 5 s', () => {
        assert.equal(scenario.queries.filter(query => query.key === 'games').at(-1).enabled, false)
        assert.equal(scenario.queries.filter(query => query.key === 'games').at(-1).refetchInterval, false)
        assert.equal(scenario.queries.filter(query => query.key === 'gameBuildStatus').at(-1).refetchInterval, 5_000)
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.game_build_status'], { id: games[0].id, summary: true })
        assert.deepEqual(status, rebuilt)
      })
      const currentPlayer = scenario.player
      scenario.player = answered({ ...currentPlayer.data, romSha256: 'sha-one', buildId: 'first-settings', builtAt: 100 })
      const directGame = { ...rebuilt.game, webExport: true, rom: { sha256: 'sha-one' } }
      scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, web: { sha256: 'sha-one', buildId: 'first-settings' } } })
      await studio.rerender()
      check('a direct frame with the current settings has no rebuild banner', () => { assert.ok(!button('Load the new build')) })
      const requestKey = () => scenario.queries.filter(query => query.key === 'player').at(-1).queryKey
      const directFrame = frame()
      const directRequest = requestKey()
      scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, webExport: false, web: null, state: 'failed' } })
      await studio.rerender()
      check('the running direct frame keeps its query and iframe while its ROM is intact', () => {
        assert.deepEqual(requestKey(), directRequest)
        assert.ok(frame() === directFrame, 'the direct player keeps its iframe')
      })
      scenario.gameBuildStatus = answered({
        ok: true,
        game: { ...directGame, rom: { sha256: 'new-rom' }, webExport: false, web: null }
      })
      await studio.rerender()
      check('the running direct frame stays loaded while a new ROM waits for its web export', () => {
        assert.deepEqual(requestKey(), directRequest)
        assert.ok(frame() === directFrame, 'the direct player keeps its iframe')
        assert.ok(!button('Load the new build'))
      })
      scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, web: { sha256: 'sha-one', buildId: 'new-settings' } } })
      await studio.rerender()
      check('changed player settings announce a new build with the same ROM', () => { assert.ok(button('Load the new build')) })
      scenario.gameBuildStatus = answered({ ok: true, game: { ...rebuilt.game, web: { sha256: 'old-export', builtAt: 50 } } })
      await studio.rerender()
      check('falling back to an older web export does not announce a rebuild', () => { assert.ok(!button('Load the new build')) })
      scenario.gameBuildStatus = answered({ ok: true, game: { ...directGame, web: { sha256: 'sha-one', builtAt: 150 } } })
      await studio.rerender()
      check('an export made later from the same bytes does not announce a rebuild', () => { assert.ok(!button('Load the new build')) })
      scenario.player = currentPlayer
      scenario.byMethod['plugin.hermretro.game_build_status'] = { ok: false, code: 'UNAVAILABLE', error: 'could not read the ROM' }
      const error = await scenario.fns.gameBuildStatus().catch(error => error)
      assert.match(error.message, /could not read the ROM/)
      scenario.gameBuildStatus = { ...answered(rebuilt), isError: true, error }
      await studio.rerender()
      check('a failed status refresh hides the cached rebuild action and keeps the frame', () => {
        assert.ok(!button('Load the new build'))
        assert.ok(frame() === loadedFrame, 'the loaded iframe stays mounted')
      })
      scenario.gameBuildStatus = answered(rebuilt)
      await studio.rerender()
      check('a successful status refresh restores the rebuild action', () => { assert.ok(button('Load the new build')) })
      await click('Later')
      check('Later hides the banner for that build', () => { assert.ok(!text().includes('Hermes rebuilt')) })
      scenario.player = { isError: true, isFetching: false, error: Object.assign(new Error('unknown method'), { code: -32601 }) }
      await studio.rerender()
      scenario.player = answered({ error: 'Comet Drift has no web export yet. Ask Hermes in its chat to build it.' })
      await studio.rerender()
      check("the player's own error is shown with a way to build it", () => { assert.match(text(), /has no web export yet/); assert.match(text(), /Build it in chat/) })
      await studio.close()
    }
  },
  {
    name: 'page-emulator-pick',
    body: async helpers => {
      const { act, dom, emit, scenario, page, mount, click, tab, currentTab, settle, check, answered } = helpers
      const { games, now2, studio } = await gamesStudio(helpers)
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/x/index.html', romSha256: 'sha', title: 'x' })
      // The page's own player query (the tab beside the chat asks with 'side' in the same place).
      const playing = () => scenario.queries.filter(query => query.key === 'player' && query.queryKey[2] !== 'side').at(-1)?.queryKey[2]
      const library = (list, unavailable = []) => { scenario.games = answered({ ok: true, games: list, unavailable, device: { hardwareEnabled: true, skipped: false } }) }
      const rebuilt = (list, id, builtAt) => list.map(game => (game.id === id ? { ...game, rom: { ...game.rom, sha256: `sha-${builtAt}`, builtAt } } : game))

      await tab('Emulator')
      check('with nothing picked, the page plays the demo cartridge, not the newest game in the library', () => {
        assert.equal(playing(), 'demo')
      })
      library(rebuilt(games, 'ccc333ccc333', now2 + 60))
      await studio.rerender()
      check('a chat building a game does not load it here', () => { assert.equal(playing(), 'demo') })

      await tab('Games')
      await click('Play')
      check('Play on the Games page loads that game here and remembers it', () => {
        assert.equal(currentTab(), 'Emulator')
        assert.equal(playing(), 'aaa111aaa111')
        assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
      })
      library(rebuilt(games, 'ccc333ccc333', now2 + 120))
      await studio.rerender()
      check('another game rebuilt in its chat leaves the picked game playing', () => { assert.equal(playing(), 'aaa111aaa111') })

      // A chat presents another game: it opens beside the chat; bringing the player back plays the picked game here.
      const presented = { ok: true, studio: { gameId: 'ccc333ccc333', playerUrl: 'http://127.0.0.1:4567/tok/ccc333ccc333/index.html', title: 'Old Orbit', note: null, presentedAt: 7 } }
      await act(async () => { emit({ type: 'tool.complete', session_id: 'rt-orbit', payload: { tool_id: 't-present', name: 'chromatic_present_game', args: {}, result: presented } }) })
      await settle()
      const side = await mount({ render: scenario.workspaces.at(-1).options.render })
      await studio.rerender()
      await click('Bring it here', studio.node)
      check('Bring it here after a chat presented another game plays the picked game on the page', () => {
        assert.equal(playing(), 'aaa111aaa111')
        assert.ok(studio.node.querySelector('.cs-rp-stage iframe'), 'the page runs the player again')
      })
      await side.close()
      await studio.close()

      const again = await mount(page)
      await tab('Emulator')
      check('the pick is remembered when the page is opened again', () => { assert.equal(playing(), 'aaa111aaa111') })
      await again.close()

      scenario.games = { isError: true, isFetching: false, error: new Error('gateway timed out') }
      const before = scenario.queries.length
      const failing = await mount(page)
      await tab('Emulator')
      check('while the library cannot be read, the remembered game is waited for: the demo does not flash first', () => {
        const asked = scenario.queries.slice(before).filter(query => query.key === 'player' && query.queryKey[2] !== 'side')
        assert.ok(asked.length > 0, 'the page set up its player')
        assert.ok(asked.every(query => query.queryKey[2] !== 'demo'), 'the demo was never asked for')
        assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111', 'and the pick is kept')
      })
      library(games)
      await failing.rerender()
      check('once the library answers, the remembered game plays', () => { assert.equal(playing(), 'aaa111aaa111') })
      await failing.close()

      const captureTimers = new Map()
      const schedule = helpers.ctx.setTimeout
      helpers.ctx.setTimeout = (fn, ms) => {
        if (ms === 2_500) return () => {} // keep a snap in flight until its frame answers
        if (ms !== 3_000 && ms !== 5_000) return schedule(fn, ms)
        captureTimers.set(fn, ms)
        return () => captureTimers.delete(fn)
      }
      const fireCapture = async () => {
        const [run] = captureTimers.keys()
        assert.ok(run, 'there is a thumbnail capture scheduled')
        captureTimers.delete(run)
        await act(async () => run())
      }
      let hidden = false
      Object.defineProperty(dom.window.document, 'hidden', { configurable: true, get: () => hidden })
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      const setHidden = async value => {
        hidden = value
        await act(async () => dom.window.document.dispatchEvent(new dom.window.Event('visibilitychange')))
      }
      const png = 'data:image/png;base64,AAAA'
      globalThis.Image = class {
        set src(value) { queueMicrotask(() => value ? this.onload() : this.onerror()) }
      }
      dom.window.HTMLCanvasElement.prototype.getContext = () => ({ drawImage() {}, getImageData: () => ({ data: [0, 0, 0, 255, 1, 0, 0, 255] }) })
      dom.window.HTMLCanvasElement.prototype.toDataURL = () => png
      const message = (frame, data) => act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame.contentWindow, data }))
      })
      const loaded = frame => act(async () => frame.dispatchEvent(new dom.window.Event('load')))
      const ready = (frame, paused = false) => message(frame, { cs: 'state', ready: true, paused })
      const watchSnaps = frame => {
        const snaps = []
        frame.contentWindow.postMessage = command => { if (command.type === 'snap') snaps.push(command.id) }
        return snaps
      }
      const thumbs = []
      scenario.byMethod['plugin.hermretro.game_thumb'] = params => { thumbs.push(params); return { ok: true } }
      const targeted = { ok: true, game: { id: games[0].id, title: games[0].title, imageVersion: null } }
      const withArtwork = version => answered({ ok: true, game: { ...targeted.game, imageVersion: version } })
      scenario.gameBuildStatus = withArtwork('saved')
      const capturing = await mount(page)
      await tab('Emulator')
      const currentFrame = () => capturing.node.querySelector('.cs-rp-stage iframe')
      const frame = currentFrame()
      const snaps = watchSnaps(frame)
      await loaded(frame)
      await ready(frame)
      check('an early player load waits for its artwork to be read', () => assert.equal(captureTimers.size, 0))
      scenario.gameImage = answered({ ok: true, thumb: 'saved-thumbnail' })
      await capturing.rerender()
      check('a remembered game with saved artwork queues no capture', () => assert.equal(captureTimers.size, 0))
      await tab('Games')
      await message(frame, { cs: 'listening' })
      await loaded(frame)
      await ready(frame)
      scenario.gameBuildStatus = answered(targeted)
      await capturing.rerender()
      check('the hidden loaded frame queues nothing even when its thumbnail is missing', () => assert.equal(captureTimers.size, 0))
      await tab('Emulator')
      check('the same loaded frame captures when visible and playing', () => {
        assert.ok(currentFrame() === frame, 'showing the Emulator keeps its loaded iframe')
        assert.deepEqual([...captureTimers.values()], [3_000])
      })
      scenario.gameBuildStatus = withArtwork('saved-while-queued')
      scenario.gameImage = answered({ ok: true, thumb: 'saved-while-queued' })
      await capturing.rerender()
      check('a thumbnail saved while capture is queued cancels the job', () => assert.equal(captureTimers.size, 0))
      scenario.gameBuildStatus = { isError: true, error: new Error('Game is being changed') }
      await capturing.rerender()
      check('a failed initial selected-game read queues no capture', () => {
        assert.ok(currentFrame() === frame, 'the active iframe stays mounted')
        assert.equal(captureTimers.size, 0)
      })
      scenario.gameBuildStatus = answered(targeted)
      await capturing.rerender()
      check('a selected game with confirmed missing artwork queues a capture', () => {
        assert.deepEqual([...captureTimers.values()], [3_000])
      })
      scenario.gameBuildStatus = { ...answered(targeted), isError: true, error: new Error('Game is being changed') }
      await capturing.rerender()
      check('a failed selected-game refresh cancels capture but keeps the player', () => {
        assert.ok(currentFrame() === frame, 'the active iframe survives the failed refresh')
        assert.equal(captureTimers.size, 0)
      })
      scenario.gameBuildStatus = answered(targeted)
      await capturing.rerender()
      check('a successful selected-game refresh restores capture eligibility', () => {
        assert.deepEqual([...captureTimers.values()], [3_000])
      })
      await fireCapture()
      await setHidden(true)
      await message(frame, { cs: 'snap', id: snaps.at(-1), url: png })
      check('hiding the studio document ignores a pending thumbnail reply', () => {
        assert.equal(captureTimers.size, 0)
        assert.deepEqual(thumbs, [])
      })
      await setHidden(false)
      check('the rejected hidden reply did not spend a capture attempt', () => assert.deepEqual([...captureTimers.values()], [3_000]))
      await fireCapture()
      await message(frame, { cs: 'snap', id: snaps.at(-1), url: '' })
      check('a visible attempt that sees a blank frame queues a retry', () => assert.deepEqual([...captureTimers.values()], [5_000]))
      await ready(frame, true)
      await tab('Games')
      await tab('Emulator')
      check('leaving and returning to a manually paused frame leaves the retry suspended', () => assert.equal(captureTimers.size, 0))
      await ready(frame)
      check('manual resume restores the retry', () => assert.deepEqual([...captureTimers.values()], [5_000]))
      const toggleSettings = () => act(async () => { dom.window.document.querySelector('.cs-opt-gear').click() })
      await toggleSettings()
      check('a frame held under the settings is not captured', () => assert.equal(captureTimers.size, 0))
      await toggleSettings()
      check('closing them restores the retry', () => assert.deepEqual([...captureTimers.values()], [5_000]))
      await fireCapture()
      const beforeRestart = snaps.at(-1)
      await message(frame, { cs: 'listening' })
      await loaded(frame)
      await message(frame, { cs: 'snap', id: beforeRestart, url: png })
      check('an in-frame Restart drops the old reply and waits for the new document to play', () => {
        assert.ok(currentFrame() === frame, 'the active iframe stays mounted')
        assert.equal(captureTimers.size, 0)
        assert.deepEqual(thumbs, [])
      })
      await ready(frame)
      check('the restarted document gets its own initial capture delay', () => assert.deepEqual([...captureTimers.values()], [3_000]))
      await fireCapture()
      const olderWindow = frame.contentWindow
      const olderSnap = snaps.at(-1)
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/new/index.html', romSha256: 'new-sha' })
      await capturing.rerender()
      const replacement = currentFrame()
      const replacementSnaps = watchSnaps(replacement)
      await act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: olderWindow, data: { cs: 'snap', id: olderSnap, url: png } })))
      await loaded(replacement)
      check('a replacement frame drops the old reply and waits for readiness', () => {
        assert.ok(replacement !== frame, 'the player uses a replacement iframe')
        assert.equal(captureTimers.size, 0)
        assert.deepEqual(thumbs, [])
      })
      await ready(replacement)
      check('the replacement has its own initial capture delay', () => assert.deepEqual([...captureTimers.values()], [3_000]))
      await fireCapture()
      await message(replacement, { cs: 'snap', id: replacementSnaps.at(-1), url: png })
      check('the still-visible replacement saves the title screen for the selected game', () => assert.deepEqual(thumbs, [{ id: games[0].id, png }]))
      await capturing.close()
      helpers.ctx.setTimeout = schedule
      delete globalThis.Image
      delete globalThis.getComputedStyle
      scenario.gameBuildStatus = { isError: true, isFetching: false, error: new Error('The game is being changed.') }

      scenario.storage.emulatorGame = 'fff999fff999' // a game since removed from the library
      const later = await mount(page)
      await tab('Emulator')
      check('a game the library answers as being changed keeps the remembered pick', () => {
        assert.equal(playing(), null)
        assert.equal(scenario.storage.emulatorGame, 'fff999fff999')
      })
      scenario.gameBuildStatus = answered({ ok: false, code: 'NO_GAME', summary: true })
      await later.rerender()
      check('a remembered game no longer in the library falls back to the demo cartridge and is forgotten', () => {
        assert.equal(playing(), 'demo')
        assert.equal(scenario.storage.emulatorGame, null, 'a new game later made in its folder is not played without Play')
      })
      await later.close()
    }
  },
  {
    name: 'page-emulator-chatless',
    body: async helpers => {
      // A game without its source in the players.
      const { act, answered, check, click, complete, emit, host, mount, scenario, settle, tab } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const alone = {
        id: 'eee555eee555', title: 'Alone', displayTitle: 'Alone', projectRoot: '/home/u/ChromaticGames/Alone', kind: 'gbstudio', state: 'ready',
        rom: { path: '/home/u/ChromaticGames/Alone/build/game.gbc', sha256: 'alone-rom', size: 131072, builtAt: 1 }, web: { sha256: 'alone-rom', builtAt: 1 },
        webExport: true, shell: true, thumb: null, chat: null, session: null, error: null, section: 'downloaded', source: false, flash: { ok: true }, version: '0.1.0'
      }
      let listed = [games[0], alone]
      scenario.status = answered({ ...complete, hardware_enabled: true })
      scenario.games = answered({ games: listed, unavailable: [], device: { hardwareEnabled: true, skipped: false } })
      scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games: listed, unavailable: [], device: { hardwareEnabled: true, skipped: false } })
      const known = { ok: true, game: alone, device: { hardwareEnabled: true } }
      let status // not read yet: the tab knows the game by its id and title alone
      scenario.gameBuildStatus = queryKey => ({ ...answered(queryKey[3] === alone.id ? status : { ok: true, game: games[0], device: { hardwareEnabled: true } }), refetch: () => {} })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/eee555eee555/index.html', romSha256: 'alone-rom', title: 'Alone' })
      scenario.byMethod['plugin.hermretro.presentations'] = () => ({ ok: true, now: Date.now() / 1000, presentations: [] })
      host.paneVisibility = () => ({ get: () => true })
      await studio.rerender()
      await act(async () => {
        emit({ type: 'tool.complete', session_id: 'rt-alone', payload: { tool_id: 't-alone', name: 'chromatic_present_game', args: {},
          result: { ok: true, studio: { gameId: alone.id, playerUrl: 'http://127.0.0.1:4567/tok/eee555eee555/index.html', title: 'Alone', note: null, presentedAt: 1 } } } })
      })
      await settle()
      check('presenting the game opens its tab beside the chat', () => { assert.equal(scenario.workspaces.length, 1) })
      const side = await mount({ render: scenario.workspaces[0].options.render })
      await settle()
      const sideButton = label => [...side.node.querySelectorAll('button')].find(node => node.textContent.includes(label))
      check('before its status is read, the tab offers no Ask Hermes, its player loaded or not', () => {
        assert.ok(side.node.querySelector('.cs-rp-stage iframe'), 'its player URL came first')
        assert.ok(!sideButton('Ask Hermes'), 'no chat while its source is unknown')
      })
      status = known
      await side.rerender()
      await settle()
      check('beside the chat a game without its source has no Ask Hermes, and its Install comes from game_build_status', () => {
        assert.ok(!sideButton('Ask Hermes'), 'no chat for it')
        assert.ok(sideButton('Install') && !sideButton('Install').disabled, 'Install, from the game_build_status answer')
      })
      const asked = []
      scenario.byMethod['plugin.hermretro.device_install'] = params => {
        if (params.action === 'prepare') return { ok: true, hardware_enabled: true, download: null }
        asked.push(params)
        return params.action === 'devices' ? { ok: false, code: 'NO_DEVICE', error: 'No Chromatic was found.', diagnostics: [{ message: 'Check the cable.' }] } : { ok: true }
      }
      await click('Install', side.node)
      await settle()
      check('its Install opens the same dialog in the tab: no device found, with the scan\'s diagnostics', () => {
        assert.deepEqual(asked.map(params => [params.action, params.game]), [['devices', alone.id]])
        const dialog = side.node.querySelector('[role="dialog"] .cs-flash')
        assert.ok(dialog, 'the dialog is shown where Install was pressed')
        assert.match(dialog.textContent, /No Chromatic found/)
        assert.match(dialog.textContent, /Check the cable\./)
        assert.ok(!studio.node.querySelector('[role="dialog"] .cs-flash'), 'and only there')
      })
      await click('Cancel', side.node)

      const playerKeys = () => scenario.queries.filter(query => query.key === 'player' && query.queryKey[2] === 'side').map(query => JSON.stringify(query.queryKey))
      const before = playerKeys().at(-1)
      status = { ok: true, game: { ...alone, state: 'unbuilt', rom: null, web: null, webExport: false }, device: { hardwareEnabled: true } }
      await side.rerender()
      check('once its ROM is gone its player is read again', () => { assert.notEqual(playerKeys().at(-1), before) })

      status = { ok: false, code: 'NO_GAME', error: 'Unknown game.', summary: true }
      await side.rerender()
      await settle()
      check('a game gone from the library closes its tab', () => { assert.ok(scenario.workspaces[0].closed) })
      await side.close()

      // The Emulator page: no Ask Hermes for a game without its source; the demo keeps its own.
      listed = [games[0], alone]
      status = known
      scenario.games = answered({ games: listed, unavailable: [], device: { hardwareEnabled: true, skipped: false } })
      await tab('Games')
      await studio.rerender()
      const play = [...studio.node.querySelectorAll('.cs-gcard')].find(card => card.textContent.includes('Alone'))?.querySelector('.cs-split .main')
      await act(async () => { play.dispatchEvent(new helpers.dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      const pageButton = label => [...studio.node.querySelectorAll('.cs-rp-bar button')].find(node => node.textContent.includes(label))
      check('the Emulator page shows no Ask Hermes for it', () => { assert.ok(pageButton('Install'), 'its bar is shown'); assert.ok(!pageButton('Ask Hermes')) })
    }
  }
])
