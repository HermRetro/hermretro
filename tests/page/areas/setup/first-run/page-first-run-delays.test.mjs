import assert from 'node:assert/strict'

import { runScenarios } from '../../../harness.mjs'

const first = 'plugin.hermretro.first_run'
const installer = 'plugin.hermretro.install'
const studio = {
  ok: true, state: 'installing', profile_state: 'owned', studio_route: true, installation: 'here', session: 'setup',
  snapshot: 'published', operation: 'op', admitted: true, provider_decision: 'pending', image_decision: 'skipped'
}
const welcome = { ok: true, state: 'welcome', installation: 'here', manifest: { bytes: 5, disk_bytes: 10 } }

await runScenarios([
  {
    name: 'page-first-run-unanswered',
    body: async ({ scenario, render, check, shows, hides, holdTimers, click, act, settle }) => {
      const clock = holdTimers()
      const late = Promise.withResolvers()
      scenario.byMethod[first] = () => late.promise
      await render()
      shows('Checking HermRetro')
      await clock.fire()
      check('an unresponsive gateway leaves checking and offers another read', () => {
        shows('Hermes did not respond.')
        shows('Check again')
      })
      scenario.byMethod[first] = welcome
      await click('Check again')
      await settle()
      await act(async () => late.resolve(studio))
      await settle()
      check('the timed-out answer cannot replace a later visit or start installation', () => {
        shows('Setup HermRetro')
        hides('Model defaults')
        assert.ok(!scenario.calls.some(call => call.includes(installer)))
      })
    }
  },
  {
    name: 'page-first-run-roster-timeout',
    body: async ({ scenario, render, check, shows, holdTimers, click, settle }) => {
      const clock = holdTimers()
      const stuck = Promise.withResolvers()
      scenario.byMethod[first] = { ...studio, completed: true, state: 'connect', studio_route: false }
      scenario.routes = stuck.promise
      await render()
      await settle()
      await clock.fire()
      check('a stalled Desktop profile scan can be retried', () => {
        shows('Check again')
      })
      scenario.routes = []
      await click('Check again')
      await settle()
      shows('Connecting to the studio')
      const now = Date.now
      try {
        Date.now = () => now() + 36_000
        await clock.fire()
        check('a missing route offers recovery after one scan without repairing on its own', () => {
          shows('Check again')
          shows('Repair studio profile')
          assert.ok(!scenario.calls.some(call => call.includes(installer)))
        })
      } finally {
        Date.now = now
        stuck.resolve([])
      }
    }
  },
  {
    name: 'page-first-run-activation-error',
    body: async ({ scenario, render, typeInto, dom, check, shows, holdTimers, click, act, settle }) => {
      const clock = holdTimers()
      let attempts = 0
      const activation = Promise.withResolvers()
      const field = () => dom.window.document.querySelector('.cs-fr-idea textarea')
      scenario.byMethod[first] = params => {
        if (params.action === 'profile') return ++attempts === 1 ? activation.promise : { ...studio, studio_route: false }
        if (attempts === 2) return studio
        return { ...studio, studio_route: false, prepare_tools: true, profile_state: 'missing' }
      }
      scenario.byMethod[installer] = { ok: true, install: { state: 'running', run_id: 'op' } }
      await render()
      await settle()
      await typeInto(field(), 'A moonlit fishing trip')
      await act(async () => activation.resolve({ ok: false, code: 'HERMES_COMMAND_FAILED', error: 'Activation failed' }))
      await clock.fire()
      check('failed activation stays actionable without silently launching another command', () => {
        shows('Activation failed')
        shows('Check again')
        assert.equal(attempts, 1)
        assert.equal(field().value, 'A moonlit fishing trip')
      })
      await click('Check again')
      await settle()
      assert.equal(attempts, 2)
      assert.equal(field().value, 'A moonlit fishing trip')
    }
  },
  {
    name: 'page-first-run-staged-failure',
    body: async ({ scenario, render, check, shows, hides, click, settle, holdTimers, button }) => {
      const clock = holdTimers()
      const progress = { state: 'failed', run_id: 'op', worker_left: true, run: { staged: true }, error: 'Disk full' }
      scenario.byMethod[first] = { ...studio, provider_decision: 'skipped' }
      scenario.byMethod[installer] = () => ({ ok: true, install: { ...progress } })
      await render()
      await settle()
      await click('Install failed')
      check('a terminal stage with a live worker shows its error and cannot start a competing installer', () => {
        hides('undefined')
        shows('Disk full')
        shows('Check again')
        assert.ok(!button('Resume install'))
      })
      progress.worker_left = false
      await clock.fire()
      shows('Resume install')
      Object.assign(progress, { state: 'running', active: ['cli'], cancel_requested_at: 1, error: null })
      await clock.fire()
      shows('Pausing')
      hides('undefined')
      assert.ok(button('Pause').disabled)
    }
  },
  {
    name: 'page-first-run-provider-roundtrip', liveQueries: ['setup-demo'],
    body: async ({ scenario, page, mount, check, shows, hides, click, typeInto, dom, settle, until, act }) => {
      const doc = dom.window.document
      const field = () => doc.querySelector('.cs-fr-idea textarea')
      const reads = []
      scenario.byMethod[first] = studio
      scenario.byMethod[installer] = { ok: true, install: { state: 'done', run_id: 'op' } }
      scenario.byMethod['plugin.hermretro.status'] = { ok: true, restart_needed: false }
      scenario.byMethod['plugin.hermretro.player'] = { ok: true, demo: true, url: 'http://127.0.0.1:1234/demo' }
      scenario.byMethod['model.options'] = params => {
        reads.push(params)
        return { providers: params.refresh ? [{ slug: 'new', name: 'Studio Relay', authenticated: true, models: ['one', 'two'] }] : [] }
      }
      const view = await mount(page)
      await settle()
      await typeInto(field(), 'Moon museum')
      await click('Connect provider')
      assert.match(scenario.navigations.at(-1), /agentProfile=hermretro/)
      await view.close()
      await mount(page)
      await settle()
      check('returning from Hermes bypasses the old catalog and keeps the idea', () => {
        assert.deepEqual(reads, [{}, { refresh: true }])
        assert.equal(field().value, 'Moon museum')
        shows('Studio Relay')
      })
      const models = () => doc.querySelectorAll('.cs-fr-field select')[1]
      await act(async () => {
        models().value = 'two'
        models().dispatchEvent(new dom.window.Event('change', { bubbles: true }))
      })
      await click('Play demo')
      await until('loaded demo', () => doc.querySelector('iframe'))
      check('the setup background cannot cover the player', () => {
        assert.ok(!doc.querySelector('.cs-bg:not([hidden])'), 'setup background is hidden')
        assert.ok(doc.querySelector('.cs-fr').hidden)
        shows('Tools ready')
      })
      await click('Back to setup')
      await settle()
      check('a detour through the demo keeps the unsaved model and idea without submitting', () => {
        assert.ok(!doc.querySelector('iframe'))
        assert.equal(models().value, 'two')
        assert.equal(field().value, 'Moon museum')
        assert.ok(!scenario.calls.some(call => call.includes('session.create')))
        hides('undefined')
      })
    }
  }
])
