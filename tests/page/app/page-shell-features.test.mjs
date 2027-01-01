import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../../tools/bundle/node-modules.mjs'
import { artUrl, pageArt } from '../art-fixture.mjs'
import { resumeConversation } from '../frog-post-fixture.mjs'
import { gamesStudio } from '../games-fixture.mjs'
import { runScenarios } from '../harness.mjs'
import { game, playerRpc, routeA, startPlayer, statusRpc } from '../player-status-fixture.mjs'
import { localStudioRoute } from '../update-route-fixture.mjs'

await runScenarios([
  {
    name: 'page-art', liveQueries: ['page-art'],
    body: async ({ act, check, click, dom, mount, page, scenario, settle, answered, status, doctor }) => {
      const PAGE_ART = 'plugin.hermretro.page_art'
      scenario.storage = { setup: { onboarded: true }, page: 'emulator' }
      scenario.status = answered(status()); scenario.doctor = answered(doctor([]))
      scenario.games = answered({ games: [] })
      const asks = () => scenario.calls.filter(([, method]) => method === PAGE_ART).length
      const cart = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-cart')
      const hermes = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-hermes')
      const hermesBg = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-hermes-bg')
      const styleText = () => dom.window.document.getElementById('hermretro-page-style')?.textContent ?? ''
      let answer
      scenario.byMethod[PAGE_ART] = params => params.part === 'styles'
        ? { ok: true, css: pageArt().css } : new Promise(resolve => { answer = resolve })

      const view = await mount(page)
      await settle()
      check('the styled page opens with the images still pending', () => {
        assert.equal(asks(), 2)
        assert.ok(styleText().includes('.cs-b-chat{'))
        assert.equal(cart(), '')
        assert.equal(hermes(), '')
        assert.equal(hermesBg(), '')
        assert.ok(!dom.window.document.querySelector('.cs-pad > .cs-watch'))
        assert.ok(dom.window.document.querySelector('.cs-rp-stage'))
      })
      await act(async () => { answer(pageArt()) })
      await settle()
      check('the cartridge, Hermes bust, player stage and deferred stylesheet are set once they arrive', () => {
        assert.equal(cart(), `url("${artUrl('cart-hermretro.png')}")`)
        assert.equal(hermes(), `url("${artUrl('hermes.png')}")`)
        assert.equal(hermesBg(), 'var(--ui-accent)')
        assert.ok(styleText().includes('.cs-b-chat{'))
        assert.ok(!dom.window.document.querySelector('.cs-pad > .cs-watch'))
        assert.ok(dom.window.document.querySelector('.cs-rp-stage'))
      })

      await click('Check studio connection')
      await settle()
      await view.close()
      await mount(page)
      await settle()
      check('asked once per session: a refresh and a page opened again keep the answer', () => {
        assert.equal(asks(), 2)
        assert.equal(cart(), `url("${artUrl('cart-hermretro.png')}")`)
      })
    }
  },
  {
    name: 'page-art-recovery', liveQueries: ['status', 'page-art'],
    body: async ({ act, answered, check, click, complete, doctor, dom, mount, page, scenario, settle, until }) => {
      const key = ['hermretro-session', 'page-art']
      scenario.queryClient.setQueryDefaults(key, { retryDelay: 0 })
      scenario.storage = { setup: { onboarded: true }, page: 'games' }
      scenario.games = answered({ games: [] })
      scenario.doctor = answered(doctor([]))
      scenario.byMethod[statusRpc] = complete
      scenario.byMethod['plugin.hermretro.doctor'] = doctor([])
      const method = 'plugin.hermretro.page_art'
      const requests = () => scenario.calls.filter(call => call.includes(method)).length
      scenario.byMethod[method] = () => { throw new Error('Connection lost') }
      const styles = () => dom.window.document.getElementById('hermretro-page-style').textContent
      await mount(page)
      await until('style request failed', () => scenario.queryClient.getQueryState(key)?.status === 'error')
      check('the studio can still check its connection after the stylesheet request fails', () => {
        assert.equal(requests(), 3)
        assert.ok(!styles().includes('.cs-opt{'))
        assert.ok(dom.window.document.querySelector('.cs-refresh'))
      })
      const art = Promise.withResolvers()
      scenario.byMethod[method] = () => art.promise
      const connection = Promise.withResolvers()
      const refresh = () => dom.window.document.querySelector('.cs-refresh')
      const statusReads = () => scenario.calls.filter(call => call.includes(statusRpc)).length
      const before = statusReads()
      scenario.byMethod[statusRpc] = () => connection.promise
      await click('Check studio connection')
      await until('checking the connection', () => statusReads() > before)
      const started = statusReads()
      await click('Check studio connection')
      await settle()
      check('a second click during a connection check starts no new request', () => {
        assert.equal(refresh().getAttribute('aria-busy'), 'true')
        assert.equal(statusReads(), started)
      })
      scenario.byMethod[statusRpc] = complete
      await act(async () => connection.resolve(complete))
      await until('art requested again', () => requests() === 4)
      assert.equal(refresh().getAttribute('aria-busy'), 'false')
      await click('Check studio connection')
      await settle()
      check('checking again lets the pending artwork request finish', () => assert.equal(requests(), 4))
      await act(async () => { art.resolve(pageArt()) })
      await until('styles restored', () => styles().includes('.cs-opt{'))
      check('checking the connection restores page and Settings styles in place', () => {
        assert.ok(styles().includes('.cs-opt{'))
        assert.ok(styles().includes('.cs-b-chat{'))
      })
      await click('Check studio connection')
      await settle()
      check('later connection checks keep the recovered stylesheet cached', () => assert.equal(requests(), 4))
    }
  },
  {
    name: 'page-art-old-gateway', liveQueries: ['status', 'player', 'page-art'],
    body: async ({ check, dom, mount, page, scenario, settle, tab, answered, complete, doctor }) => {
      const PAGE_ART = 'plugin.hermretro.page_art'
      const STATUS = 'plugin.hermretro.status'
      const DOCTOR = 'plugin.hermretro.doctor'
      const PLAYER = 'plugin.hermretro.player'
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-a' }
      scenario.connectionId = route.connectionId
      scenario.storage = { setup: { onboarded: true }, page: 'games' }
      scenario.routes = [route]
      scenario.doctor = answered(doctor([]))
      scenario.games = answered({ games: [] })
      scenario.byMethod[STATUS] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })
      scenario.byMethod[PLAYER] = () => ({ ok: false, error: 'Not the studio.' })
      scenario.requestProfileHook = (target, method) => {
        if (method === STATUS) return complete
        if (method === DOCTOR) return doctor([])
        if (method === PLAYER) return { url: 'http://127.0.0.1:4567/studio/index.html' }
        throw Object.assign(new Error('unknown method'), { code: -32601 })
      }
      const asked = method => scenario.calls.filter(call => call.includes(method))
      const cart = () => dom.window.document.querySelector('.cs-page')?.style.getPropertyValue('--cs-cart')

      const view = await mount(page)
      await settle()
      const probes = scenario.calls.filter(([kind]) => kind === 'profileRoutes').length
      check('an older studio asked for the pictures once, on its own route', () => {
        assert.deepEqual(asked(PAGE_ART), [['requestProfile', 'hermretro', PAGE_ART]])
        assert.equal(cart(), '')
      })

      await view.close()
      await mount(page)
      await settle()
      await tab('Emulator')
      await settle()
      check('its missing method keeps the route: the demo opens on the studio, nothing is probed, the failure is not asked again', () => {
        assert.deepEqual(asked(PLAYER), [['requestProfile', 'hermretro', PLAYER]])
        assert.deepEqual(asked(PAGE_ART), [['requestProfile', 'hermretro', PAGE_ART]])
        assert.equal(scenario.calls.filter(([kind]) => kind === 'profileRoutes').length, probes)
      })
    }
  },
  {
    name: 'page-background-update',
    body: async ({ act, scenario, answered, complete, doctor, installAnswer, render, settle, check }) => {
      const studio = localStudioRoute(scenario)
      const updates = []
      const disable = Promise.withResolvers()
      const toggles = []
      scenario.appProfile = 'hermretro'
      scenario.byMethod['plugins.manage'] = params => {
        toggles.push(params.enable)
        if (!params.enable) return disable.promise
        return { ok: true, gateway_reloaded: true }
      }
      let active = [{ title: 'Comet Drift', status: 'working' }]
      scenario.firstRun = { ...scenario.firstRun, snapshot: 'studio-snapshot' }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action === 'maintain') {
          updates.push(params)
          throw new Error("Unexpected background install")
        }
        return scenario.firstRun
      }
      scenario.byMethod['session.active_list'] = () => ({ sessions: active })
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      scenario.status = answered({ ...complete, auto_update: true, plugin: {
        version: '1.0.0', installed_in: { profile: 'hermretro', linked: false }
      } })
      scenario.doctor = answered(doctor([]))
      scenario.install = installAnswer({ state: 'idle' })
      const row = { name: 'hermretro', update_available: true, update_target: 'new-version' }
      const update = info => answered({ target: { profile: 'hermretro', route: null }, row: info })
      scenario['plugin-update'] = update({ ...row, pinned_sha: 'pinned' })
      scenario['update-busy'] = { ...answered([]), dataUpdatedAt: 1 }
      await render()
      check('a pinned plugin waits for its owner', () => assert.equal(updates.length, 0))
      scenario['plugin-update'] = update(row)
      await render()
      await settle()
      check('a newly started chat blocks a cached idle answer', () => assert.equal(updates.length, 0))
      active = []
      scenario['update-busy'] = { ...answered([]), dataUpdatedAt: 2 }
      await render()
      await settle()
      check('HermRetro never silently installs a plugin when idle', () => assert.equal(updates.length, 0))
      scenario.status = answered({ ...scenario.status.data, restart_needed: true })
      await render()
      await settle()
      assert.deepEqual(toggles, [false])
      await act(async () => { scenario.connectionId = 'another-source'; scenario.appProfile = 'work' })
      await act(async () => disable.resolve({ ok: true }))
      await settle()
      check('activation of the downloaded update takes priority over another advertised version', () => {
        assert.equal(updates.length, 0)
        assert.deepEqual(toggles, [false, true])
        assert.equal(scenario.calls.filter(call => call[0] === 'requestProfile' && call[1] === studio.profile && call[2] === 'plugins.manage').length, 2)
        assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === 'plugins.manage'))
      })
    }
  },
  {
    name: 'page-game-chat',
    body: async helpers => {
      const { act, dom, scenario, click, tab, currentTab, settle, check, answered } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const library = list => { scenario.games = answered({ games: list, device: { hardwareEnabled: true, skipped: false } }) }
      const session = { storedId: 'st-comet-build', createdAt: 1, thisProfile: true, profileName: null, exists: true }
      // Comet Drift has a Build conversation and a different chat that last touched it; Ace Arena has neither.
      const robo = { ...session, storedId: 'st-robo-build' }
      library([{ ...games[0], session }, { ...games[1], session: robo }, games[2], games[3]])
      await studio.rerender()
      await tab('Games')

      const doc = dom.window.document
      const card = title => [...doc.querySelectorAll('.cs-gcard')].find(node => node.textContent.includes(title))
      const onBuild = title => {
        assert.equal(currentTab(), 'Build')
        assert.equal(doc.querySelector('.cs-b-sw h2')?.textContent, title)
        assert.ok(!scenario.calls.some(call => call.some(part => typeof part === 'string' && /send|submit|openSession|newChat|insert/i.test(part))), 'no Hermes chat is opened or written to, and nothing is sent')
      }
      const composer = () => doc.querySelector('textarea[aria-label="Message Hermes"]')?.value ?? ''

      scenario.calls.length = 0
      await click('Edit', card('Comet Drift'))
      await settle()
      check("Edit opens the game's Build conversation on Build, not the chat that last touched it", () => {
        onBuild('Comet Drift')
        assert.equal(scenario.storage.buildSelected, games[0].id)
      })

      await tab('Games')
      scenario.calls.length = 0
      // Its conversation resumes, so the message box is live and a send would reach Hermes.
      scenario.byMethod['session.resume'] = resumeConversation()
      await click('Fix in chat', card('Robo Run'))
      await settle()
      check("a game's prompt goes into its Build conversation's message box, not sent", () => {
        onBuild('Robo Run')
        assert.equal(doc.querySelector('textarea[aria-label="Message Hermes"]').disabled, false, 'the message box is live')
        assert.match(composer(), /212 tiles/)
      })

      await tab('Games')
      scenario.calls.length = 0
      await click('Edit', card('Ace Arena'))
      await settle()
      check('a game with no Build conversation opens a blank one on Build, bound by its first message', () => {
        onBuild('Ace Arena')
        assert.equal(composer(), '')
      })

      await tab('Games')
      scenario.calls.length = 0
      await click('Build', card('Ace Arena'))
      await settle()
      check('a prompt for a game with no Build conversation waits in the blank one, never a new Hermes chat', () => {
        onBuild('Ace Arena')
        assert.match(composer(), /Ace Arena/)
      })
      await studio.close()
    }
  },
  {
    name: 'page-library-metadata-scope',
    body: async env => {
      const modules = findModules(['@tanstack/query-core'])
      assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
      const { QueryClient } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
      const { act, answered, button, check, click, complete, mount, notLoaded, page, scenario, tab } = env
      const routeC = { ...routeA, connectionId: 'C' }
      const buildRpc = 'plugin.hermretro.game_build_status'
      const gamesRpc = 'plugin.hermretro.games'
      const handoff = 'Open beside the chat'
      const warmGame = { ...game, title: 'The C library copy' }

      for (const missing of [true, false]) {
        let studio
        const render = () => studio.rerender()
        const { frame, open, opens, player, fetchPlayer } = startPlayer({ ...env, render })
        const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
        const options = (key, catalog = false) => {
          const query = scenario.queries.findLast(query => query.key === key && (query.queryKey.at(-1) === 'catalog') === catalog)
          return { ...query, queryFn: scenario.queryFns.get(JSON.stringify(query.queryKey)) }
        }
        const fetchStatus = () => client.fetchQuery({ ...options('status'), staleTime: 0 })
        const aBuild = Promise.withResolvers()
        const firstWorkspace = scenario.workspaces.length
        let adoptA = false
        scenario.queryClient = client
        scenario.connectionId = 'C'
        scenario.routes = [routeC]
        scenario.storage = { page: 'games', emulatorGame: game.id, setup: { onboarded: true } }
        scenario.status = scenario.games = scenario.gameBuildStatus = queryKey => {
          const state = client.getQueryState(queryKey)
          return state && { ...answered(state.data), isFetching: state.fetchStatus === 'fetching' }
        }
        scenario.byMethod[statusRpc] = () => ({
          ...complete, profile: { ...complete.profile, is_studio: false, studio: { installed: adoptA || scenario.connectionId === 'C' } }
        })
        scenario.byMethod[buildRpc] = { ok: true, game }
        scenario.requestProfileHook = (route, method) => {
          if (method === statusRpc) {
            if (route === routeA && !adoptA) throw notLoaded.error
            return complete
          }
          if (method === playerRpc) return open(route.connectionId)
          if (method === buildRpc) return route === routeC ? { ok: true, game: warmGame } : aBuild.promise
          if (method === gamesRpc) return { ok: true, games: route === routeC ? [warmGame] : [] }
          throw new Error('Unexpected routed request: ' + method)
        }

        studio = await mount(page)
        assert.equal((await fetchStatus()).doctorTarget.route, routeC)
        await render()
        const cBuild = options('gameBuildStatus')
        const cShelf = options('games')
        const cCatalog = options('games', true)
        assert.equal((await client.fetchQuery(cBuild)).game.title, warmGame.title)
        assert.equal((await client.fetchQuery(cShelf)).games[0].title, warmGame.title)
        assert.equal((await client.fetchQuery(cCatalog)).games[0].title, warmGame.title)

        scenario.routes = [routeA]
        await act(async () => { scenario.connectionId = 'A' })
        await render()
        assert.equal((await fetchStatus()).doctorTarget.route, null)
        await render()
        await client.fetchQuery(options('gameBuildStatus'))
        await render()
        await tab('Emulator')
        await fetchPlayer()
        const original = frame()
        assert.ok(original)
        assert.deepEqual(opens, ['ambient'])

        adoptA = true
        assert.equal((await fetchStatus()).doctorTarget.route, routeA)
        await render()
        const studioBuild = options('gameBuildStatus')
        const studioShelf = options('games')
        const studioCatalog = options('games', true)
        const pending = client.fetchQuery(studioBuild)
        await render()
        await act(async () => button(handoff)?.click())
        check(`C's warm library data cannot authorize handoff while A ${missing ? 'checks if the game still exists' : 'loads matching metadata'}`, () => {
          assert.equal(scenario.workspaces.length, firstWorkspace)
          assert.ok(frame() === original)
          assert.deepEqual(opens, ['ambient'])
          assert.equal(client.getQueryData(studioBuild.queryKey), undefined)
          assert.equal(client.getQueryData(studioShelf.queryKey), undefined)
          assert.equal(client.getQueryData(studioCatalog.queryKey), undefined)
          assert.equal(client.getQueryState(studioBuild.queryKey).fetchStatus, 'fetching')
          assert.equal(scenario.storage.emulatorGame, game.id)
        })

        aBuild.resolve(missing ? { ok: false, code: 'NO_GAME', summary: true } : { ok: true, game })
        await pending
        await render()
        await fetchPlayer()
        if (missing) {
          check('A confirming NO_GAME clears the remembered selection and opens the demo once', () => {
            assert.equal(scenario.storage.emulatorGame, null)
            assert.equal(player().queryKey[2], 'demo')
            assert.ok(frame() && frame() !== original)
            assert.deepEqual(opens, ['ambient', 'A'])
          })
          scenario.routes = [routeC]
          await act(async () => { scenario.connectionId = 'C' })
          await render()
          check('returning to C reuses its verified warm shelf on the same backend', () => {
            assert.deepEqual(options('games').queryKey, cShelf.queryKey)
            assert.equal(client.getQueryData(cShelf.queryKey).games[0].title, warmGame.title)
            assert.deepEqual(options('games', true).queryKey, cCatalog.queryKey)
            assert.equal(client.getQueryData(cCatalog.queryKey).games[0].title, warmGame.title)
            assert.equal(client.getQueryData(cBuild.queryKey).game.title, warmGame.title)
          })
        } else {
          assert.ok(frame() === original)
          await click(handoff)
          const workspace = scenario.workspaces[firstWorkspace]
          assert.ok(workspace)
          const side = await mount(workspace.options)
          const sidePlayer = await scenario.fns.player()
          check('matching A metadata enables the normal handoff to A Studio', () => {
            assert.equal(sidePlayer.url, 'http://127.0.0.1:4567/A/index.html')
            assert.ok(frame() === null)
            assert.deepEqual(opens, ['ambient', 'A'])
          })
          await act(async () => workspace.close())
          await side.close()
        }
        await studio.close()
        client.clear()
      }
    }
  },
  {
    name: 'page-library-player-adoption',
    body: async env => {
      const { act, answered, button, check, click, complete, emit, mount, render, scenario } = env
      const { opens, player, frame, open, fetchPlayer } = startPlayer(env)
      scenario.storage = { page: 'emulator', emulatorGame: game.id, setup: { onboarded: true } }
      let installed = false
      let studioMetadata
      scenario.byMethod[statusRpc] = () => ({
        ...complete, profile: { ...complete.profile, is_studio: false, studio: { installed } }
      })
      scenario.requestProfileHook = (_route, method) => method === playerRpc ? open('studio') : complete
      scenario.gameBuildStatus = key => key[2] === 'hermretro'
        ? studioMetadata
        : answered({ ok: true, game })
      await render()
      scenario.status = answered(await scenario.fns.status())
      await render()
      await fetchPlayer()
      const original = frame()
      const loadedKey = player().queryKey
      assert.ok(original)
      original.contentWindow.progress = 123
      assert.deepEqual(opens, ['ambient'])

      installed = true
      scenario.routes = [routeA]
      scenario.status = answered(await scenario.fns.status())
      await render()
      await fetchPlayer()
      const handoff = 'Open beside the chat'
      await act(async () => button(handoff)?.click())
      check('studio adoption waits for cold library metadata with the live frame and no player transport', () => {
        assert.equal(scenario.status.data.via_profile, 'hermretro')
        assert.ok(frame() === original)
        assert.equal(frame().contentWindow.progress, 123)
        assert.deepEqual(player().queryKey, loadedKey)
        assert.equal(player().enabled, false)
        assert.deepEqual(opens, ['ambient'])
        assert.equal(scenario.workspaces.length, 0)
      })
      assert.equal(await scenario.fns.player(), null)
      studioMetadata = answered({ ok: true, game })
      await render()
      await fetchPlayer()
      check('matching library metadata reuses the loaded frame and player key', () => {
        assert.ok(frame() === original)
        assert.deepEqual(player().queryKey, loadedKey)
        assert.deepEqual(opens, ['ambient'])
      })
      await click(handoff)
      const workspace = scenario.workspaces[0]
      assert.ok(workspace)
      const side = await mount(workspace.options)
      const openSide = await scenario.fns.player()
      check('matching Studio metadata enables the usual side handoff', () => {
        assert.equal(scenario.workspaces.length, 1)
        assert.equal(openSide.url, 'http://127.0.0.1:4567/studio/index.html')
        assert.ok(frame() === null)
        assert.deepEqual(opens, ['ambient', 'studio'])
      })
      await act(async () => workspace.close())
      await side.close()
      await render()
      await fetchPlayer()
      const returned = frame()
      assert.ok(returned)

      studioMetadata = answered({ ok: false, code: 'NO_GAME', summary: true })
      await act(async () => emit({ type: 'plugin.hermretro.job', payload: {
        id: 'delete-after-adoption', game: game.id, kind: 'delete', state: 'succeeded', result: { part: 'everything' }
      } }))
      await render()
      await fetchPlayer()
      check('confirmed removal after adoption clears the pick and opens only the demo', () => {
        assert.equal(scenario.storage.emulatorGame, null)
        assert.ok(frame() && frame() !== returned)
        assert.equal(player().queryKey[2], 'demo')
        assert.deepEqual(opens, ['ambient', 'studio', 'studio', 'studio'])
      })
    }
  }
])
