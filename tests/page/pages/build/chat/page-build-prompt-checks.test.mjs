import assert from 'node:assert/strict'
import { frogPost } from '../../../frog-post-fixture.mjs'
import { runScenario } from '../../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, emit, holdTimers, mount, page, scenario, settle, typeInto, until }) => {
  const clock = holdTimers()
  const frog = frogPost({ session: { storedId: 'st-prompts' } })
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [frog], device: { hardwareEnabled: false, skipped: true } })
  const reads = []
  scenario.byMethod['session.resume'] = params => {
    if (!params.omit_messages) return { session_id: 'live', running: true, messages: [] }
    const read = Promise.withResolvers()
    reads.push(read)
    return read.promise
  }
  const view = await mount(page)
  await settle()
  const card = () => view.node.querySelector('[data-prompt="open"]')
  const event = (type, id) => act(async () => emit({ type, session_id: 'live', payload: { prompt_id: id } }))
  const approval = { method: 'approval', id: 'old', params: { description: 'Old approval' } }
  const question = { method: 'clarify', id: 'new', params: { question: 'Which colour?' } }
  await clock.fire()
  assert.equal(reads.length, 1)
  await event('approval.settled', 'old')
  await act(async () => reads[0].resolve({ running: true, open_requests: [approval, question] }))
  check('a settled approval never covers the open question in the same snapshot', () => {
    assert.match(card()?.textContent ?? '', /Which colour/)
    assert.ok(!view.node.querySelector('.cs-b-card.warn'))
  })
  await typeInto(card().querySelector('.cs-b-own'), 'Indigo')
  await until('confirmation read after settlement', () => reads.length === 2)
  await act(async () => reads[1].resolve({ running: true, open_requests: [question] }))
  check('confirmation keeps the answer being typed', () => {
    assert.equal(card().querySelector('.cs-b-own').value, 'Indigo')
  })
  await event('clarify.settled', 'new')
  check('settlement closes the question without sending an answer', () => {
    assert.ok(!card())
    assert.ok(!scenario.calls.some(([, method]) => ['approval.respond', 'clarify.lock', 'request.answer'].includes(method)))
  })
  await view.close()
})
