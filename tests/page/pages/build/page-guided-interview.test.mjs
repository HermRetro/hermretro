import assert from 'node:assert/strict'

import { frogPost } from '../../frog-post-fixture.mjs'
import { runScenario } from '../../harness.mjs'

const names = [
  { name: 'Lantern Night', note: 'Lead with the festival.', wordmark: true, recommended: true },
  { name: 'Moonlit River', note: 'Name it after the setting.', wordmark: true }
]
const screens = [
  { name: 'Golden lantern', note: 'A single lantern.', image: 'one' },
  { name: 'Moon river', note: 'Show the setting.', image: 'two' },
  { name: 'Festival', note: 'A sea of light.', image: 'three' }
].map(option => ({
  ...option, width: 160, height: 144, labels: [{ text: '@name', x: 80, y: 40, color: '#ffeeaa', size: 17 }]
}))

await runScenario(async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  const plan = {
    all: ['brief', 'level', 'sound'], guided: true, continuous: true, ahead: true, delegated: [], approved: [],
    interview: ['name', 'cover', 'start'], subjects: ['name', 'cover', 'start'],
    questions: ['What shall we call it?', 'Which cover?', 'How should it open?'],
    choices: [names, screens, [{ name: 'Straight into play', given: true }]],
    shown: null, review: 7, cards: {}, sheet: [], tasks: [], decisions: [], history: [], audio: {}, picked: {}
  }
  const game = frogPost({ session: { storedId: 'st-garden' }, title: 'River festival' })
  buildScenario({ selected: game.id })
  scenario.games = answered({ games: [{ ...game, stages: plan }], device: { hardwareEnabled: false, skipped: true } })
  const log = []
  const brief = { title: 'Glow Tide', summary: 'Light lanterns by the river.', plays: ['Touch the moon.'], controls: [], details: [], topics: ['Music'] }
  const decisions = [
    { kind: 'question', subject: 'name', topic: 'What shall we call it?', value: 'Glow Tide', by: 'user' },
    { kind: 'question', subject: 'cover', topic: 'Which cover?', value: 'Moon river', by: 'user' },
    { kind: 'question', subject: 'start', topic: 'How should it open?', value: 'Decide for me', by: 'agent' }
  ]
  function propose() {
    Object.assign(plan, { review: plan.review + 1, questions: [], choices: [], subjects: [], backToBrief: false, interview: [],
      building: false, shown: 'brief', cards: { brief }, briefCover: screens[1], decisions })
  }
  scenario.byMethod['session.resume'] = () => ({
    session_id: 'rt-garden', running: false, messages: [{ role: 'user', content: 'Make a lantern puzzle.', timestamp: 1000 }]
  })
  scenario.byMethod['prompt.submit'] = ({ text }) => { log.push({ text }); return { ok: true } }
  scenario.byMethod['plugin.hermretro.build'] = params => {
    if (params.action === 'plan') return { ok: true, plan }
    if (params.action === 'prepare') return { ok: true }
    log.push(params)
    if (params.action === 'revisit') {
      if (params.stage === 'brief') propose()
      else {
        brief.draftTopics = params.topics
        Object.assign(plan, { review: plan.review + 1, subjects: ['name'], questions: [decisions[0].topic], choices: [names],
          shown: null, cards: {}, backToBrief: true })
      }
      return { ok: true }
    }
    plan.review++
    plan.questions = []
    plan.building = true
    return { ok: true }
  }
  const view = await mount(page)
  await settle(50)
  const card = () => view.node.querySelector('.cs-gd-questions')
  const group = i => card().querySelector('[data-question="' + i + '"]')
  const options = i => [...group(i).querySelectorAll('.cs-gd-option')]
  const press = async (text, scope = card()) => { await click(text, scope); await settle(20) }
  const pick = async (i, j) => act(async () => options(i)[j].click())
  const titles = () => [...card().querySelectorAll('.cs-gd-screen span')].map(el => el.textContent)
  const ready = () => !card().querySelector('.go').disabled
  check('a single round shows each question and an editable supplied direction', () => {
    assert.equal(card().querySelectorAll('.cs-gd-group').length, 3)
    assert.deepEqual([0, 1, 2].map(i => options(i).length), [2, 3, 1])
    assert.equal(card().querySelector('.cs-gd-wordmark').textContent, names[0].name)
    assert.equal(card().querySelectorAll('.cs-gd-option[aria-pressed=true]').length, 0)
    assert.equal(ready(), false)
  })
  await press('Decide for me', group(0))
  check('delegating a name does not present an unchosen title as a decision', () => {
    assert.deepEqual(titles(), [])
    assert.deepEqual(log, [])
  })
  await pick(0, 1)
  check('the player’s title appears on all the actual cover drafts without a request', () => {
    assert.deepEqual(titles(), Array(3).fill('Moonlit River'))
    assert.equal(ready(), false)
    assert.deepEqual(log, [])
  })
  await press('Your own name', group(0))
  const title = group(0).querySelector('textarea')
  assert.equal(title.maxLength, 60)
  await typeInto(title, 'Glow Tide')
  await act(async () => title.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
  check('Enter moves from a custom answer to the next open choice without submitting', () => {
    assert.ok(dom.window.document.activeElement === options(1)[0])
    assert.deepEqual(log, [])
  })
  await act(async () => group(1).querySelector('[aria-label^="Compare choices"]').click())
  await press('Cartridge')
  check('comparisons preserve each original screen on the cartridge with the typed title', () => {
    assert.equal(card().querySelectorAll('.cs-cart .slot img').length, 3)
    assert.deepEqual(titles(), Array(3).fill('Glow Tide'))
    assert.ok(!group(0), 'only the expanded question is shown')
  })
  await press('Focus')
  await pick(1, 2)
  check('focus displays just one selected screen with its description', () => {
    assert.equal(group(1).querySelectorAll('img').length, 1)
    assert.equal(group(1).querySelector('img').getAttribute('src'), 'three')
    assert.match(group(1).textContent, /A sea of light/)
    assert.equal(ready(), true)
    assert.deepEqual(log, [])
  })
  await press('Artwork')
  await press('Next')
  await press('Something else')
  check('the player can correct supplied facts in place', () => {
    assert.equal(group(2).querySelector('textarea').value, 'Straight into play')
  })
  await press('Round')
  await press('Decide for me', group(2))
  check('the batch remains editable until sent', () => {
    assert.equal(ready(), true)
    assert.equal(group(0).querySelector('textarea').value, 'Glow Tide')
    assert.equal(options(1)[2].getAttribute('aria-pressed'), 'true')
    assert.deepEqual(log, [])
  })
  await act(async () => options(1)[0].dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: '2', bubbles: true })))
  await press('Send')
  check('one revision, one save and one minimal answer message for all three decisions', () => {
    assert.equal(log.length, 2)
    assert.equal(log[0].review, 7)
    assert.deepEqual(log[0].answers, ['Glow Tide', 1, null])
    assert.deepEqual(log[1], { text: 'My picks\n1. Glow Tide\n2. Moon river\n3. You decide.' })
  })
  await act(async () => emit({ type: 'message.start', session_id: 'rt-garden', payload: { turn_id: 'brief' } }))
  propose()
  await act(async () => emit({ type: 'message.complete', session_id: 'rt-garden', payload: { text: 'Ready.' } }))
  await settle(50)
  const review = () => view.node.querySelector('.cs-gd-review')
  check('the brief shows the chosen cover and direct links to the actual decisions', () => {
    assert.equal(review().querySelector('.cs-gd-brief-title .slot img').getAttribute('src'), 'two')
    assert.equal(review().querySelector('.cs-gd-screen span').textContent, 'Glow Tide')
    assert.equal(review().querySelectorAll('.cs-gd-brief-picks button').length, 3)
    assert.match(review().querySelector('.cs-gd-brief-picks').textContent, /Start screenHermRetro/)
  })
  await press('Music', review())
  await press('Glow Tide', review().querySelector('.cs-gd-brief-picks'))
  check('a previous custom name opens ready to edit without asking the model', () => {
    assert.equal(group(0).querySelector('textarea').value, 'Glow Tide')
    assert.deepEqual(log[2].topics, [])
    assert.equal(log[2].decision, 0)
  })
  await typeInto(group(0).querySelector('textarea'), 'Temporary')
  await press('Back')
  check('back keeps draft topics and the original answer at no model cost', () => {
    assert.equal(review().querySelector('.cs-gd-screen span').textContent, 'Glow Tide')
    assert.equal(review().querySelector('.cs-gd-topics button').getAttribute('aria-pressed'), 'false')
    assert.equal(log.length, 4)
    assert.equal(log[3].stage, 'brief')
    assert.equal(log[3].action, 'revisit')
  })
})
