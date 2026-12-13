import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { FIRST_RUN, SETTINGS, studioMenu } from './options-studio-fixture.mjs'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

  const first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
  scenario.firstRun = first
  let connected = true
  const lookups = []
  scenario.byMethod['model.options'] = params => {
    lookups.push(params)
    if (!connected) return { providers: [] }
    const slug = lookups.length > 1 ? 'new-plugin' : 'earlier'
    return { providers: [{ slug, authenticated: true, models: ['one'] }, { slug: 'inactive', authenticated: false, models: ['two'] }] }
  }
  await render()
  const { doc, studioTab, open } = studioMenu({ act, dom, click, settle })
  await studioTab()
  await open('Model providers')
  const provider = () => doc.querySelector('.cs-fr-field select')
  check('settings load the available provider from the studio', () => {
    assert.equal(provider().value, 'earlier')
    assert.equal(provider().options.length, 1)
  })
  await click('Refresh models')
  await settle()
  check('refresh asks Hermes to rediscover providers without an import', () => {
    assert.equal(provider().value, 'new-plugin')
    assert.deepEqual(lookups.at(-1), { refresh: true })
  })
  await click('Manage in Hermes')
  check('the handoff names the studio', () => assert.match(scenario.navigations.at(-1), /agentProfile=hermretro/))
  Object.defineProperty(doc, 'visibilityState', { value: 'visible' })
  const focus = async () => {
    await act(async () => { dom.window.dispatchEvent(new dom.window.Event('focus')) })
    await settle()
  }
  connected = false
  await focus()
  check('returning from sign-out clears unavailable choices', () => {
    assert.ok(!provider())
    assert.match(doc.body.textContent, /No studio models available/)
  })
  connected = true
  await focus()
  check('returning from sign-in restores the available plugin', () => assert.equal(provider().value, 'new-plugin'))
  await click('Use for new games')
  await settle()
  check('only model names are stored', () => assert.deepEqual(scenario.storage.buildModel, {provider: 'new-plugin', model: 'one'}))
})
