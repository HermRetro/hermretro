import assert from 'node:assert/strict'

import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-setup-player-recovery', liveQueries: ['player'],
    body: async helpers => {
      const { act, scenario, mount, page, tab, click, settle, check, answered, complete, doctor, dom, notLoaded, shows } = helpers
      const statusRpc = 'plugin.hermretro.status'
      const doctorRpc = 'plugin.hermretro.doctor'
      const playerRpc = 'plugin.hermretro.player'
      const demo = 'demo'
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-a' }
      const ambientStatus = { ...complete, profile: { ...complete.profile, name: 'default', is_studio: false } }
      const game = libraryGames(2_000)[0]
      const playable = name => ({ url: `http://127.0.0.1:4567/${name}/index.html` })
      const frame = () => dom.window.document.querySelector('.cs-rp-stage iframe')
      const answer = async (resolver, value) => {
        await act(async () => { resolver(value) })
        await settle()
      }

      const openWhileDiscovering = async ({ permanent = false } = {}) => {
        const discovery = Promise.withResolvers()
        const first = Promise.withResolvers()
        const calls = []
        const refetch = async () => {
          const data = await scenario.fns.status()
          scenario.status = { ...answered(data), isSuccess: true, refetch }
          return scenario.status
        }
        scenario.connectionId = route.connectionId
        scenario.appProfile = 'default'
        scenario.storage = { page: 'setup', setup: { onboarded: true } }
        scenario.status = { ...answered(complete), refetch }
        scenario.doctor = answered(doctor([]))
        scenario.games = answered({ ok: true, games: [game] })
        scenario.gameBuildStatus = key => key.includes(game.id) ? answered({ game }) : undefined
        scenario.routes = [route]
        scenario.byMethod[statusRpc] = () => discovery.promise
        scenario.byMethod[playerRpc] = ({ id }) => {
          calls.push(['ambient', scenario.connectionId, id])
          return calls.length === 1 ? first.promise : playable(scenario.connectionId)
        }
        scenario.requestProfileHook = (target, method, params) => {
          if (method === statusRpc) return complete
          if (method === doctorRpc) return doctor([])
          assert.equal(method, playerRpc)
          assert.equal(target, route)
          calls.push(['routed', scenario.connectionId, params.id])
          if (permanent) throw new Error('Player server unavailable')
          return playable(params.id === game.id ? 'picked' : `studio-${calls.length}`)
        }
        const studio = await mount(page)
        await click('Check studio connection')
        await tab('Emulator')
        assert.deepEqual(calls, [['ambient', route.connectionId, demo]])
        const discover = async () => {
          await answer(discovery.resolve, ambientStatus)
          assert.equal(scenario.status.data.doctorTarget?.route, route)
          await studio.rerender()
        }
        return { calls, discover, first, studio }
      }

      for (const firstSettles of ['before', 'after']) {
        const { calls, discover, first, studio } = await openWhileDiscovering()
        if (firstSettles === 'before') {
          await answer(first.reject, notLoaded.error)
          shows('The player could not start')
          assert.ok(!frame(), 'the failed player request has no iframe')
        }
        await discover()
        if (firstSettles === 'after') {
          assert.equal(calls.length, 1, 'discovery leaves the first request in flight')
          await answer(first.reject, notLoaded.error)
        }
        check(`failure ${firstSettles} rediscovery retries once on the verified route`, () => {
          assert.deepEqual(calls, [['ambient', route.connectionId, demo], ['routed', route.connectionId, demo]])
          assert.equal(frame()?.src, playable('studio-2').url, helpers.text())
        })
        if (firstSettles === 'after') {
          const original = frame()
          await act(async () => { scenario.appProfile = 'other' })
          await studio.rerender()
          await settle()
          check('changing the ambient profile keeps an already-loaded routed iframe', () => {
            assert.equal(calls.length, 2)
            assert.ok(frame() === original)
          })
        }
        await studio.close()
      }

      {
        const { calls, discover, first, studio } = await openWhileDiscovering({ permanent: true })
        await discover()
        await answer(first.reject, notLoaded.error)
        check('a second failure ends recovery and leaves the Refresh action available', () => {
          assert.equal(calls.length, 2)
          assert.ok(!frame())
          shows('The player could not start')
          shows('Player server unavailable')
          assert.equal(helpers.button('Refresh')?.disabled, false)
        })
        await studio.close()
      }

      {
        const { calls, discover, first, studio } = await openWhileDiscovering()
        await discover()
        await answer(first.resolve, playable('original'))
        const original = frame()
        await tab('Games')
        await click('Check studio connection')
        await settle()
        check('a late success keeps its original iframe while paused through another rediscovery', () => {
          assert.equal(original?.src, playable('original').url)
          assert.equal(calls.length, 1)
          assert.ok(frame() === original)
          assert.equal(frame().closest('.cs-rp-stage')?.getAttribute('aria-hidden'), 'true')
        })
        await tab('Emulator')
        assert.ok(frame() === original)
        await studio.close()
      }

      {
        const { calls, discover, first, studio } = await openWhileDiscovering()
        await discover()
        await tab('Games')
        await click('Play', dom.window.document.querySelector('.cs-gcard'))
        await settle()
        const picked = frame()
        await answer(first.reject, notLoaded.error)
        check('switching games disarms recovery for the previous selection', () => {
          assert.equal(picked?.src, playable('picked').url)
          assert.ok(frame() === picked)
          assert.deepEqual(calls.map(call => call[2]), [demo, game.id])
        })
        await studio.close()
      }

      {
        const { calls, discover, first, studio } = await openWhileDiscovering()
        await discover()
        await studio.close()
        await answer(first.reject, notLoaded.error)
        check('closing the surface disarms recovery for its pending open', () => {
          assert.equal(calls.length, 1)
          assert.ok(!frame())
        })
      }

      for (const pendingOnB of [false, true]) {
        const { calls, discover, first, studio } = await openWhileDiscovering()
        await discover()
        const fromB = Promise.withResolvers()
        if (pendingOnB) {
          const requestAmbient = scenario.byMethod[playerRpc]
          const requestRouted = scenario.requestProfileHook
          const onB = (kind, id) => {
            calls.push([kind, 'gateway-b', id])
            return fromB.promise
          }
          scenario.byMethod[playerRpc] = params => scenario.connectionId === 'gateway-b'
            ? onB('ambient', params.id) : requestAmbient(params)
          scenario.requestProfileHook = (target, method, params) => scenario.connectionId === 'gateway-b' && method === playerRpc
            ? onB('routed', params.id) : requestRouted(target, method, params)
        }
        scenario.status = answered(complete)
        await act(async () => { scenario.connectionId = 'gateway-b' })
        await studio.rerender()
        await settle()
        const second = frame()
        if (pendingOnB) assert.ok(second === null)
        else assert.equal(second?.src, playable('gateway-b').url)
        await act(async () => { scenario.connectionId = route.connectionId })
        await studio.rerender()
        await settle()
        const third = frame()
        if (pendingOnB) await answer(fromB.resolve, playable('outgoing-b'))
        await answer(first.reject, notLoaded.error)
        check(pendingOnB
          ? 'returning to a known studio never adopts the outgoing gateway open'
          : 'an open from the first gateway visit cannot retry in a later visit to that gateway', () => {
          assert.deepEqual(calls.map(call => call[1]), [route.connectionId, 'gateway-b', route.connectionId])
          assert.equal(third?.src, playable('studio-3').url)
          assert.ok(third !== second)
          assert.ok(frame() === third)
        })
        await studio.close()
      }
    }
  },
  {
    name: 'page-setup-player-refresh',
    body: async ({ act, scenario, render, tab, click, settle, check, answered, complete, doctor, dom }) => {
      const doctorRpc = 'plugin.hermretro.doctor'
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
      scenario.byProfile.hermretro = doctor([])
      scenario.storage = { page: 'setup', setup: { onboarded: true } }

      // A refresh started on Setup may finish after the user has opened a player elsewhere.
      for (const switchGateway of [false, true]) {
        const rediscovery = Promise.withResolvers()
        scenario.status = { ...answered(complete), refetch: () => rediscovery.promise }
        scenario.doctor = answered(doctor([]))
        scenario.player = answered({ url: 'http://127.0.0.1:4567/game/index.html', buildId: 'current' })
        await render()
        await tab('Games')
        await click('Check studio connection')
        if (switchGateway) {
          await act(async () => { scenario.connectionId = 'new-gateway' })
          await render()
        }
        await tab('Emulator')
        const activePlayer = scenario.queries.findLast(query => query.key === 'player')
        assert.ok(activePlayer.enabled)
        const frame = dom.window.document.querySelector('.cs-rp-stage iframe')
        assert.ok(frame)
        const playerState = { ...activePlayer, state: { status: 'success', data: scenario.player.data } }
        const invalidated = []
        scenario.invalidateQueriesHook = ({ queryKey, predicate }) => {
          for (const query of [playerState, { key: 'games', queryKey: ['hermretro', 'games'] }]) {
            if (queryKey.every((part, index) => query.queryKey[index] === part) && (!predicate || predicate(query))) {
              invalidated.push(query.key)
            }
          }
        }
        const beforeReply = scenario.calls.length
        const doctorTarget = { route, profile: 'hermretro', connectionId: route.connectionId }
        rediscovery.resolve({ ...answered({ ...complete, doctorTarget }), isSuccess: true })
        await settle()
        await render()
        check(`finishing Setup refresh leaves playback open on the ${switchGateway ? 'new' : 'same'} gateway`, () => {
          assert.ok(dom.window.document.querySelector('.cs-rp-stage iframe') === frame, 'Setup refresh replaced the open iframe')
          assert.deepEqual(invalidated, switchGateway ? [] : ['games'])
          const doctorCalls = scenario.calls.slice(beforeReply).filter(call => call.at(-1) === doctorRpc)
          assert.equal(doctorCalls.length, switchGateway ? 0 : 1)
        })
      }
    }
  },
  {
    name: 'page-setup-player-route-switch', liveQueries: ['status', 'player'],
    body: async ({ act, answered, check, click, complete, doctor, dom, notLoaded, render, scenario, settle, tab }) => {
      const statusRpc = 'plugin.hermretro.status'
      const doctorRpc = 'plugin.hermretro.doctor'
      const playerRpc = 'plugin.hermretro.player'
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'gateway-b' }
      const first = Promise.withResolvers()
      const rediscovery = Promise.withResolvers()
      const recovered = { url: 'http://127.0.0.1:4567/gateway-b/index.html' }
      const opens = []
      const ambient = { ...complete, profile: { ...complete.profile, is_studio: false } }
      scenario.connectionId = 'gateway-a'
      scenario.storage = { page: 'setup', setup: { onboarded: true } }
      scenario.doctor = answered(doctor([]))
      scenario.byMethod[statusRpc] = () => ({ ...complete, profile: null })
      scenario.byMethod[playerRpc] = ({ id }) => {
        opens.push(['gateway-a', id])
        return first.promise
      }
      scenario.requestProfileHook = (target, method, params) => {
        assert.equal(target, route)
        if (method === statusRpc) return complete
        if (method === doctorRpc) return doctor([])
        assert.equal(method, playerRpc)
        opens.push([target.connectionId, params.id])
        return recovered
      }

      await render()
      await settle()
      await tab('Emulator')
      assert.deepEqual(opens, [['gateway-a', 'demo']])
      const { queryKey } = scenario.queries.findLast(({ key }) => key === 'player')
      await tab('Games')
      scenario.routes = [route]
      scenario.byMethod[statusRpc] = () => rediscovery.promise
      await click('Check studio connection')
      await act(async () => first.reject(notLoaded.error))
      await settle()
      assert.equal(scenario.queryClient.getQueryState(queryKey).status, 'error')
      await act(async () => rediscovery.resolve(ambient))
      await settle()
      await tab('Emulator')

      check('switching to a different verified gateway opens only the replacement player', () => {
        assert.deepEqual(opens, [['gateway-a', 'demo'], ['gateway-b', 'demo']])
        assert.notDeepEqual(scenario.queries.findLast(({ key }) => key === 'player').queryKey, queryKey)
        assert.equal(dom.window.document.querySelector('.cs-rp-stage iframe')?.src, recovered.url)
      })
    }
  }
])
