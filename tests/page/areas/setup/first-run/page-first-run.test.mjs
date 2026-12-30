import assert from 'node:assert/strict'

import { frogPost } from '../../../frog-post-fixture.mjs'
import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-first-run-discovery',
    body: async ({ scenario, render, settle, holdTimers, check, click, button, dom, typeInto, hides, act }) => {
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
      const idea = () => dom.window.document.querySelector('.cs-fr-draft textarea')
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
        if (params.action === 'finish_models') first.provider_decision = 'skipped'
        return { ...first }
      }
      await render()
      await settle()
      check('the local idea is editable before the broker responds', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(idea() === draft(), 'setup uses the New Game field')
        assert.ok(dom.window.document.querySelector('.cs-b-new .cs-title.cs-word .cs-accent'))
        assert.ok(!dom.window.document.querySelector('.cs-b-send, .cs-b-mp-chip, [aria-label="Attach ROM"]'))
        assert.ok(button('Play demo'))
        assert.ok(button('Games').disabled)
        assert.ok(!button('Pause'))
        assert.ok(!button('Skip for now'))
      })
      await click('Guided')
      await typeInto(idea(), 'Moonlit ponds')
      await act(async () => admission.resolve(progress))
      await settle()
      const field = idea()
      await click('Installing')
      check('the same operation downloads during Hermes activation', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(button('Pause'))
        assert.equal(field.value, 'Moonlit ponds')
        assert.ok(!button('Start building'))
      })
      Object.assign(first, { profile_state: 'owned', snapshot: 'published', prepare_tools: false })
      await act(async () => publication.resolve({ ...first }))
      await settle()
      check('publication keeps the draft and starts discovery without a second download', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(idea() === field, 'keep the focused field mounted')
        assert.equal(button('Guided').getAttribute('aria-checked'), 'true')
        assert.ok(scenario.calls.some(([name]) => name === 'profileRoutes'))
        assert.ok(button('Skip for now'))
      })
      await clock.fire()
      scenario.routesError = null
      const roster = Promise.withResolvers()
      scenario.routes = roster.promise
      await clock.fire()
      assert.ok(clock.delays().includes(1000))
      await clock.fire(1000)
      check('a stalled roster does not stall setup or duplicate the pending lookup', () => {
        assert.ok(button('Skip for now'))
        assert.ok(clock.delays().includes(1500))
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
        assert.ok(button('Skip for now'))
      })
      await click('Skip for now')
      await settle()
      assert.ok(draft() === field, 'choosing Skip keeps the same input')
      assert.equal(draft().value, 'Moonlit ponds')
      assert.equal(dom.window.document.querySelector('[data-mode="plan"]').getAttribute('aria-checked'), 'true')
      progress.install.state = 'done'
      await clock.fire()
      const now = Date.now
      try {
        Date.now = () => now() + 36_000
        await clock.fire()
        check('discovery backs off after a scan without repeating admission or verifying elsewhere', () => {
          assert.ok(clock.delays().includes(4000))
          assert.deepEqual(actions, ['install', 'profile', 'finish_models'])
          assert.equal(draft().value, 'Moonlit ponds')
          hides('Restart Hermes to finish.')
        })
      } finally {
        Date.now = now
      }
      ready = true
      await clock.fire()
      check('a late studio receives verification for the original operation', () => {
        assert.deepEqual(actions, ['install', 'profile', 'finish_models', 'verify'])
        assert.equal(draft().value, 'Moonlit ponds')
      })
    }
  },
  {
    name: 'page-first-run-publication-before-admission',
    body: async ({ scenario, render, check, settle, act, holdTimers, button, click }) => {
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
      await click('Installing')
      check('a late broker claim is read back without a second admission', () => {
        assert.deepEqual(actions, ['install', 'profile'])
        assert.ok(button('Pause'))
        assert.ok(button('Skip for now'))
      })
    }
  },
  {
    name: 'page-first-run-pause-during-profile',
    body: async ({ scenario, render, check, click, button, dom, typeInto, settle, act, holdTimers, shows }) => {
      const clock = holdTimers(100)
      const published = Promise.withResolvers()
      const data = { ok: true, installation: 'fresh', snapshot: 'absent', state: 'welcome',
        profile_state: 'missing', studio_route: false, completed: false, admitted: false }
      const actions = []
      const install = { state: 'running', run_id: 'one', fraction: .1 }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        else if (actions.at(-1) === 'begin') actions.push('redundant status')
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
      const field = () => dom.window.document.querySelector('.cs-fr-draft textarea')
      assert.ok(!field())
      await click('Setup HermRetro')
      await settle()
      assert.ok(!dom.window.document.querySelector('.cs-b-opts'))
      await typeInto(field(), 'A quiet valley')
      await click('Installing 10%')
      await click('Pause')
      await clock.fire()
      check('pausing during activation keeps the local draft without restarting either task', () => {
        assert.deepEqual(actions, ['begin', 'install', 'profile'])
        shows('Paused')
        assert.equal(field().value, 'A quiet valley')
        assert.ok(!button('Skip for now'))
      })
      Object.assign(data, { profile_state: 'owned', prepare_tools: false, snapshot: 'owned' })
      await act(async () => published.resolve({ ...data }))
      await settle()
      check('publication respects the pause and leaves models available', () => {
        assert.deepEqual(actions, ['begin', 'install', 'profile'])
        assert.ok(button('Resume install'))
        assert.ok(button('Skip for now'))
        assert.equal(field().value, 'A quiet valley')
      })
    }
  },
  {
    name: 'page-first-run',
    body: async ({ scenario, answered, complete, doctor, render, click, check, shows, hides, nav, settle, holdTimers, act, dom }) => {
      // An existing Build cache cannot bypass the welcome screen.
      let state = 'welcome', profile = 'missing', decision = null, admitted = false, install = 'idle'
      const methods = []
      let searchFails = true
      scenario.status = answered(complete)
      scenario.doctor = answered(doctor([]))
      const project = () => ({ ok: true, state, studio_route: profile === 'owned', profile_state: profile, installation: 'installation',
        manifest: { bytes: 62145617, disk_bytes: 210000000 }, completed: state === 'ready', admitted,
        provider_decision: decision, session: state === 'welcome' ? null : 'session', snapshot: 'snapshot', operation: 'run' })
      scenario.byMethod['model.options'] = () => {
        if (searchFails) throw new Error('Catalog offline')
        return { providers: [{ slug: 'arbitrary-plugin', name: 'Studio Relay', authenticated: true, models: ['relay-model'] }] }
      }
      scenario.byMethod['plugin.hermretro.status'] = params => {
        assert.equal(params.sync, false)
        return { ok: true, restart_needed: false }
      }
      scenario.byMethod['plugin.hermretro.first_run'] = async params => {
        const action = params.action ?? 'status'
        methods.push(action)
        if (action === 'begin') { state = 'installing'; decision = 'pending' }
        if (action === 'profile') profile = 'owned'
        if (action === 'install') { admitted = true; install = 'running'; return { ok: true, install: { state: install, run_id: 'run' } } }
        if (action === 'finish_models') {
          assert.deepEqual(Object.keys(params).sort(), ['action', 'operation', 'session', 'snapshot'])
          decision = 'skipped'
          throw new Error('Lost setup acknowledgement')
        }
        if (action === 'verify') {
          state = 'ready'
          throw new Error('Verification acknowledgement lost')
        }
        return project()
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: install, run_id: 'run', fraction: install === 'done' ? 1 : .32, current: 'cli' } })
      await render()
      check('fresh install is opt-in and a cached Build cannot appear', () => {
        assert.deepEqual(methods, ['status'])
        assert.equal(nav(), null)
        shows('Game tools'); shows('62.1 MB'); shows('210 MB')
        assert.ok(!scenario.calls.some(call => ['plugin.hermretro.doctor', 'plugin.hermretro.install'].includes(call[1])))
      })
      const clock = holdTimers(1500)
      await click('Setup HermRetro')
      await settle(40)
      check('model discovery failure can be skipped or retried', () => {
        for (const action of ['begin', 'profile', 'install']) assert.equal(methods.filter(item => item === action).length, 1)
        shows('Catalog offline')
        shows('Skip for now')
      })
      searchFails = false
      await click('Refresh models')
      await settle()
      await click('Relay Model')
      shows('Studio Relay')
      await click('High')
      await click('Use for new games')
      await settle()
      await clock.fire()
      await settle()
      check('early Build shows the model selected during this setup', () => {
        const chip = dom.window.document.querySelector('.cs-b-mp-chip')
        assert.ok(chip.disabled)
        assert.match(chip.title, /relay-model/)
        assert.equal(chip.querySelector('.cs-b-mp-effortname').textContent, 'High')
      })
      install = 'done'
      await clock.fire()
      await settle()
      check('only a model preference is saved and setup verifies', () => {
        assert.deepEqual(scenario.storage.buildModel, { provider: 'arbitrary-plugin', model: 'relay-model', effort: 'high' })
        assert.ok(methods.includes('verify'))
        assert.ok(!methods.some(method => /provider|image|sign_in/.test(method)))
      })
      await clock.fire()
      await settle()
      check('a lost verification reply recovers without repeating the probe', () => {
        assert.equal(methods.filter(action => action === 'verify').length, 1)
        assert.ok(nav())
        assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
      })
    }
  },
  {
    name: 'page-first-run-staged',
    body: async ({ scenario, render, check, buildScenario, typeInto, click, dom, holdTimers, settle, shows }) => {
      buildScenario({ selected: 'old' })
      scenario.storage.page = 'games'
      scenario.storage.buildModel = { provider: 'example', model: 'Example 1', reasoning: 'high' }
      scenario.models = { data: { provider: 'example', model: 'Example 1',
        providers: [{ slug: 'example', name: 'Example', authenticated: true, models: ['Example 1'] }] } }
      const clock = holdTimers(500)
      let operation = 'one', state = 'running', build = false, verified = false, compiler = false
      const actions = []
      let statusReads = 0
      const submitted = () => scenario.calls.some(call => ['session.create', 'prompt.submit'].includes(call.at(-1)))
      let failure = null
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        else statusReads++
        if (params.action === 'verify_build') {
          assert.equal(params.operation, operation)
          build = true
        }
        if (params.action === 'verify') {
          if (failure === 'lost') throw new Error('Lost reply')
          if (failure) return { ok: false, code: 'VERIFY_UNAVAILABLE', error: 'Check unavailable' }
          verified = true
        }
        if (params.action === 'retry_install') {
          operation = 'two'
          state = 'running'
        }
        return { ok: true, state: verified ? 'ready' : 'installing', studio_route: true, completed: verified, build_ready: build && !verified,
          profile_state: 'owned', session: 'fresh', operation, admitted: true, provider_decision: 'imported',
          provider_ids: ['example'], image_decision: 'set', installation: 'install', snapshot: 'snapshot' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: {
        state, run_id: operation, fraction: .55, play_only: operation === 'two',
        run: { components: {
          gbdk: {state:'done'}, cli: {state:compiler ? 'done' : 'running'}, uv: {state:'done'},
          emulator: {state:state === 'failed' ? 'failed' : 'running', error: 'Playtesting interrupted'}
        }}
      }})
      const doc = dom.window.document
      const field = () => doc.querySelector('.cs-b-new textarea')
      const idea = 'Find the last firefly'
      await render()
      await settle()
      await typeInto(field(), idea)
      assert.ok(doc.querySelector('.cs-b-send').disabled)
      const beforeCompiler = statusReads
      compiler = true
      await clock.fire()
      await settle(80)
      check('compiler verification opens the same draft while the emulator installs', () => {
        assert.deepEqual(actions, ['verify_build'])
        assert.equal(statusReads, beforeCompiler + 1, 'no extra status round trip after verification')
        assert.equal(field().value, idea)
        assert.equal(doc.querySelector('.cs-b-send').disabled, false)
        shows('Installing 55%')
        assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.doctor')))
        assert.ok(!submitted())
      })
      const original = field()
      state = 'failed'
      await clock.fire()
      await click('Install failed')
      shows('Playtesting interrupted')
      await click('Retry Python and PyBoy')
      await settle()
      check('retry preserves the enabled composer and requires no new provider choice', () => {
        assert.ok(field() === original, 'composer remains mounted')
        assert.equal(doc.querySelector('.cs-b-send').disabled, false)
        assert.deepEqual(actions, ['verify_build', 'retry_install'])
      })
      state = 'done'
      failure = 'unavailable'
      await clock.fire()
      await settle()
      await click('Check setup')
      shows('Check unavailable')
      assert.ok(field() === original, 'a failed check leaves Build mounted')
      failure = 'lost'
      await click('Check again')
      await settle()
      await clock.fire()
      check('reconciling a lost reply preserves the same enabled composer', () => {
        assert.ok(field() === original, 'same composer after lost reply')
        assert.equal(doc.querySelector('.cs-b-send').disabled, false)
        shows('Lost reply')
      })
      failure = null
      await click('Check again')
      await settle(60)
      check('final verification keeps the composer mounted without submitting', () => {
        assert.ok(field() === original, 'composer remains mounted')
        assert.equal(field().value, idea)
        assert.deepEqual(actions, ['verify_build', 'retry_install', 'verify', 'verify', 'verify'])
        assert.ok(!submitted())
        assert.ok(!doc.querySelector('.cs-fr-install'))
      })
    }
  },
  {
    name: 'page-first-run-demo', liveQueries: ['setup-demo'],
    body: async ({ until, scenario, render, check, buildScenario, typeInto, click, dom, holdTimers, settle, shows }) => {
      buildScenario()
      const clock = holdTimers(500)
      let done = false, buildReady = false, paused = false, verified = false, timeout = false, installation = 'here'
      const opened = []
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (timeout) throw new Error('Status timed out')
        if (params.action === 'verify') verified = true
        return { ok: true, installation, state: verified ? 'ready' : 'installing', studio_route: buildReady || done, build_ready: buildReady, completed: verified,
          profile_state: 'owned', session: 'fresh', operation: 'one', admitted: true, provider_decision: 'empty', image_decision: 'skipped' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: done ? 'done' : paused ? 'cancelled' : 'running', run_id: 'one', fraction: .25 } })
      scenario.byMethod['plugin.hermretro.player'] = params => {
        opened.push(params)
        if (opened.length === 1) return { ok: true, pending: true }
        return { ok: true, demo: true, url: 'http://127.0.0.1:1234/demo' }
      }
      const doc = dom.window.document
      await render()
      await settle()
      await typeInto(doc.querySelector('.cs-b-new textarea'), 'Moon maze')
      await click('Play demo')
      await until('scheduled demo retry', () => clock.delays().includes(600))
      check('a demo opened before the runtime is ready waits without a broken player', () => {
        assert.ok(!doc.querySelector('iframe'))
        assert.deepEqual(opened, [{ id: 'demo', preparing: true }])
      })
      await clock.fire()
      await until('ready demo', () => opened.length === 2 && doc.querySelector('iframe'))
      const frame = doc.querySelector('iframe')
      check('the installing route opens the demo automatically when ready', () => {
        assert.equal(opened.length, 2)
        assert.ok(frame?.title.includes('Hello Color'))
        assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.games')))
      })
      buildReady = true
      await clock.fire()
      await click('Installing 25%')
      shows('Pause')
      paused = true
      await clock.fire()
      check('the demo keeps pause and retry available after compiler verification', () => {
        shows('Resume install')
        assert.ok(doc.querySelector('iframe') === frame, 'preserved demo frame')
      })
      done = true
      await clock.fire()
      await settle(60)
      check('setup can finish without interrupting play', () => {
        shows('Open New Game')
        assert.ok(doc.querySelector('iframe') === frame, 'preserved demo frame')
        assert.equal(opened.length, 2)
      })
      timeout = true
      await clock.fire()
      check('a lost status read leaves the verified demo running', () => {
        shows('Check setup')
        assert.ok(doc.querySelector('iframe') === frame, 'demo survived a failed read')
      })
      timeout = false
      await clock.fire()
      check('recovery keeps the same player and restores the handoff', () => {
        shows('Open New Game')
        assert.ok(doc.querySelector('iframe') === frame, 'demo survived recovery')
        assert.equal(opened.length, 2)
      })
      await click('Open New Game')
      await settle()
      check('returning to Build keeps the original draft', () => {
        assert.ok(!doc.querySelector('iframe'), 'demo closed')
        assert.equal(doc.querySelector('.cs-b-new textarea').value, 'Moon maze')
      })
      done = verified = buildReady = paused = false
      await clock.fire()
      await click('Play demo')
      await settle(60)
      assert.ok(doc.querySelector('iframe'), 'demo reopened during setup')
      installation = 'elsewhere'
      await clock.fire()
      check('a different installation retires the demo even with a matching session', () => {
        assert.ok(!doc.querySelector('iframe'))
        assert.ok(doc.querySelector('.cs-b-new textarea'))
      })
    }
  },
  {
    name: 'page-first-run-draft',
    body: async ({ scenario, render, check, buildScenario, typeInto, key, click, dom, holdTimers, settle, shows, hides }) => {
      buildScenario({ selected: 'old' })
      scenario.status.data.flags = ['guided']
      scenario.storage.page = 'games'
      scenario.storage.buildModel = { provider: 'example', model: 'Example 1', effort: 'high' }
      scenario.models = { data: { provider: 'example', model: 'Example 1',
        providers: [{ slug: 'example', name: 'Example', authenticated: true, models: ['Example 1'] }] } }
      const clock = holdTimers()
      const sent = []
      let pausedParts = {
        gbdk: { state: 'done', status: 'prepared' },
        cli: { state: 'failed', status: 'cancelled', error: 'Download aborted' },
        uv: { state: 'failed', status: 'not-run', error: 'cancelled' },
        emulator: { state: 'failed', status: 'not-run', error: 'cancelled' }
      }
      let operation = 'one', state = 'running', verified = false
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) sent.push(params.action)
        if (params.action === 'retry_install') {
          assert.equal(params.operation, operation)
          operation += 'x'
          state = 'running'
        }
        if (params.action === 'verify') verified = true
        return { ok: true, flags: ['guided'], state: verified ? 'ready' : 'installing', studio_route: true, completed: verified,
          profile_state: 'owned', session: 'fresh', operation, admitted: true, provider_decision: 'skipped',
          image_decision: 'skipped', installation: 'install', snapshot: 'snapshot' }
      }
      scenario.byMethod['plugin.hermretro.install'] = params => {
        if (params.action === 'cancel') {
          assert.equal(params.run_id, operation)
          state = 'cancelled'
        }
        const components = state === 'cancelled' ? pausedParts : {
          gbdk: { state: 'done' }, cli: { state: state === 'failed' ? 'failed' : 'running', error: 'Compiler interrupted' }
        }
        return { ok: true, install: { state, run_id: operation, fraction: .32,
          error: state === 'cancelled' ? 'The install was cancelled.' : null,
          run: { components } } }
      }
      const doc = dom.window.document
      const field = () => doc.querySelector('.cs-b-new textarea')
      const idea = 'A fox collects lost keys'
      await render()
      await settle()
      await typeInto(field(), idea)
      await click('Guided')
      await key('keydown', 'Enter', field())
      check('after Skip early Build hides the previous studio’s model, saves the draft and cannot submit', () => {
        hides('Example 1')
        assert.ok(doc.querySelector('.cs-b-send').disabled)
        assert.ok([...doc.querySelectorAll('.cs-seg button')].find(b => b.textContent === 'Games').disabled)
        assert.deepEqual(Object.entries(scenario.storage).find(([name]) => name.startsWith('buildNewGame:'))?.[1], { idea, plan: true })
        assert.deepEqual(sent, [])
        assert.ok(!scenario.calls.some(call => ['plugin.hermretro.games', 'plugin.hermretro.player', 'model.options', 'chat.send'].includes(call[1])))
      })
      await click('Installing 32%')
      await click('Pause')
      await settle()
      check('a user pause distinguishes the stopped download from later steps', () => {
        shows('GBDKReady')
        shows('GB StudioPaused')
        shows('uvWaiting')
        shows('Python and PyBoyWaiting')
        hides('Install failed')
        hides('Retry GB Studio')
        assert.ok(!doc.querySelector('.cs-fr-install [role=alert]'))
      })
      await click('Resume install')
      await settle()
      pausedParts = {
        gbdk: { state: 'failed', status: 'failed', error: 'GBDK download failed' },
        cli: { state: 'failed', status: 'blocked', error: 'gbdk did not become ready' },
        uv: { state: 'failed', status: 'cancelled', error: 'Download aborted' },
        emulator: { state: 'failed', status: 'not-run', error: 'cancelled' }
      }
      await click('Installing 32%')
      await click('Pause')
      await settle()
      check('pausing a later download keeps earlier failures and blocked dependencies visible', () => {
        assert.equal(doc.querySelector('.cs-fr-chip').textContent, 'Paused')
        shows('GBDKFailed')
        shows('GB StudioBlocked')
        shows('uvPaused')
        shows('Python and PyBoyWaiting')
        assert.equal(doc.querySelector('.cs-fr-install [role=alert]')?.textContent, 'GBDK download failed')
        shows('Resume install')
        hides('Retry GBDK')
      })
      await click('Resume install')
      await settle()
      state = 'failed'
      await clock.fire()
      await click('Install failed')
      shows('Compiler interrupted')
      shows('GBDKReady')
      await click('Retry GB Studio')
      await settle()
      check('pause, resume and retry preserve the idea and prior decisions', () => {
        assert.equal(field().value, idea)
        assert.deepEqual(sent, ['retry_install', 'retry_install', 'retry_install'])
        hides('Compiler interrupted')
      })
      field().focus()
      field().setSelectionRange(2, 5)
      state = 'done'
      await clock.fire()
      await settle(60)
      check('verification restores the cursor, idea and mode without sending', () => {
        assert.equal(field().value, idea)
        assert.ok(doc.activeElement === field(), 'focus restored to the idea')
        assert.deepEqual([field().selectionStart, field().selectionEnd], [2, 5])
        assert.equal(doc.querySelector('[data-mode=plan]').getAttribute('aria-checked'), 'true')
        assert.equal(doc.querySelector('.cs-b-send').disabled, false)
        assert.deepEqual(sent, ['retry_install', 'retry_install', 'retry_install', 'verify'])
        assert.ok(!scenario.calls.some(call => call.includes('chat.send')))
      })
    }
  },
  {
    name: 'page-first-run-handoff',
    body: async ({ scenario, buildScenario, mount, page, answered, check, holdTimers, settle }) => {
      const game = frogPost()
      buildScenario({ selected: game.id })
      const clock = holdTimers(500)
      let state = 'cancelled', verified = false
      scenario.games = answered({ games: [game], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action === 'verify') verified = true
        return { ok: true, state: verified ? 'ready' : 'installing', studio_route: true, completed: verified,
          build_ready: !verified, profile_state: 'owned', session: 'first', operation: 'one', admitted: true,
          provider_decision: 'imported', image_decision: 'skipped', installation: 'here', snapshot: 'identity' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state, run_id: 'one' } })
      const first = await mount(page)
      await settle()
      const key = Object.keys(scenario.storage).find(name => name.startsWith('buildSelected:'))
      assert.equal(scenario.storage[key], 'new')
      await first.close()

      scenario.storage[key] = game.id
      const studio = await mount(page)
      await settle()
      check('reopening a paused studio restores the game selected since the first handoff', () => {
        assert.equal(scenario.storage[key], game.id)
        assert.match(studio.node.textContent, /Frog Post/)
      })
      state = 'done'
      await clock.fire()
      await settle()
      check('full verification respects that game selection too', () => {
        assert.ok(verified)
        assert.equal(scenario.storage[key], game.id)
        assert.match(studio.node.textContent, /Frog Post/)
      })
      await studio.close()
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
        shows('Setup')
        assert.equal(scenario.calls.filter(call => call.includes('plugin.hermretro.page_art')).length, 0)
      })
    }
  },
  {
    name: 'page-first-run-latency',
    body: async ({ scenario, render, check, shows, hides, act, click, settle, dom, holdTimers }) => {
      const clock = holdTimers(100)
      const progress = Promise.withResolvers()
      let attempts = 0, finished = false
      const first = {
        ok: true, state: 'installing', profile_state: 'owned', studio_route: true, installation: 'here',
        session: 'new', snapshot: 's', operation: 'op', admitted: false, build_ready: false,
        provider_decision: 'pending', image_decision: 'skipped'
      }
      scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
      scenario.byMethod['plugin.hermretro.install'] = params => {
        assert.equal(params.progress_only, true)
        if (finished) return {ok:false, error:'Offline'}
        if (first.admitted) return {ok:true, install:{state:'running', run_id:'op'}}
        return progress.promise
      }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action === 'install') {
          assert.equal(params.operation, first.operation)
          if (++attempts === 1) return {ok:false, code:'NO_SPACE', error:'Insufficient space'}
          first.admitted = true
          return {ok:true, install:{state:'running', run_id:first.operation}}
        }
        if (params.action === 'finish_models') finished = true
        return finished ? {...first, provider_decision:'skipped'} : first
      }
      scenario.byMethod['model.options'] = {providers:[{slug:'one', name:'Example', authenticated:true, models:['example-model', 'second']}]}
      const doc = dom.window.document
      await render()
      await settle(30)
      check('provider selection does not wait for installer status or show speculative controls', () => {
        assert.match(doc.querySelector('.cs-b-mp-chip').title, /example-model · Example/)
        hides('Pause')
        assert.ok(!doc.querySelector('.cs-fr-install progress, .cs-b-send'), 'no controls before status')
      })
      await click('Example Model')
      await click('Second')
      await act(async () => progress.resolve({ok:true, install:{state:'idle'}}))
      await settle()
      check('refused admission keeps the selection and offers recovery', () => {
        assert.match(doc.querySelector('.cs-b-mp-chip').title, /second · Example/)
        shows('Insufficient space')
        shows('Check again')
        hides('Pause')
      })
      assert.equal(attempts, 1)
      await click('Check again')
      await settle()
      await click('Installing')
      check('Check again retries admission once on the same operation', () => {
        assert.equal(attempts, 2)
        hides('Insufficient space')
        shows('Pause')
      })
      await click('Installing')
      await click('Skip for now')
      await settle()
      check('skipping the default has no storage side effects', () => {
        assert.equal(finished, true)
        assert.equal(scenario.storage.buildModel, undefined)
      })
      check('a failed installer read keeps the draft and gates sending', () => {
        hides('Use for new games')
        shows('Check setup')
        assert.ok(doc.querySelector('.cs-b-new textarea'))
        assert.ok(doc.querySelector('.cs-b-send').disabled)
      })
      await click('Check setup')
      shows('Offline')
      shows('Check again')
      hides('Pause')
      await clock.fire()
      await settle()
      shows('Check setup')
    }
  }
])
