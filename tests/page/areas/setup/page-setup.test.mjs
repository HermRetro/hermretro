import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'
import { localStudioRoute } from '../../update-route-fixture.mjs'

await runScenarios([
  {
    name: 'page-setup',
    body: async ({ act, createRoot, dom, scenario, page, root, render, shows, hides, heading, WELCOME, headings, click, nav, tab, currentTab, settle, button, key, check, answered, notLoaded, cli, status, doctor, manifest, installAnswer, complete }) => {
      scenario.status = answered(complete)
      scenario.doctor = answered(doctor([]))
      await render()
      check('a verified studio opens the normal pages without a Setup tab', () => {
        assert.ok(nav())
        assert.ok(![...nav().querySelectorAll('button')].some(button => button.textContent === 'Setup'))
      })

      const repair = () => dom.window.document.querySelector('.cs-repair')
      scenario.status = answered({ ...complete, engine: { ...complete.engine, verified: false } })
      await render()
      scenario.navigations.length = 0
      await click('Repair', repair())
      check('an engine that fails its check asks for a repair in the plugin settings', () => {
        assert.deepEqual(scenario.navigations, ['/settings?tab=plugins&agent=hermretro&profile=hermretro'])
      })
      scenario.status = answered({ ...complete, engine: { ...complete.engine, verified: false }, restart_needed: true })
      await render()
      check('a gateway waiting for its restart does not judge the updated engine', () => { assert.ok(!repair()) })

      scenario.status = answered({ ...complete, profile: { ...complete.profile, studio: { claude_login: { signed_in: false } } } })
      await render()
      check('a legacy sign-in hint never gates the studio', () => assert.ok(!repair()))

      // Something breaks later: the page shows the backend explanation.
      scenario.status = notLoaded
      await render()
      check('a backend that goes away replaces Setup with the explanation', () => {
        assert.equal(heading(), 'hermretro is not switched on in any profile')
      })

      // The app is on a profile without the plugin; another profile has it.
      scenario.ambient = null
      scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'chromatic-dev', targetProfile: 'chromatic-dev', connectionId: 'local' }]
      scenario.byProfile = { 'chromatic-dev': complete }
      scenario.calls.length = 0
      const found = await scenario.fns.status()
      check('status is read from the profile that has the plugin, without asking the active profile twice', () => {
        assert.equal(found.via_profile, 'chromatic-dev'); assert.equal(found.ok, true)
        assert.deepEqual(scenario.calls, [['request', 'plugin.hermretro.status'], ['profileRoutes'],
          ['requestProfile', 'chromatic-dev', 'plugin.hermretro.status'],
          ['requestProfile', 'chromatic-dev', 'plugin.hermretro.status']])
      })
      scenario.status = answered(found)
      await render()
      scenario.calls.length = 0
      await scenario.fns.status(); await scenario.fns.doctor()
      check('later reads go straight to that profile; the profile list is not rescanned', () => {
        assert.deepEqual(scenario.calls, [['request', 'plugin.hermretro.status'],
          ['requestProfile', 'chromatic-dev', 'plugin.hermretro.status'],
          ['requestProfile', 'chromatic-dev', 'plugin.hermretro.doctor']])
      })
      await tab('Games')
      check('the page says which profile it is showing', () => {
        const chip = dom.window.document.querySelector('.cs-top .cs-top-profile')
        assert.equal(chip?.textContent, 'chromatic-dev'); assert.match(chip.getAttribute('aria-label'), /Showing the "chromatic-dev" profile/)
      })
      scenario.ambient = complete
      const direct = await scenario.fns.status()
      check('once the active profile has the plugin it is used directly again', () => {
        assert.equal(direct.via_profile, undefined)
      })

      // The focused chat is never sent as a session for the gateway to authorize.
      check('status never names the focused chat as session_id', () => {
        assert.deepEqual(scenario.lastParams, { sync: false })
      })
      scenario.status = { isError: true, isFetching: false, error: Object.assign(new Error('not_found'), { code: 4001 }) }
      await render()
      check('a failed status call is reported as a failure, not as "switched off", with its own Refresh', () => {
        assert.equal(heading(), "Could not read hermretro's status"); shows(/not_found/)
        hides('not switched on')
        assert.ok([...dom.window.document.querySelectorAll('.cs-stage button')].some(node => node.textContent === 'Refresh'))
      })
      scenario.status = answered({ ok: false, error: 'the studio profile could not be read' })
      await render()
      check('a status that answers with an error says so, with its own Refresh', () => {
        assert.equal(heading(), 'hermretro reported a problem'); shows(/the studio profile could not be read/)
        assert.ok([...dom.window.document.querySelectorAll('.cs-stage button')].some(node => node.textContent === 'Refresh'))
      })

      scenario.status = answered(complete)
      await render()
      check('once status answers again the page is back and the problem is gone', () => {
        assert.equal(currentTab(), 'Games'); hides('hermretro reported a problem')
      })

      // The Build page runs only in the hermretro profile: no fallback to the profile the app is on.
      scenario.status = answered(status({ profile: { name: 'default', is_studio: false,
        studio: { name: 'hermretro', exists: true, installed: false, ours: true } } }))
      scenario.calls.length = 0
      await render(); await tab('Build')
      check('without a working hermretro profile, Build shows a repair panel and starts no session anywhere', () => {
        shows(/The hermretro profile needs repair/); assert.ok(button('Repair'))
        assert.ok(!dom.window.document.querySelector('.cs-b'), 'no Build conversation')
        assert.ok(!scenario.calls.some(call => call[1] === 'session.create' || call[2] === 'session.create'))
      })
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => ({ ok: true, profile: 'hermretro' })
      scenario.calls.length = 0
      await act(async () => { dom.window.document.querySelector('.cs-studio-needed button').click() }); await settle()
      check('Repair finishes the existing profile again (no second profile is created)', () => {
        const requests = scenario.calls.filter(call => call[0] === 'request').map(call => call[1])
        assert.ok(requests.includes('plugin.hermretro.studio_profile'))
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.studio_profile'], { create: false })
      })
      scenario.status = answered(status({ profile: { name: 'default', is_studio: false,
        studio: { name: 'hermretro', exists: true, installed: true, ours: true } } }))
      await render()
      check('a finished profile that never answers still offers Repair while it waits', () => {
        shows(/Waiting for Hermes to start it/)
        assert.ok(dom.window.document.querySelector('.cs-studio-needed button'))
      })
      delete scenario.byMethod['plugin.hermretro.studio_profile']
      scenario.status = answered(complete)
      await render(); await tab('Games')
      await act(async () => { root.unmount() })
    }
  },
  {
    name: 'page-setup-install-status',
    body: async ({ act, dom, root, scenario, render, click, button, check, shows, hides, answered, status, doctor, installAnswer }) => {
      localStudioRoute(scenario)
      const idle = installAnswer({ state: 'idle' }).data
      const running = installAnswer({ state: 'running', run_id: 'run-a', fraction: 0.42, current: 'cli' }).data
      const statusError = 'Broker did not answer install_status before its deadline'
      const startError = 'Install start was unconfirmed. Broker did not answer install_start before its deadline'
      const unavailable = { ...idle, ok: false, install: undefined, code: 'UNAVAILABLE', error: statusError }
      const cacheKey = JSON.stringify(['hermretro', 'install'])
      const starts = []
      const cancels = []
      let reply = unavailable
      let deadline = 100
      let startReply = () => ({ ok: false, code: 'UNAVAILABLE', error: startError })
      scenario.byMethod['plugin.hermretro.install'] = params => {
        switch (params.action) {
          case 'prepare_start':
            deadline += 60

            return { ok: true, admission: { boot_id: 'test-boot', deadline } }
          case 'start_admitted':
            assert.deepEqual(scenario.storage.installStartPending?.admission, params.admission, 'persist before submitting')
            starts.push(params)

            return startReply(params)
          case 'cancel':
            cancels.push(params.run_id)

            return { ok: true }
          default:
            return typeof reply === 'function' ? reply(params) : reply
        }
      }
      const publish = data => {
        // The SDK stub's useQuery reads its result separately from the cache behind useQueryClient.
        scenario.queryData.set(cacheKey, data)
        scenario.install = { ...answered(data), refetch }

        return scenario.install
      }
      const refetch = async () => publish(await scenario.fns.install())
      const poll = async answer => {
        reply = answer
        await refetch()
        await render()
      }

      scenario.storage = { setup: { onboarded: true }, page: 'setup' }
      scenario.status = answered(status({ plugin: { installed_in: { profile: 'default' } } }))
      scenario.doctor = answered(doctor(['cli']))
      scenario['plugin-update'] = answered({
        target: { route: null, profile: 'default' },
        row: { name: 'hermretro', update_available: true, update_target: 'abc' }
      })
      await render()
      const scrim = () => dom.window.document.querySelector('.cs-upd-scrim')
      const update = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const toggleChip = () => act(async () => {
        const target = scrim() ? scrim().querySelector('[aria-label="Close"]') : dom.window.document.querySelector('.cs-upd-chip')
        target.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }))
      })
      const mutations = []
      scenario.byMethod['session.active_list'] = () => ({ sessions: [] })
      scenario.byMethod['plugins.manage'] = params => { if (params.action === 'list') return { plugins: [scenario['plugin-update'].data.row] }; mutations.push(params.action); return { ok: true } }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { mutations.push('studio_profile'); return { ok: true } }

      const retained = { ...idle, install: { state: 'failed', elsewhere: false, worker_left: true } }
      await poll(retained)
      if (!scrim()) await toggleChip()
      check('a failed install with a live worker blocks Start, and Update waits for it', () => {
        assert.match(scrim().textContent, /The game tools are being installed\. You can update when that finishes/)
      })
      await toggleChip()

      await poll({ ...idle, install: { state: 'idle', elsewhere: true } })
      await toggleChip()
      check('an install elsewhere makes Update wait in the UI', () => {
        assert.match(scrim().textContent, /The game tools are being installed\. You can update when that finishes/)
      })
      await toggleChip()
      await poll(idle)
      reply = retained
      await toggleChip()
      await click('Update', scrim())
      check('Update checks for a retained installer after the cached status was idle', () => {
        shows('The game tools are being installed.')
        assert.deepEqual(mutations, [])
      })
      reply = () => { throw new Error('Fresh status was rejected') }
      await click('Try again', scrim())
      check('Update checks live status even if a cached idle enables the button', () => {
        shows('Fresh status was rejected')
        assert.deepEqual(mutations, [])
      })

      const reads = []
      reply = params => {
        reads.push(params)

        return idle
      }
      await click('Try again', scrim())
      check('Update proceeds once a fresh status confirms idle', () => {
        assert.deepEqual([...new Set(reads.map(read => JSON.stringify(read)))], ['{"action":"status"}'])
        assert.deepEqual(mutations, ['update', 'studio_profile', 'toggle', 'toggle'])
      })

      scenario.storage.installStartPending = { admission: { boot_id: 'test-boot', deadline: 50 } }
      await poll({ ...idle, expired_admission: { boot_id: 'test-boot', deadline: 51 } })
      check('a saved Start stays while status reports another admission expired', () => {
        assert.deepEqual(scenario.storage.installStartPending, { admission: { boot_id: 'test-boot', deadline: 50 } })
      })
      await poll({ ...idle, expired_admission: { boot_id: 'test-boot', deadline: 50 } })
      check('a saved Start is forgotten once status reports its admission expired', () => {
        assert.equal(scenario.storage.installStartPending, null)
      })
    }
  },
  {
    name: 'page-setup-handoff',
    body: async ({ act, createRoot, dom, host, mount, scenario, page, root, render, shows, heading, click, tab, currentTab, settle, button, typeInto, check, answered, status, doctor, installAnswer, complete, cli }) => {
      const doc = dom.window.document
      const sent = () => scenario.calls.filter(call => call[1] === 'session.create' || call[1] === 'prompt.submit' || call[0] === 'newChat' || call[0] === 'insert')

      scenario.status = answered(status({ flags: ['guided'] })); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'done', fraction: 1 })
      scenario.ambient = complete; scenario.routes = []; scenario.byProfile = {}
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.models = answered({ provider: 'openai-codex', model: 'gpt-x', providers: [{ slug: 'openai-codex', name: 'ChatGPT', authenticated: true, models: ['gpt-x'] }] })
      scenario.storage = { page: 'build', buildSelected: 'new', buildNewGame: { idea: 'a frog who delivers mail', plan: true } }
      await render()
      const box = () => doc.querySelector('.cs-b-new textarea')
      check('New Game opens the saved draft without sending anything', () => { assert.equal(sent().length, 0) })
      await typeInto(box(), 'a frog who delivers mail across a flooded town, with boats')
      await tab('Games'); await tab('Build')
      check('leaving Build and coming back keeps the draft', () => {
        assert.equal(box().value, 'a frog who delivers mail across a flooded town, with boats')
      })

      scenario.models = answered({ providers: [{ slug: 'relay', authenticated: true, models: [] }] })
      await render()
      check('an authenticated provider with no models keeps the draft and offers settings', () => {
        const notice = doc.querySelector('.cs-b-provider')
        assert.match(notice.textContent, /Connected · No models available/)
        assert.doesNotMatch(notice.textContent, /signed in/)
        assert.ok(button('Open provider settings'))
        assert.equal(box().value, 'a frog who delivers mail across a flooded town, with boats')
        assert.equal(doc.querySelector('.cs-b-new .cs-b-send').title, 'Choose an available model')
      })

      // The hermretro profile lists providers, none signed in: say so, with the way there (no model is called to find out).
      scenario.models = answered({ providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] })
      await render()
      check('no signed-in provider: a notice names the hermretro profile and keeps the idea', () => {
        const notice = doc.querySelector('.cs-b-provider')
        assert.ok(notice, 'the provider notice')
        assert.match(notice.textContent, /No model provider is signed in for the hermretro profile yet\./)
        assert.match(notice.textContent, /Your idea stays here until you send it/)
        assert.match(notice.textContent, /check that \u201cApplies to\u201d is hermretro/, 'Settings keep the last Applies to choice, on any profile')
        assert.equal(box().value, 'a frog who delivers mail across a flooded town, with boats')
      })
      scenario.models = { data: { providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] }, isFetching: true }
      await render()
      check('while the providers are asked again (back from Settings), the earlier answer is not shown', () => {
        assert.ok(!doc.querySelector('.cs-b-provider'))
      })
      scenario.models = { data: { providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] }, isFetching: true, isFetchedAfterMount: true }
      await render()
      check('asked once more after that answer, the notice stays', () => {
        assert.ok(doc.querySelector('.cs-b-provider'))
      })
      scenario.models = answered({ providers: [{ slug: 'anthropic', name: 'Anthropic', authenticated: false, models: ['claude'] }] })
      await render()
      scenario.navigations.length = 0
      await click('Open provider settings', doc.querySelector('.cs-b-provider'))
      check('Open provider settings goes to Settings › Providers', () => {
        assert.deepEqual(scenario.navigations, ['/settings?panel=settings&full=1&tab=agent%3Aproviders&agentProfile=hermretro&pview=accounts'])
      })

      // Sending is the user's own press, through New Game's normal start.
      scenario.models = answered({ provider: 'openai-codex', model: 'gpt-x', providers: [{ slug: 'openai-codex', name: 'ChatGPT', authenticated: true, models: ['gpt-x'] }] })
      const builds = []
      const submits = []
      scenario.byMethod['session.create'] = () => ({ session_id: 'rt-first', stored_session_id: 'st-first', info: { model: 'gpt-x', provider: 'openai-codex' }, messages: [] })
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
      scenario.byMethod['plugin.hermretro.build'] = params => { builds.push(params); return { ok: true } }
      await render()
      await click('Guided', doc.querySelector('.cs-b-new'))
      await act(async () => { doc.querySelector('.cs-b-new .cs-b-send').click() })
      await settle()
      check('send starts a planning New Game with the words as written, then the kept draft is cleared', () => {
        assert.deepEqual(builds.at(-1), { action: 'start', stored: 'st-first', name: null, plan: true })
        assert.equal(submits.at(-1).text, 'a frog who delivers mail across a flooded town, with boats')
        assert.equal(scenario.storage.buildNewGame, null)
      })

      // A failed start keeps the draft.
      scenario.storage.buildSelected = 'new'
      scenario.byMethod['session.create'] = () => { throw new Error('gateway is restarting') }
      const second = doc.createElement('div'); doc.body.appendChild(second)
      const secondRoot = createRoot(second)
      await act(async () => { root.render(null); secondRoot.render(page.render()) })
      await typeInto(second.querySelector('.cs-b-new textarea'), 'a moth who collects lamps')
      await act(async () => { second.querySelector('.cs-b-new .cs-b-send').click() })
      await settle()
      check('a start that fails keeps the idea in the box and in storage', () => {
        assert.match(scenario.notices.at(-1).message, /Could not start the conversation: gateway is restarting/)
        assert.equal(second.querySelector('.cs-b-new textarea').value, 'a moth who collects lamps')
        assert.deepEqual(scenario.storage.buildNewGame, { idea: 'a moth who collects lamps', plan: false })
      })
      // Hermes opened the conversation but refused its first message: the game did not start, so the idea stays too.
      scenario.byMethod['session.create'] = () => ({ session_id: 'rt-refused', stored_session_id: 'st-refused', info: { model: 'gpt-x', provider: 'openai-codex' }, messages: [] })
      scenario.byMethod['prompt.submit'] = () => { throw new Error('the gateway refused the turn') }
      await act(async () => { second.querySelector('.cs-b-new .cs-b-send').click() })
      await settle()
      check('a first message Hermes refused keeps the idea in the box and in storage, and the start is undone', () => {
        assert.match(scenario.notices.at(-1).message, /Could not start the conversation: Hermes did not take the first message/)
        assert.equal(second.querySelector('.cs-b-new textarea').value, 'a moth who collects lamps')
        assert.deepEqual(scenario.storage.buildNewGame, { idea: 'a moth who collects lamps', plan: false })
        assert.deepEqual(builds.at(-1), { action: 'cancel', stored: 'st-refused' })
      })
      await act(async () => { secondRoot.unmount() }); second.remove()
      delete scenario.byMethod['session.create']; delete scenario.byMethod['prompt.submit']; delete scenario.byMethod['plugin.hermretro.build']

      await act(async () => { root.unmount() })
    }
  },
  {
    name: 'page-setup-recovery',
    body: async ({ scenario, act, root, render, settle, button, click, check, shows, nav, holdTimers }) => {
      const clock = holdTimers()
      let run = 'external', state = 'running', cancelled = false
      const actions = []
      const mount = async () => {
        await act(async () => root.render(null))
        await render(); await settle()
      }
      scenario.byMethod['plugin.hermretro.first_run'] = params => {
        const action = params.action ?? 'status'
        actions.push(action)
        if (action === 'retry_install') { assert.equal(params.operation, 'mine'); run = 'next'; state = 'running' }
        return { ok: true, state: 'installing', studio_route: true, installation: 'local', profile_state: 'owned', admitted: true,
          session: 'studio', operation: run === 'next' ? 'next' : 'mine', snapshot: 'studio', provider_decision: 'skipped' }
      }
      scenario.byMethod['plugin.hermretro.install'] = params => {
        if (params.action === 'cancel') {
          assert.equal(params.run_id, 'mine')
          cancelled = true
          state = 'cancelled'
        }
        return { ok: true, install: { state, run_id: run, fraction: .42, current: 'cli' } }
      }
      await mount()
      await click('42%')
      check('a different installer is observable and cannot be paused', () => {
        assert.ok(nav()); shows('42%'); assert.ok(!button('Pause'))
        assert.deepEqual(actions, ['status'])
      })
      run = 'mine'
      await mount(); await click('42%'); await click('Pause'); await settle()
      check('pausing names the recorded run and enables resume', () => { assert.ok(cancelled); assert.ok(button('Resume install')) })
      await click('Resume install'); await settle(); await click('42%')
      check('resume attaches to the replacement run without new consent or profile creation', () => {
        assert.ok(actions.includes('retry_install'))
        assert.ok(!actions.some(a => ['profile','begin'].includes(a)))
        assert.ok(button('Pause'))
      })
      state = 'cancelled'
      await clock.fire()
      assert.ok(button('Resume install'))
      state = 'running' // A second window resumed the install.
      await clock.fire()
      check('a paused window observes the resumed install without issuing another retry', () => {
        assert.ok(button('Pause'))
        assert.equal(actions.filter(action => action === 'retry_install').length, 1)
      })
      scenario.byMethod['plugin.hermretro.install'] = () => { throw new Error('Gateway disconnected') }
      await clock.fire()
      check('losing contact hides controls from the previous successful read', () => {
        shows('Gateway disconnected')
        assert.ok(button('Check again'))
        assert.ok(!button('Pause'))
      })
      await mount()
      await click('Check setup')
      check('an unavailable progress read stays recoverable', () => { shows('Gateway disconnected'); assert.ok(button('Check again')); assert.ok(nav()) })
    }
  }
])
