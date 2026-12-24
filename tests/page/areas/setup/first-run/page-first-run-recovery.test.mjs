import assert from 'node:assert/strict'

import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-first-run-replaced-installer',
    body: async ({ scenario, render, until, check, nav, dom }) => {
      const error = 'Restart Hermes to load the updated plugin.'
      scenario.byMethod['plugin.hermretro.first_run'] = { ok: false, restart_needed: true, code: 'RESTART_REQUIRED', error }
      await render()
      await until('restart instruction', () => dom.window.document.body.textContent.includes(error))
      check('a replaced installer asks for a restart on first open', () => assert.equal(nav(), null))
    }
  },
  {
    name: 'page-first-run-retained-player',
    body: async ({ scenario, render, check, nav, button, until, click, buildScenario }) => {
      buildScenario()
      scenario.retainedGateway = true
      scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: true, profile: { is_studio: true } }
      await render()
      await until('load action available', () => button('Load updated plugin'))
      check('a retained gateway cannot open a shell game or demo against removed files', () => {
        assert.equal(nav(), null)
        assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.player')))
      })
      scenario.retainedGateway = false
      await click('Check again')
      await until('studio returned after gateway refresh', () => nav())
    }
  },
  {
    name: 'page-first-run-retained-flags',
    body: async ({ scenario, render, check, nav, button, until, buildScenario }) => {
      buildScenario()
      scenario.retainedGateway = true
      scenario.firstRun = { ...scenario.firstRun, player_runtime: true }
      scenario.byMethod['plugin.hermretro.status'] = {
        ok: true, restart_needed: true, profile: { is_studio: true },
        flags: ['discover', 'custom_games'], flag_custom_games: true, env_flags: []
      }
      await render()
      await until('activation required', () => button('Load updated plugin'))
      check('a gateway with public engine settings cannot start a new game', () => {
        assert.equal(nav(), null)
        assert.ok(!button('New Game'))
      })
    }
  },
  {
    name: 'page-first-run-network',
    body: async ({ act, scenario, render, check, buildScenario, dom, holdTimers, settle }) => {
      buildScenario()
      const clock = holdTimers()
      const actions = []
      let operation = 'net'
      const connectivity = state => dom.window.dispatchEvent(new dom.window.Event(state))
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push([params.action, params.automatic])
        return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', session: 'fresh',
          operation, admitted: true, provider_decision: 'skipped', image_decision: 'skipped', installation: 'i', snapshot: 's' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: {
        state: 'failed', code: 'NETWORK', retry_network: true, run_id: operation
      } })
      await render()
      await settle()
      assert.deepEqual(actions, [])
      connectivity('online')
      connectivity('offline')
      await clock.fire()
      check('a second outage clears a pending retry', () => assert.deepEqual(actions, []))
      connectivity('online')
      operation = 'replacement'
      await clock.fire()
      check('reconnect evidence cannot cross operations', () => assert.deepEqual(actions, []))
      await act(async () => { scenario.gateway = 'closed' })
      connectivity('online')
      await act(async () => { scenario.gateway = 'open' })
      await settle()
      check('a reconnect survives gateway reopening for this operation', () => {
        assert.deepEqual(actions, [['retry_install', true]])
      })
      connectivity('online')
      await clock.fire()
      check('another event cannot spend a second retry', () => {
        assert.deepEqual(actions, [['retry_install', true]])
      })
    }
  },
  {
    name: 'page-first-run-reconnect',
    body: async ({ act, scenario, render, settle, click, button, nav, shows, check, holdTimers, dom }) => {
      const clock = holdTimers()
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
      scenario.routes = [route]
      const unsupported = () => { throw Object.assign(new Error('method not found'), { code: -32601 }) }
      let current = false, enabled = false, polls = 0
      const actions = []
      let disableAck
      const studio = { ok: true, state: 'connect', profile_state: 'owned', installation: 'here', session: 'mine', snapshot: 'snapshot' }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (scenario.connectionId === 'other') return { ok: true, state: 'welcome' }
        if (!current) return unsupported()
        if (params.action === 'repair_profile') {
          assert.equal(params.snapshot, studio.snapshot)
          enabled = true
        }
        return studio
      }
      scenario.requestProfileHook = (_route, method, params) => {
        if (method === 'plugin.hermretro.first_run') {
          if (!enabled) return unsupported()
          if (params.action === 'verify') return { ok: false, code: 'RESTART_REQUIRED', error: 'Reconnect to the updated HermRetro plugin.' }
          if (params.action === 'install') {
            actions.push(params.action)
            polls++
            throw new Error('Start acknowledgement lost')
          }
          return { ...studio, state: 'installing', studio_route: true, operation: 'tools', admitted: polls > 0, provider_decision: 'skipped' }
        }
        if (method === 'plugin.hermretro.status') {
          assert.deepEqual(params, { sync: false })
          return { ok: true, plugin: { id: 'hermretro' }, restart_needed: true, profile: { is_studio: true } }
        }
        if (method === 'session.active_list') return { sessions: [] }
        if (method === 'plugins.manage') {
          assert.equal(_route, route)
          actions.push(params.enable)
          if (!params.enable && disableAck) return disableAck.promise
          if (params.enable) current = true
          return { ok: true, gateway_reloaded: true }
        }
        assert.equal(method, 'plugin.hermretro.install')
        if (polls === 4) return { ok: true, install: { state: 'done', run_id: 'tools', fraction: 1 } }
        if (polls === 2) { polls++; throw new Error('Status timeout') }
        return { ok: true, install: polls ? { state: 'running', run_id: 'tools', fraction: .48 } : { state: 'idle' } }
      }
      await render(); await settle()
      check('the released gateway offers activation while setup remains gated', () => {
        assert.ok(button('Load updated plugin')); assert.equal(nav(), null); assert.deepEqual(actions, [])
      })
      await click('Load updated plugin'); await settle()
      check('activation reloads the gateway and offers to restore the unreachable studio', () => {
        assert.deepEqual(actions, [false, true]); assert.ok(button('Repair studio profile'))
      })
      await click('Repair studio profile'); await settle()
      await clock.fire()
      await click('48%')
      const draft = () => dom.window.document.querySelector('.cs-b-new textarea')
      const original = draft()
      assert.ok(original && button('Pause'))
      polls = 2
      await clock.fire()
      check('a timeout after a lost acknowledgement exposes recovery and hides stale controls', () => {
        assert.deepEqual(actions, [false, true, 'install'])
        shows('Status timeout')
        assert.ok(button('Check again'))
        assert.ok(!button('Pause'))
        assert.ok(draft() === original, 'same draft during timeout')
      })
      await click('Check again'); await settle()
      check('reconnecting restores progress and controls without another install', () => {
        assert.deepEqual(actions, [false, true, 'install'])
        shows('48%')
        assert.ok(button('Pause'))
        assert.ok(!button('Check again'))
        assert.ok(draft() === original, 'same draft after reconnect')
      })
      polls = 4
      await clock.fire()
      check('a completed install exposes a verification failure and a recovery action', () => {
        shows('Reconnect to the updated HermRetro plugin.')
        assert.ok(button('Check again'))
        assert.ok(nav())
      })
      current = false
      enabled = false
      await click('Check again'); await settle()
      disableAck = Promise.withResolvers()
      await click('Load updated plugin')
      assert.equal(actions.at(-1), false)
      await act(async () => { scenario.connectionId = 'other'; scenario.appProfile = 'work' })
      await settle()
      await act(async () => disableAck.resolve({ ok: true }))
      await settle()
      check('switching connections during disable restores the original routed plugin', () => {
        assert.deepEqual(actions.slice(-2), [false, true])
        assert.ok(button('Setup HermRetro'))
        assert.equal(nav(), null)
      })
    }
  },
  {
    name: 'page-first-run-reliability',
    body: async ({ scenario, render, check, buildScenario, click, dom, holdTimers, settle, shows, hides }) => {
      buildScenario()
      const clock = holdTimers(500)
      const actions = []
      let welcome = true, cancelled = true, operation = 'initial'
      let activity = { stage: 'downloading', bytes: 3000000, total: 12000000, rate: 1500000 }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        if (welcome) return { ok: true, state: 'welcome', blocker: { error: '750 MB required · 25 MB free' } }
        if (params.action === 'retry_install') {
          assert.equal(params.automatic, true)
          assert.equal(params.operation, operation)
          operation = 'replacement'
        }
        return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', session: 'fresh',
          operation, admitted: true, provider_decision: 'skipped', image_decision: 'skipped', installation: 'i', snapshot: 's' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: operation === 'initial'
        ? { state: 'interrupted', run_id: operation, resumable: !cancelled, cancel_requested_at: cancelled ? 1 : null }
        : { state: 'running', run_id: operation, active: ['uv'], fraction: .85, run: { staged: true,
            components: { uv: {state: 'running', activity} } } } })
      await render()
      await settle()
      check('insufficient space disables consent before creating a profile', () => {
        shows('750 MB required')
        assert.ok(dom.window.document.querySelector('.cs-fr-primary').disabled)
      })
      welcome = false
      await clock.fire()
      await settle()
      check('an interrupted cancellation waits for explicit resume', () => assert.deepEqual(actions, []))
      cancelled = false
      await clock.fire()
      await settle(60)
      check('a matching interrupted operation resumes once', () => {
        assert.deepEqual(actions, ['retry_install'])
        shows('Downloading uv')
        hides('85%')
      })
      await click('Downloading uv')
      shows('3.0 MB / 12.0 MB')
      shows('1.5 MB/s')
      assert.equal(dom.window.document.querySelector('.cs-fr-install progress').value, 25)
      activity = { stage: 'extracting' }
      await clock.fire()
      await settle()
      check('extraction replaces the byte meter with an indeterminate indicator', () => {
        shows('Extracting uv')
        hides('1.5 MB/s')
        assert.ok(!dom.window.document.querySelector('.cs-fr-install progress').hasAttribute('value'))
        assert.deepEqual(actions, ['retry_install'])
      })
    }
  },
  {
    name: 'page-first-run-reopen',
    body: async ({ scenario, answered, complete, doctor, mount, page, check, settle, dom }) => {
      scenario.status = answered(complete)
      scenario.doctor = answered(doctor([]))
      scenario.storage = { page: 'games' }
      const ready = { ok: true, state: 'ready', studio_route: true, profile_state: 'owned', installation: 'here', completed: true, session: 'mine', snapshot: 'snapshot' }
      let answer = () => ready
      let asked = 0
      scenario.byMethod['plugin.hermretro.first_run'] = () => { asked++; return answer() }
      const waiting = () => { const held = Promise.withResolvers(); answer = () => held.promise; return held }
      const nav = studio => studio.node.querySelector('nav[aria-label="Studio pages"]')

      let held = waiting()
      let studio = await mount(page)
      check('a first opening waits quietly: no studio, no Setup screen and no background behind it', () => {
        assert.ok(nav(studio) === null, 'no studio nav')
        assert.match(studio.node.textContent, /Checking HermRetro/)
        assert.ok(studio.node.querySelector('.cs-fr-title') === null, 'no Setup title')
        assert.ok(dom.window.document.querySelector('.cs-bg') === null, 'no background')
      })
      held.resolve(ready)
      await settle()
      check('the confirmed studio opens', () => assert.ok(nav(studio)))
      await studio.close()

      held = waiting()
      const before = asked
      studio = await mount(page)
      check('reopening the confirmed studio shows it before the answer, and still asks', () => {
        assert.ok(nav(studio))
        assert.doesNotMatch(studio.node.textContent, /Checking HermRetro/)
        assert.equal(asked, before + 1)
      })
      held.resolve({ ok: true, state: 'welcome', installation: 'here', manifest: { bytes: 1, disk_bytes: 1 } })
      await settle()
      check('an answer that the studio is gone replaces it with setup', () => {
        assert.ok(nav(studio) === null, 'no studio nav')
        assert.ok(studio.node.querySelector('.cs-fr-title'))
      })
      await studio.close()

      held = waiting()
      studio = await mount(page)
      check('a studio no longer confirmed waits for its answer again', () => {
        assert.ok(nav(studio) === null, 'no studio nav')
        assert.match(studio.node.textContent, /Checking HermRetro/)
      })
      held.resolve(ready)
      await settle()
      await studio.close()

      scenario.connectionId = 'other'
      held = waiting()
      studio = await mount(page)
      check('another connection is never shown the studio confirmed on this one', () => assert.ok(nav(studio) === null, 'no studio nav'))
    }
  },
  {
    name: 'page-first-run-repair',
    body: async ({ scenario, render, check, buildScenario, dom, click, mount, page, typeInto, settle, shows, holdTimers }) => {
      buildScenario()
      const clock = holdTimers()
      const idea = 'Take a boat through a flooded city'
      let repair = true, completed = false
      const actions = []
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) actions.push(params.action)
        if (params.action === 'retry_install') repair = false
        if (params.action === 'verify') completed = true
        return { ok: true, state: repair ? 'repair' : completed ? 'ready' : 'installing', studio_route: true, completed,
          profile_state: 'owned', session: 'fresh', operation: 'one', admitted: true, provider_decision: 'skipped',
          repair_paused: true, image_decision: 'skipped', installation: 'install', snapshot: 'snapshot' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: 'done', run_id: 'one', fraction: 1 } })
      const field = () => dom.window.document.querySelector('.cs-b-new textarea')
      const first = await mount(page)
      await settle()
      await typeInto(field(), idea)
      await first.close()
      await render()
      await settle()
      check('reopening a paused first install restores the local draft without starting a repair', () => {
        assert.equal(field().value, idea)
        assert.deepEqual(actions, [])
        shows('Repair needed')
      })
      await click('Repair needed')
      await click('Resume install')
      await settle(60)
      check('explicit repair resumes verification without repeating other choices', () => {
        assert.deepEqual(actions, ['retry_install', 'verify'])
        assert.equal(field().value, idea)
      })
      repair = true
      await clock.fire()
      check('maintenance on a completed studio keeps its original repair screen', () => {
        assert.ok(!field())
        shows('Resume install')
        assert.deepEqual(actions, ['retry_install', 'verify'])
      })
    }
  },
  {
    name: 'page-first-run-status-error',
    body: async ({ buildScenario, scenario, page, act, mount, settle, typeInto, check, answered, holdTimers }) => {
      const clock = holdTimers()
      buildScenario({ selected: 'new' })
      scenario.games = answered({ games: [], pending: [] })
      scenario.firstRun = {
        ok: true, state: 'installing', installation: 'here', snapshot: 'studio', session: 'first', operation: 'install',
        studio_route: true, profile_state: 'owned', completed: false, admitted: true, build_ready: true,
        provider_decision: 'imported', provider_ids: ['chosen'], image_decision: 'skipped'
      }
      let offline = true
      scenario.byMethod['plugin.hermretro.install'] = () => offline
        ? { ok: false, code: 'UNAVAILABLE', error: 'Installer unavailable' }
        : { ok: true, install: { state: 'cancelled', run_id: 'install' } }
      const old = { provider: 'old', model: 'script' }
      scenario.storage.buildModel = old
      scenario.models = answered({ ...old, providers: ['old', 'chosen'].map(slug => ({
        slug, name: slug.toUpperCase(), authenticated: slug !== 'old', models: ['script']
      })) })
      const created = []
      scenario.byMethod['session.create'] = params => {
        created.push(params.provider)
        return { session_id: 'runtime', stored_session_id: 'started', info: params, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
      scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
      const view = await mount(page)
      await settle()
      const press = selector => act(async () => view.node.querySelector(selector).click())
      assert.match(view.node.textContent, /Check setup/)
      await typeInto(view.node.querySelector('textarea[aria-label="Your game idea"]'), 'A tower on the moon')
      await press('.cs-b-new .cs-b-send')
      await settle()
      check('the first failed install read cannot route a game to an unavailable saved model', () => {
        assert.deepEqual(created, [])
      })
      await press('.cs-b-mp-chip')
      assert.deepEqual([...view.node.querySelectorAll('.cs-b-mp-prov')].map(row => row.getAttribute('aria-label')), ['CHOSEN'])
      await press('.cs-b-mp-row[title="script · CHOSEN"]')
      await press('.cs-b-new .cs-b-send')
      await settle()
      assert.deepEqual(created, ['chosen'])
      const selected = Object.keys(scenario.storage).find(name => name.startsWith('buildSelected:'))
      assert.equal(scenario.storage[selected], 'pending:started')
      offline = false
      await clock.fire()
      await settle()
      check('status recovery leaves the newly started conversation selected', () => {
        assert.match(view.node.textContent, /Paused/)
        assert.equal(scenario.storage[selected], 'pending:started')
        assert.ok(!view.node.querySelector('.cs-b-new'))
        assert.deepEqual(created, ['chosen'])
      })
      await act(async () => { scenario.gateway = 'closed' })
      const installing = scenario.firstRun
      scenario.firstRun = { ok: false, code: 'STATE_UNAVAILABLE', error: 'Setup unavailable' }
      await act(async () => { scenario.gateway = 'open' })
      await settle()
      check('an unavailable setup record cannot reopen Build from the disconnected gateway', () => {
        assert.ok(!view.node.querySelector('.cs-b-body'))
        assert.ok(!view.node.querySelector('nav[aria-label="Studio pages"]'))
      })
      scenario.firstRun = installing
      await clock.fire()
      await settle()
      check('a new setup confirmation restores the conversation', () => {
        assert.ok(view.node.querySelector('.cs-b-body'))
        assert.equal(scenario.storage[selected], 'pending:started')
      })
      await view.close()
    }
  },
  {
    name: 'page-first-run-old-gateway', liveQueries: ['status', 'doctor', 'gameBuildStatus', 'games'],
    body: async ({ scenario, complete, mount, page, check, settle, shows }) => {
      scenario.storage = { page: 'emulator', emulatorGame: 'aaa111aaa111' }
      scenario.byMethod['plugin.hermretro.first_run'] = () => { throw Object.assign(new Error('unknown method'), { code: -32601 }) }
      scenario.byMethod['plugin.hermretro.status'] = { ...complete, plugin: { id: 'hermretro', version: '0.0.12' }, restart_needed: true }
      scenario.byMethod['plugin.hermretro.game_build_status'] = { ok: true, game: { id: 'aaa111aaa111', title: 'Comet Drift' } }
      scenario.byMethod['plugin.hermretro.games'] = { ok: true, games: [] }
      await mount(page)
      await settle()
      const asked = () => scenario.calls.map(([, method]) => method)
      check('a studio gateway without first_run gets the screen that loads the current plugin', () => {
        shows('Load the current HermRetro plugin')
        assert.equal(asked().includes('plugin.hermretro.first_run'), true)
      })
      check('the page reads no game build and no shelf from it', () => {
        assert.equal(asked().includes('plugin.hermretro.game_build_status'), false)
        assert.equal(asked().includes('plugin.hermretro.games'), false)
      })
    }
  }
])
