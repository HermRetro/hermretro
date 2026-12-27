import assert from 'node:assert/strict'

import { frogPost } from '../../frog-post-fixture.mjs'
import { runScenario } from '../../harness.mjs'
import { illustrations } from '../../../../page/pages/build/plan/examples/options.js'

const choices = [
  [
    { name: 'Near misses', note: 'Skim rocks to build a boost.', recommended: true },
    { name: 'Feather trails', note: 'Collect three feathers.' },
    { name: 'Slipstream', note: 'Follow another bird.' }
  ],
  [
    { name: 'Clear lagoon', note: 'Bright turquoise water.', recommended: true },
    { name: 'Sunset bay', note: 'Warm peach trails.' },
    { name: 'Moonlit reef', note: 'Glowing markers.' }
  ],
  [{ name: 'Race day', note: 'Festival crowds.' }, { name: 'Last post', note: 'One last race home.' }]
]
const questions = ['How do you boost?', 'Which palette?', 'What is at stake?']

await runScenario(async ({ act, answered, buildScenario, check, click, dom, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  const plan = {
    all: ['brief', 'level', 'sound'], guided: true, continuous: true, ahead: true, delegated: [], approved: [],
    questions, choices, shown: null, review: 7, cards: {}, sheet: [], tasks: [], decisions: [], history: [], audio: {}, picked: {}
  }
  const frog = frogPost({ session: { storedId: 'st-frog' }, title: 'Wingtip Cup' })
  buildScenario({ selected: frog.id })
  scenario.games = answered({ games: [{ ...frog, stages: plan }], device: { hardwareEnabled: false, skipped: true } })
  const log = []
  scenario.byMethod['session.resume'] = () => ({
    session_id: 'rt-frog', running: false,
    messages: [{ role: 'user', content: 'My picks\n1. Top down\n2. Three rivals', timestamp: 1000 }]
  })
  scenario.byMethod['prompt.submit'] = ({ text }) => { log.push({ text }); return { ok: true } }
  scenario.byMethod['plugin.hermretro.build'] = params => {
    if (params.action === 'plan') return { ok: true, plan }
    if (params.action === 'prepare') return { ok: true }
    log.push(params)
    plan.review++
    plan.questions = []
    plan.building = true
    return { ok: true }
  }
  const frames = new Map(), painted = new WeakSet()
  let frameId = 0
  const win = dom.window
  const old = [win.requestAnimationFrame, win.cancelAnimationFrame]
  win.HTMLCanvasElement.prototype.getContext = function () {
    return { fillRect: () => painted.add(this), drawImage() {} }
  }
  const view = await mount(page)
  await settle(50)
  const find = s => view.node.querySelector(s)
  const card = () => find('.cs-gd-questions')
  const options = () => [...card().querySelectorAll('.cs-gd-option')]
  const press = async (text) => { await click(text, card()); await settle(20) }
  const pick = async index => { await act(async () => options()[index].click()) }
  check('a previous reply stays compact and keeps both choices', () => {
    assert.match(find('.cs-gd-receipt summary').textContent, /Top down · Three rivals/)
  })
  check('locally illustrated choices have no automatic selection', () => {
    assert.equal(options().length, 3)
    assert.ok(options().every(o => o.getAttribute('aria-pressed') === 'false' && painted.has(o.querySelector('canvas'))))
    assert.ok(!card().querySelector('img,video,iframe'))
    assert.ok(card().querySelector('.go').disabled)
    assert.equal(options()[0].querySelector('b').textContent, 'Recommended')
    assert.deepEqual(illustrations(plan, 0, []).map(o => o.kind), ['dodge', 'collect', 'follow'])
  })
  win.requestAnimationFrame = fn => { frames.set(++frameId, fn); return frameId }
  win.cancelAnimationFrame = id => frames.delete(id)
  try {
    await pick(1)
    const first = frameId
    await pick(2)
    check('switching options cancels a replay', () => {
      assert.ok(!frames.has(first))
      assert.equal(frames.size, 1)
      assert.equal(options()[2].getAttribute('aria-pressed'), 'true')
    })
    await act(async () => card().querySelector('[aria-label="Collapse choices"]').click())
    check('folding keeps choices without running a preview', () => {
      assert.equal(frames.size, 0)
      assert.equal(options().length, 0)
    })
    await act(async () => card().querySelector('[aria-label="Expand choices"]').click())
    await press('Next')
    check('palette options keep the first mechanic and use different palettes', () => {
      const examples = illustrations(plan, 1, [2])
      assert.deepEqual(examples.map(o => o.kind), ['follow', 'follow', 'follow'])
      assert.deepEqual(examples.map(o => o.theme), ['lagoon', 'sunset', 'night'])
      assert.ok(options().every(o => o.querySelectorAll('.cs-gd-colors i').length === 8))
    })
    win.matchMedia = () => ({ matches: true })
    await act(async () => options()[0].dispatchEvent(new win.KeyboardEvent('keydown', { key: '2', bubbles: true })))
    check('keyboard shortcuts and reduced motion keep the preview static', () => {
      assert.equal(options()[1].getAttribute('aria-pressed'), 'true')
      assert.equal(frames.size, 0)
    })
    await press('Back')
    check('back restores the selection', () => assert.equal(options()[2].getAttribute('aria-pressed'), 'true'))
    await press('Next')
    await press('Something else')
    await typeInto(find('.cs-gd-questions textarea'), 'Sepia')
    await pick(0)
    await press('Something else')
    check('trying another preview keeps the custom draft', () => {
      assert.equal(find('.cs-gd-questions textarea').value, 'Sepia')
    })
    await press('Next')
    check('story choices use concrete written examples and no unrelated art', () => {
      assert.doesNotMatch(card().textContent, /Moonlit reef/)
      assert.match(card().textContent, /One last race home/)
      assert.ok(!card().querySelector('canvas'))
      assert.deepEqual(log, [])
    })
    await press('Back')
    check('custom answers survive navigation', () => assert.equal(find('.cs-gd-questions textarea').value, 'Sepia'))
    await press('Next')
    await press('Decide for me')
    check('one save and one compact reply for all answers', () => {
      assert.equal(log.length, 2)
      assert.equal(log[0].action, 'answer')
      assert.deepEqual(log[0].answers, [2, 'Sepia', null])
      assert.equal(log[1].text, 'My picks\n1. Slipstream\n2. Sepia\n3. You decide.')
    })
  } finally {
    ;[win.requestAnimationFrame, win.cancelAnimationFrame] = old
  }
})
