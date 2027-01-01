import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../../../aliases.mjs'

registerAliases()

const { emit, scenario } = await import('../../../sdk-stub.mjs')
const { answerBuildPrompt, sendBuildChat, stopBuildChat } = await import('#pages/build/chat/actions.js')
const { watchBuildChats } = await import('#pages/build/chat/events.js')
const { buildRuntime, BUILD_CHATS } = await import('#pages/build/chat/store.js')

const chat = () => BUILD_CHATS.get().game
const event = (type, payload = {}) => emit({ type, session_id: 'live', payload })
const waiting = { running: true, open_requests: [{ method: 'approval', id: 'ap-1' }] }

function polling(t) {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 10_000 })
  const reads = []
  scenario.appProfile = 'hermretro'
  scenario.byMethod['plugin.hermretro.build'] = { ok: true }
  scenario.byMethod['session.resume'] = params => {
    if (params.display_projection) return { session_id: 'live', running: true }
    const reply = Promise.withResolvers()
    reads.push({ ...reply, params })
    return reply.promise
  }
  const disposals = []
  watchBuildChats({ onDispose: dispose => disposals.push(dispose) })
  buildRuntime.set('live', 'game')
  BUILD_CHATS.set({ game: { runtime: 'live', items: [], segments: {} } })
  event('message.start')
  const dispose = () => disposals.splice(0).forEach(callback => callback())
  t.after(() => {
    dispose()
    BUILD_CHATS.set({})
    scenario.appProfile = undefined
    delete scenario.byMethod['plugin.hermretro.build']
    delete scenario.byMethod['session.resume']
  })
  const tick = async ms => {
    t.mock.timers.tick(ms)
    await new Promise(resolve => setImmediate(resolve))
  }
  return { reads, tick, dispose }
}

test('tool events during a slow read share one follow-up, then fast replies resume normal polling', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  assert.deepEqual(reads[0].params, { session_id: 'game', omit_messages: true })
  for (let i = 0; i < 10; i++) {
    event('tool.generating')
    await tick(1_500)
  }
  assert.equal(reads.length, 1)
  reads[0].resolve({ running: true, open_requests: [] })
  await tick(0)
  await tick(1)
  assert.equal(reads.length, 2)
  await tick(40)
  reads[1].resolve(waiting)
  await tick(0)
  assert.equal(chat().items[0].requestId, 'ap-1')
  await tick(3_999)
  assert.equal(reads.length, 2)
  await tick(1)
  assert.equal(reads.length, 3)
  reads[2].resolve({ running: false, open_requests: [] })
  await tick(0)
  assert.equal(chat().items[0].answered, 'answered elsewhere')
  assert.equal(chat().busy, false)
  await tick(30_000)
  assert.equal(reads.length, 3)
})

test('a tool event just before a reply keeps its original delay and cannot start a parallel read', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  await tick(600)
  event('tool.generating')
  await tick(400)
  reads[0].resolve({ running: true })
  await tick(0)
  await tick(799)
  assert.equal(reads.length, 1)
  await tick(1)
  assert.equal(reads.length, 2)
  event('tool.start', { name: 'example' })
  await tick(2_500)
  assert.equal(reads.length, 2)
  reads[1].resolve({ running: true })
  await tick(0)
  await tick(1)
  assert.equal(reads.length, 3)
  reads[2].resolve({ running: true })
  await tick(0)
  await tick(2_500)
  assert.equal(reads.length, 4)
})

test('a snapshot sent before an approval event cannot close the new card or end the turn', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  event('approval.request', { request_id: 'ap-1' })
  reads[0].resolve({ running: false, open_requests: [] })
  await tick(0)
  assert.equal(chat().items[0].answered, undefined)
  assert.ok(chat().busy && chat().waiting)
  await tick(1_200)
  assert.equal(reads.length, 2)
  reads[1].resolve(waiting)
  await tick(0)
  assert.equal(chat().items.length, 1)
  assert.equal(chat().items[0].answered, undefined)
})

