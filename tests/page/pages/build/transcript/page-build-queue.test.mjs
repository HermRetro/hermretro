import assert from 'node:assert/strict'
import { frogPost, resumeConversation } from '../../../frog-post-fixture.mjs'
import { runScenario } from '../../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  const clock = holdTimers()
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
  await send('Already delivered')
  await click('Send now', rows()[0])
  await settle()
  await click('Dismiss', rows()[0])
  check('an unconfirmed correction can be cleared without sending it again', () => {
    assert.equal(saved(), null)
    assert.equal(submitted.length, 4)
    assert.deepEqual(queued(), [])
  })

  const path = frog.projectRoot + '/assets/sprites/frog.png'
  scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [{ name: 'Frog sprite', path, kind: 'sprite' }] })
  await act(async () => view.node.querySelector('button[aria-label="Mention an asset"]').click())
  await settle()
  await act(async () => view.node.querySelector('.cs-b-mention-row').click())
  await click('Send', view.node.querySelector('.cs-b-comp'))
  await settle()
  check('an attachment-only reply shows its saved chip', () => {
    assert.match(rows()[0].querySelector('.cs-b-chip').textContent, /Frog sprite/)
    assert.equal(saved()[0].text, '')
  })

  const lost = { admission_id: 'lost', status: 'unknown' }
  pending = [lost]
  await event('session.info', { pending, running: false })
  await send('After the frog')
  check('a reply typed while paused stays behind the earlier local message', () => {
    assert.deepEqual(queued(), ['', 'After the frog'])
    assert.deepEqual(saved().map(item => item.text), ['', 'After the frog'])
    assert.equal(submitted.length, 4)
  })
  const normal = scenario.byMethod['prompt.submit']
  scenario.byMethod['prompt.resolve_unknown'] = () => { pending = []; return { status: 'terminal' } }
  scenario.byMethod['prompt.submit'] = params => { submitted.push(params); throw new Error('Connection lost') }
  await click('Continue', view.node.querySelector('.cs-b-card.warn'))
  await settle()
  check('a failed automatic send pauses the queue and keeps the full reply', () => {
    assert.equal(submitted.length, 5)
    assert.deepEqual(queued(), ['', 'After the frog'])
    assert.equal(saved()[0].attachments[0].path, path)
    assert.equal(saved()[0].retry, true)
    assert.deepEqual([...view.node.querySelectorAll('.cs-b-user.queued button:not([aria-label])')].map(b => b.textContent), ['Try again', 'Dismiss'])
  })
  scenario.byMethod['prompt.submit'] = normal
  await click('Try again', rows()[0])
  await settle()
  check('retry reuses the exact submission and the second reply waits', () => {
    assert.equal(submitted.length, 6)
    assert.deepEqual(submitted[5], submitted[4])
    assert.equal(submitted[5].text, 'About ' + path + ':\n')
    assert.deepEqual(queued(), ['After the frog'])
  })
  await event('message.complete')
  await settle()
  assert.equal(submitted.at(-1).text, 'After the frog')
  let rejectSubmit
  scenario.byMethod['prompt.submit'] = params => {
    submitted.push(params)
    return new Promise((resolve, reject) => { finish = resolve; rejectSubmit = reject })
  }
  await send('Turn in progress')
  await send('After reconnect')
  await send('Last reply')
  await event('message.complete')
  await event('message.start', { turn_id: 'early' })
  await act(async () => rejectSubmit(new Error('Lost acknowledgement')))
  await settle()
  check('a start before a lost receipt keeps the prompt and the running turn', () => {
    assert.ok(view.node.querySelector('.cs-b-comp button[aria-label="Stop"]'))
    assert.equal(users().at(-1), 'Turn in progress')
  })
  pending = [{ status: 'streaming', input_id: submitted.at(-1).submission_id }]
  await clock.fire()
  await settle()
  check('an open-request snapshot confirms the same submission without a retry', () => {
    assert.deepEqual(queued(), ['After reconnect', 'Last reply'])
    assert.equal(users().at(-1), 'Turn in progress')
  })
  pending = []
  await event('message.complete')
  await settle()
  assert.equal(submitted.at(-1).text, 'After reconnect')
  await event('session.replay_gap')
  await settle(60)
  await act(async () => finish({ status: 'streaming' }))
  await settle()
  check('a late receipt after reattaching removes only its reply and preserves the recovered transcript', () => {
    assert.deepEqual(queued(), ['Last reply'])
    assert.deepEqual(users(), ['Build the game'])
    assert.equal(saved().length, 1)
  })
  scenario.byMethod['prompt.submit'] = normal
  await event('message.complete')
  await settle()
  assert.deepEqual(submitted.slice(-3).map(call => call.text), ['Turn in progress', 'After reconnect', 'Last reply'])
  assert.equal(saved(), null)
  for (const source of ['poll', 'reopen', 'continue']) {
    const before = submitted.length
    await send('Interrupted ' + source)
    await send('Waiting ' + source)
    scenario.byMethod['prompt.submit'] = params => {
      submitted.push(params)
      return new Promise((resolve, reject) => { rejectSubmit = reject })
    }
    await event('message.complete')
    await event('message.start', { turn_id: source })
    await act(async () => rejectSubmit(new Error('Lost acknowledgement')))
    await settle()
    const interrupted = { ...lost, input_id: submitted.at(-1).submission_id }
    pending = [interrupted]
    scenario.byMethod['prompt.submit'] = normal
    scenario.byMethod['session.resume'] = params => ({ ...resume(params), running: false, pending })
    if (source === 'poll') await clock.fire()
    if (source === 'reopen') await event('session.replay_gap')
    if (source === 'continue') await event('session.info', { pending: [lost], running: false })
    await settle(60)
    const card = view.node.querySelector('.cs-b-card.warn')
    check(source + ' keeps the next reply paused until Continue', () => {
      assert.equal(submitted.length, before + 1)
      assert.ok(card)
      if (source !== 'continue') {
        assert.deepEqual(queued(), ['Waiting ' + source])
        assert.match(card.textContent, /send your waiting message/)
      }
    })
    await click('Continue', card)
    await settle()
    check(source + ' confirms the interrupted reply and sends only its successor', () => {
      assert.deepEqual(submitted.slice(before).map(call => call.text), ['Interrupted ' + source, 'Waiting ' + source])
      assert.equal(saved(), null)
    })
  }
  await view.close()
})
