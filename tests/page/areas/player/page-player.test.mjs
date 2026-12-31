import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../../../tools/bundle/node-modules.mjs'
import { gamesStudio } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'
import { game, playerRpc, routeA, startPlayer, statusConfirmationScenario, statusRpc } from '../../player-status-fixture.mjs'

await runScenarios([
  {
    name: 'page-player-metadata-ownership',
    body: async env => {
      const modules = findModules(['@tanstack/query-core'])
      assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
      const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
      const { act, answered, check, complete, emit, notLoaded, render, scenario } = env
      const { frame, open, opens, fetchPlayer } = startPlayer(env)
      const routeB = { ...routeA, connectionId: 'B' }
      const buildRpc = 'plugin.hermretro.game_build_status'
      const { id } = game
      const build = { ok: true, game }
      const removed = { ok: false, code: 'NO_GAME', summary: true }
      const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
      const options = key => ({ ...scenario.queries.findLast(query => query.key === key), queryFn: scenario.fns[key] })
      const trackCache = key => {
        const data = client.getQueryData(key)
        return data && answered(data)
      }
      const readMethods = []
      const gateB = Promise.withResolvers()
      const followedB = Promise.withResolvers()
      let reprobe = false
      let bHasGame = false
      let readsOnB = 0
      let pendingA
      let pendingB
      scenario.queryClient = client
      scenario.status = scenario.games = scenario.gameBuildStatus = trackCache
      scenario.storage = { page: 'emulator', emulatorGame: id, setup: { onboarded: true } }
      scenario.routes = [routeA]
      scenario.byMethod[statusRpc] = () => {
        if (reprobe) throw notLoaded.error
        return { ...complete, profile: { ...complete.profile, is_studio: false } }
      }
      scenario.requestProfileHook = (route, method, params) => {
        if (method === statusRpc) {
          if (reprobe && route === routeA) throw notLoaded.error
          if (route === routeB && params.sync === false && ++readsOnB > 1) {
            followedB.resolve()
            return gateB.promise
          }
          return complete
        }
        if (method === playerRpc) return open(route.connectionId)
        if (method === buildRpc) {
          readMethods.push([route.connectionId, method])
          if (route === routeB && pendingB) return pendingB.promise
          const pending = route === routeA && pendingA
          return pending ? pending.promise : route === routeA || bHasGame ? build : removed
        }
        throw new Error('Unexpected routed request: ' + method)
      }
      await render()
      const status = { ...options('status'), staleTime: 0 }
      const first = await client.fetchQuery(status)
      assert.equal(first.doctorTarget.route, routeA)
      await render()
      await client.fetchQuery(options('gameBuildStatus'))
      await render()
      await fetchPlayer()
      const original = frame()
      assert.ok(original)

      const metadata = ['gameBuildStatus'].map(key => {
        const query = options(key)
        assert.ok(query.enabled)
        const observer = new QueryObserver(client, { ...query, refetchOnMount: false })
        return { key, query, observer, stop: observer.subscribe(() => {}) }
      })
      const notice = (jobId, kind = 'delete') => emit({ type: 'plugin.hermretro.job', payload: {
        id: jobId, game: id, kind, state: 'succeeded',
        result: kind === 'delete' ? { part: 'everything' } : { replaced: { id } }
      } })
      const verifying = () => metadata.map(({ query }) => client.getQueryCache().find({ queryKey: query.queryKey }).promise)
      const sameFrame = () => frame() === original && scenario.storage.emulatorGame === id
      reprobe = true
      scenario.routes = [routeB]
      const rerenderCount = scenario.queries.length
      const replacing = client.fetchQuery(status)
      await followedB.promise
      const before = readMethods.length
      await act(async () => {
        notice('delete-before-notify')
        assert.equal(scenario.queries.length, rerenderCount)
        await Promise.all(verifying())
        notice('overwrite-before-notify', 'install')
        await Promise.all(verifying())
      })
      check('removal and overwrite before a rerender revalidate the build status on A', () => {
        assert.deepEqual(readMethods.slice(before), [['A', buildRpc], ['A', buildRpc]])
      })
      await render()
      check('B saying NO_GAME would retire the pick, but its provisional transport never gets the reads', () => {
        assert.ok(sameFrame())
        assert.deepEqual(opens, ['A'])
      })

      pendingA = Promise.withResolvers()
      notice('held-across-confirmation')
      const stale = Promise.allSettled(verifying())
      bHasGame = true
      gateB.resolve(complete)
      const next = await replacing
      assert.equal(next.doctorTarget.route, routeB)
      pendingA.resolve(removed)
      const discarded = await stale
      check('A metadata settling after B confirms is cancelled before the next render', () => {
        assert.ok(discarded.every(result => result.status === 'rejected'))
        assert.deepEqual(metadata.map(({ query }) => client.getQueryData(query.queryKey)), [build])
        assert.ok(sameFrame())
      })

      await render()
      await client.fetchQuery(options('gameBuildStatus'))
      await render()
      await fetchPlayer()
      for (const entry of metadata) {
        entry.query = options(entry.key)
        entry.observer.setOptions(entry.query)
      }
      const bFrame = frame()
      bHasGame = false
      await act(async () => { notice('confirmed-delete'); await Promise.all(verifying()) })
      await render()
      await fetchPlayer()
      check('confirmed removal on B clears the selection and opens the demo once', () => {
        assert.ok(bFrame && frame() !== bFrame)
        assert.equal(scenario.storage.emulatorGame, null)
        assert.deepEqual(readMethods.slice(-1), [['B', buildRpc]])
        assert.deepEqual(opens, ['A', 'B', 'B'])
      })

      const formerStatus = scenario.fns.gameBuildStatus
      pendingB = Promise.withResolvers()
      const acrossVisit = formerStatus()
      assert.deepEqual(readMethods.at(-1), ['B', buildRpc])
      await act(async () => { scenario.connectionId = 'C' })
      pendingB.resolve(build)
      assert.equal(await acrossVisit, null)
      const calls = readMethods.length
      assert.equal(await formerStatus(), null)
      check('the former observer cannot dispatch or accept metadata after the host changes visits', () => {
        assert.equal(readMethods.length, calls)
      })
      for (const { stop } of metadata) stop()
      client.clear()
    }
  },
  {
    name: 'page-player-saves', liveQueries: ['benchmark', 'benchmarkModels', 'benchmarkRuns', 'benchmarkRun', 'benchmarkCover'],
    body: async helpers => {
      // A player whose game keeps a battery save is replaced or taken away only once its frame kept the save.
      const { act, answered, button, check, click, complete, dom, frameAnswersWait, mount, scenario, settle, tab, until } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const comet = { ...games[0], web: { sha256: 'sha-one' } }
      const run = { place: 1, folder: '01-x', provider: 'claude-sub', model: 'claude-opus-5-5[1m]', state: 'finished', started: 1796378400, game: { title: 'Bolt', made: true, playable: true },
        result: { state: 'finished', seconds: 60, error: null, calls: 2, cost: { usd: 1, status: 'estimated' }, tokens: {}, tools: {}, tool_errors: 0, builds: 1, tool_calls: 1 } }
      const batch = { id: '2026-12-04_10-00-00', state: 'finished', stop: false, started: 1796378400, prompt: { name: 'Bolt Bounce', text: 'Make Bolt Bounce.' }, runs: [run] }
      scenario.status = answered({ ...complete, hardware_enabled: true, flags: ['benchmark'] })
      scenario.byMethod[rpc('games')] = () => ({ ok: true, games, device: { hardwareEnabled: true, skipped: false } })
      scenario.gameBuildStatus = answered({ ok: true, game: comet, device: { hardwareEnabled: true } })
      scenario.byMethod[rpc('presentations')] = () => ({ ok: true, now: Date.now() / 1000, presentations: [] })
      scenario.byMethod['model.options'] = () => ({ model: run.model, provider: run.provider, providers: [] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: 'store-1', prompts: [], lineups: [], setup: { prompt: null, text: '', models: [run], effort: 'high' } })
      scenario.byMethod[rpc('benchmark_runs')] = () => ({ ok: true, batches: [batch] })
      scenario.byMethod[rpc('benchmark_run')] = () => ({ ok: true, batch })
      scenario.byMethod[rpc('benchmark_cover')] = () => ({ ok: true, cover: null })
      scenario.byMethod[rpc('benchmark_play')] = () => ({ ok: true, url: 'http://127.0.0.1:4567/guest1/rom-abc/index.html', romSha256: 'abc', title: 'Bolt' })
      scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
      await studio.rerender()
      await tab('Games')
      await click('Play')

      const pageFrame = () => [...studio.node.querySelectorAll('.cs-rp-stage iframe')].find(frame => !frame.closest('.cs-bm-play')) ?? null
      const sent = new Map()
      const flushes = new Map()
      const says = (frame, data) => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame.contentWindow, data })) })
      const keepsSave = async frame => {
        sent.set(frame, [])
        flushes.set(frame, [])
        frame.contentWindow.postMessage = command => {
          sent.get(frame).push(command.type)
          if (command.type === 'flush') flushes.get(frame).push(command.id)
        }
        globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
        await says(frame, { cs: 'listening', saves: true })
        delete globalThis.getComputedStyle
        return frame
      }
      const kept = async (frame, value = true) => {
        await says(frame, { cs: 'flushed', id: flushes.get(frame).at(-1), kept: value })
        await settle()
      }
      const resumed = frame => sent.get(frame).filter(type => type === 'resume').length
      frameAnswersWait()

      const first = await keepsSave(pageFrame())
      scenario.gameBuildStatus = answered({ ok: true, game: { ...comet, web: { sha256: 'sha-two' } }, device: { hardwareEnabled: true } })
      await studio.rerender()
      await click('Load the new build', studio.node)
      check('Load the new build keeps the running frame until its save is kept', () => {
        assert.ok(pageFrame() === first); assert.equal(flushes.get(first).length, 1)
      })
      await kept(first, false)
      check('a failed save leaves the current build running', () => {
        assert.ok(pageFrame() === first); assert.equal(resumed(first), 1)
      })
      await says(first, { cs: 'save-recovered' })
      check('recovering a failed save rechecks progress before loading the pending build', () => {
        assert.ok(pageFrame() === first); assert.equal(flushes.get(first).length, 2)
      })
      await kept(first)
      check('then the new build loads in a new frame', () => { assert.ok(pageFrame()); assert.ok(pageFrame() !== first) })

      const second = await keepsSave(pageFrame())
      await tab('Benchmark')
      await until('the batches are listed', () => Boolean(document.querySelector('.cs-bm-shelf button')))
      await click('Bolt Bounce', document.querySelector('.cs-bm-shelf'))
      await until('the batch is open', () => Boolean(document.querySelector('.cs-bm-batch')))
      const benchmarkFrame = () => document.querySelector('.cs-bm-play .cs-rp-stage iframe')
      await click('Play', document.querySelector('.cs-bm-batch'))
      await click('‹ Bolt Bounce')
      check('Back before the library player kept its save drops the claim, and that game runs on', () => {
        assert.ok(!document.querySelector('.cs-bm-play')); assert.equal(resumed(second), 1)
      })
      await kept(second)
      check('so its kept save hands the player to no closed view', () => assert.ok(pageFrame() === second))
      await click('Play', document.querySelector('.cs-bm-batch'))
      await kept(second, false)
      check('a failed save returns Play to the batch, the library game running on', () => {
        assert.ok(!document.querySelector('.cs-bm-play')); assert.ok(document.querySelector('.cs-bm-batch'))
        assert.ok(pageFrame() === second); assert.equal(resumed(second), 2)
        assert.equal(scenario.notices.at(-1).message, 'Game progress is unsaved.')
      })
      await click('Play', document.querySelector('.cs-bm-batch'))
      check("Benchmark Play opens its player, which takes the game once the library player's save is kept", () => {
        assert.ok(document.querySelector('.cs-bm-play'), 'the play view stays open')
        assert.ok(pageFrame() === second); assert.ok(!benchmarkFrame()); assert.equal(flushes.get(second).length, 3)
      })
      await kept(second)
      await until('the benchmark game is in its frame', () => Boolean(benchmarkFrame()))
      check('then the library player is gone', () => assert.ok(!pageFrame()))
      await click('‹ Bolt Bounce')

      await tab('Emulator')
      await until('the Emulator page plays the game again', () => Boolean(pageFrame()))
      const third = await keepsSave(pageFrame())
      await click('Open beside the chat', studio.node)
      check('Open beside the chat opens the tab, and the game moves once its save is kept', () => {
        assert.equal(scenario.workspaces.length, 1); assert.ok(pageFrame() === third); assert.equal(flushes.get(third).length, 1)
      })
      await kept(third)
      const side = await mount({ render: scenario.workspaces[0].options.render })
      await settle()
      await studio.rerender()
      const sideFrame = () => side.node.querySelector('.cs-rp-stage iframe')
      check('then the tab plays it', () => { assert.ok(sideFrame()); assert.ok(!pageFrame()); assert.ok(button('Bring it here')) })
    }
  },
  {
    name: 'page-player-switch-saves',
    body: async helpers => {
      // Play on another game changes the game the Emulator page plays only once the frame running the last one kept its
      // battery save; a failed save leaves that game playing, and every control still names it.
      const { act, answered, check, click, dom, frameAnswersWait, scenario, settle, tab } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const byId = id => games.find(game => game.id === id)
      scenario.gameBuildStatus = key => answered({ ok: true, game: byId(key[3]), device: { hardwareEnabled: true } })
      scenario.player = ([, , id]) => byId(id) ? answered({ url: `http://127.0.0.1:4567/tok/${id}/index.html`, romSha256: byId(id).rom.sha256, title: byId(id).title }) : { isPending: true }
      await studio.rerender()
      const cardOf = title => [...studio.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === title)
      const frame = () => studio.node.querySelector('.cs-rp-stage iframe')
      const playing = () => frame()?.getAttribute('title')
      const sent = []
      const says = data => act(async () => { dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data })) })
      const flushed = async kept => {
        await says({ cs: 'flushed', id: sent.findLast(command => command.type === 'flush').id, kept })
        await settle()
      }
      frameAnswersWait()

      await tab('Games')
      await click('Play', cardOf('Comet Drift'))
      await settle()
      const comet = frame()
      comet.contentWindow.postMessage = command => sent.push(command)
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      await says({ cs: 'listening', saves: true })
      delete globalThis.getComputedStyle

      await tab('Games')
      await click('Play', cardOf('Old Orbit'))
      await settle()
      check('Play on another game keeps the running game, its controls and its selection until its save is kept', () => {
        assert.ok(frame() === comet); assert.equal(sent.filter(command => command.type === 'flush').length, 1)
        assert.match(playing(), /^Comet Drift /); assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
      })
      await flushed(false)
      check('a failed save leaves that game playing under its own name', () => {
        assert.ok(frame() === comet); assert.ok(sent.some(command => command.type === 'resume'))
        assert.ok(scenario.notices.some(notice => /Could not save progress/.test(notice.message)))
        assert.match(playing(), /^Comet Drift /); assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
      })

      const beforeTimeout = scenario.notices.length
      const { ctx } = helpers
      const schedule = ctx.setTimeout
      let expire
      ctx.setTimeout = (fn, ms) => {
        if (ms !== 2500) return schedule(fn, ms)
        expire = fn
        return () => { expire = null }
      }
      await tab('Games')
      await click('Play', cardOf('Old Orbit'))
      await act(async () => expire())
      ctx.setTimeout = schedule
      await flushed(true)
      check('a timeout reports once and a late success cannot switch the game', () => {
        assert.ok(frame() === comet)
        assert.equal(scenario.notices.length, beforeTimeout + 1)
        assert.equal(scenario.notices.at(-1).message, 'The player did not confirm the save.')
        assert.equal(scenario.storage.emulatorGame, 'aaa111aaa111')
      })

      await tab('Games')
      await click('Play', cardOf('Comet Drift'))
      await settle()
      await tab('Games')
      await click('Play', cardOf('Old Orbit'))
      await flushed(true)
      check('rapid choices take one save and the last game opens without a second flush', () => {
        assert.equal(sent.filter(command => command.type === 'flush').length, 3) // refusal, timeout, then one successful retry
        assert.ok(frame() && frame() !== comet); assert.match(playing(), /^Old Orbit /); assert.equal(scenario.storage.emulatorGame, 'ccc333ccc333')
      })
    }
  },
  {
    name: 'page-player-status-timeout',
    body: async ({ act, answered, buildScenario, check, click, complete, doctor, dom, emit, mount, notLoaded, render, scenario, shows, tab, typeInto }) => {
      const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, webExport: true, imageVersion: null, web: { sha256: 'first' } }
      const statusRpc = 'plugin.hermretro.status'
      const playerRpc = 'plugin.hermretro.player'
      const buildRpc = 'plugin.hermretro.game_build_status'
      const timeout = new Error('gateway timed out')
      const statusFailed = data => ({ ...answered(data), isError: true, error: timeout })
      const playerUrl = 'http://127.0.0.1:4567/comet/index.html'
      const cache = new Map()
      const playerQuery = () => scenario.queries.findLast(query => query.key === 'player')
      const playerCalls = () => scenario.calls.filter(call => call.at(-1) === playerRpc).length
      const frame = () => dom.window.document.querySelector('#root .cs-rp-stage iframe')
      const refreshPlayer = async (rerender = render) => {
        const { queryKey, enabled } = playerQuery()
        const key = JSON.stringify(queryKey)
        if (enabled && !cache.has(key)) {
          cache.set(key, answered(await scenario.fns.player()))
          await rerender()
        }
      }
      const send = (node, data) => act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: node.contentWindow, data }))
      })
      const deleteGame = id => act(async () => {
        emit({ type: 'plugin.hermretro.job', payload: {
          id, game: game.id, kind: 'delete', state: 'succeeded', result: { part: 'everything' }
        } })
      })

      // The SDK stub does not fetch automatically. Ask once for each enabled, uncached query key, as the
      // player observer does with an infinite stale time. Distinct opens deliberately get the same URL.
      scenario.player = key => cache.get(JSON.stringify(key))
      scenario.byMethod[playerRpc] = () => ({ url: playerUrl, romSha256: 'first' })
      scenario.byMethod[statusRpc] = () => complete
      scenario.appProfile = 'hermretro'
      scenario.connectionId = 'gateway-a'
      scenario.storage = { page: 'emulator', emulatorGame: game.id, setup: { onboarded: true } }
      scenario.doctor = answered(doctor([]))
      scenario.gameBuildStatus = answered({ ok: true, game })
      scenario.status = statusFailed()
      await render()
      await refreshPlayer()
      check('a cold status failure shows recovery and opens no player', () => {
        shows('Could not read hermretro')
        assert.ok(frame() === null, 'no player frame')
        assert.equal(playerCalls(), 0)
      })

      scenario.status = answered(await scenario.fns.status())
      await render()
      await refreshPlayer()
      const original = frame()
      assert.ok(original)
      const gameWindow = original.contentWindow
      gameWindow.progress = 123
      const posted = []
      gameWindow.postMessage = message => posted.push(message)
      const originalKey = playerQuery().queryKey
      let statusError = null
      scenario.byMethod[statusRpc] = () => {
        if (statusError) throw statusError
        return complete
      }
      const pollStatus = async error => {
        statusError = error
        try {
          scenario.status = answered(await scenario.fns.status())
        } catch (failure) {
          assert.equal(failure, error)
          scenario.status = statusFailed(scenario.status.data)
        }
        await render()
        await refreshPlayer()
      }

      await pollStatus(timeout)
      const captureRpc = 'plugin.hermretro.capture_image'
      await send(original, {
        cs: 'annotate', target: { name: 'Marker', role: 'game-sprite' }, image: 'data:image/png;base64,AAAA'
      })
      check('a visible game keeps its iframe and query through an RPC timeout', () => {
        shows('Could not read hermretro')
        assert.ok(frame() === original)
        assert.equal(frame().src, playerUrl)
        assert.equal(frame().contentWindow.progress, 123)
        assert.equal(frame().parentElement.classList.contains('off'), false)
        assert.deepEqual(playerQuery().queryKey, originalKey)
        assert.equal(playerQuery().enabled, false)
        assert.deepEqual(posted, [])
        assert.equal(playerCalls(), 1)
        assert.ok(dom.window.document.querySelector('button[aria-label="Ask Hermes"]').disabled)
        assert.ok(dom.window.document.querySelector('button[aria-label="Captures"]').disabled)
        assert.ok(!scenario.calls.some(call => call.at(-1) === captureRpc))
      })
      await pollStatus(null)
      check('recovery keeps the game running without another player request', () => {
        assert.ok(frame() === original)
        assert.ok(frame().contentWindow === gameWindow, 'the same game window')
        assert.equal(playerCalls(), 1)
        assert.deepEqual(posted, [])
      })

      await tab('Games')
      assert.deepEqual(posted.map(message => message.type), ['hold'])
      scenario.focusedSessionId = 'another-chat'
      scenario.status = { isPending: true, isFetching: true }
      await render()
      await pollStatus(timeout)
      await pollStatus(null)
      check('a hidden game stays mounted and held through a new status check and recovery', () => {
        assert.ok(frame() === original)
        assert.ok(frame().parentElement.classList.contains('off'))
        assert.deepEqual(posted.map(message => message.type), ['hold'])
        assert.equal(playerCalls(), 1)
      })
      await tab('Emulator')
      assert.deepEqual(posted.map(message => message.type), ['hold', 'release'])

      scenario.gameBuildStatus = answered({ ok: true, game: { ...game, web: { sha256: 'second' } } })
      await pollStatus(timeout)
      await click('Load the new build')
      await refreshPlayer()
      check('an explicit reload drops the frame and waits for the backend during the timeout', () => {
        assert.ok(frame() === null, 'the frame is dropped')
        assert.notDeepEqual(playerQuery().queryKey, originalKey)
        assert.equal(playerCalls(), 1)
      })
      await pollStatus(null)
      const reloaded = frame()
      assert.ok(reloaded && reloaded !== original, 'recovery opens the explicitly requested replacement')
      assert.equal(playerCalls(), 2)

      const delayedCapture = Promise.withResolvers()
      scenario.byMethod[captureRpc] = () => delayedCapture.promise
      await send(reloaded, {
        cs: 'annotate', target: { name: 'Marker', role: 'game-sprite' }, image: 'data:image/png;base64,AAAA'
      })
      assert.equal(scenario.calls.at(-1).at(-1), captureRpc)

      await act(async () => {
        scenario.connectionId = 'gateway-b'
        scenario.status = statusFailed()
      })
      await render()
      await refreshPlayer()
      check('a genuine gateway switch drops the old frame before the new gateway answers', () => {
        assert.ok(frame() === null, 'the old frame is dropped')
        assert.equal(playerCalls(), 2)
      })
      await pollStatus(null)
      const onNewGateway = frame()
      assert.ok(onNewGateway && onNewGateway !== reloaded)
      await act(async () => delayedCapture.resolve({ path: '/gateway-a/marked-frame.png' }))
      check('a delayed capture from the old gateway cannot open a draft on the new one', () => {
        assert.equal(scenario.storage.page, 'emulator')
        assert.ok(frame() === onNewGateway)
        assert.deepEqual(scenario.clipboard, [])
      })

      await act(async () => { scenario.appProfile = 'another-profile' })
      await render()
      await refreshPlayer()
      check('cached healthy status does not open a player on an unconfirmed ambient profile', () => {
        assert.ok(frame() === null)
        assert.equal(playerCalls(), 3)
      })
      await pollStatus(null)
      check('a confirmed switch to a different ambient profile opens a different frame', () => {
        assert.ok(frame() && frame() !== onNewGateway)
        assert.equal(playerCalls(), 4)
      })

      await pollStatus(timeout)
      const beforeHandoff = frame()
      await click('Open beside the chat')
      const workspace = scenario.workspaces.at(-1)
      const side = await mount({ render: workspace.options.render })
      await refreshPlayer(side.rerender)
      const sideFrame = side.node.querySelector('iframe')
      assert.ok(sideFrame && sideFrame !== beforeHandoff)
      await pollStatus(null)
      await side.rerender()
      check('a handoff during a timeout leaves the side tab as the sole owner after recovery', () => {
        assert.ok(frame() === null, 'no frame in the page')
        assert.ok(side.node.querySelector('iframe') === sideFrame)
        assert.equal(playerCalls(), 5)
      })
      await click('Bring it here')
      await render()
      await refreshPlayer()
      assert.ok(frame() && frame() !== beforeHandoff)
      await act(async () => workspace.close())
      await side.close()

      scenario.byMethod[buildRpc] = { ok: false, code: 'NO_GAME', summary: true }
      scenario.gameBuildStatus.refetch = async () => {
        scenario.gameBuildStatus = answered(await scenario.fns.gameBuildStatus())
        return scenario.gameBuildStatus
      }
      await pollStatus(timeout)
      await deleteGame('delete-from-emulator')
      await render()
      await refreshPlayer()
      check('confirmed removal drops the retained frame and clears the pick even during the timeout', () => {
        assert.deepEqual(scenario.paramsByMethod[buildRpc], { id: game.id, summary: true })
        assert.ok(frame() === null, 'the retained frame is dropped')
        assert.equal(scenario.storage.emulatorGame, null)
        assert.equal(playerCalls(), 6)
      })

      await tab('Games')
      await pollStatus(null)
      buildScenario({ selected: game.id })
      scenario.routes = [{ profile: 'hermretro', connectionId: 'studio' }]
      scenario.byMethod[statusRpc] = () => { throw notLoaded.error }
      scenario.requestProfileHook = (_route, method) => {
        if (method === statusRpc) return complete
        const result = scenario.byMethod[method]
        return typeof result === 'function' ? result() : result
      }
      let routedStatus = await scenario.fns.status()
      assert.equal(routedStatus.via_profile, 'hermretro')
      scenario.status = answered(routedStatus)
      let shelf = [game]
      scenario.byMethod['plugin.hermretro.games'] = () => ({ ok: true, games: [] })
      scenario.games = key => key[2] === 'hermretro' ? {
        ...answered({ ok: true, games: shelf }),
        refetch: async () => { shelf = (await scenario.fns.games()).games }
      } : undefined
      scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 1, presentations: [] }
      await render()
      await tab('Build')
      const play = dom.window.document.querySelector('.cs-b-pc-go')
      assert.ok(play)
      await act(async () => play.click())
      await refreshPlayer()
      const inline = frame()
      assert.ok(inline?.closest('.cs-ip'))
      const inlineKey = playerQuery().queryKey
      const openedBeforeTimeout = playerCalls()
      const inlinePosts = []
      inline.contentWindow.postMessage = message => inlinePosts.push(message)
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      await send(inline, { cs: 'state', paused: true })
      inlinePosts.length = 0

      scenario.status = statusFailed(routedStatus)
      await render()
      await refreshPlayer()
      assert.ok(frame() === inline)
      assert.equal(playerQuery().enabled, false)
      const mute = inline.closest('.cs-ip').querySelector('button[aria-label="Mute"]')
      await act(async () => mute.click())
      check('the retained Build player accepts local controls during a timeout', () => {
        assert.deepEqual(inlinePosts.map(message => [message.type, message.action]), [['press', 'sound']])
      })
      inlinePosts.length = 0
      const stage = inline.closest('.cs-ip-stage')
      const keyboard = (type, key, extra = {}) => new dom.window.KeyboardEvent(type, { key, bubbles: true, cancelable: true, ...extra })
      const forwardTab = keyboard('keydown', 'Tab')
      const backTab = keyboard('keydown', 'Tab', { shiftKey: true })
      const switcher = dom.window.document.querySelector('button.cs-b-sw')
      await act(async () => {
        switcher.dispatchEvent(forwardTab)
        switcher.dispatchEvent(backTab)
        stage.dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true }))
        stage.dispatchEvent(keyboard('keydown', 'ArrowUp'))
        stage.dispatchEvent(keyboard('keyup', 'ArrowUp'))
      })
      check('Tab and Shift+Tab remain available and ordinary keys reach the retained game', () => {
        assert.equal(forwardTab.defaultPrevented, false)
        assert.equal(backTab.defaultPrevented, false)
        assert.deepEqual(inlinePosts.map(message => [message.type, message.key, message.down]), [
          ['key', 'ArrowUp', true], ['key', 'ArrowUp', false]
        ])
      })
      inlinePosts.length = 0
      const more = inline.closest('.cs-ip').querySelector('button[aria-label="More"]')
      await act(async () => {
        more.focus()
        more.dispatchEvent(keyboard('keydown', 'ArrowUp'))
        more.dispatchEvent(keyboard('keyup', 'ArrowUp'))
      })
      check('game keys still reach the frame with focus on a gated player button', () => {
        assert.ok(dom.window.document.activeElement === more)
        assert.deepEqual(inlinePosts.map(message => [message.type, message.key, message.down]), [
          ['key', 'ArrowUp', true], ['key', 'ArrowUp', false]
        ])
      })
      await send(inline, { cs: 'state', paused: true, annotating: true })
      await send(inline, { cs: 'marks', marks: [{ id: 'tile', n: 1, name: 'Tile' }] })
      inlinePosts.length = 0
      const beforeCancel = scenario.calls.length
      await act(async () => {
        inline.closest('.cs-ip').querySelector('button[aria-label="Cancel and let the game run"]').click()
        stage.dispatchEvent(keyboard('keydown', 'Escape'))
      })
      check('Cancel and Escape end local annotation during the timeout without a backend request', () => {
        assert.deepEqual(inlinePosts.map(message => [message.type, message.on]), [['annotate', false], ['annotate', false]])
        assert.equal(scenario.calls.length, beforeCancel)
      })
      inlinePosts.length = 0
      const note = inline.closest('.cs-ip').querySelector('.cs-ip-mark-note')
      await act(async () => {
        note.focus()
        note.dispatchEvent(keyboard('keydown', 'ArrowUp'))
        note.dispatchEvent(keyboard('keydown', 'Escape'))
      })
      check('Escape in the focused mark note cancels locally and its editing keys stay in the note', () => {
        assert.ok(dom.window.document.activeElement === note)
        assert.deepEqual(inlinePosts.map(message => [message.type, message.on]), [['annotate', false]])
        assert.equal(scenario.calls.length, beforeCancel)
      })
      await send(inline, { cs: 'state', paused: true })
      inlinePosts.length = 0
      scenario.status = answered(routedStatus)
      await render()
      await refreshPlayer()
      check('the same routed Build frame stays manually paused through timeout and recovery', () => {
        assert.ok(frame() === inline)
        assert.deepEqual(playerQuery().queryKey, inlineKey)
        const resume = inline.closest('.cs-ip').querySelector('button[aria-label="Resume"]')
        assert.ok(resume && !resume.disabled)
        assert.deepEqual(inlinePosts, [])
        assert.equal(playerCalls(), openedBeforeTimeout)
      })

      scenario.status = statusFailed(routedStatus)
      await render()
      shelf = [{ ...game, web: { sha256: 'third' } }]
      scenario.byMethod[playerRpc] = () => ({ url: playerUrl, romSha256: 'third' })
      await render()
      await refreshPlayer()
      check('a newer shelf build waits while a status timeout blocks inline player opens', () => {
        assert.ok(frame() === inline)
        assert.deepEqual(playerQuery().queryKey, inlineKey)
        assert.equal(playerCalls(), openedBeforeTimeout)
      })

      scenario.status = answered(routedStatus)
      await render()
      await refreshPlayer()
      const followed = frame()
      assert.ok(followed && followed !== inline)

      const composer = () => dom.window.document.querySelector('.cs-b-comp textarea')
      const draft = composer()
      await typeInto(draft, 'Keep this draft')
      const beforeProfile = playerCalls()
      await act(async () => { scenario.appProfile = 'third-profile' })
      await render()
      await refreshPlayer()
      assert.ok(frame() === followed)
      assert.equal(playerQuery().enabled, false)
      routedStatus = await scenario.fns.status()
      scenario.status = answered(routedStatus)
      await render()
      await refreshPlayer()
      check('a new ambient visit to the same routed studio keeps the inline frame and the Build draft', () => {
        assert.ok(frame() === followed)
        assert.ok(composer() === draft)
        assert.equal(composer().value, 'Keep this draft')
        assert.equal(playerCalls(), beforeProfile)
      })

      const rediscovery = Promise.withResolvers()
      scenario.status = { ...statusFailed(routedStatus), refetch: () => rediscovery.promise }
      shelf = [...shelf, { ...game, id: 'bbb222bbb222', session: { storedId: 'other-conversation' } }]
      await render()
      const waitingFrame = frame()
      assert.ok(waitingFrame)
      await click('Refresh')
      assert.ok(composer().matches(':disabled'))
      const refresh = [...dom.window.document.querySelectorAll('button')].find(button => button.textContent === 'Refresh')
      const beforeShortcut = scenario.calls.length
      await act(async () => {
        refresh.focus()
        refresh.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: '2', ctrlKey: true, bubbles: true, cancelable: true }))
      })
      check('Build ignores its global shortcut while Refresh is pending', () => {
        assert.equal(scenario.storage.buildSelected, game.id)
        assert.ok(frame() === waitingFrame)
        assert.equal(scenario.calls.length, beforeShortcut)
      })
      const beforeDelete = scenario.calls.length
      await deleteGame('delete-from-build')
      await render()
      check('Build revalidates a deletion on its retained route while Refresh is still pending', () => {
        assert.deepEqual(scenario.calls.slice(beforeDelete).filter(call => call.at(-1) === 'plugin.hermretro.games'),
          [['requestProfile', 'hermretro', 'plugin.hermretro.games']])
        assert.deepEqual(shelf, [])
        assert.ok(frame() === null, 'the deleted game has no frame')
      })
      rediscovery.resolve({ ...statusFailed(routedStatus), isSuccess: false })

      shelf = [game]
      scenario.byMethod[playerRpc] = () => ({ url: playerUrl, romSha256: 'first' })
      const healthy = await scenario.fns.status()
      scenario.status = answered(healthy)
      await render()
      await refreshPlayer()
      const beforeSwitch = frame()
      assert.ok(beforeSwitch)

      const otherRoute = { profile: 'hermretro', connectionId: 'replacement' }
      scenario.routes = [otherRoute]
      let replacementRequests = 0
      scenario.requestProfileHook = (route, method) => {
        assert.equal(route, otherRoute)
        assert.equal(method, statusRpc)
        if (++replacementRequests === 1) return complete
        throw timeout
      }
      scenario.status = {
        ...statusFailed(healthy),
        refetch: async () => {
          await assert.rejects(scenario.fns.status(), error => error === timeout)
          return scenario.status
        }
      }
      await render()
      assert.ok(frame() === beforeSwitch)
      await click('Refresh')
      await render()
      check('a timeout after discovering a different route retires the old frame and its controls', () => {
        assert.equal(replacementRequests, 2)
        assert.ok(frame() === null, 'no player frame')
        assert.ok(composer() === null, 'no composer')
      })

      delete globalThis.getComputedStyle
    }
  },
  statusConfirmationScenario('Build'),
  statusConfirmationScenario('Emulator')
])
