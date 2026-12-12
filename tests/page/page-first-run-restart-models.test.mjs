import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, settle, check, shows, hides, holdTimers }) => {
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
})
