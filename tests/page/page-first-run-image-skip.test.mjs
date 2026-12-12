// Older first-run records still require an image decision before verification.
import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, render, check, hides, settle, dom }) => {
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
})
