import assert from 'node:assert/strict'

import { pageArt } from '../art-fixture.mjs'
import { frogPost, resumeConversation } from '../frog-post-fixture.mjs'
import { runScenarios } from '../harness.mjs'

await runScenarios([
  {
    name: 'page-studio-direct-reload',
    body: async ({ buildScenario, check, ctx, dom, mount, page, plugin }) => {
      const { location, history } = dom.window
      buildScenario({ selected: 'new' })
      location.hash = '#/hermretro/'
      const entries = history.length
      plugin.register(ctx)
      check('registration changes the pathname so Desktop reevaluates a direct studio link', () => {
        assert.equal(location.hash, '#/hermretro')
      })
      const view = await mount(page)
      check('mount restores the reload-safe path without adding history', () => {
        assert.equal(location.hash, '#/hermretro/')
        assert.equal(history.length, entries)
      })
      await view.close()
      location.hash = '#/hermretro'
      plugin.register(ctx)
      check('legacy links switch to the new address', () => {
        assert.equal(location.hash, '#/hermretro/')
      })
      location.hash = '#/hermretro-chat?profile=hermretro'
      plugin.register(ctx)
      check('registration leaves the current chat alone', () => {
        assert.equal(location.hash, '#/hermretro-chat?profile=hermretro')
      })
    }
  },
  {
    name: 'page-reopen-live', liveQueries: ['games', 'status', 'models', 'doctor'],
    body: async ({ act, buildScenario, check, complete, dom, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
      holdTimers()
      const game = frogPost({ session: { storedId: 'chat', exists: true, thisProfile: true } })
      buildScenario({ selected: game.id })
      scenario.connectionId = 'home'
      const studio = { connectionId: 'home', profile: 'default', targetProfile: 'hermretro' }
      scenario.routes = [studio]
      const ready = { ok: true, completed: true, state: 'ready', studio_route: true, profile_state: 'owned',
        installation: 'here', session: 'session', snapshot: 'files', operation: 'install' }
      const connect = { ...ready, state: 'connect', studio_route: false }
      let attach = Promise.withResolvers()
      const sessions = []
      let ambient = connect, routed = ready
      const calls = []
      scenario.byMethod['plugin.hermretro.first_run'] = () => ambient
      scenario.requestProfileHook = (route, method, params) => {
        assert.deepEqual(route, studio)
        calls.push(method)
        if (method === 'plugin.hermretro.first_run') return routed
        if (method === 'plugin.hermretro.status') return complete
        if (method === 'plugin.hermretro.games') return { ok: true, games: [game] }
        if (method === 'session.resume') return attach.promise
        if (method === 'plugin.hermretro.assets') return { ok: true, assets: [{ name: 'Frog', kind: 'sprite', path: 'frog.png' }] }
        if (method === 'model.options') {
          sessions.push(params.session_id)
          return { providers: [] }
        }
        return { ok: true }
      }
      const field = view => view.node.querySelector('textarea[aria-label="Message Hermes"]')
      const count = name => calls.filter(method => method === name).length
      const roster = () => scenario.calls.filter(([method]) => method === 'profileRoutes').length
      const view = await mount(page)
      await settle()
      check('only the verified library opens a draft and no profile catalog races resume', () => {
        assert.equal(count('session.resume'), 1)
        assert.equal(count('model.options'), 0)
        assert.ok(field(view) && !field(view).disabled)
      })
      await typeInto(field(view), 'A lantern in the cave')
      await act(async () => field(view).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
      check('typing and pressing Enter before attachment never sends', () => {
        assert.ok(view.node.querySelector('.cs-b-send').disabled)
        assert.equal(count('prompt.submit'), 0)
      })
      const resume = resumeConversation(() => [{ role: 'user', content: 'Start', timestamp: 1000 }])
      attach.resolve(resume({ session_id: 'chat' }))
      await settle()
      check('the attached conversation keeps edits and loads its own catalog', () => {
        assert.equal(field(view).value, 'A lantern in the cave')
        assert.ok(!view.node.querySelector('.cs-b-send').disabled)
        assert.deepEqual(sessions, ['rt-of-chat'])
        assert.equal(count('prompt.submit'), 0)
      })
      await typeInto(field(view), 'Use @Fro')
      await settle()
      assert.ok(view.node.querySelector('.cs-b-mention-row'))
      attach = Promise.withResolvers()
      await act(async () => emit({ type: 'session.replay_gap', session_id: 'rt-of-chat' }))
      await settle()
      await typeInto(field(view), 'A lantern in the cave')
      attach.resolve(resume({ session_id: 'chat' }))
      await settle()
      check('a replay gap retires the old mention and never asks for unrelated profile models', () => {
        assert.ok(!view.node.querySelector('.cs-b-mention'))
        assert.equal(field(view).value, 'A lantern in the cave')
        assert.deepEqual(sessions, ['rt-of-chat'])
      })
      await view.close()

      const wait = Promise.withResolvers()
      ambient = wait.promise
      const scans = roster()
      const again = await mount(page)
      await settle()
      check('warm verification overlaps the two reads and waits for the installing profile', () => {
        assert.equal(count('plugin.hermretro.first_run'), 2)
        assert.ok(!field(again))
        assert.equal(count('session.resume'), 2)
      })
      wait.resolve(connect)
      await settle()
      check('matching live evidence reopens without a full profile scan', () => {
        assert.equal(roster(), scans)
        assert.equal(field(again).value, 'A lantern in the cave')
      })
      await again.close()

      const previous = count('plugin.hermretro.first_run')
      routed = { ...ready, installation: 'another' }
      const replacement = await mount(page)
      await settle()
      check('a different installation triggers fresh discovery and cannot reopen the conversation', () => {
        assert.ok(roster() > scans)
        assert.ok(count('plugin.hermretro.first_run') >= previous + 2)
        assert.ok(!field(replacement))
      })
      await replacement.close()
      routed = ready
      const restored = await mount(page)
      await settle()
      assert.ok(field(restored))
      await restored.close()
      const slow = Promise.withResolvers()
      routed = slow.promise
      ambient = { ...connect, state: 'conflict' }
      const conflict = await mount(page)
      await settle()
      check('an ambient conflict wins without waiting for a stale route', () => {
        assert.match(conflict.node.textContent, /different profile/i)
        assert.ok(!field(conflict))
      })
      slow.resolve(ready)
      await settle()
      assert.ok(!field(conflict))
      await conflict.close()
    }
  },
  {
    name: 'page-returning-library', liveQueries: ['games', 'models', 'status', 'doctor'],
    body: async ({ act, buildScenario, check, complete, dom, mount, page, scenario, settle }) => {
      const games = Array.from({ length: 500 }, (_, i) => frogPost({ title: 'Workshop ' + i, id: i.toString(16).padStart(12, '0') }))
      buildScenario({ selected: 'new' })
      scenario.storage.buildModel = { provider: 'anthropic', model: 'claude-sonnet-4-6', effort: 'high' }
      scenario.firstRun = { ok: true, state: 'ready', studio_route: true, profile_state: 'owned', session: 'mine',
        completed: true, installation: 'here', operation: 'one', snapshot: 'snap' }
      scenario.byMethod['plugin.hermretro.status'] = complete
      scenario.byMethod['plugin.hermretro.games'] = { ok: true, games }
      scenario.byMethod['model.options'] = {
        model: 'claude-sonnet-4-6', provider: 'anthropic', providers: [
          { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-sonnet-4-6'] },
          { slug: 'openai-codex', name: 'Codex', authenticated: true, models: ['gpt-5.4'] }
        ]
      }
      const reads = () => scenario.calls.filter(call => call.includes('model.options')).length
      const view = await mount(page)
      const select = async label => {
        await act(async () => [...view.node.querySelectorAll('nav button')].find(x => x.textContent === label).click())
        await settle()
      }
      await settle()
      check('a large library restores Build with two configured providers', () => {
        assert.ok(view.node.querySelector('.cs-b-new textarea'))
        assert.equal(scenario.storage.buildModel.effort, 'high')
        assert.ok(view.node.querySelector('.cs-b-mp-chip'))
        assert.equal(reads(), 1)
      })
      await select('Games')
      check('the library renders all 500 games', () => {
        const titles = [...view.node.querySelectorAll('.cs-gcard .info h3')].map(node => node.textContent)
        assert.equal(titles.filter(title => title.startsWith('Workshop ')).length, games.length)
        assert.ok(titles.includes('Workshop 499'))
      })
      await select('Build')
      check('switching pages reuses this visit’s model catalog', () => assert.equal(reads(), 1))
      await select('Games')
      scenario.byMethod['model.options'] = { providers: [] }
      Object.defineProperty(dom.window.document, 'visibilityState', { value: 'visible' })
      await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
      await settle()
      assert.equal(reads(), 1)
      await select('Build')
      await settle()
      check('returning while Build was absent retires the inactive draft catalog', () => {
        assert.equal(reads(), 2)
        assert.ok(view.node.querySelector('.cs-b-provider'))
      })
      await view.close()
      const again = await mount(page)
      await settle()
      check('a new visit can see changed provider settings', () => assert.equal(reads(), 3))
      await again.close()
    }
  },
  {
    name: 'page-returning-studio', liveQueries: ['status', 'games', 'doctor'],
    body: async ({ act, buildScenario, check, complete, doctor, holdTimers, installAnswer, mount, page, scenario, settle, typeInto }) => {
      const game = frogPost({ session: { storedId: 'conversation' } })
      buildScenario({ selected: game.id })
      const ready = { ok: true, state: 'ready', studio_route: true, profile_state: 'owned', installation: 'here',
        completed: true, session: 'one', operation: 'original', snapshot: 'identity' }
      const clock = holdTimers()
      scenario.install = installAnswer({ state: 'done', run_id: 'original' })
      scenario.connectionId = 'home'
      scenario.routes = [{ connectionId: 'other', profile: 'hermretro' }, { connectionId: 'home', profile: 'hermretro' }]
      scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...ready, studio_route: false, state: 'connect' })
      const status = Promise.withResolvers()
      const seen = []
      let answer = ready
      scenario.requestProfileHook = (route, method, params) => {
        assert.equal(route.connectionId, 'home')
        seen.push(method)
        if (method === 'plugin.hermretro.first_run') return answer
        if (method === 'plugin.hermretro.status') {
          assert.equal(params.sync, false)
          return status.promise
        }
        if (method === 'plugin.hermretro.games') return { ok: true, games: [game] }
        if (method === 'plugin.hermretro.doctor') return doctor([])
        if (method === 'session.resume') return resumeConversation()(params)
        return { ok: true }
      }
      const view = await mount(page)
      const count = method => seen.filter(name => name === method).length
      const field = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
      await settle()
      check('the confirmed studio loads status and games together before any chat opens', () => {
        assert.equal(count('plugin.hermretro.status'), 1)
        assert.equal(count('plugin.hermretro.games'), 1)
        assert.equal(count('session.resume'), 0)
        assert.ok(!scenario.calls.some(call => call[0] === 'request' && call[1] === 'plugin.hermretro.status'))
      })
      status.resolve(complete)
      await settle()
      await settle()
      check('a completed verified operation needs no doctor worker on reopen', () => {
        assert.ok(field())
        assert.ok(count('session.resume') > 0)
        assert.equal(count('plugin.hermretro.doctor'), 0)
        for (const name of ['status', 'games']) {
          const rule = scenario.queries.findLast(query => query.key === name && query.enabled)
          assert.equal(rule.refetchInterval({ state: { data: { ok: true } } }), 150_000)
          assert.equal(rule.refetchInterval({ state: { error: true } }), 30_000)
        }
      })
      await typeInto(field(), 'Keep the lighthouse')
      check('only the unsent text goes into the workspace history', () => {
        assert.deepEqual(scenario.storage.buildDrafts.map(item => item.text), ['Keep the lighthouse'])
        assert.deepEqual(Object.keys(scenario.storage.buildDrafts[0]).sort(), ['key', 'text'])
      })
      const hold = Promise.withResolvers()
      answer = hold.promise
      await act(async () => { scenario.gateway = 'closed' })
      await act(async () => { scenario.gateway = 'open' })
      await settle()
      check('the shell waits for a live answer after reconnecting to the same gateway', () => {
        assert.ok(view.node.querySelector('nav'))
        assert.ok(!field())
        assert.equal(scenario.queries.findLast(query => query.key === 'status').enabled, false)
      })
      answer = { ...ready, operation: 'repaired', snapshot: 'reboot' }
      scenario.install = installAnswer({ state: 'done', run_id: 'repaired' })
      hold.resolve(answer)
      await settle()
      await settle()
      check('a repair and a reboot preserve the same workspace draft', () => {
        assert.equal(field()?.value, 'Keep the lighthouse')
        assert.equal(count('plugin.hermretro.doctor'), 0)
      })
      scenario.install = installAnswer({ state: 'done', run_id: 'later' })
      await view.rerender()
      await settle()
      check('a different completed run still requests verification', () => assert.equal(count('plugin.hermretro.doctor'), 1))
      answer = { ...ready, session: 'replacement' }
      scenario.storage.buildSelected = game.id
      await clock.fire()
      await settle()
      check('a new studio using the same game and conversation ids starts with an empty draft', () => {
        assert.equal(field()?.value, '')
        assert.equal(scenario.storage.buildDrafts[0].text, 'Keep the lighthouse')
      })
      await view.close()

      const key = scenario.queries.findLast(query => query.key === 'doctor').queryKey
      scenario.queryClient.setQueryData(key, doctor(['cli']))
      scenario.install = installAnswer({ state: 'done', run_id: 'original' })
      const before = count('plugin.hermretro.doctor')
      const again = await mount(page)
      await settle()
      check('an incomplete cached tool report is retried on reopen', () => {
        assert.equal(count('plugin.hermretro.doctor'), before + 1)
      })
      await again.close()
    }
  },
  {
    name: 'page-status-return', liveQueries: ['status'],
    body: async ({ scenario, complete, mount, page, check, settle }) => {
      scenario.storage = { page: 'games' }
      scenario.games = { data: { ok: true, games: [] }, isFetching: false }
      let answer = () => complete
      let reads = 0
      scenario.byMethod['plugin.hermretro.status'] = () => { reads += 1; return answer() }
      const nav = studio => studio.node.querySelector('nav[aria-label="Studio pages"]')

      let studio = await mount(page)
      await settle()
      check('the studio opens on its first status', () => { assert.ok(nav(studio)); assert.equal(reads, 1) })
      await studio.close()

      const connection = scenario.connectionId
      answer = () => new Promise(() => {})
      scenario.connectionId = 'other'
      studio = await mount(page)
      await settle()
      check('another connection never borrows this one\'s good status', () => assert.match(studio.node.textContent, /Checking hermretro/))
      await studio.close()
      scenario.connectionId = connection

      const held = Promise.withResolvers()
      answer = () => held.promise
      scenario.focusedSessionId = 'rt-2'
      let before = reads
      studio = await mount(page)
      check('another chat focused: the studio is drawn at once while its status is read', () => {
        assert.ok(nav(studio))
        assert.doesNotMatch(studio.node.textContent, /Checking hermretro|Asking the plugin/)
        assert.ok(reads > before)
      })
      held.resolve({ ok: false, error: 'the plugin stopped' })
      await settle()
      check('that chat\'s own answer then decides what is shown', () => assert.match(studio.node.textContent, /hermretro reported a problem/))
      await studio.close()

      answer = () => new Promise(() => {})
      scenario.focusedSessionId = 'rt-3'
      before = reads
      studio = await mount(page)
      await settle()
      check('a third chat does not bring back the status that problem replaced', () => {
        assert.ok(reads > before); assert.match(studio.node.textContent, /Checking hermretro/)
      })
    }
  },
  {
    name: 'page-model-return', liveQueries: ['models'],
    body: async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle, typeInto }) => {
      buildScenario({ selected: 'new' })
      scenario.games = answered({ games: [], pending: [] })
      scenario.firstRun = { ...scenario.firstRun, provider_decision: 'imported', provider_ids: ['old'] }
      const pick = { provider: 'relay-plugin', model: 'workshop', effort: 'high' }
      const plugin = { slug: pick.provider, name: 'Relay', authenticated: true, models: ['workshop'],
        capabilities: { workshop: { reasoning_efforts: ['high'] } } }
      const builtIn = { slug: 'openai-codex', name: 'Codex', authenticated: true, models: ['gpt-5.4'] }
      const catalog = { provider: builtIn.slug, model: builtIn.models[0], providers: [builtIn, plugin] }
      scenario.storage.buildModel = pick
      let answer = { providers: [] }
      let reads = 0
      scenario.byMethod['model.options'] = () => { reads++; return answer }
      const calls = []
      scenario.byMethod['session.create'] = params => {
        calls.push(params)
        return { session_id: 'rt', stored_session_id: 'st', info: params, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
      scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
      const view = await mount(page)
      const find = selector => view.node.querySelector(selector)
      const submit = () => find('.cs-b-new .cs-b-send')
      const idea = () => find('.cs-b-new textarea')
      const { window } = dom
      let visibility = 'visible'
      Object.defineProperty(window.document, 'visibilityState', { get: () => visibility })
      const focus = async () => {
        await act(async () => { window.dispatchEvent(new window.Event('focus')) })
        await settle()
      }
      await settle()
      await typeInto(idea(), 'A midnight workshop')
      check('upgrade without any available models preserves a draft and offers recovery', () => {
        assert.ok(submit().disabled)
        assert.ok(find('.cs-b-provider'))
        assert.equal(reads, 1)
      })
      visibility = 'hidden'
      answer = catalog
      await focus()
      assert.equal(reads, 1)
      visibility = 'visible'
      await focus()
      check('returning after sign-in loads once and restores the plugin pick over the built-in default', () => {
        assert.equal(reads, 2)
        assert.equal(find('.cs-b-mp-chip').title, 'workshop · Relay')
        assert.equal(find('.cs-b-mp-effortname').textContent, 'High')
        assert.ok(!submit().disabled && !find('.cs-b-provider'))
      })
      const held = Promise.withResolvers()
      answer = held.promise
      await focus()
      await act(async () => submit().click())
      check('a pending refresh cannot authorize the last provider', () => {
        assert.ok(submit().disabled)
        assert.equal(calls.length, 0)
      })
      held.resolve({ ...catalog, providers: [builtIn, { ...plugin, authenticated: false }] })
      await settle()
      check('sign-out does not redirect a draft to the built-in provider', () => {
        assert.ok(submit().disabled)
        assert.equal(idea().value, 'A midnight workshop')
        assert.deepEqual(scenario.storage.buildModel, pick)
      })
      answer = catalog
      await act(async () => find('.cs-b-mp-chip').click())
      await settle()
      await act(async () => find('.cs-b-mp-chip').click())
      await act(async () => submit().click())
      await settle()
      check('reopening the picker after a plugin returns restores the model and sends the saved effort', () => {
        assert.equal(calls.length, 1)
        assert.equal(calls[0].provider, pick.provider)
        assert.equal(calls[0].model, pick.model)
        assert.equal(calls[0].reasoning_effort, pick.effort)
      })
      await view.close()
      const before = reads
      await focus()
      assert.equal(reads, before)
    }
  },
  {
    name: 'page-provider-return',
    body: async ({ act, check, click, doctor, dom, mount, scenario, settingsPages, settle, status }) => {
      const { window } = dom
      Object.defineProperty(window.document, 'visibilityState', { value: 'visible' })
      const returned = async () => {
        await act(async () => {
          window.document.dispatchEvent(new window.Event('visibilitychange'))
          window.dispatchEvent(new window.Event('focus'))
        })
        await settle()
      }
      const pending = Promise.withResolvers()
      const lookups = []
      let answer = pending.promise
      scenario.byMethod['plugin.hermretro.status'] = status()
      scenario.byMethod['plugin.hermretro.doctor'] = doctor([])
      scenario.byMethod['model.options'] = params => {
        lookups.push(params)
        return answer
      }
      const settings = await mount(settingsPages[0])
      await settle()
      await click('Manage model providers')
      await settle()
      await returned()
      check('return events during the initial lookup do not start concurrent reads', () => {
        assert.deepEqual(lookups, [{}])
      })
      answer = { providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['one'] }] }
      await act(async () => pending.reject(new Error('Old lookup failed')))
      await settle()
      check('a failed lookup after sign-in is followed by one ordinary read', () => {
        assert.deepEqual(lookups, [{}, {}])
        assert.match(settings.node.textContent, /Relay/)
        assert.doesNotMatch(settings.node.textContent, /Old lookup failed/)
      })

      const late = Promise.withResolvers()
      answer = late.promise
      await click('Refresh models')
      await settle()
      await returned()
      await settings.close()
      await act(async () => late.resolve({ providers: [] }))
      await settle()
      check('leaving settings drops the queued read', () => {
        assert.deepEqual(lookups, [{}, {}, { refresh: true }])
      })
    }
  },
  {
    name: 'page-switching', liveQueries: ['games'],
    body: async ({ act, buildScenario, check, click, mount, page, scenario, settle, tab }) => {
      buildScenario({ selected: 'aaa111aaa111' })
      scenario.storage.page = 'games'
      const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, projectRoot: '/home/u/games/aaa111aaa111', kind: 'gbstudio',
        state: 'ready', rom: null, webExport: false, thumb: null, chat: null, error: null }
      const reads = []
      const buildRead = Promise.withResolvers()
      scenario.byMethod['plugin.hermretro.games'] = params => {
        reads.push(params)
        return params.catalog ? { ok: true, games: [{ ...game, section: 'mine' }] } : buildRead.promise
      }
      const presentations = Promise.withResolvers()
      scenario.byMethod['plugin.hermretro.presentations'] = () => presentations.promise
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })

      const view = await mount(page)
      await settle()
      assert.match(view.node.textContent, /Comet Drift/, 'the Games page read its catalog')
      await tab('Build')
      await settle()
      check('Build shows the game from the Games page\'s list before either of its own reads answers', () => {
        assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet Drift')
        assert.ok(!view.node.querySelector('.cs-watch'), 'no loader')
        assert.ok(reads.some(params => !params.catalog), 'Build still reads its own list')
      })
      await act(async () => {
        buildRead.resolve({ ok: true, games: [game] })
        presentations.resolve({ ok: true, now: 1, presentations: [] })
      })
      await settle()
      check('its own answers change nothing on screen', () => {
        assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet Drift')
        assert.ok(!view.node.querySelector('.cs-watch'))
      })
      check('the loader is styled, and appears only after a moment', () => {
        const css = view.node.ownerDocument.querySelector('style')?.textContent ?? [...view.node.querySelectorAll('style')].map(node => node.textContent).join('')
        assert.match(css, /\.cs-lem path\{fill:none\}/)
        assert.match(css, /\.cs-watch\{[^}]*animation:cs-watch-in [^}]* \.3s backwards;/)
      })
      const next = { ...game, id: 'bbb222bbb222', title: 'Hello Color', kind: 'gbdk', section: 'downloaded',
        projectRoot: '/home/u/games/bbb222bbb222', install: { mode: 'game+source' } }
      const refreshed = Promise.withResolvers()
      const installed = { ok: true, games: [game, next] }
      scenario.byMethod['plugin.hermretro.games'] = params => params.catalog ? installed : refreshed.promise
      await tab('Games')
      await act(async () => scenario.queryClient.invalidateQueries({ predicate: q => q.queryKey[1] === 'games' }))
      await settle()
      await act(async () => view.node.querySelector('[aria-label="More for Hello Color"]').click())
      await click('Open its chat', view.node)
      await settle()
      await act(async () => refreshed.resolve(installed))
      await settle()
      check('the cached pre-download Build list cannot discard the newly opened chat', () => {
        assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Hello Color')
        assert.equal(scenario.storage.buildSelected, next.id)
      })
      await view.close()
    }
  },
  {
    name: 'page-studio',
    body: async ({ act, dom, scenario, registrations, page, text, heading, click, tab, currentTab, mount, check, answered, status, doctor, installAnswer, complete }) => {
      // Where the setup scenarios leave the app: onboarded with the Chromatic set up, on a profile that has the
      // plugin, tools verified.
      scenario.storage = { setup: { onboarded: true, hardwareWanted: true, firmwareDone: true, devmodeDone: true }, page: 'build' }
      scenario.ambient = complete
      scenario.install = installAnswer({ state: 'idle' })

      check('the sidebar and palette open a studio path Desktop cannot mistake for a chat on reload', () => {
        const nav = registrations.filter(entry => entry.area === 'sidebar.nav')
        assert.equal(nav.length, 1)
        assert.equal(nav[0].data.label, 'HermRetro')
        assert.equal(nav[0].data.path, '/hermretro/')
        assert.equal(page.data.path, nav[0].data.path)
        registrations.find(entry => entry.area === 'palette' && entry.id === 'open').data.run()
        assert.equal(scenario.navigations.at(-1), page.data.path)
      })
      check('old bookmarks and docked pages still resolve to the same studio', () => {
        const old = registrations.find(entry => entry.area === 'routes' && entry.data.path === '/hermretro')
        assert.equal(old?.render, page.render)
      })

      // No panes beside the chat: the agent's work and the game live on the Build page.
      check('the plugin contributes no panes (closing a plugin\'s only pane would switch it off)', () => {
        assert.equal(registrations.filter(entry => entry.area === 'panes').length, 0)
      })
      // Someone without a Chromatic: one click from the choice page to the studio.
      const kept = scenario.storage
      scenario.storage = {}
      scenario.status = answered(status()); scenario.doctor = answered(doctor([]))
      scenario['page-art'] = answered(pageArt())
      const fresh = await mount(page)
      check('a fresh user starts on Build', () => { assert.equal(currentTab(), 'Build') })
      check('the full studio viewport shields the Build animation from Hermes artwork', () => {
        const viewport = dom.window.document.querySelector('.cs-page').closest('.cs-studio-scroll')
        assert.equal(dom.window.getComputedStyle(viewport).background, 'var(--ui-bg-editor)')
      })
      scenario.games = answered({ games: [] })
      await tab('Games')
      check('the page carries its stylesheet and artwork', () => {
        const css = dom.window.document.querySelector('style')?.textContent ?? ''
        assert.match(css, /\.cs-page/); assert.match(css, /prefers-reduced-motion/)
        assert.ok(!/#[0-9a-f]{3,6}\b|rgb\(/i.test(css), 'colours come from theme variables only')
        assert.ok(dom.window.document.querySelector('.cs-art'), 'artwork is drawn')
        const vars = dom.window.document.querySelector('.cs-page').getAttribute('style')
        for (const name of ['--cs-hermes', '--cs-cart']) assert.match(vars, new RegExp(`${name}: url\\("data:image/png;base64,`))
      })
      await fresh.close()
      for (const removed of ['home', 'prompts', 'setup']) {
        scenario.storage = { ...kept, page: removed }
        const remembered = await mount(page)
        check(`a remembered ${removed} page opens on Build`, () => { assert.equal(currentTab(), 'Build') })
        await remembered.close()
      }
      scenario.storage = kept

    }
  }
])
