import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ buildScenario, scenario, page, act, mount, settle, typeInto, check, answered, holdTimers }) => {
  const clock = holdTimers()
  buildScenario({ selected: 'new' })
  scenario.games = answered({ games: [], pending: [] })
  scenario.firstRun = {
    ok: true, state: 'installing', installation: 'here', snapshot: 'studio', session: 'first', operation: 'install',
    studio_route: true, profile_state: 'owned', completed: false, admitted: true, build_ready: true,
    provider_decision: 'imported', provider_ids: ['chosen'], image_decision: 'skipped'
  }
  let offline = true
  scenario.byMethod['plugin.hermretro.install'] = () => offline
    ? { ok: false, code: 'UNAVAILABLE', error: 'Installer unavailable' }
    : { ok: true, install: { state: 'cancelled', run_id: 'install' } }
  const old = { provider: 'old', model: 'script' }
  scenario.storage.buildModel = old
  scenario.models = answered({ ...old, providers: ['old', 'chosen'].map(slug => ({
    slug, name: slug.toUpperCase(), authenticated: slug !== 'old', models: ['script']
  })) })
  const created = []
  scenario.byMethod['session.create'] = params => {
    created.push(params.provider)
    return { session_id: 'runtime', stored_session_id: 'started', info: params, messages: [] }
  }
  scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
  scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
  const view = await mount(page)
  await settle()
  const press = selector => act(async () => view.node.querySelector(selector).click())
  assert.match(view.node.textContent, /Check setup/)
  await typeInto(view.node.querySelector('textarea[aria-label="Your game idea"]'), 'A tower on the moon')
  await press('.cs-b-new .cs-b-send')
  await settle()
  check('the first failed install read cannot route a game to an unavailable saved model', () => {
    assert.deepEqual(created, [])
  })
  await press('.cs-b-mp-chip')
  assert.deepEqual([...view.node.querySelectorAll('.cs-b-mp-prov')].map(row => row.getAttribute('aria-label')), ['CHOSEN'])
  await press('.cs-b-mp-row[title="script · CHOSEN"]')
  await press('.cs-b-new .cs-b-send')
  await settle()
  assert.deepEqual(created, ['chosen'])
  const selected = Object.keys(scenario.storage).find(name => name.startsWith('buildSelected:'))
  assert.equal(scenario.storage[selected], 'pending:started')
  offline = false
  await clock.fire()
  await settle()
  check('status recovery leaves the newly started conversation selected', () => {
    assert.match(view.node.textContent, /Paused/)
    assert.equal(scenario.storage[selected], 'pending:started')
    assert.ok(!view.node.querySelector('.cs-b-new'))
    assert.deepEqual(created, ['chosen'])
  })
  await act(async () => { scenario.gateway = 'closed' })
  const installing = scenario.firstRun
  scenario.firstRun = { ok: false, code: 'STATE_UNAVAILABLE', error: 'Setup unavailable' }
  await act(async () => { scenario.gateway = 'open' })
  await settle()
  check('an unavailable setup record cannot reopen Build from the disconnected gateway', () => {
    assert.ok(!view.node.querySelector('.cs-b-body'))
    assert.ok(!view.node.querySelector('nav[aria-label="Studio pages"]'))
  })
  scenario.firstRun = installing
  await clock.fire()
  await settle()
  check('a new setup confirmation restores the conversation', () => {
    assert.ok(view.node.querySelector('.cs-b-body'))
    assert.equal(scenario.storage[selected], 'pending:started')
  })
  await view.close()
})
