import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle, typeInto }) => {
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
}, { liveQueries: ['models'] })
