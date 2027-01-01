import assert from 'node:assert/strict'
import { runScenarios } from '../../../harness.mjs'

const first = 'plugin.hermretro.first_run'
const installer = 'plugin.hermretro.install'
const relay = {
  slug: 'unlisted-extension', name: 'Studio Relay', authenticated: true, models: ['early', 'relay-model'],
  capabilities: { early: { reasoning: false }, 'relay-model': { reasoning_efforts: ['low', 'high'] } }
}
const catalog = { provider: relay.slug, model: 'relay-model', providers: [relay] }

function installing({ scenario, buildScenario, holdTimers, answered, dom }) {
  buildScenario()
  const clock = holdTimers()
  const data = { ok: true, state: 'installing', operation: 'original', profile_state: 'owned', studio_route: true,
    snapshot: 'studio', session: 'session', installation: 'local', admitted: true, completed: false,
    build_ready: true, game_checked: false, image_decision: 'skipped', provider_decision: 'pending' }
  const progress = { state: 'running', run_id: data.operation, fraction: .56 }
  const actions = []
  const verify = []
  scenario.storage.page = 'games'
  scenario.byMethod[first] = params => {
    if (params.action) actions.push(params.action)
    if (params.action === 'check_game') data.game_checked = true
    if (params.action === 'verify') {
      verify.push(params)
      Object.assign(data, { state: 'ready', completed: true, provider_decision: 'selected' })
    }
    return { ...data }
  }
  scenario.byMethod[installer] = () => ({ ok: true, install: { ...progress } })
  scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
  scenario.byMethod['model.options'] = catalog
  scenario.models = answered(catalog)
  scenario.games = answered({ games: [], pending: [] })
  const gated = () => {
    assert.ok(!dom.window.document.querySelector('.cs-b-new, .cs-top, textarea, iframe'))
    assert.ok(!scenario.calls.some(call => ['session.create', 'prompt.submit', 'plugin.hermretro.player'].includes(call[1])))
  }
  return { clock, data, progress, actions, verify, gated }
}

