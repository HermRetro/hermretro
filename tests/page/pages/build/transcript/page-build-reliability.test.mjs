import assert from 'node:assert/strict'
import { frogPost, resumeConversation } from '../../../frog-post-fixture.mjs'
import { runScenario } from '../../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, key, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  const frog = frogPost()
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-game' } }], device: { hardwareEnabled: false, skipped: true } })
  const runtime = 'rt-of-st-game'
  const resume = resumeConversation(() => [{ role: 'user', content: 'Build the game', timestamp: 1000 }])
  let running = true
  scenario.byMethod['session.resume'] = params => ({ ...resume(params), running, pending: [] })
  const submitted = []
  const interrupts = []
  const receipt = Promise.withResolvers()
  scenario.byMethod['session.interrupt'] = params => {
    interrupts.push(params)
    return receipt.promise
  }
  scenario.byMethod['prompt.submit'] = params => {
    submitted.push(params)
    return { status: 'started' }
  }
  const view = await mount(page)
  await settle(60)
  const rows = () => [...view.node.querySelectorAll('.cs-b-user.queued')]
  const saved = () => Object.entries(scenario.storage).find(([key]) => key.startsWith('buildQueue:'))?.[1]
  const event = (type, payload = {}) => act(async () => emit({ type, session_id: runtime, payload }))
  const send = async text => {
    await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), text)
    await click('Send', view.node.querySelector('.cs-b-comp'))
    await settle()
  }
  const press = async (row, label) => act(async () => row.querySelector('button[aria-label="' + label + '"]').click())
  await send('Draw clouds')
  await send('Add rain')
  await send('Build again')
  const first = saved()[0].submission
  await press(rows()[0], 'Move down')
  await press(rows()[2], 'Remove queued message')
  await press(rows()[1], 'Edit queued message')
  await typeInto(rows()[1].querySelector('textarea'), 'Draw taller clouds')
  await click('Save', rows()[1])
  check('reordering, removing and editing preserve identity and never interrupt a running turn', () => {
    assert.deepEqual(saved().map(row => row.text), ['Add rain', 'Draw taller clouds'])
    assert.equal(saved()[1].submission, first)
    assert.equal(submitted.length, 0)
  })
  const stop = view.node.querySelector('button[aria-label="Stop"]')
  await act(async () => { stop.click(); stop.click() })
  check('Stop is single-flight and parks the queue before any receipt', () => {
    assert.deepEqual(interrupts, [{ session_id: runtime, hold_queue: true }])
    assert.ok(view.node.querySelector('button[aria-label="Stopping…"]').disabled)
    assert.ok(saved().every(row => row.paused))
  })
  await act(async () => receipt.resolve({ ok: true }))
  await settle()
  check('the acknowledgement alone does not declare the turn stopped', () => {
    assert.ok(view.node.querySelector('button[aria-label="Stopping…"]'))
    assert.equal(submitted.length, 0)
  })
  running = false
  await event('message.complete', { status: 'interrupted' })
  await event('session.replay_gap')
  await settle(60)
  check('a replay gap cannot silently release stopped messages', () => {
    assert.equal(submitted.length, 0)
    assert.ok(saved().every(row => row.paused))
    assert.ok(rows().every(row => row.textContent.includes('Paused')))
  })
  await click('Resume queue', view.node)
  await settle()
  check('Resume starts only the next message', () => {
    assert.deepEqual(submitted.map(call => call.text), ['Add rain'])
    assert.equal(saved().length, 1)
  })
  await event('message.complete')
  await settle()
  assert.equal(submitted[1].submission_id, first)
  await event('message.complete')
  running = true
  const submit = scenario.byMethod['prompt.submit']
  const lost = Promise.withResolvers()
  scenario.byMethod['prompt.submit'] = params => { submitted.push(params); return lost.promise }
  await send('Add snow')
  await event('message.start', { turn_id: 'snow' })
  await act(async () => lost.reject(new Error('Connection lost')))
  await settle()
  check('a late submit error cannot end a turn that already started', () => {
    assert.ok(view.node.querySelector('button[aria-label="Stop"]'))
    assert.ok(!view.node.querySelector('.cs-b-card.bad'))
  })
  scenario.byMethod['session.interrupt'] = () => { throw new Error('Offline') }
  await press(view.node, 'Stop')
  await settle()
  check('a rejected Stop remains available and does not report success', () => {
    assert.ok(view.node.querySelector('button[aria-label="Stop"]'))
    assert.equal(submitted.length, 3)
  })
  await event('message.complete', { turn_id: 'snow' })
  scenario.byMethod['prompt.submit'] = submit
  const resumes = []
  scenario.byMethod['prompt.resume_queue'] = params => { resumes.push(params); return { ok: true } }
  await event('session.info', { queue_held: true, pending: [{ status: 'queued', text: 'Older reply' }] })
  await send('After Hermes')
  await click('Resume queue', view.node)
  await settle()
  check('Resume asks Hermes to release its messages before the local queue', () => {
    assert.deepEqual(resumes, [{ session_id: runtime }])
    assert.equal(submitted.length, 3)
    assert.equal(saved()[0].text, 'After Hermes')
  })
  await event('message.start', { turn_id: 'older' })
  await event('message.complete', { turn_id: 'older' })
  await settle()
  assert.equal(submitted[3].text, 'After Hermes')

  await send('Change the clouds')
  await send('Add wind')
  const original = saved()[0].submission
  const editor = () => view.node.querySelector('.cs-b-user.queued textarea')
  await press(rows()[0], 'Edit queued message')
  await typeInto(editor(), 'Smaller clouds')
  await key('keydown', 'Escape', editor())
  check('Escape keeps the original wording', () => {
    assert.ok(!editor(), 'queued editor closed')
    assert.equal(saved()[0].text, 'Change the clouds')
  })
  await press(rows()[0], 'Edit queued message')
  await typeInto(editor(), 'Larger clouds')
  running = false
  await event('session.replay_gap')
  await settle(60)
  check('a turn finishing during a reconnect leaves the editor open with the unsaved changes', () => {
    assert.equal(editor()?.value, 'Larger clouds')
    assert.equal(saved()[0].text, 'Change the clouds')
    assert.equal(submitted.length, 4)
  })
  await act(async () => editor().dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true })))
  check('saving after a turn finished does not send a message without Resume', () => {
    assert.ok(!editor(), 'queued editor closed')
    assert.equal(saved()[0].text, 'Larger clouds')
    assert.equal(saved()[0].submission, original)
    assert.ok(saved().every(row => row.paused))
    assert.equal(submitted.length, 4)
  })
  scenario.byMethod['prompt.submit'] = params => { submitted.push(params); return { status: 'rejected' } }
  await click('Resume queue', view.node)
  await settle()
  await click('Dismiss', rows()[0])
  check('a rejected message can be dismissed without releasing its successor', () => {
    assert.equal(submitted.length, 5)
    assert.equal(submitted[4].submission_id, original)
    assert.equal(saved().length, 1)
    assert.equal(saved()[0].text, 'Add wind')
    assert.ok(saved()[0].paused)
  })
  scenario.byMethod['prompt.submit'] = submit
  await click('Resume queue', view.node)
  await settle()
  assert.deepEqual(submitted.slice(4).map(row => row.text), ['Larger clouds', 'Add wind'])
  await view.close()
})
