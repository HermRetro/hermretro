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
        shows('Start setup')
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
    body: async ({ scenario, render, dom, check, shows, holdTimers, click, act, settle }) => {
      const clock = holdTimers()
      let attempts = 0
      const activation = Promise.withResolvers()
      const field = () => dom.window.document.querySelector('textarea')
      scenario.byMethod[first] = params => {
        if (params.action === 'profile') return ++attempts === 1 ? activation.promise : { ...studio, studio_route: false }
        if (attempts === 2) return studio
        return { ...studio, studio_route: false, prepare_tools: true, profile_state: 'missing' }
      }
      scenario.byMethod[installer] = { ok: true, install: { state: 'running', run_id: 'op' } }
      await render()
      await settle()
      assert.ok(!field())
      await act(async () => activation.resolve({ ok: false, code: 'HERMES_COMMAND_FAILED', error: 'Activation failed' }))
      await clock.fire()
      check('failed activation stays actionable without silently launching another command', () => {
        shows('Activation failed')
        shows('Check again')
        assert.equal(attempts, 1)
        assert.ok(!field())
      })
      await click('Check again')
      await settle()
      assert.equal(attempts, 2)
      assert.ok(!field())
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
      shows('Install failed')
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

])
