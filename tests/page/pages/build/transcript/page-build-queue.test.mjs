import assert from 'node:assert/strict'
import { frogPost, resumeConversation } from '../../../frog-post-fixture.mjs'
import { runScenario } from '../../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  const frog = frogPost()
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-queue' } }], device: { hardwareEnabled: false, skipped: true } })
  const runtime = 'rt-of-st-queue'
  const resume = resumeConversation(() => [{ role: 'user', content: 'Build the game', timestamp: 1000 }])
  const older = { admission_id: 'a', text: 'Add music', status: 'queued' }
  let pending = [older]
  scenario.byMethod['session.resume'] = params => ({ ...resume(params), running: true, pending })
  const submitted = []
  const steered = []
  let finish
  scenario.byMethod['prompt.submit'] = params => {
    submitted.push(params)
    return { status: 'queued', admission_id: params.submission_id }
  }
  scenario.byMethod['session.steer'] = params => {
    steered.push(params)
    return new Promise(resolve => { finish = resolve })
  }
  const view = await mount(page)
  await settle(60)
  const rows = () => [...view.node.querySelectorAll('.cs-b-user.queued')]
  const queued = () => rows().map(row => row.lastChild.textContent)
  const users = () => [...view.node.querySelectorAll('.cs-b-turn .cs-b-user')].map(row => row.textContent)
  const event = (type, payload = {}) => act(async () => emit({ type, session_id: runtime, payload }))
  const send = async text => {
    await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), text)
    await click('Send', view.node.querySelector('.cs-b-comp'))
    await settle()
  }
  const saved = () => Object.entries(scenario.storage).find(([key]) => key.startsWith('buildQueue:'))?.[1]
  await send('Draw clouds')
  await send('Add rain')
  await send('Draw clouds')
  check('new replies wait locally and the older Hermes message stays with Hermes', () => {
    assert.deepEqual(queued(), ['Add music', 'Draw clouds', 'Add rain', 'Draw clouds'])
    assert.deepEqual(saved().map(item => item.text), queued().slice(1))
    assert.ok(!rows()[0].querySelector('button'))
    assert.equal(submitted.length, 0)
  })
  await click('Send now', rows()[3])
  await act(async () => rows()[3].querySelector('button').click())
  await act(async () => finish({ status: 'queued' }))
  await settle()
  check('a double click sends just the selected copy into the running turn', () => {
    assert.deepEqual(steered, [{ session_id: runtime, text: 'Draw clouds' }])
    assert.deepEqual(queued(), ['Add music', 'Draw clouds', 'Add rain'])
    assert.deepEqual(users(), ['Build the game', 'Draw clouds'])
    assert.equal(view.node.querySelectorAll('.cs-b-turn').length, 1)
  })
  await click('Send now', rows()[1])
  await act(async () => finish({ status: 'rejected', delivered: false }))
  await settle()
  check('a definite refusal keeps the message in place for retry or normal delivery', () => {
    assert.equal(rows()[1].querySelector('button').textContent, 'Send now')
    assert.deepEqual(queued(), ['Add music', 'Draw clouds', 'Add rain'])
  })
  await event('message.complete', { text: 'Built.' })
  assert.equal(submitted.length, 0)
  pending = []
  await event('message.start', { turn_id: 'music' })
  const [key] = Object.keys(scenario.storage).filter(name => name.startsWith('buildQueue:'))
  await event('session.replay_gap')
  await settle(60)
  check('a reattach keeps saved replies without resubmitting them', () => {
    assert.deepEqual(scenario.storage[key].map(item => item.text), ['Draw clouds', 'Add rain'])
    assert.deepEqual(queued(), ['Draw clouds', 'Add rain'])
    assert.equal(submitted.length, 0)
  })
  await click('Send now', rows()[1])
  await event('message.complete', { text: 'Music done.' })
  assert.equal(submitted.length, 0)
  await act(async () => finish({ status: 'queued' }))
  await settle()
  check('a late success stays with its turn and the next reply starts once', () => {
    assert.deepEqual(users(), ['Build the game', 'Add rain', 'Draw clouds'])
    assert.deepEqual(submitted.map(call => call.text), ['Draw clouds'])
    assert.deepEqual(queued(), [])
    assert.equal(saved(), null)
  })
  await send('Use blue')
  await send('Use green')
  const ids = saved().map(item => item.submission)
  await event('message.complete')
  await settle()
  check('untouched replies run one at a time in order under their original submission ids', () => {
    assert.deepEqual(queued(), ['Use green'])
    assert.equal(submitted.at(-1).submission_id, ids[0])
  })
  await event('message.complete')
  await settle()
  assert.deepEqual(submitted.slice(1).map(call => call.submission_id), ids)
  scenario.byMethod['session.steer'] = () => { throw new Error('Connection lost') }
  await send('Slow down')
  await click('Send now', rows()[0])
  await event('message.complete')
  await settle()
  check('a lost steer acknowledgement requires a deliberate retry', () => {
    assert.deepEqual(queued(), ['Slow down'])
    assert.equal(rows()[0].querySelector('button').textContent, 'Try again')
    assert.equal(submitted.length, 3)
  })
  await click('Try again', rows()[0])
  await settle()
  assert.equal(submitted.at(-1).text, 'Slow down')
  await view.close()
})
