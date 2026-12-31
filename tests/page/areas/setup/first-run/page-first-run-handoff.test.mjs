import assert from 'node:assert/strict'

import { runScenarios } from '../../../harness.mjs'

const first = 'plugin.hermretro.first_run'
const install = 'plugin.hermretro.install'
const route = { connectionId: 'local', mode: 'local', targetProfile: 'hermretro', profile: 'hermretro' }
const identity = { installation: 'here', session: 'new', operation: 'install', snapshot: 'published' }

function setup({ holdTimers, scenario, host }) {
  const clock = holdTimers(100)
  const ambient = {
    ...identity, ok: true, profile_state: 'owned', state: 'installing', studio_route: false,
    completed: false, admitted: true, provider_decision: 'pending', image_decision: 'skipped'
  }
  const progress = { state: 'running', run_id: 'install' }
  const calls = { first: [], scans: [], models: [] }
  const state = { clock, ambient, progress, calls, routes: [route] }
  scenario.byMethod[first] = () => ({ ...ambient })
  scenario.byMethod[install] = () => ({ ok: true, install: { ...progress } })
  host.profileRoutes = async connection => {
    calls.scans.push(connection)
    return state.routes.map(item => ({ ...item }))
  }
  scenario.requestProfileHook = (target, method) => {
    if (method === first) {
      calls.first.push(target)
      return state.probe(target)
    }
    if (method === install) return scenario.byMethod[install]()
    if (method === 'plugin.hermretro.status') return { ok: true, restart_needed: false }
    if (method === 'model.options') {
      calls.models.push(target)
      return { providers: [{ slug: 'live', name: 'Live Studio', authenticated: true, models: ['one'] }] }
    }
    throw new Error('Unexpected studio request ' + method)
  }
  state.live = () => ({ ...ambient, studio_route: true })
  return state
}

