import assert from 'node:assert/strict'

import { frogPost } from '../../frog-post-fixture.mjs'
import { runScenario } from '../../harness.mjs'

const ALL = ['brief', 'style', 'art', 'level', 'levels', 'presentation', 'title', 'cover', 'proposal', 'compare', 'sound']
const brief = { title: 'Frog Post', summary: 'Deliver letters.', plays: ['Hop'], details: [], controls: [] }
const saved = [
  { kind: 'question', topic: 'How?', value: 'Hop', by: 'user' },
  { kind: 'note', topic: 'Pace', value: 'A short break at each bank', by: 'agent' }
]

await runScenario(async ({ act, answered, buildScenario, check, click, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  let review = 0
  const session = (fields) => ({
    all: ALL, guided: true, continuous: true, ahead: true, delegated: [], audio: {}, approved: ['brief'], shown: null,
    review: ++review, questions: [], choices: [], building: false, sheet: [], cards: { brief }, picked: {}, tasks: [],
    decisions: saved, history: [{ ...saved[0], value: 'Swim' }], ...fields
  })
  const frog = frogPost({ session: { storedId: 'st-frog' } })
  buildScenario({ selected: frog.id })
  let plan = session({
    questions: ['How?', 'Where?', 'When?'],
    choices: [[{ name: 'Swim' }, { name: 'Hop', recommended: true, note: 'Land on small pads.' }], [], []]
  })
  const update = () => {
    scenario.games = answered({ games: [{ ...frog, stages: plan }], device: { hardwareEnabled: false, skipped: true } })
  }
  update()
  const log = []
  let stale = false
  scenario.byMethod['session.resume'] = () => ({
    session_id: 'rt-frog', running: false,
    messages: [{ role: 'user', content: 'Make deliveries easier.', timestamp: 1000 }]
  })
  scenario.byMethod['prompt.submit'] = ({ text }) => { log.push({ text }); return { ok: true } }
  scenario.byMethod['plugin.hermretro.build'] = (params) => {
    if (params.action === 'plan') return { ok: true, plan }
    if (params.action === 'prepare') return { ok: true }
    log.push(params)
    if (stale) return { ok: false, code: 'STALE', error: 'That decision changed.' }
    if (params.action === 'preferences') plan = session({ building: true, delegated: params.skip })
    if (params.action === 'revisit') plan = session({ questions: ['How?'], choices: [[{ name: 'Hop' }]] })
    if (['approve', 'answer', 'withdraw'].includes(params.action)) plan = session({ building: true })
    return { ok: true }
  }
  const view = await mount(page)
  const find = (selector) => view.node.querySelector(selector)
  const card = () => find('.cs-gd-review')
  const press = async (text, scope = card()) => { await click(text, scope); await settle(40) }
  const reply = async (fields) => {
    await act(async () => emit({ type: 'message.start', session_id: 'rt-frog', payload: { turn_id: 'turn-' + review } }))
    plan = session(fields)
    update()
    await act(async () => emit({ type: 'message.complete', session_id: 'rt-frog', payload: { text: 'Okay.' } }))
    await settle(60)
  }
  await settle(50)
  check('recommendations have a reason, do not preselect, and imply no fixed sequence', () => {
    assert.match(card().textContent, /HopRecommendedLand on small pads/)
    assert.equal(card().querySelector('.go').disabled, true)
    assert.ok(!find('[aria-label="Guided steps"]'), 'Guided has no fixed step list')
  })
  await act(async () => find('.cs-gd-answers button:nth-child(2)').click())
  await press('Next')
  await typeInto(find('.cs-gd-answers textarea'), 'River')
  await press('Next')
  await press('Back')
  await press('Next')
  check('no model calls or writes between questions', () => assert.deepEqual(log, []))
  await press('Decide for me')
  check('a single answer batch saves choice, free text and delegation before the combined reply', () => {
    assert.equal(log.length, 2)
    assert.equal(log[0].action, 'answer')
    assert.equal(log[0].review, 1)
    assert.equal(log[0].stored, 'st-frog')
    assert.deepEqual(log[0].answers, [1, 'River', null])
    assert.equal(log[1].text, 'How?\nHop\n\nWhere?\nRiver\n\nWhen?\nYou decide.')
  })
  const topics = ['Route design', 'Rivals', 'Jump feel']
  const draft = { shown: 'brief', cards: { brief: { ...brief, topics } }, delegatedTopics: ['Jump feel'] }
  await reply(draft)
  log.length = 0
  const toggles = () => [...card().querySelectorAll('.cs-gd-topics button[aria-pressed]')]
  const state = () => toggles().map(button => button.getAttribute('aria-pressed'))
  check('the brief keeps delegated topics separate from open ones', () => {
    assert.deepEqual(state(), ['true', 'true', 'false'])
  })
  await press('Rivals')
  await typeInto(find('.cs-gd-add-topic input'), 'Pond   palette')
  await act(async () => find('.cs-gd-add-topic button').click())
  await typeInto(find('.cs-gd-add-topic input'), 'pond palette')
  await act(async () => find('.cs-gd-add-topic button').click())
  check('toggling, adding and deduplicating choices stay local', () => {
    assert.deepEqual(state(), ['true', 'false', 'false', 'true'])
    assert.deepEqual(log, [])
  })
  await press('Pond palette')
  await typeInto(find('.cs-gd-add-topic input'), '  Weather  ')
  await press('Approve brief')
  check('one approval keeps a typed topic, leaves unchecked topics out and tells the agent', () => {
    assert.equal(log.length, 2)
    assert.equal(log[0].action, 'approve')
    assert.deepEqual(log[0].topics, ['Route design', 'Weather'])
    assert.equal(log[1].text, 'Approved: brief (ask me about Route design, Weather).')
  })
  await reply({ building: true, openTopics: ['Route design', 'Weather'] })
  check('open choices remain available when the agent pauses without posting tasks', () => {
    assert.match(card().textContent, /Ask nowRoute designWeather/)
  })
  log.length = 0
  await press('Weather')
  check('the player can bring one choice forward without approving or withdrawing anything', () => {
    assert.deepEqual(log, [{ text: 'Ask me about Weather now with examples from my game.' }])
  })
  await reply(draft)
  await press('Finish for me')
  await press('Approve and build')
  check('finish for me does not ask for any of the proposed reviews', () => {
    assert.equal(log.at(-2).rest, true)
    assert.equal(log.at(-1).text, 'Approved: brief. Skip the rest of the reviews and build the game.')
  })
  const proposal = { shown: 'proposal', cards: { brief, proposal: { topic: 'Longer rounds', summary: 'Add ten seconds.' } } }
  await reply(proposal)
  log.length = 0
  await typeInto(find('.cs-b-comp textarea'), 'Why ten?')
  await act(async () => find('.cs-b-send').click())
  await settle(50)
  check('chat about an active proposal leaves it open', () => {
    assert.deepEqual(log, [{ text: 'Why ten?' }])
    assert.match(card().textContent, /Longer roundsAdd ten seconds/)
  })
  await reply(proposal)
  await press('Request changes')
  await typeInto(find('.cs-gd-review textarea'), 'Try five.')
  stale = true
  await press('Send')
  check('a stale request never sends and the draft remains editable', () => {
    assert.equal(log.at(-1).action, 'withdraw')
    assert.equal(find('.cs-gd-review textarea').value, 'Try five.')
  })
  stale = false
  await press('Send')
  check('explicit change requests withdraw even when idle', () => {
    assert.equal(log.at(-2).action, 'withdraw')
    assert.equal(log.at(-1).text, 'Try five.')
  })
  const option = { name: 'Big pads', recommended: true, image: 'data:image/png;base64,iVBORw0KGgo=' }
  await reply({ shown: 'compare', cards: { brief, compare: { topic: 'Jump targets', options: [option] } } })
  await press('Use Big pads')
  check('a single visual draft takes one click and keeps the topic', () => {
    assert.equal(log.at(-2).pick, 0)
    assert.match(log.at(-1).text, /Jump targets · Big pads/)
  })
  await reply({
    live: true, subjects: ['Travel'],
    questions: ['How should the frog travel?'],
    choices: [[
      { name: 'By water', note: 'Swim freely.', line: 'Swim between the banks.' },
      { name: 'By land', note: 'Run along the banks.', line: 'Dash through the reeds.' }
    ]]
  })
  await act(async () => find('.cs-gd-option').click())
  stale = true
  await press('Send', find('.cs-gd-questions'))
  check('a stale choice never sends a pick or substitutes a generic example', () => {
    assert.equal(log.at(-1).action, 'answer')
    assert.ok(!find('.cs-gd-option'))
    assert.ok(find('.cs-gd-questions .go').disabled)
    assert.ok(!find('.cs-gd-questions img, .cs-gd-questions canvas'))
  })
  stale = false
  await press('Refresh choices', find('.cs-gd-questions'))
  check('only an explicit refresh withdraws a stale question and requests fresh examples', () => {
    assert.equal(log.at(-2).action, 'withdraw')
    assert.equal(log.at(-1).text, 'Refresh "Travel" with current examples from my game.')
  })
  await reply({ shown: 'level', cards: { brief, level: { name: 'Night route', tuning: [{ name: 'Clock', value: '65 s' }] } } })
  check('a playable sample exposes tuning', () => assert.match(find('.cs-gd-invite').textContent, /Clock · 65 s/))
  await press('Decide for me', find('.cs-gd-invite'))
  check('a playable sample can be delegated without starting the game', () => {
    assert.equal(log.at(-2).delegate, true)
    assert.match(log.at(-1).text, /playtest/)
  })
  const inGame = { digest: 'ping', samples: 2, peaks: [25, 100] }
  await reply({ shown: 'sound', cards: { brief, sound: { sounds: { effects: [{ name: 'Ping', scene: 'Bank', inGame }] } } } })
  await press('Keep all sounds')
  check('audio reviews stand alone', () => {
    assert.equal(log.at(-2).stage, 'sound')
    assert.deepEqual(log.at(-2).audio, { effects: [0] })
  })
  await reply({ building: true, delivered: true })
  await press('Decisions', view.node)
  check('delivered decisions distinguish user and agent and do not reset later work', () => {
    assert.match(card().textContent, /How\? · YouHop/)
    assert.match(card().textContent, /Pace · HermRetroA short break/)
    assert.doesNotMatch(card().textContent, /Review again/)
  })
  await press('History')
  check('earlier choices are kept separate', () => assert.match(card().textContent, /Swim/))
  await press('Current')
  await press('Reviews')
  await act(async () => find('.cs-gd-toggle button:last-child').click())
  await press('Save choices')
  check('review preferences can change after delivery without a model call', () => {
    assert.equal(log.at(-1).action, 'preferences')
    assert.deepEqual(log.at(-1).skip, ['style'])
    assert.doesNotMatch(view.node.textContent, /Build paused/)
  })
  await press('Decisions', view.node)
  await press('Revisit')
  check('one earlier question reopens independently', () => {
    assert.equal(log.at(-1).action, 'revisit')
    assert.equal(log.at(-1).decision, 0)
    assert.equal(log.at(-1).stage, 'question')
    assert.match(card().textContent, /Question 1 of 1/)
  })
})
