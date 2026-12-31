import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'

import { findModules } from '../../../../tools/bundle/node-modules.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-reset-benchmark',
    body: async ({ act, dom, scenario, settingsPages, mount, settle, click, check, typeInto }) => {
      const document = dom.window.document
      const STUDIO = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }
      const HOME = { connectionId: 'local', profile: 'default', targetProfile: 'default' }
      const log = []
      const stops = []
      const parts = {
        games: { bytes: 130e6, count: 14 }, history: { bytes: 31e6 }, chats: { count: 2 }, profile: { ours: true }, settings: {},
        toolchain: { bytes: 2.4e9, custom: false }, logs: { bytes: 15e6 }, benchmark: { bytes: 0 }
      }

      scenario.routes = [STUDIO, HOME]
      scenario.byMethod['plugin.hermretro.status'] = () => ({ ok: true, plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } }, profile: { studio: { exists: true, ours: true, installed: true } } })
      scenario.byMethod['plugins.manage'] = params => { if (params.action === 'list') return { plugins: [{ name: 'hermretro', update_available: true, update_target: 'abc' }] }; log.push(`update:${params.action}`); return { ok: true, unchanged: true } }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => ({ ok: true })
      scenario.byMethod['plugin.hermretro.reset_plan'] = () => ({ ok: true, parts })
      scenario.requestProfileHook = (route, method, params) => {
        if (route.profile === 'default') {
          const answer = scenario.byMethod[method]
          if (!answer) throw Object.assign(new Error('unknown method'), { code: -32601 })
          return typeof answer === 'function' ? answer(params) : answer
        }
        if (method === 'plugin.hermretro.status') return { ...scenario.byMethod['plugin.hermretro.status'](), profile: { is_studio: true } }
        if (method === 'plugin.hermretro.reset_plan') return { ok: true, parts }
        if (method === 'plugin.hermretro.reset') { log.push(params.part); if (params.part === 'stop') stops.push(params.parts); return { ok: true, removed_bytes: 1e6 } }
        if (method === 'plugin.hermretro.install') return { ok: true, install: { state: 'idle' } }
        if (method === 'session.active_list') return { sessions: [] }
        if (method === 'plugins.manage') { log.push(`studio:${params.action}`); return { ok: true, gateway_reloaded: true } }
        throw new Error(`unexpected ${method}`)
      }
      const dialog = () => document.querySelector('[role=dialog]')
      const said = () => dialog()?.textContent.replace(/\s+/g, ' ') ?? ''
      const choice = label => [...document.querySelectorAll('[data-segmented]')].find(node => node.getAttribute('aria-label') === label)
      const chosen = label => choice(label).querySelector('[aria-pressed=true]').textContent
      const pick = async (label, value) => {
        const button = [...choice(label).querySelectorAll('button')].find(node => node.textContent === value)
        await act(async () => { button.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      }
      const open = async () => {
        await click('Factory reset…'); await settle(40)
      }
      const confirm = async () => {
        await click('Continue', dialog())
        await typeInto(dialog().querySelector('input'), 'reset')
        await click('Reset', dialog()); await settle(60)
      }

      await mount(settingsPages[0])
      await open()
      check('a benchmark that holds nothing is not a part of the reset', () => {
        assert.ok(!choice('Benchmark'))
        assert.doesNotMatch(said(), /Benchmark/)
      })
      await click('Delete everything', dialog())
      await pick('Studio profile', 'Keep')
      await confirm()
      check('deleting everything does not ask for a part that was not offered', () => {
        assert.deepEqual(log, ['stop', 'history', 'logs', 'games', 'chats', 'settings', 'toolchain', 'update:update'])
        assert.doesNotMatch(said(), /Benchmark/)
      })
      await click('Close', dialog())

      parts.benchmark = { bytes: 48e6 }
      log.length = 0
      await open()
      check('a benchmark with something in it is a part of its own, kept at first like the games', () => {
        assert.match(said(), /Benchmark48\.0 MB/)
        assert.deepEqual(['Games', 'Benchmark'].map(chosen), ['Keep', 'Keep'])
        assert.deepEqual([...dialog().querySelectorAll('[role=group]')].map(node => node.getAttribute('aria-label')).slice(0, 3), ['Games', 'Benchmark', 'Build history'])
      })
      await pick('Studio profile', 'Keep')
      await click('Continue', dialog())
      check('kept, it is listed under Keep with its size', () => {
        assert.match(said(), /Keep.*Benchmark48\.0 MB/)
      })
      await click('Back', dialog())
      await pick('Benchmark', 'Delete')
      await confirm()
      check('chosen for deletion alone, it goes where the games would and the games stay', () => {
        assert.deepEqual(log, ['stop', 'history', 'logs', 'benchmark', 'chats', 'settings', 'toolchain', 'update:update'])
      })
      await click('Close', dialog())

      log.length = 0
      await open()
      await pick('Studio profile', 'Keep')
      await pick('Games', 'Delete')
      await pick('Benchmark', 'Delete')
      await confirm()
      check('with the games it goes after them and before the chats', () => {
        assert.deepEqual(log, ['stop', 'history', 'logs', 'games', 'benchmark', 'chats', 'settings', 'toolchain', 'update:update'])
      })
      check('the stop names every part to come, so the backend can refuse one before anything stops', () => {
        assert.deepEqual(stops.at(-1), ['history', 'logs', 'games', 'benchmark', 'chats', 'settings', 'toolchain'])
      })
    }
  },
  {
    name: 'page-reset-route-recovery',
    body: async ({ act, answered, complete, doctor, host, scenario, settingsPages, page, mount, settle, click, check, typeInto }) => {
      const modules = findModules(['@tanstack/query-core'])
      assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
      const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
      const studio = connectionId => ({ connectionId, profile: 'hermretro', targetProfile: 'hermretro' })
      const deleted = studio('local')
      const surviving = studio('vps')
      const ordinary = { ...surviving, profile: 'work', targetProfile: 'work' }
      const home = { connectionId: 'local', profile: 'default', targetProfile: 'default' }
      const statusRpc = 'plugin.hermretro.status'
      const status = { ...complete, plugin: { ...complete.plugin, installed_in: { profile: 'default', linked: false } } }
      const ambient = { ...status, profile: { name: 'default', studio: { installed: true, exists: true, ours: true } } }
      const plan = { ok: true, parts: { games: {}, history: {}, chats: {}, profile: { ours: true }, settings: {}, toolchain: {}, logs: {} } }
      const url = 'https://player.invalid/vps/index.html'
      const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retry: false } } })
      const query = name => scenario.queries.findLast(item => item.key === name)
      const options = name => ({ ...query(name), queryFn: scenario.fns[name] })
      const fromCache = key => {
        const data = client.getQueryData(key)
        return data && answered(data)
      }
      const oldReply = Promise.withResolvers()
      const oldRequestStarted = Promise.withResolvers()
      const replacement = Promise.withResolvers()
      const replacementStarted = Promise.withResolvers()
      let holdOldRequest = false
      let vpsStatusCalls = 0
      let ordinaryStatusCalls = 0
      let playCalls = 0
      let ambientPlayCalls = 0

      scenario.queryClient = client
      scenario.connectionId = 'local'
      scenario.routes = [deleted, home]
      scenario.storage = { page: 'setup', setup: { onboarded: true } }
      scenario.status = scenario.player = fromCache
      scenario.doctor = answered(doctor([]))
      scenario.byMethod[statusRpc] = ambient
      scenario.byMethod['plugin.hermretro.player'] = () => {
        ambientPlayCalls++
        return { url: 'https://player.invalid/ambient/index.html' }
      }
      scenario.requestProfileHook = (route, method, params) => {
        if (method === statusRpc) {
          if (route === deleted && params.sync === false && holdOldRequest) {
            oldRequestStarted.resolve()
            return oldReply.promise
          }
          if (route === surviving) {
            vpsStatusCalls++
            replacementStarted.resolve()
            return replacement.promise
          }
          if (route === ordinary) {
            if (++ordinaryStatusCalls === 2) scenario.routes = [surviving, ordinary]
            return ambient
          }
          return route === home ? ambient : status
        }
        if (method === 'plugin.hermretro.reset_plan') return plan
        if (method === 'plugin.hermretro.reset') return { ok: true, removed_bytes: 0 }
        if (method === 'session.active_list') return { sessions: [] }
        if (method === 'plugins.manage') return { ok: true, unchanged: true }
        if (method === 'plugin.hermretro.games') return { ok: true, games: [], route }
        if (method === 'plugin.hermretro.player') {
          playCalls++
          return { url, route }
        }
        throw new Error('Unexpected routed RPC: ' + method)
      }

      const settings = await mount(settingsPages[0])
      const dialog = () => settings.node.querySelector('[role=dialog]')
      const openReset = async () => {
        await click('Factory reset…', settings.node)
        await settle()
        assert.match(dialog().textContent, /Continue/)
      }
      const confirmReset = async () => {
        await click('Continue', dialog())
        await typeInto(dialog().querySelector('input'), 'reset')
        await click('Reset', dialog())
        await settle()
      }
      await openReset()
      await act(async () => { scenario.connectionId = 'vps' })
      const setup = await mount(page)
      const initial = { ...options('status'), staleTime: 0 }
      const cached = await client.fetchQuery(initial)
      assert.equal(cached.doctorTarget.route, deleted)
      await setup.rerender()
      const retainedPlay = scenario.fns.player
      holdOldRequest = true
      const first = client.fetchQuery(initial).then(data => ({ data }), error => ({ error }))
      await oldRequestStarted.promise
      await setup.close()

      scenario.routes = [ordinary]
      scenario.byMethod[statusRpc] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
      await confirmReset()
      assert.deepEqual(scenario.calls.find(call => call[0] === 'deleteProfile'), ['deleteProfile', 'hermretro', 'local'])

      scenario.storage.page = 'emulator'
      const emulator = await mount(page)
      assert.deepEqual(query('status').queryKey, initial.queryKey)
      const second = client.fetchQuery({ ...options('status'), staleTime: 0 }).then(data => ({ data }), error => ({ error }))
      await replacementStarted.promise
      await act(async () => {})
      await emulator.rerender()
      const attempted = await retainedPlay()
      if (query('player').enabled) await client.fetchQuery(options('player'))
      check('cached status from a deleted studio leaves first Play waiting for the held replacement', () => {
        assert.equal(client.getQueryData(initial.queryKey), cached)
        assert.equal(ordinaryStatusCalls, 2)
        assert.equal(attempted, null)
        assert.equal(query('player').enabled, false)
        assert.equal(ambientPlayCalls, 0)
        assert.equal(playCalls, 0)
      })

      await act(async () => replacement.resolve(status))
      const [originalResult, refetchResult] = await Promise.all([first, second])
      await emulator.rerender()
      const beforeLateReply = client.getQueryData(initial.queryKey)
      check('the identical status key reaches the surviving studio while the deleted transport is still held', () => {
        assert.deepEqual(beforeLateReply?.doctorTarget.route, surviving)
        assert.deepEqual(originalResult.data?.doctorTarget.route, surviving)
        assert.deepEqual(refetchResult.data?.doctorTarget.route, surviving)
        assert.equal(vpsStatusCalls, 1)
        assert.equal(query('player').enabled, true)
      })
      // The stub reads this query by hand. Keep a real observer for the mounted frame,
      // as Desktop does: a detached player URL is intentionally collected immediately.
      const observePlayer = () => new QueryObserver(client, options('player')).subscribe(() => {})
      const releasePlayer = observePlayer()
      const result = await client.fetchQuery(options('player'))
      assert.equal(result.route, surviving)
      await emulator.rerender()
      const frame = emulator.node.querySelector('iframe')
      assert.equal(frame?.src, url)

      await settle()
      assert.equal(client.getQueryData(options('player').queryKey)?.url, url, 'open player still cached')
      await act(async () => oldReply.resolve({ ...status, stale: true }))
      await emulator.rerender()
      const shelf = await scenario.fns.games()
      check('the deleted reply leaves the verified status, library route and first frame intact', () => {
        assert.equal(client.getQueryData(initial.queryKey), beforeLateReply)
        assert.equal(shelf.route, surviving)
        assert.ok(emulator.node.querySelector('iframe') === frame, 'the same frame')
        assert.equal(playCalls, 1)
        assert.equal(ambientPlayCalls, 0)
      })
      const opened = options('player').queryKey
      await emulator.close()
      releasePlayer()
      await settle()
      check('a detached player releases its URL', () => assert.equal(client.getQueryData(opened), undefined))

      await click('Close', dialog())
      await act(async () => { scenario.connectionId = 'local' })
      scenario.byMethod[statusRpc] = ambient
      scenario.routes = [deleted, home]
      await openReset()
      await act(async () => { scenario.connectionId = 'vps' })
      const mounted = await mount(page)
      assert.equal(query('player').enabled, true)
      const releaseUnrelated = observePlayer()
      assert.equal((await client.fetchQuery(options('player'))).route, surviving)
      await mounted.rerender()
      const unrelatedFrame = mounted.node.querySelector('iframe')
      const untouched = client.getQueryData(initial.queryKey)
      const opens = playCalls
      await confirmReset()
      await mounted.rerender()
      check('another local reset leaves the unrelated cached status and mounted frame intact', () => {
        assert.equal(unrelatedFrame?.src, url)
        assert.equal(client.getQueryData(initial.queryKey), untouched)
        assert.equal(client.getQueryState(initial.queryKey).isInvalidated, false)
        assert.ok(mounted.node.querySelector('iframe') === unrelatedFrame, 'the unrelated frame stays')
        assert.equal(playCalls, opens)
      })
      await mounted.close()
      releaseUnrelated()
      const releasesRpc = 'plugin.hermretro.releases'
      const unavailable = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
      for (const adoption of [false, true]) {
        await click('Close', dialog())
        await act(async () => { scenario.connectionId = 'local' })
        scenario.byMethod[statusRpc] = ambient
        scenario.routes = [deleted, home]
        const answerReset = scenario.requestProfileHook
        await openReset()
        const firstProbe = Promise.withResolvers()
        const probeStarted = Promise.withResolvers()
        const survivorReply = Promise.withResolvers()
        const survivorStarted = Promise.withResolvers()
        const deleteStarted = Promise.withResolvers()
        const finishDeletion = Promise.withResolvers()
        const deleteProfile = host.deleteProfile
        host.deleteProfile = route => {
          void deleteProfile(route)
          deleteStarted.resolve()
          return finishDeletion.promise
        }

        let deletedReads = 0
        let survivorReads = 0
        scenario.requestProfileHook = (route, method, params) => {
          if (method === statusRpc && params.sync === false) {
            if (route === deleted) {
              if (++deletedReads > 1) return unavailable()
              probeStarted.resolve()
              return firstProbe.promise
            }
            if (route === surviving) {
              survivorReads++
              survivorStarted.resolve()
              return survivorReply.promise
            }
          }
          if (method === releasesRpc && route === surviving) return { ok: true, route }
          return answerReset(route, method, params)
        }
        scenario.routes = [deleted, surviving]
        await act(async () => { scenario.connectionId = 'waiting for ' + (adoption ? 'adoption' : 'fallback') })
        scenario.byMethod[statusRpc] = adoption ? ambient : unavailable
        scenario.byMethod[releasesRpc] = unavailable
        const view = await mount(page)
        const statusOptions = options('status')
        client.setQueryData(statusOptions.queryKey, ambient)
        const observer = new QueryObserver(client, statusOptions)
        const firstStatus = observer.refetch()
        await probeStarted.promise
        const releases = adoption ? null : scenario.fns.releases().catch(error => ({ error }))
        await confirmReset()
        await deleteStarted.promise
        // Complete the approved deletion after the probe checks its result and before a caller selects it.
        const firstAnswer = adoption
          ? { ...status, profile: { get is_studio() { finishDeletion.resolve(); return true } } }
          : new Proxy(status, { has(target, field) {
            if (field === 'ok') finishDeletion.resolve()
            return Reflect.has(target, field)
          } })
        await act(async () => firstProbe.resolve(firstAnswer))
        await survivorStarted.promise
        const nextStatus = adoption ? observer.refetch() : firstStatus
        await settle()
        survivorReply.resolve(status)
        const result = await nextStatus
        const releaseResult = await releases
        await firstStatus
        check(adoption ? 'a replacement status shares the pending adoption of the surviving studio'
          : 'Status and Releases both finish on the surviving fallback', () => {
          assert.equal(result.data?.doctorTarget?.route, surviving)
          assert.equal(deletedReads, 1)
          assert.equal(survivorReads, adoption ? 1 : 2)
          if (!adoption) assert.equal(releaseResult.route, surviving)
        })
        host.deleteProfile = deleteProfile
        scenario.requestProfileHook = answerReset
        await view.close()
      }
      await settings.close()
      client.clear()
    }
  }
])