test('answering the first card cannot let an older snapshot close a newer question', async t => {
  const { reads, tick } = polling(t)
  scenario.byMethod['approval.respond'] = { ok: true }
  t.after(() => { delete scenario.byMethod['approval.respond'] })
  event('approval.request', { request_id: 'ap-1' })
  await tick(1_200)
  event('clarify.request', { request_id: 'q-2' })
  await answerBuildPrompt('game', chat().items[0], 'deny')
  assert.equal(chat().items[0].answered, 'deny')

  reads[0].resolve(waiting)
  await tick(0)
  assert.equal(chat().items[1].answered, undefined)
  await tick(1)
  assert.equal(reads.length, 2)
  reads[1].resolve({ running: true, open_requests: [{ method: 'clarify', id: 'q-2' }] })
  await tick(0)
  assert.ok(chat().busy)
  assert.deepEqual(chat().items.filter(item => !item.answered).map(item => item.requestId), ['q-2'])
})

for (const method of ['approval', 'clarify']) {
  test(method + ' settled before its first snapshot never opens or blocks the next prompt', async t => {
    const { reads, tick } = polling(t)
    await tick(1_200)
    const id = method === 'approval' ? { prompt_id: 'closed' } : { request_id: 'closed' }
    await tick(600)
    event(method + '.settled', id)
    await tick(4_400)
    assert.equal(reads.length, 1)
    reads[0].resolve({ running: true, open_requests: [{ method, id: 'closed' }] })
    await tick(0)
    assert.equal(chat().items.length, 0)
    await tick(1)
    assert.equal(reads.length, 2)
    // An older replay is ignored by the event reducer. It must not hide a current request.
    emit({ type: 'tool.generating', session_id: 'live', seq: 3 })
    emit({ type: 'approval.settled', session_id: 'live', seq: 2, payload: { prompt_id: 'ap-1' } })
    reads[1].resolve(waiting)
    await tick(0)
    assert.ok(chat().waiting)
    assert.equal(chat().items[0].requestId, 'ap-1')
    event('approval.settled', { prompt_id: 'ap-1' })
    assert.ok(!chat().waiting)
  })
}

test('a retry allows a slow gateway the full Desktop request deadline', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  const first = scenario.timeoutByMethod['session.resume']
  await tick(first)
  await tick(4_000)
  assert.equal(reads.length, 2)
  assert.equal(scenario.timeoutByMethod['session.resume'], 30_000)
  await tick(25_000)
  reads[1].resolve(waiting)
  await tick(0)
  assert.ok(chat().waiting)
  assert.equal(chat().unreachable, 0)
  reads[0].resolve({ running: false })
  await tick(0)
  assert.ok(chat().busy && chat().waiting)
})

test('a dropped read times out without events, retries, and cannot overwrite a newer approval', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  const timeout = scenario.timeoutByMethod['session.resume']
  assert.ok(timeout > 15_000 && timeout <= 30_000)
  await tick(timeout)
  assert.equal(chat().unreachable, 1)
  await tick(4_000)
  assert.equal(reads.length, 2)
  reads[1].resolve(waiting)
  await tick(0)
  assert.equal(chat().unreachable, 0)
  assert.ok(chat().waiting)
  reads[0].resolve({ running: true, open_requests: [] })
  await tick(0)
  assert.equal(chat().items[0].answered, undefined)
  await tick(4_000)
  assert.equal(reads.length, 3)
})

test('a new turn polls independently and a previous failure cannot count against it', async t => {
  const { reads, tick, dispose } = polling(t)
  await tick(1_200)
  event('message.complete')
  event('message.start')
  await tick(1_200)
  assert.equal(reads.length, 2)
  reads[0].reject(new Error('disconnected'))
  await tick(0)
  assert.equal(chat().unreachable ?? 0, 0)
  event('tool.generating')
  await tick(2_000)
  assert.equal(reads.length, 2)
  dispose()
  await tick(60_000)
  reads[1].resolve(waiting)
  await tick(0)
  assert.equal(reads.length, 2)
  assert.equal(chat().unreachable ?? 0, 0)
  assert.equal(chat().runtime, null)
  assert.ok(!chat().waiting)
})

test('reattaching to the same runtime restores polling while its old read is still outstanding', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  event('session.replay_gap')
  await tick(0)
  assert.equal(chat().runtime, 'live')
  await tick(1_200)
  assert.equal(reads.length, 2)
  reads[0].reject(new Error('old connection'))
  await tick(0)
  assert.equal(chat().unreachable, 0)
  reads[1].resolve(waiting)
  await tick(0)
  assert.ok(chat().waiting)
  assert.equal(chat().items[0].requestId, 'ap-1')
})

