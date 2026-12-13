import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { frogPost } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, mount, page, scenario, settle, typeInto }) => {
  for (const fresh of [true, false]) {
    const game = frogPost()
    const label = fresh ? 'New Game' : 'First edit'
    buildScenario({ selected: fresh ? 'new' : game.id })
    scenario.games = answered({ games: fresh ? [] : [game], pending: [] })
    const choice = { provider: 'relay', model: 'workshop' }
    const offered = { ...choice, providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['workshop'] }] }
    const calls = []
    let catalog = offered
    let ready = Promise.withResolvers()
    scenario.byMethod['model.options'] = () => catalog
    scenario.byMethod['plugin.hermretro.build'] = ({ action }) => {
      calls.push(action)
      return action === 'prepare' ? ready.promise : { ok: true }
    }
    scenario.byMethod['session.create'] = params => {
      calls.push(['create', params.provider, params.model])
      return { session_id: 'live-' + fresh, stored_session_id: 'saved-' + fresh, info: params, messages: [] }
    }
    scenario.byMethod['prompt.submit'] = params => { calls.push(params.text); return { status: 'queued' } }
    const view = await mount(page)
    await settle()
    const box = () => view.node.querySelector(fresh ? '.cs-b-new textarea' : 'textarea[aria-label="Message Hermes"]')
    const send = () => view.node.querySelector(fresh ? '.cs-b-new .cs-b-send' : 'button[aria-label="Send"]')
    const click = async () => {
      await act(async () => { send().click(); send().click() })
      await settle()
    }
    const release = async result => {
      await act(async () => ready.resolve(result))
      await settle()
      ready = Promise.withResolvers()
    }
    await typeInto(box(), 'A little workshop')
    await click()
    check(label + ' waits once before creating a conversation', () => {
      assert.deepEqual(calls, ['prepare'])
      assert.equal(scenario.timeoutByMethod['plugin.hermretro.build'], 45_000)
    })
    await release({ ok: false, code: 'INSTALLING', error: 'Still installing' })
    check(label + ' keeps the draft through installer timeout', () => {
      assert.equal(box().value, 'A little workshop')
      assert.equal(send().disabled, false)
      assert.deepEqual(calls, ['prepare'])
      assert.match(scenario.notices.at(-1).message, /Still installing/)
    })
    const query = scenario.queryClient.getQueryCache().findAll().find(item => item.queryKey[1] === 'models' && item.isActive())
    await click()
    catalog = { providers: [] }
    await release({ ok: true, waited: false })
    check(label + ' retries after timeout with the post-install catalog even if the installer has exited', () => {
      assert.equal(box().value, 'A little workshop')
      assert.equal(send().disabled, true)
      assert.deepEqual(calls, ['prepare', 'prepare'])
    })
    catalog = offered
    await act(async () => query.fetch())
    await settle()
    await click()
    await release({ ok: false, code: 'INVALID', error: 'Unknown action.' })
    assert.match(scenario.notices.at(-1).message, /Restart Hermes/)
    await click()
    await release({})
    assert.deepEqual(calls, Array(4).fill('prepare'))
    await click()
    const stale = Promise.withResolvers()
    catalog = stale.promise
    const old = query.fetch().catch(() => {})
    catalog = { providers: [] }
    await release({ ok: true, waited: true })
    stale.resolve(offered)
    await old
    await settle()
    check(label + ' rechecks the provider after the installation', () => {
      assert.equal(box().value, 'A little workshop')
      assert.equal(send().disabled, true)
      assert.deepEqual(calls, Array(5).fill('prepare'))
    })
    catalog = offered
    await act(async () => query.fetch())
    await settle()
    await click()
    // The scheduled follow-up may advance the model revision while the installer runs.
    await act(async () => query.fetch())
    await release({ ok: true, waited: true })
    check(label + ' creates, binds and submits exactly once after a successful retry', () => {
      assert.deepEqual(calls, [...Array(6).fill('prepare'), ['create', 'relay', 'workshop'], fresh ? 'start' : 'bind', 'A little workshop'])
    })
    await view.close()
  }
}, { liveQueries: ['models'] })
