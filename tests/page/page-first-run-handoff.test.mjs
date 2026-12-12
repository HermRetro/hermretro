import assert from 'node:assert/strict'
import { frogPost } from './frog-post-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, buildScenario, mount, page, answered, check, holdTimers, settle }) => {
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
})