test('a stream of events cannot pile up dropped reads, and polling recovers after repeated misses', async t => {
  const { reads, tick } = polling(t)
  for (let i = 0; i < 20; i++) {
    event('tool.generating')
    await tick(1_500)
  }
  assert.equal(reads.length, 2)
  assert.equal(chat().unreachable, 1)
  reads[1].reject(new Error('offline'))
  await tick(0)
  await tick(1_200)
  assert.equal(reads.length, 3)
  reads[2].reject(new Error('offline'))
  await tick(0)
  assert.equal(chat().unreachable, 3)
  await tick(15_999)
  assert.equal(reads.length, 3)
  await tick(1)
  assert.equal(reads.length, 4)
  reads[3].resolve(waiting)
  await tick(0)
  assert.equal(chat().unreachable, 0)
  assert.ok(chat().waiting)
})

test('Stop times out locally and a late failure cannot stop another turn', async t => {
  const { tick } = polling(t)
  const receipt = Promise.withResolvers()
  scenario.byMethod['session.interrupt'] = () => receipt.promise
  t.after(() => { delete scenario.byMethod['session.interrupt'] })
  const pending = stopBuildChat('game')
  await tick(9_999)
  assert.ok(chat().busy && chat().stopping)
  await tick(1)
  assert.ok(chat().busy && !chat().stopping)
  event('message.complete')
  event('message.start', { turn_id: 'next' })
  receipt.reject(new Error('Too late'))
  await pending
  assert.ok(chat().busy && !chat().stopping)
  assert.equal(chat().turn, 'next')
})

test('an idle snapshot after losing contact restores the actual reply before going idle', async t => {
  const { reads, tick } = polling(t)
  await tick(1_200)
  reads[0].reject(new Error('Offline'))
  await tick(0)
  await tick(4_000)
  assert.equal(reads.length, 2)
  const resume = scenario.byMethod['session.resume']
  scenario.byMethod['session.resume'] = params => params.display_projection
    ? { session_id: 'fresh', running: false, messages: [
        { role: 'user', content: 'Build it' }, { role: 'assistant', content: 'Finished while offline.' }
      ] }
    : resume(params)
  reads[1].resolve({ running: false })
  await tick(0)
  assert.equal(chat().runtime, 'fresh')
  assert.ok(!chat().busy)
  assert.ok(chat().items.some(item => item.text === 'Finished while offline.'))
  await tick(20_000)
  assert.equal(reads.length, 2)
})

test('a lost model change never submits on the previous provider', async t => {
  const { tick } = polling(t)
  event('message.complete')
  const calls = []
  const deferred = Promise.withResolvers()
  scenario.byMethod['config.set'] = () => deferred.promise
  scenario.byMethod['prompt.submit'] = params => { calls.push(params); return { ok: true } }
  t.after(() => {
    delete scenario.byMethod['config.set']
    delete scenario.byMethod['prompt.submit']
  })
  BUILD_CHATS.set({ game: { ...chat(), heldPick: { model: 'next', provider: 'another' } } })
  const pending = sendBuildChat('game', 'Wait for the new model')
  await tick(30_000)
  await pending
  assert.deepEqual(calls, [])
  assert.equal(chat().failedTurn[1].resend.text, 'Wait for the new model')
  deferred.resolve({ ok: true })
  await tick(0)
  assert.deepEqual(calls, [])
})

test('a reload offers one manual retry and a matching history receipt retires it', async t => {
  polling(t)
  event('message.complete')
  const { keepDelivery, restoreDelivery } = await import('#pages/build/chat/delivery.js')
  const data = new Map()
  const ctx = { workspace: 'local', storage: data }
  const resend = { submission: 'same-id', text: 'Add a cat', shown: 'Add a cat', attachments: [{ name: 'Cat', path: 'cat.png' }] }
  const clearOld = keepDelivery(ctx, 'game', { ...resend, submission: 'old' })
  keepDelivery(ctx, 'game', resend)
  clearOld()
  restoreDelivery({ ...ctx, workspace: 'another' }, 'game')
  assert.ok(!chat().failedTurn)
  restoreDelivery(ctx, 'game')
  restoreDelivery(ctx, 'game')
  assert.deepEqual(chat().failedTurn[1].resend, resend)
  assert.equal(chat().items.filter(item => item.kind === 'user').length, 1)
  const user = { kind: 'user', text: 'Add a cat', submission: 'same-id' }
  BUILD_CHATS.set({ game: { ...chat(), items: [user], failedTurn: null, historyReceipts: new Set(['same-id']) } })
  restoreDelivery(ctx, 'game')
  assert.deepEqual(chat().items, [user])
  assert.deepEqual([...data.values()], [null])
})

