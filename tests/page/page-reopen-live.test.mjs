import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { frogPost, resumeConversation } from './frog-post-fixture.mjs'

await runScenario(async ({ act, buildScenario, check, complete, dom, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  const game = frogPost({ session: { storedId: 'chat', exists: true, thisProfile: true } })
  buildScenario({ selected: game.id })
  scenario.connectionId = 'home'
  const studio = { connectionId: 'home', profile: 'default', targetProfile: 'hermretro' }
  scenario.routes = [studio]
  const ready = { ok: true, completed: true, state: 'ready', studio_route: true, profile_state: 'owned',
    installation: 'here', session: 'session', snapshot: 'files', operation: 'install' }
  const connect = { ...ready, state: 'connect', studio_route: false }
  let attach = Promise.withResolvers()
  const sessions = []
  let ambient = connect, routed = ready
  const calls = []
  scenario.byMethod['plugin.hermretro.first_run'] = () => ambient
  scenario.requestProfileHook = (route, method, params) => {
    assert.deepEqual(route, studio)
    calls.push(method)
    if (method === 'plugin.hermretro.first_run') return routed
    if (method === 'plugin.hermretro.status') return complete
    if (method === 'plugin.hermretro.games') return { ok: true, games: [game] }
    if (method === 'session.resume') return attach.promise
    if (method === 'plugin.hermretro.assets') return { ok: true, assets: [{ name: 'Frog', kind: 'sprite', path: 'frog.png' }] }
    if (method === 'model.options') {
      sessions.push(params.session_id)
      return { providers: [] }
    }
    return { ok: true }
  }
  const field = view => view.node.querySelector('textarea[aria-label="Message Hermes"]')
  const count = name => calls.filter(method => method === name).length
  const roster = () => scenario.calls.filter(([method]) => method === 'profileRoutes').length
  const view = await mount(page)
  await settle()
  check('only the verified library opens a draft and no profile catalog races resume', () => {
    assert.equal(count('session.resume'), 1)
    assert.equal(count('model.options'), 0)
    assert.ok(field(view) && !field(view).disabled)
  })
  await typeInto(field(view), 'A lantern in the cave')
  await act(async () => field(view).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
  check('typing and pressing Enter before attachment never sends', () => {
    assert.ok(view.node.querySelector('.cs-b-send').disabled)
    assert.equal(count('prompt.submit'), 0)
  })
  const resume = resumeConversation(() => [{ role: 'user', content: 'Start', timestamp: 1000 }])
  attach.resolve(resume({ session_id: 'chat' }))
  await settle()
  check('the attached conversation keeps edits and loads its own catalog', () => {
    assert.equal(field(view).value, 'A lantern in the cave')
    assert.ok(!view.node.querySelector('.cs-b-send').disabled)
    assert.deepEqual(sessions, ['rt-of-chat'])
    assert.equal(count('prompt.submit'), 0)
  })
  await typeInto(field(view), 'Use @Fro')
  await settle()
  assert.ok(view.node.querySelector('.cs-b-mention-row'))
  attach = Promise.withResolvers()
  await act(async () => emit({ type: 'session.replay_gap', session_id: 'rt-of-chat' }))
  await settle()
  await typeInto(field(view), 'A lantern in the cave')
  attach.resolve(resume({ session_id: 'chat' }))
  await settle()
  check('a replay gap retires the old mention and never asks for unrelated profile models', () => {
    assert.ok(!view.node.querySelector('.cs-b-mention'))
    assert.equal(field(view).value, 'A lantern in the cave')
    assert.deepEqual(sessions, ['rt-of-chat'])
  })
  await view.close()

  const wait = Promise.withResolvers()
  ambient = wait.promise
  const scans = roster()
  const again = await mount(page)
  await settle()
  check('warm verification overlaps the two reads and waits for the installing profile', () => {
    assert.equal(count('plugin.hermretro.first_run'), 2)
    assert.ok(!field(again))
    assert.equal(count('session.resume'), 2)
  })
  wait.resolve(connect)
  await settle()
  check('matching live evidence reopens without a full profile scan', () => {
    assert.equal(roster(), scans)
    assert.equal(field(again).value, 'A lantern in the cave')
  })
  await again.close()

  const previous = count('plugin.hermretro.first_run')
  routed = { ...ready, installation: 'another' }
  const replacement = await mount(page)
  await settle()
  check('a different installation triggers fresh discovery and cannot reopen the conversation', () => {
    assert.ok(roster() > scans)
    assert.ok(count('plugin.hermretro.first_run') >= previous + 2)
    assert.ok(!field(replacement))
  })
  await replacement.close()
  routed = ready
  const restored = await mount(page)
  await settle()
  assert.ok(field(restored))
  await restored.close()
  const slow = Promise.withResolvers()
  routed = slow.promise
  ambient = { ...connect, state: 'conflict' }
  const conflict = await mount(page)
  await settle()
  check('an ambient conflict wins without waiting for a stale route', () => {
    assert.match(conflict.node.textContent, /different profile/i)
    assert.ok(!field(conflict))
  })
  slow.resolve(ready)
  await settle()
  assert.ok(!field(conflict))
  await conflict.close()
}, { liveQueries: ['games', 'status', 'models', 'doctor'] })