await runScenarios([
  {
    name: 'page-wizard-new-game',
    body: async harness => {
      const { scenario, render, settle, dom, check, shows, click, button, nav, act } = harness
      const { data, clock, actions, progress, verify, gated } = installing(harness)
      const pending = Promise.withResolvers()
      const handler = scenario.byMethod[first]
      scenario.byMethod[first] = params => params.action === 'check_game' ? pending.promise : handler(params)
      await render()
      await settle()
      check('a partial build and remembered page cannot bypass the guide', () => {
        gated()
        assert.ok(!button('Skip for now'))
        assert.ok(button('Studio Relay'))
        assert.equal(actions.length, 0)
      })
      progress.state = 'done'
      await clock.fire()
      await click('Studio Relay')
      check('the live Hermes default is preselected without saving or waiting for a test game', () => {
        assert.equal(button('Relay Model').getAttribute('aria-pressed'), 'true')
        assert.ok(!button('Medium'))
        assert.ok(!scenario.storage.buildModel)
        gated()
      })
      await click('High')
      await click('Continue')
      check('a model choice alone cannot open the studio', () => {
        shows('Test build')
        shows('Playtest')
        assert.deepEqual(verify, [])
        gated()
      })
      await click('Change model')
      await click('Early')
      assert.ok(!button('High'))
      await click('Relay Model')
      await click('High')
      await click('Continue')
      data.game_checked = true
      await act(async () => pending.resolve({ ...data }))
      await settle(80)
      check('a confirmed install lands on New Game once with only the supported model preference', () => {
        assert.deepEqual(scenario.storage.buildModel, { provider: relay.slug, model: 'relay-model', effort: 'high' })
        assert.deepEqual(verify, [{ session: 'session', operation: 'original', snapshot: 'studio', action: 'verify', model_confirmed: true }])
        assert.equal(scenario.storage.page, 'build')
        assert.ok(nav())
        assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
        assert.ok(!scenario.calls.some(call => call.includes('session.create')))
      })
    }
  },
  {
    name: 'page-wizard-remembered-emulator', liveQueries: ['player'],
    body: async harness => {
      const { scenario, render, settle, dom, check, click, tab, currentTab, until } = harness
      const { progress, clock, gated } = installing(harness)
      scenario.storage.page = 'emulator'
      const launches = []
      scenario.byMethod['plugin.hermretro.player'] = ({ id }) => {
        launches.push(id)
        return { url: 'http://127.0.0.1:4567/demo/index.html' }
      }
      await render()
      await settle()
      await click('Studio Relay')
      await click('Continue')
      gated()
      progress.state = 'done'
      await clock.fire()
      await until('arrived at New Game', () => dom.window.document.querySelector('.cs-b-new textarea'))
      check('completing setup skips the remembered Emulator without starting a hidden game', () => {
        assert.equal(currentTab(), 'Build')
        assert.deepEqual(launches, [])
        assert.ok(!dom.window.document.querySelector('iframe'))
      })
      await tab('Emulator')
      await until('player opened', () => dom.window.document.querySelector('.cs-rp-stage iframe'))
      await clock.fire(150_000)
      check('visiting the Emulator after setup starts the player once', () => {
        assert.equal(currentTab(), 'Emulator')
        assert.deepEqual(launches, ['demo'])
        assert.ok(dom.window.document.querySelector('.cs-rp-stage iframe'))
      })
    }
  },
  {
    name: 'page-wizard-catalog',
    body: async harness => {
      const { scenario, render, settle, check, button, click, shows, act, dom } = harness
      const { actions, progress, clock, gated } = installing(harness)
      const fresh = { slug: 'endpoint-113', is_user_defined: true, name: 'Local service', authenticated: true, models: ['brand-new'] }
      const reads = []
      let current = { providers: [ { ...relay, authenticated: false } ] }
      scenario.byMethod['model.options'] = params => { reads.push(params); return current }
      await render()
      await settle()
      for (const [action, pane] of [['Sign in', 'accounts'], ['API key', 'keys'], ['Custom endpoint', 'custom-endpoints']]) {
        await click(action)
        check('Hermes handles ' + action + ' for the studio profile', () => {
          const target = new URL(scenario.navigations.at(-1), 'https://example.org')
          assert.equal(target.searchParams.get('agentProfile'), 'hermretro')
          assert.equal(target.searchParams.get('pview'), pane)
          assert.ok(!button('Studio Relay'))
          assert.ok(!dom.window.document.querySelector('input'))
          gated()
        })
      }
      const returning = Promise.withResolvers()
      current = returning.promise
      await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
      await settle()
      await act(async () => dom.window.document.dispatchEvent(new dom.window.Event('visibilitychange')))
      await act(async () => returning.resolve({ providers: [fresh, relay] }))
      await settle()
      check('paired return events share one fresh lookup for a new provider without a known logo', () => {
        assert.deepEqual(reads, [{}, { refresh: true }])
        assert.ok(button('Local service'))
      })
      await click('Local service')
      await click('Continue')
      const confirming = Promise.withResolvers()
      current = confirming.promise
      progress.state = 'done'
      await clock.fire()
      await settle()
      await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
      await act(async () => confirming.resolve({ providers: [relay] }))
      await settle()
      check('confirmation survives refocus and reuses its fresh reply when the provider disappeared', () => {
        assert.deepEqual(reads, [{}, { refresh: true }, { refresh: true }])
        assert.deepEqual(actions, ['check_game'])
        assert.ok(!scenario.storage.buildModel)
        assert.ok(!button('Local service'))
        shows('no longer available')
        gated()
      })
      await click('Studio Relay')
      current = { providers: [{ ...relay, models: ['replacement'] }] }
      await click('Refresh')
      await settle()
      check('a withdrawn model needs an explicit new choice', () => {
        assert.ok(button('Continue').disabled)
        assert.ok(!button('Relay Model'))
        assert.ok(button('Replacement'))
        gated()
      })
      await click('Replacement')
      await click('Continue')
      await settle(50)
      assert.deepEqual(actions, ['check_game', 'verify'])
      assert.deepEqual(scenario.storage.buildModel, { provider: relay.slug, model: 'replacement' })
    }
  },
  {
    name: 'page-wizard-resume',
    body: async harness => {
      const { scenario, mount, page, settle, click, check, shows, button, act, dom } = harness
      const { clock, progress, actions, gated } = installing(harness)
      progress.state = 'cancelled'
      const firstView = await mount(page)
      await settle()
      await click('Studio Relay')
      await click('Continue')
      await firstView.close()
      const view = await mount(page)
      await settle()
      check('reopening a paused setup restores the model and waits for explicit resume', () => {
        shows('Final checks')
        shows('Relay Model')
        assert.ok(button('Resume install'))
        assert.deepEqual(actions, [])
        assert.ok(!scenario.storage.buildModel)
        gated()
      })
      scenario.byMethod['model.options'] = { providers: [{ ...relay, models: ['replacement'] }] }
      await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
      await settle()
      await click('Replacement')
      check('a replacement after sign-out must be accepted explicitly', () => {
        assert.ok(button('Continue'))
        assert.ok(!button('Change model'))
        gated()
      })
      await click('Continue')
      const handler = scenario.byMethod[first]
      scenario.byMethod[first] = params => {
        const result = handler(params)
        if (params.action === 'retry_install') progress.state = 'done'
        if (params.action === 'verify') throw new Error('Connection interrupted')
        return result
      }
      await click('Resume install')
      await settle(80)
      await clock.fire()
      await settle(60)
      check('a lost confirmation reply uses the saved result without resubmitting', () => {
        assert.deepEqual(actions, ['retry_install', 'check_game', 'verify'])
        assert.equal(scenario.storage.buildModel.model, 'replacement')
        assert.ok(view.node.querySelector('.cs-b-new textarea'))
        assert.ok(!scenario.calls.some(call => call.includes('session.create')))
      })
    }
  },
  {
    name: 'page-wizard-empty-catalog',
    body: async harness => {
      const { scenario, render, settle, check, shows, button, click, dom, typeInto } = harness
      const { gated } = installing(harness)
      scenario.byMethod['model.options'] = () => { throw new Error('Catalog offline') }
      await render()
      await settle()
      check('a failed catalog lookup offers a retry and keeps setup open', () => {
        shows('Catalog offline')
        assert.ok(button('Refresh'))
        gated()
      })
      scenario.byMethod['model.options'] = { providers: [null, { ...relay, slug: 'auto' }, { ...relay, models: [null, ''] }] }
      await click('Refresh')
      await settle()
      check('an empty connected service cannot be picked as a default', () => {
        shows('Connected · No models available')
        assert.ok(button('Sign in'))
        assert.ok(!button('Studio Relay'))
        gated()
      })
      const models = ['blue/echo', 'gold/echo', 'gold/echo', 'a', 'b', 'c', 'd', 'e']
      scenario.byMethod['model.options'] = { providers: [{ ...relay, models }] }
      await click('Refresh')
      await settle()
      await click('Studio Relay')
      await typeInto(dom.window.document.querySelector('input[type=search]'), 'gold')
      check('search shows unique choices with disambiguating IDs and cannot accept a hidden default', () => {
        assert.ok(button('gold/echo'))
        assert.equal(dom.window.document.querySelectorAll('.cs-fr-option').length, 1)
        assert.ok(button('Continue').disabled)
        gated()
      })
      scenario.byMethod['model.options'] = { providers: [{ ...relay, models: ['replacement'] }] }
      await click('Refresh')
      await settle()
      const search = dom.window.document.querySelector('input[type=search]')
      check('a shorter model list keeps the active filter visible and recoverable', () => {
        assert.equal(search?.value, 'gold')
        shows('No matching models')
        assert.ok(button('Continue').disabled)
      })
      const escape = isComposing => harness.act(async () => {
        search.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, isComposing }))
      })
      await escape(true)
      assert.equal(search.value, 'gold')
      await escape(false)
      assert.equal(search.value, '')
      await click('Replacement')
      check('clearing a filter restores the remaining model without accepting it automatically', () => {
        assert.ok(!button('Continue').disabled)
        assert.ok(!scenario.storage.buildModel)
        gated()
      })
    }
  },
  {
    name: 'page-wizard-cold-catalog',
    body: async harness => {
      const { act, dom, scenario, render, settle, check, click, button } = harness
      const { clock, gated } = installing(harness)
      const empty = { providers: [{ ...relay, models: [] }] }
      const reads = []
      let answer = empty
      scenario.byMethod['model.options'] = params => { reads.push(params); return answer }
      const focus = async () => {
        await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
        await settle()
      }
      await render()
      await settle()
      await clock.fire(2000)
      await clock.fire(2000)
      check('a connected empty catalog gets one background cache check and then stops', () => {
        assert.deepEqual(reads, [{}, {}])
        assert.ok(button('Refresh'))
        gated()
      })
      await focus()
      answer = catalog
      await clock.fire(2000)
      check('a warmed provider appears without manually refreshing or forcing discovery', () => {
        assert.deepEqual(reads, [{}, {}, {}, {}])
        assert.ok(button('Studio Relay'))
      })
      answer = { providers: [{ ...relay, authenticated: false }] }
      await focus()
      await clock.fire(2000)
      check('signed-out accounts schedule no follow-up', () => {
        assert.equal(reads.length, 5)
        assert.ok(button('Sign in'))
      })
      answer = empty
      await focus()
      answer = catalog
      await click('Refresh')
      await settle()
      await clock.fire(2000)
      check('manual discovery retires a scheduled cache check', () => {
        assert.equal(reads.length, 7)
        assert.deepEqual(reads.at(-1), { refresh: true })
        assert.ok(button('Studio Relay'))
        gated()
      })
    }
  },
  {
    name: 'page-wizard-retry',
    body: async harness => {
      const { scenario, render, settle, check, click, shows, button, act, dom } = harness
      const { clock, actions, progress, gated } = installing(harness)
      const handler = scenario.byMethod[first]
      let attempts = 0
      scenario.byMethod[first] = params => {
        if (params.action === 'check_game' && !attempts++) return { ok: false, code: 'PLAYTEST_FAILED', error: 'Test game failed' }
        return handler(params)
      }
      const slow = Promise.withResolvers()
      scenario.byMethod[installer] = () => slow.promise
      await render()
      await settle()
      await click('Studio Relay')
      await click('Continue')
      check('a slow installer cannot delay model selection or expose a stale pause', () => {
        assert.ok(!button('Pause'))
        gated()
      })
      progress.state = 'done'
      await act(async () => slow.resolve({ ok: true, install: progress }))
      await settle()
      check('a playtest failure shows a targeted retry and keeps the choice', () => {
        shows('Test game failed')
        shows('Relay Model')
        assert.ok(button('Retry checks'))
        assert.equal(actions.length, 0)
        gated()
      })
      await click('Retry checks')
      await settle(60)
      check('retry continues straight into New Game without reinstalling', () => {
        assert.equal(attempts, 2)
        assert.deepEqual(actions, ['check_game', 'verify'])
        assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
      })
      await clock.fire()
      assert.equal(attempts, 2)
    }
  }
])