await runScenarios([
  {
    name: 'page-first-run-preserves-slow-read',
    body: async harness => {
      const { act, render, settle, until, shows, check, button } = harness
      const state = setup(harness)
      const { calls, clock, progress } = state
      const delayed = Promise.withResolvers()
      state.probe = () => delayed.promise
      await render()
      await settle()
      await clock.fire(500)
      assert.ok(button('Pause'))
      progress.state = 'done'
      for (const delay of [1000, 1500, 1500]) await clock.fire(delay)
      check('several progress ticks keep one cold request alive and keep the controls current', () => {
        assert.equal(calls.first.length, 1)
        assert.deepEqual(calls.scans, [undefined, 'local', 'local', 'local'])
        assert.ok(clock.delays().includes(12000))
        shows('Tools ready')
        assert.ok(!button('Pause'))
        assert.deepEqual(calls.models, [])
      })
      await act(async () => delayed.resolve({ ...state.live(), game_checked: true }))
      await until('slow answer wakes the picker before the next progress tick', () => button('Live Studio'))
      check('only the matching studio supplies models, without a second request', () => {
        assert.deepEqual(calls.first, [route])
        assert.deepEqual(calls.models, [route])
        assert.equal(clock.delays().includes(12000), false)
      })
    }
  },
  ...['operation', 'session', 'installation', 'snapshot', 'route', 'disconnect', 'deadline'].map(reason => ({
    name: 'page-first-run-retire-probe-' + reason,
    body: async harness => {
      const { act, render, scenario, settle, check, until } = harness
      const state = setup(harness)
      const { calls, clock, ambient } = state
      const delayed = Promise.withResolvers()
      const replacement = Promise.withResolvers()
      const old = state.live()
      state.probe = () => delayed.promise
      await render()
      await settle()
      await clock.fire(500)
      state.probe = () => replacement.promise
      if (reason === 'disconnect') {
        await act(async () => { scenario.gateway = 'offline' })
        await act(async () => { scenario.gateway = 'open' })
      } else if (reason === 'deadline') {
        await clock.fire(12000)
        await clock.fire(1000)
      } else {
        if (reason === 'route') state.routes = [{ ...route, profile: 'replacement' }]
        else ambient[reason] = 'replacement'
        await clock.fire(1000)
      }
      await act(async () => delayed.resolve(old))
      await settle()
      check(reason + ' retires the old reply before any model or game read', () => {
        assert.deepEqual(calls.models, [])
        assert.equal(calls.first.length, 2)
      })
      await act(async () => replacement.resolve(state.live()))
      await until('current studio supplies the catalog', () => calls.models.length)
      assert.deepEqual(calls.models, state.routes)
    }
  })),
  ...['profile_mismatch', 'permission_denied', 'answered', 'remote'].map(reason => ({
    name: 'page-first-run-advertised-' + reason,
    body: async harness => {
      const { render, settle, check, shows, button } = harness
      const state = setup(harness)
      const message = reason === 'permission_denied' ? reason : 'profile_mismatch'
      if (reason === 'remote') state.routes = [{ ...route, mode: 'remote' }]
      state.probe = () => {
        if (reason === 'answered') return { ok: false, error: message, code: 4001 }
        throw Object.assign(new Error(message), { code: 4001 })
      }
      await render()
      await settle()
      check('a pre-service profile mismatch keeps progress available, other refusals remain actionable', () => {
        assert.equal(state.calls.models.length, 0)
        if (reason === 'profile_mismatch') {
          assert.ok(button('Pause'))
          assert.ok(!button('Check again'))
        } else {
          shows(message)
          assert.ok(button('Check again'))
        }
      })
      if (reason === 'profile_mismatch') {
        state.probe = state.live
        await state.clock.fire(1000)
        assert.deepEqual(state.calls.models, [route])
        assert.deepEqual(state.calls.scans, [undefined, 'local'])
      }
    }
  })),
  ...['match', 'stale', 'both-stale', 'offline', 'ambiguous', 'missing', 'foreign', 'unsupported', 'timeout'].map(reason => ({
    name: 'page-first-run-reopen-' + reason,
    body: async ({ scenario, host, holdTimers, render, settle, check, buildScenario, complete, nav }) => {
      buildScenario({ selected: 'new' })
      const clock = holdTimers()
      const ready = { ...identity, ok: true, profile_state: 'owned', state: 'ready', completed: true, studio_route: true }
      scenario.byMethod[first] = { ...ready, state: 'connect', studio_route: false }
      const fresh = { ...route, profile: 'another' }
      const scopes = [], targets = [], status = []
      host.profileRoutes = async connection => {
        scopes.push(connection)
        if (!connection) return [fresh]
        if (reason === 'ambiguous') return [route, route]
        if (reason === 'missing') return []
        if (reason === 'foreign') return [{ ...route, connectionId: 'elsewhere' }]
        if (reason === 'unsupported') throw new Error('Unsupported')
        if (reason === 'timeout') return new Promise(() => {})
        return [route]
      }
      scenario.requestProfileHook = (target, method) => {
        if (method === first) {
          targets.push(target)
          if (reason === 'offline' && target === route) throw new Error('Disconnected')
          if (reason === 'both-stale' || (reason === 'stale' && target === route)) return { ...ready, snapshot: 'other' }
          return ready
        }
        if (method === 'plugin.hermretro.status') {
          status.push(target)
          return complete
        }
        return { ok: true }
      }
      await render()
      await settle()
      if (reason === 'timeout') await clock.fire(1000)
      check('cold reopen ' + reason + ' uses a scoped route only with matching live evidence', () => {
        assert.deepEqual(scopes, reason === 'match' ? ['local'] : ['local', undefined])
        const two = ['stale', 'both-stale', 'offline'].includes(reason)
        assert.deepEqual(targets, reason === 'match' ? [route] : two ? [route, fresh] : [fresh])
        assert.equal(Boolean(nav()), reason !== 'both-stale')
        if (reason === 'both-stale') assert.deepEqual(status, [])
      })
      if (reason === 'both-stale') {
        await clock.fire(1800)
        assert.ok(!nav())
        assert.deepEqual(targets, [route, fresh, route, fresh])
      }
    }
  }))
])
