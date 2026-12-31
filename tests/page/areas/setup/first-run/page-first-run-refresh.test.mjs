import assert from 'node:assert/strict'
import { runScenarios } from '../../../harness.mjs'

const first = 'plugin.hermretro.first_run'
const installer = 'plugin.hermretro.install'
const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local', mode: 'local' }
const agent = { ...route, connectionKind: 'local', reachable: false }

function setup({ scenario, host, render, click, holdTimers, until }) {
  const clock = holdTimers()
  const data = {
    ok: true, installation: 'here', snapshot: 'missing', profile_state: 'missing', studio_route: false,
    state: 'welcome', completed: false, admitted: false
  }
  const status = { gateway_running: true, gateway_shared_with: ['default', 'hermretro'] }
  const roster = {
    primaryConnectionId: 'local', sources: [{ connectionId: 'local', kind: 'local', reachable: true }],
    agents: [agent]
  }
  const calls = { status: 0, agents: 0, holds: [], releases: 0, models: [] }
  const progress = { ok: true, install: { state: 'running', run_id: 'op' } }
  const begin = () => Object.assign(data, {
    state: 'installing', session: 'new', operation: 'op', prepare_tools: true, provider_decision: 'pending', image_decision: 'skipped'
  })
  scenario.byMethod[first] = ({ action }) => {
    if (action === 'begin') begin()
    if (action === 'install') {
      data.admitted = true
      return progress
    }
    if (action === 'profile') Object.assign(data, { profile_state: 'owned', prepare_tools: false, snapshot: 'published' })
    return { ...data }
  }
  scenario.byMethod[installer] = progress
  scenario.requestProfileHook = (target, method) => {
    if (method === first) return { ...data, ...studio.reply, studio_route: true }
    if (method === installer) return progress
    if (method === 'plugin.hermretro.status') return { ok: true, restart_needed: false }
    if (method === 'model.options') {
      calls.models.push(target)
      return { providers: [{ slug: 'studio', name: 'Studio Relay', authenticated: true, models: ['one'] }] }
    }
    throw new Error('Unexpected studio call ' + method)
  }
  host.status = async () => { calls.status++; return studio.status }
  host.agents = async () => { calls.agents++; return studio.roster }
  host.retainProfile = async (target, options) => {
    calls.holds.push([target, options])
    await studio.hold
    return () => { calls.releases++ }
  }
  const studio = {
    status, roster, data, clock, calls,
    start: async (explicit = true) => {
      if (!explicit) begin()
      await render()
      if (explicit) await click('Start setup')
      await until('first route scan', () => scenario.calls.some(([name]) => name === 'profileRoutes'))
    }
  }
  return studio
}

