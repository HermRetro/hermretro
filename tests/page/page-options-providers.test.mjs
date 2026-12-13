import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'
import { later, SETTINGS, studioMenu } from './options-studio-fixture.mjs'

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })
  scenario.firstRun = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
  const defaults = { provider: 'earlier', model: 'one', effort: 'high', fast: true }
  scenario.storage.buildModel = { ...defaults }
  const lookups = []
  let catalog = { providers: [
    { slug: 'earlier', name: 'First provider', authenticated: true, models: ['one'] },
    { slug: 'inactive', authenticated: false, models: ['two'] },
    { slug: 'connected', authenticated: true, models: [] }
  ] }
  scenario.byMethod['model.options'] = params => {
    lookups.push(params)
    return catalog
  }
  await render()
  const { doc, box, studioTab, open, rows, row, tone, press } = studioMenu({ act, dom, click, settle })
  await studioTab()
  await open('Model providers')
  check('the menu lists connected accounts independently of their model lists', () => {
    assert.deepEqual(rows(), ['First provider: Connected', 'connected: Connected', 'Manage in Hermes:', 'Refresh models:'])
    assert.equal(tone('First provider'), 'good')
    assert.ok(!row('First provider').querySelector('button'))
    assert.ok(!box().querySelector('select, .cs-fr-providers'))
    assert.doesNotMatch(box().textContent, /Use for new games|Reasoning level/)
  })
  await press('ArrowDown')
  await press('Enter')
  check('the initial cursor opens Hermes for the studio', () => assert.match(scenario.navigations.at(-1), /agentProfile=hermretro/))

  const refreshCount = () => lookups.filter(params => params.refresh).length
  const before = refreshCount()
  const pending = later()
  catalog = pending.promise
  await press('ArrowDown')
  await press('Enter')
  check('refresh asks Hermes to rediscover providers once and disables its action', () => {
    assert.equal(refreshCount(), before + 1)
    assert.deepEqual(lookups.at(-1), { refresh: true })
    assert.ok(!row('Refresh models').querySelector('button'))
  })
  catalog = { providers: [{ slug: 'new-plugin', authenticated: true, models: ['one'] }] }
  await act(async () => pending.done(catalog))
  await settle()
  check('refresh replaces the rows and keeps focus on the action', () => {
    assert.deepEqual(rows(), ['new-plugin: Connected', 'Manage in Hermes:', 'Refresh models:'])
    assert.ok(row('Refresh models').matches('.on'))
  })

  Object.defineProperty(doc, 'visibilityState', { value: 'visible' })
  const focus = async () => {
    await act(async () => { dom.window.dispatchEvent(new dom.window.Event('focus')) })
    await settle()
  }
  catalog = { providers: [] }
  await focus()
  check('returning from sign-out clears the list and keeps both actions', () => {
    assert.deepEqual(lookups.at(-1), {})
    assert.deepEqual(rows(), ['Connected providers: None', 'Manage in Hermes:', 'Refresh models:'])
  })
  catalog = { providers: [{ slug: 'returned-plugin', authenticated: true, models: ['one'] }] }
  await focus()
  check('returning from sign-in reads the available plugin without forcing network discovery', () => {
    assert.deepEqual(lookups.at(-1), {})
    assert.equal(rows()[0], 'returned-plugin: Connected')
  })
  const old = later()
  const signedIn = catalog
  catalog = old.promise
  const forced = refreshCount()
  await act(async () => row('Refresh models').querySelector('button').click())
  await settle()
  assert.ok(!row('Refresh models').querySelector('button'))
  catalog = { providers: [] }
  await focus()
  await act(async () => doc.dispatchEvent(new dom.window.Event('visibilitychange')))
  await settle()
  await act(async () => old.done(signedIn))
  await settle()
  check('returning during a manual refresh picks up sign-out without forcing another refresh', () => {
    assert.equal(rows()[0], 'Connected providers: None')
    assert.equal(refreshCount(), forced + 1)
    assert.ok(row('Refresh models').querySelector('button'))
  })
  catalog = signedIn
  await focus()
  assert.equal(rows()[0], 'returned-plugin: Connected')
  catalog = {}
  await act(async () => row('Refresh models').querySelector('button').click())
  await settle()
  check('a failed read clears stale connections and allows a retry', () => {
    assert.equal(rows()[0], 'Connected providers: Unavailable')
    assert.ok(row('Refresh models').querySelector('button'))
    assert.equal(scenario.notices.at(-1).kind, 'error')
  })
  await press('Escape')
  check('Escape returns to Studio with the game defaults intact', () => {
    assert.ok(row('Model providers'))
    assert.deepEqual(scenario.storage.buildModel, defaults)
  })
})