test('the next queued submit ignores a stale idle snapshot and late frames from the previous turn', async t => {
  const { reads, tick } = polling(t)
  const { queueReply } = await import('#pages/build/chat/queue.js')
  const ctx = { workspace: 'late', storage: new Map() }
  const receipt = Promise.withResolvers()
  const submitted = []
  scenario.byMethod['prompt.submit'] = params => { submitted.push(params.text); return receipt.promise }
  t.after(() => { delete scenario.byMethod['prompt.submit'] })
  event('message.start', { turn_id: 'old' })
  queueReply(ctx, 'game', 'Second', [], () => {})
  queueReply(ctx, 'game', 'Third', [], () => {})
  event('message.complete', { turn_id: 'old' })
  await tick(1_200)
  reads[0].resolve({ running: false })
  await tick(0)
  assert.ok(chat().busy)
  event('message.start', { turn_id: 'old' })
  event('message.complete', { turn_id: 'old', status: 'error' })
  assert.ok(chat().busy)
  receipt.resolve({ status: 'started' })
  await tick(0)
  event('message.start', { turn_id: 'second' })
  event('message.delta', { turn_id: 'old', text: 'Old words' })
  event('approval.request', { turn_id: 'old', request_id: 'old-card' })
  event('error', { turn_id: 'old', message: 'Old error' })
  assert.ok(chat().busy && !chat().waiting && !chat().reply)
  assert.deepEqual(submitted, ['Second'])
  event('message.complete', { turn_id: 'second' })
  await tick(0)
  assert.deepEqual(submitted, ['Second', 'Third'])
})

test('reloading an edit restores the scratch text without copying the image or releasing the queue', async t => {
  polling(t)
  const { beginEdit, changeReply, queueReply, restoreQueue, updateEdit } = await import('#pages/build/chat/queue.js')
  const ctx = { workspace: 'queue', storage: new Map() }
  const ref = { path: 'art/frame.png', name: 'Frame', key: 'mark:1', detail: 'Look at the sky.' }
  queueReply(ctx, 'game', 'Before', [{ ...ref, image: 'data:image/png;base64,AA==', file: 'private' }], () => {})
  const row = chat().outbox.rows[0]
  const key = chat().outbox.key
  beginEdit('game', row)
  updateEdit('game', chat().editing, 'After')
  assert.deepEqual(ctx.storage.get(key)[0].attachments, [ref])
  assert.equal(ctx.storage.get(key)[0].text, 'Before')
  assert.ok(!JSON.stringify([...ctx.storage.values()]).includes('private'))
  BUILD_CHATS.set({ game: { runtime: 'live', items: [], busy: false } })
  restoreQueue(ctx, 'game')
  assert.equal(chat().editing.text.get(), 'After')
  assert.equal(chat().outbox.rows[0].text, 'Before')
  changeReply('game', chat().outbox.rows[0], 'edit')
  assert.equal(chat().editing, null)
  assert.equal(ctx.storage.get(key)[0].text, 'After')
  assert.equal(ctx.storage.get(key)[0].submission, row.submission)
  assert.equal(ctx.storage.get(key)[0].paused, true)
  assert.deepEqual(chat().outbox.rows[0].attachments, [ref])
})

test('a full delivery store leaves the composer and attachments available for retry', async t => {
  polling(t)
  BUILD_CHATS.set({ game: { runtime: 'live', items: [], segments: {}, busy: false } })
  const storage = new Map()
  const ctx = { workspace: 'delivery', storage }
  const attachments = [{ path: 'art/sky.png', name: 'Sky' }]
  const draft = { text: 'Clouds', attachments }
  storage.set('draft', draft)
  const submit = t.mock.fn(() => ({ ok: true }))
  scenario.byMethod['prompt.submit'] = submit
  t.after(() => { delete scenario.byMethod['prompt.submit'] })
  const send = () => sendBuildChat('game', draft.text, draft.text, attachments, {
    ctx, onAccepted: () => storage.delete('draft')
  })
  storage.set = (key, value) => {
    if (key.startsWith('buildDelivery:')) throw new Error('quota')
    Map.prototype.set.call(storage, key, value)
  }
  assert.equal(await send(), false)
  assert.equal(storage.get('draft'), draft)
  assert.equal(submit.mock.callCount(), 0)
  assert.deepEqual(chat().items, [])
  delete storage.set
  await send()
  assert.equal(submit.mock.callCount(), 1)
  assert.equal(storage.has('draft'), false)
})