await runScenarios([
  {
    name: 'page-first-run-served-after-publication',
    body: async harness => {
      const { check, scenario, button } = harness
      const studio = setup(harness)
      const { calls, clock, status } = studio
      status.gateway_shared_with = null
      await studio.start()
      await clock.fire(1000)
      check('setup throttles the served-set read and does not open a studio before Hermes serves it', () => {
        assert.equal(calls.status, 1)
        assert.equal(calls.agents, 0)
        assert.deepEqual(calls.holds, [])
      })
      const now = Date.now
      try {
        status.gateway_shared_with = ['default', 'hermretro']
        Date.now = () => now() + 5000
        await clock.fire(1000)
        await clock.fire(1000)
      } finally {
        Date.now = now
      }
      check('one foreground hold refreshes the cache and releases without sending a request to the roster row', () => {
        assert.equal(calls.agents, 1)
        assert.deepEqual(calls.holds, [[route, { spawnPriority: 'foreground' }]])
        assert.equal(calls.releases, 1)
        assert.ok(!scenario.calls.some(([name]) => name === 'requestProfile'))
      })
      scenario.routes = [route]
      studio.reply = { snapshot: 'replaced' }
      await clock.fire(1000)
      check('an advertised route for a different studio cannot supply models', () => assert.deepEqual(calls.models, []))
      studio.reply = {}
      await clock.fire(1000)
      check('normal discovery verifies the studio before handing off the provider picker', () => {
        assert.deepEqual(calls.models, [route])
        assert.ok(button('Studio Relay'))
        assert.equal(calls.holds.length, 1)
      })
    }
  },
  {
    name: 'page-first-run-late-lease',
    body: async harness => {
      const { act, scenario, check } = harness
      const studio = setup(harness)
      const held = Promise.withResolvers()
      studio.hold = held.promise
      await studio.start()
      await studio.clock.fire(1000)
      assert.equal(studio.calls.holds.length, 1)
      await act(async () => { scenario.gateway = 'offline' })
      await act(async () => held.resolve())
      check('a hold granted after disconnect is still released without opening a studio', () => {
        assert.equal(studio.calls.releases, 1)
        assert.deepEqual(studio.calls.models, [])
      })
    }
  },
  {
    name: 'page-first-run-delayed-roster',
    body: async harness => {
      const { act, check } = harness
      const studio = setup(harness)
      const roster = studio.roster
      const pending = Promise.withResolvers()
      studio.roster = pending.promise
      await studio.start()
      studio.data.operation = 'replacement'
      await studio.clock.fire(1000)
      await act(async () => pending.resolve(roster))
      check('a changed operation retires an outstanding roster read', () => {
        assert.equal(studio.calls.agents, 1)
        assert.deepEqual(studio.calls.holds, [])
      })
    }
  },
  {
    name: 'page-first-run-delayed-status',
    body: async harness => {
      const { act, check, scenario, button } = harness
      const studio = setup(harness)
      const pending = Promise.withResolvers()
      const status = studio.status
      studio.status = pending.promise
      await studio.start()
      await studio.clock.fire(2000)
      await act(async () => pending.resolve(status))
      scenario.routes = [route]
      await studio.clock.fire(1000)
      check('a late status cannot open anything and never delays ordinary studio discovery', () => {
        assert.equal(studio.calls.status, 1)
        assert.equal(studio.calls.agents, 0)
        assert.ok(button('Studio Relay'))
      })
    }
  },
  ...['status', 'roster', 'missing'].map(reason => ({
    name: 'page-first-run-retry-' + reason,
    body: async harness => {
      const { act, check, scenario, until } = harness
      const studio = setup(harness)
      const { calls, clock, status, roster } = studio
      const pending = Promise.withResolvers()
      if (reason === 'status') studio.status = pending.promise
      else studio.roster = reason === 'missing' ? { ...roster, agents: [] } : pending.promise
      await studio.start()
      if (reason === 'status') await clock.fire(2000)
      if (reason === 'roster') await act(async () => pending.reject(new Error('Disconnected')))
      studio.status = status
      studio.roster = roster
      await clock.fire(1000)
      check('a transient ' + reason + ' failure is throttled', () => {
        assert.equal(calls.status, 1)
        assert.deepEqual(calls.holds, [])
      })
      const held = Promise.withResolvers()
      studio.hold = held.promise
      const now = Date.now
      try {
        Date.now = () => now() + 5000
        await clock.fire(1000)
      } finally {
        Date.now = now
      }
      assert.equal(calls.holds.length, 1)
      scenario.routes = [route]
      await act(async () => held.resolve())
      await until('a released hold wakes discovery immediately', () => calls.models.length)
      check('recovery after ' + reason + ' uses a live route before the next progress timer', () => {
        assert.equal(calls.status, 2)
        assert.equal(calls.releases, 1)
        assert.deepEqual(calls.models, [route])
      })
    }
  })),
  ...[false, true].map(found => ({
    name: 'page-first-run-release-during-scan-' + found,
    body: async harness => {
      const { act, check, scenario, until } = harness
      const studio = setup(harness)
      const held = Promise.withResolvers()
      studio.hold = held.promise
      await studio.start()
      const pending = Promise.withResolvers()
      scenario.routes = pending.promise
      await studio.clock.fire(1000)
      const scans = () => scenario.calls.filter(([method]) => method === 'profileRoutes').length
      const before = scans()
      scenario.routes = [route]
      await act(async () => held.resolve())
      assert.equal(scans(), before)
      await act(async () => pending.resolve(found ? [route] : []))
      await until('the active scan or one follow-up opens the picker', () => studio.calls.models.length)
      check('a release during discovery never duplicates an active or successful scan', () => {
        assert.equal(scans(), before + (found ? 0 : 1))
        assert.equal(studio.calls.releases, 1)
        assert.deepEqual(studio.calls.models, [route])
      })
    }
  })),
  {
    name: 'page-first-run-rejected-open',
    body: async harness => {
      const { act, check } = harness
      const studio = setup(harness)
      const held = Promise.withResolvers()
      studio.hold = held.promise
      await studio.start()
      await act(async () => held.reject(new Error('Lost reply')))
      const now = Date.now
      try {
        Date.now = () => now() + 5000
        await studio.clock.fire(1000)
      } finally {
        Date.now = now
      }
      check('an uncertain foreground open is never repeated', () => {
        assert.equal(studio.calls.holds.length, 1)
        assert.equal(studio.calls.status, 1)
        assert.equal(studio.calls.releases, 0)
      })
    }
  },
  {
    name: 'page-first-run-scoped-poll',
    body: async harness => {
      const { host, check, scenario, act, until } = harness
      const studio = setup(harness)
      scenario.routes = [route]
      const full = host.profileRoutes
      const scopes = []
      // Bundlers and SDK wrappers can hide the optional parameter.
      host.profileRoutes = async (...args) => {
        const [connection] = args
        scopes.push(connection)
        return connection ? [{ ...route }] : full()
      }
      await studio.start()
      await until('studio models', () => studio.calls.models.length)
      const probes = () => scenario.calls.filter(([kind, , method]) => kind === 'requestProfile' && method === first).length
      await studio.clock.fire(1000)
      check('progress reads use the confirmed connection and still require a live studio reply', () => {
        assert.deepEqual(scopes, [undefined, 'local'])
        assert.equal(probes(), 2)
        assert.equal(studio.calls.models.length, 1)
      })
      studio.data.operation = 'replacement'
      await studio.clock.fire(1000)
      check('a new operation rediscovers the roster', () => assert.deepEqual(scopes, [undefined, 'local', undefined]))
      await act(async () => { scenario.gateway = 'offline' })
      await act(async () => { scenario.gateway = 'open' })
      await until('a fresh read after reconnect', () => scopes.length > 3)
      check('a gateway reconnect rediscovers the roster', () => assert.equal(scopes[3], undefined))
    }
  },
  ...['missing', 'ambiguous', 'remote', 'rejected', 'timeout', 'stale'].map(reason => ({
    name: 'page-first-run-scoped-fallback-' + reason,
    body: async harness => {
      const { host, check, scenario, until } = harness
      const studio = setup(harness)
      scenario.routes = [route]
      const full = host.profileRoutes
      const scopes = []
      host.profileRoutes = async connection => {
        scopes.push(connection)
        if (!connection) return full()
        if (reason === 'timeout') return new Promise(() => {})
        if (reason === 'rejected') throw new Error('No scoped roster')
        if (reason === 'missing') return []
        if (reason === 'ambiguous') return [route, route]
        if (reason === 'remote') return [{ ...route, connectionId: 'elsewhere' }]
        return [route]
      }
      await studio.start()
      await until('studio models', () => studio.calls.models.length)
      const newer = { ...route, profile: 'new entry' }
      scenario.routes = [newer]
      const request = scenario.requestProfileHook
      const targets = []
      scenario.requestProfileHook = (target, method, args) => {
        if (method === first) targets.push(target)
        const answer = request(target, method, args)
        return method === first && target === route ? { ...answer, snapshot: 'stale' } : answer
      }
      await studio.clock.fire(1000)
      if (reason === 'timeout') await studio.clock.fire(1000)
      check('scoped roster ' + reason + ' falls back to a fresh roster and checks the replacement', () => {
        assert.deepEqual(scopes, [undefined, 'local', undefined])
        assert.deepEqual(targets, reason === 'stale' ? [route, newer] : [newer])
        assert.equal(studio.calls.holds.length, 0)
      })
      if (reason === 'timeout' || reason === 'rejected') {
        await studio.clock.fire(1000)
        check('a ' + reason + ' scoped lookup does not delay future progress', () => {
          assert.deepEqual(scopes, [undefined, 'local', undefined, undefined])
        })
      }
    }
  })),
  ...['observer', 'remote', 'old-host', 'hidden', 'ambiguous', 'alias', 'other-owner', 'reachable'].map(reason => ({
    name: 'page-first-run-no-refresh-' + reason,
    body: async harness => {
      const { host, scenario, check, dom } = harness
      const studio = setup(harness)
      if (reason === 'remote') scenario.connectionId = 'remote'
      if (reason === 'old-host') delete host.agents
      if (reason === 'hidden') Object.defineProperty(dom.window.document, 'visibilityState', { value: 'hidden' })
      if (reason === 'ambiguous') studio.roster.agents.push({ ...agent })
      if (reason === 'alias') studio.roster.agents = [{ ...agent, profile: 'other' }]
      if (reason === 'other-owner') studio.status.gateway_shared_with = ['other', 'hermretro']
      if (reason === 'reachable') studio.roster.agents = [{ ...agent, reachable: true }]
      await studio.start(reason !== 'observer')
      check('no foreground hold for ' + reason, () => {
        if (['observer', 'remote', 'old-host', 'hidden'].includes(reason)) assert.equal(studio.calls.status, 0)
        assert.deepEqual(studio.calls.holds, [])
        assert.deepEqual(studio.calls.models, [])
      })
    }
  }))
])
