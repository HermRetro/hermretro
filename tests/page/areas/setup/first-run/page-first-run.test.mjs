import assert from 'node:assert/strict'

import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-first-run-discovery',
    body: async ({ scenario, render, settle, holdTimers, check, button, dom, hides, act }) => {
      const clock = holdTimers(100)
      const first = {
        ok: true, flags: ['guided'], state: 'installing', profile_state: 'missing', studio_route: false, installation: 'local',
        session: 'new', snapshot: 'missing', operation: 'run', prepare_tools: true, admitted: false, build_ready: false,
        provider_decision: 'pending', image_decision: 'skipped', completed: false
      }
      const actions = []
      const progress = { ok: true, install: { state: 'idle' } }
      const draft = () => dom.window.document.querySelector('.cs-b-new textarea')
      const status = { ok: true, restart_needed: false }
      const admission = Promise.withResolvers()
      const publication = Promise.withResolvers()
      let ready = false, modelReads = 0
      scenario.routesError = new Error('Roster unavailable')
      scenario.byMethod['plugin.hermretro.status'] = status
      scenario.byMethod['plugin.hermretro.install'] = progress
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        if (params.action === 'profile') return publication.promise
        if (params.action === 'install') {
          assert.equal(params.snapshot, 'missing')
          first.admitted = true
          progress.install = { state: 'running', run_id: 'run' }
          return admission.promise
        }
        return { ...first }
      }
      await render()
      await settle()
      check('profile and installation start together without opening any studio page', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(!dom.window.document.querySelector('textarea, .cs-top, .cs-b-new, .cs-b-send, iframe'))
        assert.ok(!button('Pause'))
        assert.ok(!button('Skip for now'))
      })
      await act(async () => admission.resolve(progress))
      await settle()
      check('the same operation downloads during Hermes activation', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(button('Pause'))
        assert.ok(!draft())
        assert.ok(!button('Start building'))
      })
      Object.assign(first, { profile_state: 'owned', snapshot: 'published', prepare_tools: false })
      await act(async () => publication.resolve({ ...first }))
      await settle()
      check('publication keeps Build closed and starts discovery without a second download', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(!draft())
        assert.ok(scenario.calls.some(([name]) => name === 'profileRoutes'))
        assert.ok(!button('Skip for now'))
      })
      await clock.fire()
      scenario.routesError = null
      const roster = Promise.withResolvers()
      scenario.routes = roster.promise
      await clock.fire()
      assert.ok(clock.delays().includes(1000))
      await clock.fire(1000)
      check('a stalled roster does not stall setup or duplicate the pending lookup', () => {
        assert.ok(!button('Skip for now'))
        assert.ok(clock.delays().includes(1000))
      })
      const scans = () => scenario.calls.filter(([method]) => method === 'profileRoutes').length
      const before = scans()
      scenario.routes = [{ profile: 'default', targetProfile: 'hermretro', connectionId: 'local' }]
      roster.resolve(scenario.routes)
      scenario.requestProfileHook = (_route, method, params) => {
        if (method === 'plugin.hermretro.first_run') {
          if (!ready) throw new Error('Starting')
          if (params.action) {
            actions.push(params.action)
            assert.equal(params.operation, 'run')
            return new Promise(() => {})
          }
          return { ...first, studio_route: true }
        }
        if (method === 'plugin.hermretro.install') return progress
        if (method === 'plugin.hermretro.status') return status
        assert.equal(method, 'model.options')
        modelReads++
        return { providers: [{ slug: 'studio', name: 'Studio', authenticated: true, models: ['one'] }] }
      }
      await clock.fire()
      check('an advertised but unserved studio cannot supply models', () => {
        assert.equal(scans(), before)
        assert.equal(modelReads, 0)
        assert.ok(!button('Skip for now'))
      })
      progress.install.state = 'done'
      await clock.fire()
      const now = Date.now
      try {
        Date.now = () => now() + 36_000
        await clock.fire()
        check('discovery backs off after a scan without repeating admission or verifying elsewhere', () => {
          assert.ok(clock.delays().includes(4000))
          assert.deepEqual(actions, ['install', 'profile'])
          assert.ok(!draft())
          hides('Restart Hermes to finish.')
        })
      } finally {
        Date.now = now
      }
      ready = true
      await clock.fire()
      check('a late studio receives verification for the original operation', () => {
        assert.deepEqual(actions, ['install', 'profile', 'check_game'])
        assert.ok(!draft())
      })
    }
  },
  {
    name: 'page-first-run-publication-before-admission',
    body: async ({ scenario, render, check, settle, act, holdTimers, button }) => {
      holdTimers(100)
      const admission = Promise.withResolvers()
      const record = { ok: true, state: 'installing', installation: 'fresh', session: 'new', operation: 'one',
        profile_state: 'missing', studio_route: false, completed: false, admitted: false, snapshot: 'missing',
        prepare_tools: true, provider_decision: 'pending', image_decision: 'skipped' }
      const actions = []
      const progress = { ok: true, install: { state: 'running', run_id: 'one' } }
      scenario.byMethod['plugin.hermretro.install'] = progress
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        if (params.action === 'install') return admission.promise
        if (params.action === 'profile') Object.assign(record, { profile_state: 'owned', snapshot: 'owned', prepare_tools: false })
        return { ...record }
      }
      await render()
      await settle()
      assert.equal(record.profile_state, 'owned')
      record.admitted = true
      await act(async () => admission.resolve(progress))
      await settle()
      check('a late broker claim is read back without a second admission', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(button('Pause'))
        assert.ok(!button('Skip for now'))
      })
    }
  },
  {
    name: 'page-first-run-pause-during-profile',
    body: async ({ scenario, render, check, click, button, dom, settle, act, holdTimers, shows }) => {
      const clock = holdTimers(100)
      const published = Promise.withResolvers()
      const data = { ok: true, installation: 'fresh', snapshot: 'absent', state: 'welcome',
        profile_state: 'missing', studio_route: false, completed: false, admitted: false }
      const actions = []
      const install = { state: 'running', run_id: 'one', fraction: .1 }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        else if (actions.at(-1) === 'begin') actions.push('redundant status')
        if (params.action === 'begin') assert.equal(params.guided, true)
        if (params.action === 'begin') Object.assign(data, { state: 'installing', session: 'new', operation: 'one',
          prepare_tools: true, provider_decision: 'pending', image_decision: 'skipped' })
        if (params.action === 'install') {
          data.admitted = true
          return { ok: true, install: { ...install } }
        }
        if (params.action === 'profile') return published.promise
        return { ...data }
      }
      scenario.byMethod['plugin.hermretro.install'] = params => {
        if (params.action === 'cancel') {
          assert.equal(params.run_id, 'one')
          install.state = 'cancelled'
        }
        return { ok: true, install: { ...install } }
      }
      scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
      await render()
      const field = () => dom.window.document.querySelector('textarea')
      assert.ok(!field())
      await click('Start setup')
      await settle()
      assert.ok(!dom.window.document.querySelector('.cs-b-opts'))
      assert.ok(!field())
      shows('Installing 10%')
      await click('Pause')
      await clock.fire()
      check('pausing during activation keeps Build closed without restarting either task', () => {
        assert.deepEqual(actions, ['begin', 'install', 'profile'])
        shows('Paused')
        assert.ok(!field())
        assert.ok(!button('Skip for now'))
      })
      Object.assign(data, { profile_state: 'owned', prepare_tools: false, snapshot: 'owned' })
      await act(async () => published.resolve({ ...data }))
      await settle()
      check('publication respects the pause while the studio connects', () => {
        assert.deepEqual(actions, ['begin', 'install', 'profile'])
        assert.ok(button('Resume install'))
        assert.ok(!button('Skip for now'))
        assert.ok(!field())
      })
    }
  },
  {
    name: 'page-first-run-art-waiting', liveQueries: ['page-art'],
    body: async ({ check, render, scenario, settle, shows }) => {
      scenario.byMethod['plugin.hermretro.page_art'] = () => ({ ok: false, code: 'UNAVAILABLE', error: 'not here' })
      scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ok: true, state: 'connect', studio_route: false, profile_state: 'owned', installation: 'installation',
        completed: true, provider_decision: 'skipped', image_decision: 'set', session: 'session', snapshot: 'snapshot', operation: 'run' })

      await render()
      await settle()
      check('a setup screen without a provider picker asks for no pictures', () => {
        shows('Set up HermRetro')
        assert.equal(scenario.calls.filter(call => call.includes('plugin.hermretro.page_art')).length, 0)
      })
    }
  }
])
