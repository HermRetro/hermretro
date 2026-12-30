import assert from 'node:assert/strict'

import { frogPost } from '../../../frog-post-fixture.mjs'
import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-first-run-adopt',
    body: async ({ scenario, answered, complete, doctor, render, check, shows, hides, settle, holdTimers, act, button, nav }) => {
      let state = 'conflict', adoptable = null, snapshot = 'shown', ambient = true, restarted = false
      const requests = [], routed = []
      const studio = { profile: 'default', targetProfile: 'hermretro', connectionId: 'local' }
      const view = extra => ({ ok: true, profile_state: 'owned', installation: 'installation', session: 'session', operation: 'run',
        completed: true, admitted: false, provider_decision: 'skipped', manifest: { bytes: 1, disk_bytes: 1 }, ...extra })
      scenario.status = answered({ ...complete, profile: { name: 'default', is_studio: false, studio: { installed: true } } })
      scenario.doctor = answered(doctor([]))
      scenario.routes = [studio]
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (!ambient) throw Object.assign(new Error('unknown method'), { code: -32601 })
        requests.push(params)
        if (params.action === 'adopt') state = 'connect'
        return view({ state, studio_route: false, snapshot, adoptable: state === 'conflict' ? adoptable : null })
      }
      scenario.requestProfileHook = (route, method) => {
        routed.push([route, method])
        return view({ state: restarted ? 'ready' : 'connect', studio_route: restarted, snapshot: 'adopted', adoptable: null })
      }
      const poll = holdTimers(1000)
      await render()
      await settle()
      check('a conflict without proof offers only Check again', () => {
        shows('A different profile already uses the name hermretro.'); shows('Check again'); hides('Use this profile')
      })
      adoptable = 'proof'
      await poll.fire()
      check('a conflict with proof offers Use this profile', () => { shows('Use this profile'); shows('Check again') })
      const node = button('Use this profile')
      const shownPress = node[Object.keys(node).find(key => key.startsWith('__reactProps'))].onClick
      adoptable = 'newer'
      snapshot = 'newer'
      await poll.fire()
      await act(async () => shownPress())
      await settle()
      check('the press sends the session, snapshot and proof it was shown with, not a newer poll', () => {
        const adopt = requests.filter(params => params.action === 'adopt')
        assert.deepEqual(adopt, [{ action: 'adopt', session: 'session', snapshot: 'shown', adoptable: 'proof' }])
      })
      check('a studio still serving the old folder asks for a restart', () => {
        shows('Restart Hermes to finish.'); shows('Check again'); hides('Use this profile'); hides('Connecting to the studio')
      })
      await poll.fire()
      check('the restart message stays while the studio is stale', () => {
        shows('Restart Hermes to finish.'); hides('Connecting to the studio')
      })
      ambient = false
      await poll.fire()
      check('it stays when only that studio answers first run', () => {
        shows('Restart Hermes to finish.'); hides('Connecting to the studio')
      })
      restarted = true
      await poll.fire()
      check('the restarted studio answering on its route clears it and opens the studio', () => {
        hides('Restart Hermes to finish.'); assert.ok(nav())
      })
      check('only the studio route is asked, and only for first run: nothing switches the plugin', () => {
        assert.ok(routed.length)
        assert.ok(routed.every(([route, method]) => route === studio && method === 'plugin.hermretro.first_run'))
      })
    }
  },
  {
    name: 'page-first-run-settings',
    body: async ({ scenario, mount, settingsPages, settle, status, doctor, check, click }) => {
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
      scenario.routes = [route]
      const first = { ...scenario.firstRun, installation: 'local' }
      scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...first, state: 'connect', studio_route: false })
      const download = { version: '1.2.1', bytes: 3500000, terms: 'https://modretro.com/eula' }
      let report = status()
      const requested = []
      scenario.requestProfileHook = (target, method, params) => {
        if (method.endsWith('.device_software')) {
          requested.push([target, params])
          return params.action === 'prepare' ? { ok: true, hardware_enabled: false, download } : { ok: true, installed: true }
        }
        assert.equal(target, route)
        if (method.endsWith('.first_run')) return first
        if (method.endsWith('.status')) return report
        if (method.endsWith('.doctor')) return doctor([])
        throw new Error(method)
      }
      const settings = await mount(settingsPages[0])
      await settle()
      await click('Install device software')
      await click('Accept & install')
      await settle()
      check('Settings can install software alone on its verified route before the Studio mounts', () => {
        assert.deepEqual(requested, [[route, { action: 'prepare' }], [route, { action: 'install', reviewed: download, acceptVendorTerms: true }]])
        assert.equal(scenario.calls.some(entry => entry[0] === 'newChat' || entry.includes('plugin.hermretro.plugin_setting')), false)
        assert.equal(scenario.inserted.length, 0)
      })
      report = status({ deps: { device_cli: { state: 'unsupported', detail: 'No package for this host' } } })
      await click('Check again')
      await settle()
      check('Settings shows the unsupported host reason in the warning colour', () => {
        assert.equal(settings.node.querySelector('.cs-small.cs-warn')?.textContent, 'No package for this host')
        assert.ok(!settings.node.textContent.includes('Install device software'))
      })
      await settings.close()
    }
  },
  {
    name: 'page-first-run-image-skip',
    body: async ({ scenario, render, check, hides, settle, dom }) => {
      // Older first-run records still require an image decision before verification.
      let image = 'pending'
      const sent = []
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action) sent.push(params.action)
        if (params.action === 'skip_image') { image = 'skipped'; return { ok: true } }
        if (params.action === 'verify') return new Promise(() => {})
        return { ok: true, state: 'installing', studio_route: true, profile_state: 'owned', installation: 'installation', completed: false, admitted: true,
          provider_decision: 'skipped', image_decision: image, session: 'session', snapshot: 'snapshot', operation: 'run' }
      }
      scenario.byMethod['plugin.hermretro.install'] = () => ({ ok: true, install: { state: 'done', run_id: 'run', fraction: 1 } })
      await render()
      await settle()
      check('setup defers images without discovery or configuration and allows drafting during verification', () => {
        hides('Image generation')
        assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
        assert.deepEqual(sent, ['skip_image', 'verify'])
      })
    }
  },
  {
    name: 'page-first-run-provider-disconnect',
    body: async ({ act, button, check, click, dom, holdTimers, render, scenario, settle }) => {
      const clock = holdTimers()
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
      const first = {
        ok: true, state: 'installing', profile_state: 'owned', studio_route: false, installation: 'here',
        session: 'new', snapshot: 's', operation: 'op', admitted: true, build_ready: false,
        provider_decision: 'pending', image_decision: 'skipped'
      }
      const progress = { ok: true, install: { state: 'running', run_id: 'op' } }
      const status = { ok: true, restart_needed: false }
      const saved = { provider: 'relay', model: 'one', effort: 'high' }
      const models = model => ({ providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: [model] }] })
      const reads = []
      let answer = models('one')
      scenario.storage.buildModel = { ...saved }
      scenario.routes = [route]
      scenario.byMethod['plugin.hermretro.first_run'] = first
      scenario.byMethod['plugin.hermretro.status'] = status
      const installer = Promise.withResolvers()
      let waiting = false
      scenario.byMethod['plugin.hermretro.install'] = () => {
        waiting = true
        return installer.promise
      }
      scenario.requestProfileHook = (_route, method, params) => {
        if (method === 'plugin.hermretro.first_run') return { ...first, studio_route: true }
        if (method === 'plugin.hermretro.install') return progress
        if (method === 'plugin.hermretro.status') return status
        assert.equal(method, 'model.options')
        reads.push(params)
        return answer
      }
      const model = () => dom.window.document.querySelector('.cs-b-mp-chip')
      const unavailable = () => {
        assert.ok(!model())
        assert.ok(!button('Use for new games'))
        assert.deepEqual(scenario.storage.buildModel, saved)
      }
      await render()
      await settle()
      assert.equal(model().title, 'one · Relay')
      assert.equal(scenario.calls.filter(([method]) => method === 'profileRoutes').length, 1)
      assert.ok(!button('Use for new games').matches(':disabled'))

      const late = Promise.withResolvers()
      answer = late.promise
      await click('Refresh models')
      await settle()
      assert.deepEqual(reads, [{}, { refresh: true }])
      scenario.routes = []
      await clock.fire()
      check('losing the studio removes stale choices before the installer answers', () => {
        assert.ok(waiting)
        unavailable()
      })
      await act(async () => installer.resolve(progress))
      await settle()
      check('falling back to the installer allows refresh and skip', () => {
        unavailable()
        assert.ok(!button('Refresh models').matches(':disabled'))
        assert.ok(!button('Skip for now').matches(':disabled'))
      })
      await act(async () => late.resolve(models('one')))
      await settle()
      check('a late studio reply cannot restore the old choice', unavailable)

      const fresh = Promise.withResolvers()
      answer = fresh.promise
      scenario.routes = [route]
      await clock.fire()
      check('reconnecting waits for the new studio catalog', () => {
        assert.deepEqual(reads, [{}, { refresh: true }, {}])
        unavailable()
      })
      await act(async () => fresh.resolve(models('two')))
      await settle()
      await click('Choose model')
      check('only the newly confirmed model is offered and the missing default is not replaced', () => {
        const rows = [...dom.window.document.querySelectorAll('.cs-b-mp-row')]
        assert.deepEqual(rows.map(row => row.title), ['two · Relay'])
        assert.ok(rows.every(row => row.getAttribute('aria-selected') === 'false'))
        assert.ok(button('Use for new games').matches(':disabled'))
        assert.deepEqual(scenario.storage.buildModel, saved)
      })
    }
  },
  {
    name: 'page-first-run-provider-recovery',
    body: async ({ act, button, check, click, dom, holdTimers, render, scenario, settle, shows }) => {
      const clock = holdTimers()
      const pending = Promise.withResolvers()
      const attempts = []
      const first = {
        ok: true, state: 'installing', profile_state: 'owned', studio_route: false, installation: 'here',
        session: 'new', snapshot: 's', operation: 'op', admitted: true, build_ready: false,
        provider_decision: 'pending', image_decision: 'skipped'
      }
      const status = { ok: true, restart_needed: false }
      const progress = { ok: true, install: { state: 'running', run_id: 'op' } }
      scenario.routes = []
      scenario.byMethod['plugin.hermretro.status'] = status
      scenario.byMethod['plugin.hermretro.install'] = progress
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        if (params.action === 'finish_models') {
          attempts.push('installer')
          return pending.promise
        }
        return first
      }
      await render()
      await settle()
      await click('Skip for now')
      assert.deepEqual(attempts, ['installer'])

      let catalog = { providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['one'] }] }
      const reads = []
      const studio = { ...first, studio_route: true }
      scenario.routes = [{ profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }]
      scenario.requestProfileHook = (_route, method, params) => {
        if (method === 'plugin.hermretro.status') return status
        if (method === 'plugin.hermretro.install') return progress
        if (method === 'model.options') {
          reads.push(params)
          return catalog
        }
        assert.equal(method, 'plugin.hermretro.first_run')
        if (params.action === 'finish_models') {
          attempts.push('studio')
          if (attempts.length === 2) return { ok: false, error: 'Skip refused' }
          studio.provider_decision = 'skipped'
        }
        return studio
      }
      await clock.fire()
      check('studio discovery during a skip keeps setup locked until the reply', () => {
        assert.equal(dom.window.document.querySelector('.cs-b-mp-chip').title, 'one · Relay')
        assert.ok(button('Skip for now').matches(':disabled'))
      })
      await act(async () => pending.resolve({ ok: false, error: 'Could not save the decision' }))
      await settle()
      check('the failed skip shows its error and restores the controls', () => {
        shows('Could not save the decision')
        assert.ok(!button('Skip for now').matches(':disabled'))
      })

      const refresh = Promise.withResolvers()
      const followUp = Promise.withResolvers()
      catalog = refresh.promise
      await click('Refresh models')
      await settle()
      Object.defineProperty(dom.window.document, 'visibilityState', { value: 'visible' })
      await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
      catalog = followUp.promise
      await act(async () => refresh.resolve({ providers: [] }))
      await settle()
      assert.deepEqual(reads, [{}, { refresh: true }, {}])
      await act(async () => button('Skip for now').click())
      await settle()
      check('a failed skip cannot make the old model selectable during the sign-out lookup', () => {
        shows('Skip refused')
        assert.ok(button('Use for new games').matches(':disabled'))
      })
      await act(async () => followUp.resolve({ providers: [] }))
      await settle()
      check('the sign-out lookup finishes and keeps the skip error visible', () => {
        shows('Skip refused')
        shows('No studio models available')
        assert.ok(!button('Use for new games'))
      })
      await act(async () => button('Skip for now').click())
      await settle()
      check('retry finishes on the studio route without setting a model', () => {
        assert.deepEqual(attempts, ['installer', 'studio', 'studio'])
        assert.ok(!button('Skip for now'))
        assert.equal(scenario.storage.buildModel, undefined)
      })
    }
  },
  {
    name: 'page-first-run-restart-models',
    body: async ({ scenario, render, settle, check, shows, hides, holdTimers }) => {
      holdTimers()
      scenario.firstRun = { ok: true, state: 'installing', session: 'new', snapshot: 's', operation: 'op',
        profile_state: 'owned', studio_route: true, admitted: true, provider_decision: 'pending' }
      scenario.byMethod['plugin.hermretro.install'] = { ok: true, install: { state: 'running', run_id: 'op' } }
      scenario.byMethod['plugin.hermretro.status'] = params => {
        assert.deepEqual(params, { sync: false, restart_only: true })
        return { ok: true, restart_needed: true }
      }
      await render()
      await settle()
      check('the previous gateway needs a restart before model setup', () => {
        shows('Restart Hermes to load the updated plugin.')
        hides('Skip for now')
        hides('Refresh models')
        assert.ok(!scenario.calls.some(call => call[1] === 'model.options'))
      })
    }
  },
  {
    name: 'page-first-edit-models', liveQueries: ['models'],
    body: async ({ act, answered, buildScenario, check, key, mount, page, scenario, settle, typeInto }) => {
      const game = frogPost()
      buildScenario({ selected: game.id })
      scenario.games = answered({ games: [game] })
      const selected = { provider: 'relay', model: 'workshop' }
      const offered = { ...selected, providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['workshop'] }] }
      let answer = offered
      let reads = 0
      scenario.byMethod['model.options'] = () => { reads++; return answer }
      const before = await mount(page)
      await settle()
      assert.equal(reads, 1)
      const old = Promise.withResolvers()
      answer = old.promise
      await act(async () => before.node.querySelector('.cs-b-mp-chip').click())
      assert.equal(reads, 2)
      await before.close()
      const wait = Promise.withResolvers()
      answer = wait.promise
      const view = await mount(page)
      await settle()
      old.resolve(offered)
      await settle()
      const box = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
      const send = () => view.node.querySelector('.cs-b-send')
      await typeInto(box(), 'Plant a tree')
      await key('keydown', 'Enter', box())
      check('a first edit waits for this visit’s catalog even without a window focus event', () => {
        assert.equal(reads, 3)
        assert.ok(send().disabled)
        assert.equal(box().value, 'Plant a tree')
      })
      wait.resolve({ providers: [] })
      await settle()
      await key('keydown', 'Enter', box())
      check('the previous visit cannot authorize a first edit after sign-out', () => {
        assert.ok(send().disabled)
        assert.ok(!scenario.calls.some(call => call.includes('session.create')))
        assert.equal(scenario.notices.length, 0)
      })
      const open = async () => {
        await act(async () => view.node.querySelector('.cs-b-mp-chip').click())
        await settle()
      }
      const models = scenario.queryClient.getQueryCache().findAll().find(query => query.queryKey[1] === 'models' && query.isActive())
      await act(async () => models.setState({ status: 'error', error: new Error('Catalog unavailable') }))
      await settle()
      answer = offered
      await open()
      check('opening the picker retries a failed catalog and enables the saved draft', () => {
        assert.equal(reads, 4)
        assert.equal(box().value, 'Plant a tree')
        assert.ok(!send().disabled)
      })
      await view.close()
    }
  }
])
