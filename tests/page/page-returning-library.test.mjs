import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { frogPost } from './frog-post-fixture.mjs'

await runScenario(async ({ act, buildScenario, check, complete, mount, page, scenario, settle }) => {
  const games = Array.from({ length: 500 }, (_, i) => frogPost({ title: 'Workshop ' + i, id: i.toString(16).padStart(12, '0') }))
  buildScenario({ selected: 'new' })
  scenario.storage.buildModel = { provider: 'anthropic', model: 'claude-sonnet-4-6', effort: 'high' }
  scenario.firstRun = { ok: true, state: 'ready', studio_route: true, profile_state: 'owned', session: 'mine',
    completed: true, installation: 'here', operation: 'one', snapshot: 'snap' }
  scenario.byMethod['plugin.hermretro.status'] = complete
  scenario.byMethod['plugin.hermretro.games'] = { ok: true, games }
  scenario.byMethod['model.options'] = {
    model: 'claude-sonnet-4-6', provider: 'anthropic', providers: [
      { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-sonnet-4-6'] },
      { slug: 'openai-codex', name: 'Codex', authenticated: true, models: ['gpt-5.4'] }
    ]
  }
  const reads = () => scenario.calls.filter(call => call.includes('model.options')).length
  const view = await mount(page)
  const select = async label => {
    await act(async () => [...view.node.querySelectorAll('nav button')].find(x => x.textContent === label).click())
    await settle()
  }
  await settle()
  check('a large library restores Build with two configured providers', () => {
    assert.ok(view.node.querySelector('.cs-b-new textarea'))
    assert.equal(scenario.storage.buildModel.effort, 'high')
    assert.ok(view.node.querySelector('.cs-b-mp-chip'))
    assert.equal(reads(), 1)
  })
  await select('Games')
  check('the library renders all 500 games', () => {
    const titles = [...view.node.querySelectorAll('.cs-gcard .info h3')].map(node => node.textContent)
    assert.equal(titles.filter(title => title.startsWith('Workshop ')).length, games.length)
    assert.ok(titles.includes('Workshop 499'))
  })
  await select('Build')
  check('switching pages reuses this visit’s model catalog', () => assert.equal(reads(), 1))
  await view.close()
  const again = await mount(page)
  await settle()
  check('a new visit can see changed provider settings', () => assert.equal(reads(), 2))
  await again.close()
}, { liveQueries: ['games', 'models', 'status', 'doctor'] })
