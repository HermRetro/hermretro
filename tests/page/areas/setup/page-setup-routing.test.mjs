import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../../../tools/bundle/node-modules.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-setup-doctor-connection',
    body: async ({ act, scenario, render, check, hides, answered, complete, doctor }) => {
      const modules = findModules(['@tanstack/query-core'])
      assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
      const { onlineManager, QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
      const statusRpc = 'plugin.hermretro.status'
      const doctorRpc = 'plugin.hermretro.doctor'
      const status = { ...complete, profile: { name: 'default', is_studio: false } }
      const firstDoctor = doctor([])
      const secondDoctor = doctor(['cli'])
      const query = name => scenario.queries.findLast(item => item.key === name)
      const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
      const read = key => {
        const cached = client.getQueryState(key)
        return cached && { ...answered(cached.data), isError: cached.status === 'error', isFetching: cached.fetchStatus === 'fetching' }
      }
      const options = name => ({ ...query(name), queryFn: scenario.fns[name] })
      const refetch = options => client.fetchQuery({ ...options, staleTime: 0 })
      const switchConnection = id => act(async () => { scenario.connectionId = id })

      scenario.queryClient = client
      scenario.storage = { page: 'setup', setup: { onboarded: true } }
      scenario.connectionId = 'first'
      scenario.focusedSessionId = null
      scenario.status = read
      scenario.doctor = read
      scenario.byMethod[statusRpc] = status
      scenario.byMethod[doctorRpc] = () => scenario.connectionId === 'first' ? firstDoctor : secondDoctor
      await render()
      const firstOptions = options('status')
      const firstKey = firstOptions.queryKey
      const cachedStatus = await client.fetchQuery(firstOptions)
      await render()
      const firstDoctorOptions = options('doctor')
      const firstDoctorKey = firstDoctorOptions.queryKey
      const delayedDoctor = Promise.withResolvers()
      scenario.byMethod[doctorRpc] = () => delayedDoctor.promise
      scenario.calls.length = 0
      const observer = new QueryObserver(client, firstDoctorOptions)
      const leaveDoctor = observer.subscribe(() => {})
      const checking = client.fetchQuery(firstDoctorOptions)
      leaveDoctor()
      const returnDoctor = observer.subscribe(() => {})
      delayedDoctor.resolve(firstDoctor)
      assert.deepEqual(await checking, firstDoctor)
      returnDoctor()
      assert.deepEqual(await client.fetchQuery(firstDoctorOptions), firstDoctor)
      check('leaving and returning to the same gateway shares an in-flight Doctor and its healthy report', () => {
        assert.deepEqual(scenario.calls, [['request', doctorRpc]])
      })

      const lateStatus = Promise.withResolvers()
      const lateDoctor = Promise.withResolvers()
      scenario.byMethod[statusRpc] = () => lateStatus.promise
      scenario.byMethod[doctorRpc] = () => lateDoctor.promise
      scenario.calls.length = 0
      const inFlightStatus = refetch(firstOptions)
      const inFlightDoctor = refetch(firstDoctorOptions)
      assert.deepEqual(scenario.calls, [['request', statusRpc], ['request', doctorRpc]])

      await switchConnection('second')
      assert.deepEqual(await inFlightStatus, cachedStatus)
      scenario.calls.length = 0
      // Desktop may refetch the previous observers before React has published their next options.
      assert.deepEqual(await refetch(firstOptions), cachedStatus)
      lateStatus.resolve({ ...status, deps: { ...status.deps, toolchain_root: '/outgoing' } })
      lateDoctor.reject(new Error('Outgoing socket closed'))
      assert.deepEqual(await inFlightDoctor, firstDoctor)
      assert.deepEqual(await refetch(firstDoctorOptions), firstDoctor)
      check('the old status and Doctor leave the healthy caches intact', () => {
        assert.deepEqual(scenario.calls, [])
        assert.deepEqual(client.getQueryData(firstKey), cachedStatus)
        assert.deepEqual(client.getQueryData(firstDoctorKey), firstDoctor)
      })

      scenario.byMethod[statusRpc] = status
      scenario.byMethod[doctorRpc] = secondDoctor
      await render()
      const nextOptions = options('status')
      check('a same-profile gateway has a distinct status key and waits to check Doctor', () => {
        assert.notDeepEqual(nextOptions.queryKey, firstKey)
        assert.equal(query('doctor').enabled, false)
      })
      await client.fetchQuery(nextOptions)
      await render()
      const report = await client.fetchQuery(options('doctor'))
      check('incoming status enables Doctor for the matching gateway', () => {
        assert.equal(query('doctor').enabled, true)
        assert.notDeepEqual(query('doctor').queryKey, firstDoctorKey)
        assert.deepEqual(report, secondDoctor)
      })

      await switchConnection('first')
      const returning = Promise.withResolvers()
      scenario.byMethod[statusRpc] = () => returning.promise
      await render()
      const returned = refetch(options('status'))
      await render()
      check('returning keeps the cached status and healthy report while fresh status is pending', () => {
        hides("Could not read hermretro's status")
        assert.equal(query('doctor').enabled, true)
        assert.deepEqual(query('doctor').queryKey, firstDoctorKey)
        assert.deepEqual(client.getQueryData(firstDoctorKey), firstDoctor)
      })
      returning.resolve(status)
      await returned

      // A query paused before queryFn starts has no transport or query function cleanup yet.
      client.removeQueries({ queryKey: firstKey, exact: true })
      onlineManager.setOnline(false)
      try {
        const paused = assert.rejects(refetch(firstOptions), { name: 'Error', message: 'CancelledError' })
        assert.equal(client.getQueryState(firstKey).fetchStatus, 'paused')
        await act(async () => {
          scenario.connectionId = 'second'
          scenario.connectionId = 'first'
        })
        check('an A-to-B-to-A switch cancels even an outgoing query that never started', () => {
          assert.equal(client.getQueryState(firstKey).fetchStatus, 'idle')
        })
        await paused
      } finally {
        onlineManager.setOnline(true)
        client.clear()
      }
    }
  },
  {
    name: 'page-setup-doctor-routing',
    body: async ({ scenario, render, click, settle, check, answered, complete, doctor }) => {
      const statusRpc = 'plugin.hermretro.status'
      const doctorRpc = 'plugin.hermretro.doctor'
      const ambientStatus = { ...complete, profile: { ...complete.profile, name: 'default', is_studio: false } }
      const ambientDoctor = doctor([])
      const studioDoctor = doctor(['cli'])
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
      const pending = Promise.withResolvers()

      scenario.storage = { page: 'setup', setup: { onboarded: true } }
      scenario.status = answered(ambientStatus)
      scenario.doctor = answered(ambientDoctor)
      scenario.routes = [route]
      scenario.byMethod[statusRpc] = ambientStatus
      scenario.byMethod[doctorRpc] = ambientDoctor
      scenario.requestProfileHook = (_route, method) => method === doctorRpc ? studioDoctor : complete
      await render()

      scenario.status = answered(await scenario.fns.status())
      let statusRead, doctorRead
      const refreshStatus = () => {
        statusRead = scenario.fns.status().then(data => {
          scenario.status = { ...answered(data), isSuccess: true, refetch: refreshStatus }
          return scenario.status
        }, error => ({ data: scenario.status.data, isError: true, error }))
        return statusRead
      }
      scenario.status.refetch = refreshStatus
      await render()
      const doctorQuery = () => scenario.queries.findLast(query => query.key === 'doctor')
      const key = doctorQuery().queryKey
      assert.equal(key[2], 'hermretro')
      scenario.byMethod[statusRpc] = () => pending.promise

      scenario.invalidateQueriesHook = ({ queryKey, predicate, refetchType }) => {
        if (refetchType === 'none') return
        const includes = name => (!queryKey[1] || queryKey[1] === name) && (!predicate || predicate({ queryKey: [queryKey[0], name] }))
        if (includes('status')) refreshStatus()
        if (includes('doctor')) {
          doctorRead = scenario.fns.doctor().then(report => {
            scenario.queryData.set(JSON.stringify(doctorQuery().queryKey), report)
          })
        }
        return Promise.all([statusRead, doctorRead])
      }

      try {
        await click('Check studio connection')
        assert.ok(statusRead)
        const report = await scenario.fns.doctor()
        check('a doctor read stays on the studio while the ambient status refresh is pending', () => {
          assert.deepEqual(report, studioDoctor)
          assert.equal(doctorRead, undefined)
        })
      } finally {
        pending.resolve(ambientStatus)
        await statusRead
        await settle()
      }

      check('explicit refresh replaces the studio-keyed cache with the studio doctor result', () => {
        assert.deepEqual(doctorQuery().queryKey, key)
        assert.deepEqual(scenario.queryData.get(JSON.stringify(key)), studioDoctor)
        assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === doctorRpc))
      })

      scenario.routes = []
      scenario.byMethod[statusRpc] = ambientStatus
      scenario.calls.length = 0
      await click('Check studio connection')
      await settle()
      check('rediscovery requests only the new doctor target before its observer has rendered', () => {
        assert.deepEqual(scenario.calls.filter(call => call.at(-1) === doctorRpc), [['request', doctorRpc]])
        const ambientKey = [...key]
        ambientKey[2] = 'default'
        ambientKey[3] = null
        assert.deepEqual(scenario.queryData.get(JSON.stringify(ambientKey)), ambientDoctor)
        assert.deepEqual(scenario.queryData.get(JSON.stringify(key)), studioDoctor)
      })

      scenario.byMethod[statusRpc] = () => { throw new Error('gateway timed out') }
      scenario.calls.length = 0
      await click('Check studio connection')
      await settle()
      check('failed status rediscovery makes no doctor request', () => {
        assert.ok(!scenario.calls.some(call => call.at(-1) === doctorRpc))
      })
    }
  },
  {
    name: 'page-setup-route-ownership',
    body: async ({ act, scenario, render, check, answered, click, complete, doctor, tab }) => {
      const modules = findModules(['@tanstack/query-core'])
      assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
      const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
      const statusRpc = 'plugin.hermretro.status'
      const playerRpc = 'plugin.hermretro.player'
      const gamesRpc = 'plugin.hermretro.games'
      const missing = () => Object.assign(new Error('unknown method'), { code: -32601 })
      const route = connectionId => ({ connectionId, profile: 'hermretro', targetProfile: 'hermretro' })
      const ambient = installed => ({ ...complete, profile: { name: 'default', is_studio: false, studio: { installed } } })
      const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
      const options = () => ({ ...scenario.queries.findLast(item => item.key === 'status'), queryFn: scenario.fns.status, staleTime: 0 })
      const switchTo = (id, profile = 'default') => act(async () => {
        scenario.connectionId = id
        scenario.appProfile = profile
      })
      let didCall
      let outgoingRoute
      let pending
      let pendingMethod
      let replies

      scenario.queryClient = client
      scenario.storage = { page: 'setup', setup: { onboarded: true } }
      scenario.doctor = answered(doctor([]))
      scenario.status = key => {
        const result = client.getQueryData(key)
        return result && answered(result)
      }
      scenario.byMethod['plugin.hermretro.doctor'] = doctor([])
      scenario.byMethod[gamesRpc] = scenario.byMethod[playerRpc] = () => { throw new Error('Unexpected ambient player or games request') }
      scenario.requestProfileHook = (target, method) => {
        if (method === statusRpc && target === outgoingRoute && pendingMethod === 'routed') {
          didCall.resolve()
          return pending.promise
        }
        if (method === statusRpc) return { ...complete, resolvedBy: target.connectionId }
        if (method === playerRpc || method === gamesRpc) {
          replies.push([method, target])
          return { ok: true, games: [], url: 'https://player.invalid/' }
        }
        return doctor([])
      }
      const expectRoute = async (label, target) => {
        await render()
        replies = []
        await scenario.fns.games()
        await scenario.fns.player()
        check(label, () => assert.deepEqual(replies, [[gamesRpc, target], [playerRpc, target]]))
      }

      for (const outcome of ['ambient success', 'routed failure', 'studio adoption', 'fallback probe', 'profile switch']) {
        outgoingRoute = route(outcome + ' / first')
        const incomingRoute = route(outcome === 'profile switch' ? outgoingRoute.connectionId : outcome + ' / second')
        await switchTo(outgoingRoute.connectionId)
        scenario.routes = [outgoingRoute]
        scenario.byMethod[statusRpc] = ambient(outcome === 'routed failure')
        pendingMethod = null
        await render()
        const oldOptions = options()
        const cached = await client.fetchQuery(oldOptions)
        didCall = Promise.withResolvers()
        pending = Promise.withResolvers()
        pendingMethod = ['routed failure', 'studio adoption', 'fallback probe'].includes(outcome) ? 'routed' : 'ambient'
        scenario.byMethod[statusRpc] = () => {
          if (outcome === 'fallback probe') throw missing()
          if (outcome === 'studio adoption') return ambient(true)
          if (pendingMethod === 'ambient') {
            didCall.resolve()
            return pending.promise
          }
          return ambient(false)
        }
        const oldFetch = client.fetchQuery(oldOptions)
        await didCall.promise

        await switchTo(incomingRoute.connectionId, outcome === 'profile switch' ? 'work' : 'default')
        scenario.byMethod[statusRpc] = ambient(true)
        // The roster can list the outgoing source's same-named studio first.
        scenario.routes = outcome === 'profile switch' ? [incomingRoute] : [outgoingRoute, incomingRoute]
        await render()
        const selected = await client.fetchQuery(options())
        assert.equal(selected.via_profile, 'hermretro')
        assert.equal(selected.doctorTarget.route, incomingRoute)
        assert.deepEqual(await oldFetch, cached)
        await act(async () => {
          if (outcome === 'routed failure') pending.reject(missing())
          else pending.resolve(pendingMethod === 'ambient' ? ambient(true) : complete)
        })
        await expectRoute('late ' + outcome + ' keeps the incoming studio route', incomingRoute)
      }

      pendingMethod = null
      for (const recovered of [false, true]) {
        const connection = recovered ? 'recovered home' : 'fallback home'
        await switchTo(connection)
        scenario.byMethod[statusRpc] = ambient(false)
        await render()
        const fallbackOptions = options()
        await client.fetchQuery(fallbackOptions)
        const remoteStudio = route('fallback remote')
        const ordinary = { ...route(connection), profile: 'work', targetProfile: 'work' }
        scenario.routes = [ordinary, remoteStudio]
        const fallbackProbe = Promise.withResolvers()
        const probeStarted = Promise.withResolvers()
        const replacementAmbient = Promise.withResolvers()
        const normalRequest = scenario.requestProfileHook
        const tried = []
        scenario.requestProfileHook = (target, method, params) => {
          if (method === statusRpc) {
            tried.push(target)
            if (tried.length === 1) {
              probeStarted.resolve()
              return fallbackProbe.promise
            }
          }
          return normalRequest(target, method, params)
        }
        scenario.byMethod[statusRpc] = () => { throw missing() }
        const fallbackObserver = new QueryObserver(client, fallbackOptions)
        const superseded = fallbackObserver.refetch()
        await probeStarted.promise
        scenario.byMethod[statusRpc] = () => replacementAmbient.promise
        const replacement = fallbackObserver.refetch()
        await act(async () => fallbackProbe.resolve(complete))
        if (recovered) {
          const releases = { ok: true, releases: [] }
          scenario.byMethod['plugin.hermretro.releases'] = releases
          assert.deepEqual(await scenario.fns.releases(), releases)
          replacementAmbient.resolve(ambient(false))
        } else {
          replacementAmbient.reject(missing())
        }
        const selectedByReplacement = await replacement
        await superseded

        if (recovered) {
          assert.equal(selectedByReplacement.data?.via_profile, undefined)
          assert.deepEqual(tried, [remoteStudio])
          scenario.routes = [ordinary]
          scenario.byMethod[statusRpc] = () => { throw missing() }
          const now = Date.now
          Date.now = () => now() + 31_000
          try {
            const rescanned = await fallbackObserver.refetch()
            check('healthy ambient status retires the unused probe even after releases also answers', () => {
              assert.deepEqual(tried, [remoteStudio, ordinary, ordinary])
              assert.equal(rescanned.data?.doctorTarget.route, ordinary)
            })
          } finally {
            Date.now = now
          }
        } else {
          check('a replacement refetch can claim the studio probe before trying an ordinary profile', () => {
            assert.deepEqual(tried, [remoteStudio, remoteStudio])
            assert.equal(selectedByReplacement.data?.doctorTarget.route, remoteStudio)
          })
        }
        scenario.requestProfileHook = normalRequest
      }

      const a = route('round trip A')
      const b = route('round trip B')
      await switchTo(a.connectionId)
      scenario.byMethod[statusRpc] = ambient(false)
      await render()
      const first = options()
      const cachedStatus = await client.fetchQuery(first)
      await render()
      await tab('Emulator')
      const oldPlayer = scenario.fns.player
      const before = Promise.withResolvers()
      scenario.byMethod[statusRpc] = () => before.promise
      const stale = client.fetchQuery(first)
      // No render or settlement between switching away and returning to an equal key.
      await act(async () => {
        scenario.connectionId = b.connectionId
        scenario.connectionId = a.connectionId
      })
      assert.deepEqual(await stale, cachedStatus)
      await render()
      const player = () => scenario.queries.findLast(query => query.key === 'player')
      scenario.calls.length = 0
      await oldPlayer()
      check('cached ambient status and the outgoing observer cannot start a player when returning to A', () => {
        assert.equal(player().enabled, false)
        assert.deepEqual(scenario.calls, [])
      })
      scenario.routes = [b, a]
      scenario.byMethod[statusRpc] = ambient(true)
      const updated = await client.fetchQuery(first)
      assert.equal(updated.doctorTarget.route, a)
      await act(async () => before.resolve(ambient(false)))
      await render()
      check('the new visit enables player after its studio answers', () => assert.equal(player().enabled, true))
      await expectRoute('a late A1 reply leaves A2 status and RPCs on the returned studio', a)
      assert.deepEqual(client.getQueryData(first.queryKey), updated)

      await switchTo(b.connectionId)
      await switchTo(a.connectionId)
      await expectRoute('cached A status can use its verified route before the return poll completes', a)

      // A same-visit status query can outlive removal of its last observer. Explicit refresh supersedes it.
      await render()
      await tab('Games')
      const observer = new QueryObserver(client, options())
      const held = Promise.withResolvers()
      const attempted = Promise.withResolvers()
      const oldHook = scenario.requestProfileHook
      scenario.requestProfileHook = (target, method, params) => {
        if (target === a && method === statusRpc) {
          attempted.resolve()
          return held.promise
        }
        return oldHook(target, method, params)
      }
      let refreshed
      scenario.status = () => ({ ...observer.getCurrentResult(), refetch: () => {
        refreshed = observer.refetch({ cancelRefetch: false })
        return refreshed
      } })
      await render()
      scenario.calls.length = 0
      const leave = observer.subscribe(() => {})
      await attempted.promise
      leave()
      const rejoin = observer.subscribe(() => {})
      check('rejoining a pending status fetch on the same visit issues one transport request', () => {
        assert.deepEqual(scenario.calls, [['requestProfile', 'hermretro', statusRpc]])
      })
      scenario.requestProfileHook = oldHook
      const priorShelf = scenario.fns.games
      const refreshedRoute = { ...a, label: 'Refreshed route' }
      scenario.routes = [refreshedRoute]
      await click('Check studio connection')
      assert.ok(refreshed, 'explicit refresh starts despite the older status RPC still pending')
      assert.deepEqual((await refreshed).data.doctorTarget.route, refreshedRoute)
      replies = []
      await priorShelf()
      check('a previous observer can read from the refreshed descriptor for its verified backend', () => {
        assert.deepEqual(replies, [[gamesRpc, refreshedRoute]])
      })
      await act(async () => held.reject(missing()))
      await expectRoute('explicit refresh chooses the new studio before the old status transport settles', refreshedRoute)
      rejoin()
      client.clear()
    }
  },
  {
    name: 'page-setup-routed-recovery', liveQueries: ['status', 'player'],
    body: async ({ act, answered, check, click, complete, doctor, dom, mount, notLoaded, page, scenario, settle, tab }) => {
      const statusRpc = 'plugin.hermretro.status'
      const doctorRpc = 'plugin.hermretro.doctor'
      const playerRpc = 'plugin.hermretro.player'
      const recovered = { url: 'http://127.0.0.1:4567/recovered/index.html' }
      scenario.byMethod[statusRpc] = () => ({ ...complete, profile: { ...complete.profile, is_studio: false } })

      for (const failure of ['late rejection', 'early error response']) {
        const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: failure }
        const first = Promise.withResolvers()
        const rediscovery = Promise.withResolvers()
        const opens = []
        let statusReply = complete
        scenario.connectionId = route.connectionId
        scenario.storage = { page: 'setup', setup: { onboarded: true } }
        scenario.routes = [route]
        scenario.doctor = answered(doctor([]))
        scenario.requestProfileHook = (target, method, params) => {
          assert.equal(target, route)
          if (method === statusRpc) return statusReply
          if (method === doctorRpc) return doctor([])
          assert.equal(method, playerRpc)
          opens.push(params.id)
          return opens.length === 1 ? first.promise : recovered
        }

        const studio = await mount(page)
        await settle()
        await tab('Emulator')
        assert.deepEqual(opens, ['demo'])
        const { queryKey } = scenario.queries.findLast(({ key }) => key === 'player')
        const observed = scenario.queryClient.getQueryCache().find({ queryKey, exact: true })

        await tab('Games')
        statusReply = rediscovery.promise
        await click('Check studio connection')
        await settle()
        assert.equal(observed.isActive(), false, 'the route check temporarily gates the mounted player query')
        assert.equal(observed.getObserversCount(), 1)
        assert.equal(observed.state.fetchStatus, 'fetching')
        if (failure === 'early error response') {
          await act(async () => first.resolve({ ok: false, error: 'Player server unavailable' }))
          await settle()
          assert.equal(observed.state.status, 'success', 'TanStack cached the error payload as data')
          assert.equal(observed.state.fetchStatus, 'idle')
        }
        await act(async () => rediscovery.resolve(complete))
        await settle()
        assert.equal(observed.isActive(), true)
        if (failure === 'late rejection') {
          assert.deepEqual(opens, ['demo'], 'reenabling the observer joins the first fetch')
          await act(async () => first.reject(notLoaded.error))
          await settle()
        }
        const frame = dom.window.document.querySelector('.cs-rp-stage iframe')
        await tab('Emulator')

        check(`Refresh retries the routed open once after the ${failure}`, () => {
          assert.deepEqual(opens, ['demo', 'demo'])
          assert.equal(frame?.src, recovered.url)
          assert.ok(dom.window.document.querySelector('.cs-rp-stage iframe') === frame)
        })
        await studio.close()
        scenario.queryClient.clear()
      }
    }
  }
])
