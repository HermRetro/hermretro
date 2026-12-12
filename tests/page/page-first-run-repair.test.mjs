import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, buildScenario, dom, click, mount, page, typeInto, settle, shows, holdTimers }) => {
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
})