test('a reply cannot overtake a direct message with a missing receipt on reload', async t => {
  polling(t)
  const { keepDelivery, restoreDelivery } = await import('#pages/build/chat/delivery.js')
  const { queueReply, restoreQueue } = await import('#pages/build/chat/queue.js')
  const ctx = { workspace: 'delivery', storage: new Map() }
  keepDelivery(ctx, 'game', { submission: 'initial', text: 'Sky', shown: 'Sky', attachments: [] })
  queueReply(ctx, 'game', 'Stars', [], () => {})
  BUILD_CHATS.set({ game: { runtime: 'live', items: [], busy: false } })
  restoreDelivery(ctx, 'game')
  restoreQueue(ctx, 'game')
  assert.equal(chat().failedTurn[1].resend.submission, 'initial')
  assert.equal(chat().outbox.rows[0].paused, true)
  assert.equal(ctx.storage.get(chat().outbox.key)[0].paused, true)
  assert.equal(chat().busy, false)
})

test('a refused Resume and a late Resume after another Stop both leave the queue paused', async t => {
  polling(t)
  const { resumeQueue } = await import('#pages/build/chat/stop.js')
  const { queueReply } = await import('#pages/build/chat/queue.js')
  queueReply({ workspace: 'hold', storage: new Map() }, 'game', 'Clouds', [], () => {})
  scenario.byMethod['session.interrupt'] = () => ({ ok: true })
  scenario.byMethod['prompt.resume_queue'] = () => ({ status: 'rejected' })
  t.after(() => {
    delete scenario.byMethod['session.interrupt']
    delete scenario.byMethod['prompt.resume_queue']
  })
  await stopBuildChat('game')
  event('session.info', { queue_held: true })
  event('message.complete', { status: 'interrupted' })
  await resumeQueue('game')
  assert.ok(chat().queueHeld && chat().outbox.rows[0].paused)
  const receipt = Promise.withResolvers()
  scenario.byMethod['prompt.resume_queue'] = () => receipt.promise
  const pending = resumeQueue('game')
  event('message.start', { turn_id: 'next' })
  await stopBuildChat('game')
  event('message.complete', { turn_id: 'next', status: 'interrupted' })
  receipt.resolve({ ok: true })
  await pending
  assert.ok(chat().queueHeld && chat().outbox.rows[0].paused)
  assert.equal(chat().resuming, false)
})

test('a stale cost question cannot approve another choice or release queued replies', async t => {
  const { tick } = polling(t)
  const { applyBuildPick, cancelBuildPick, pickBuildModel } = await import('#pages/build/chat/model-pick.js')
  const { queueReply } = await import('#pages/build/chat/queue.js')
  const first = Promise.withResolvers()
  const calls = []
  scenario.byMethod['config.set'] = params => {
    calls.push(params)
    if (calls.length === 1) return first.promise
    return { confirm_required: true, confirm_message: params.value }
  }
  t.after(() => { delete scenario.byMethod['config.set'] })
  const choose = model => pickBuildModel('game', { provider: 'test', model })
  queueReply({ workspace: 'models', storage: new Map() }, 'game', 'Stars', [], () => {})
  await choose('first')
  event('message.complete')
  await choose('second')
  first.resolve({ confirm_required: true, confirm_message: 'Old question' })
  await tick(0)
  const question = chat().pickConfirm
  assert.match(question.message, /^second /)
  await choose('third')
  assert.match(chat().pickConfirm.message, /^third /)
  await applyBuildPick('game', question)
  cancelBuildPick('game', question)
  assert.equal(calls.length, 3)
  assert.ok(calls.every(call => !call.confirm_expensive_model))
  assert.equal(chat().heldPick.model, 'third')
  assert.equal(chat().busy, false)
  cancelBuildPick('game', chat().pickConfirm)
  assert.equal(chat().outbox.rows[0].paused, true)
  assert.equal(chat().busy, false)
})
