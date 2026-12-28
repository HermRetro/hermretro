import assert from 'node:assert/strict'

import { frogPost } from '../../frog-post-fixture.mjs'
import { runScenario } from '../../harness.mjs'


const choices = [
  [
    { name: 'Near misses', note: 'Skim rocks to build a boost.', recommended: true },
    { name: 'Feather trails', note: 'Collect three feathers.' },
    { name: 'Slipstream', note: 'Follow another bird.' }
  ].map((item, i) => ({ ...item, width: 160, height: 144, frames: 12, fps: 12, image: 'clip-' + i })),
  [
    { name: 'Clear lagoon', note: 'Bright turquoise water.', recommended: true },
    { name: 'Sunset bay', note: 'Warm peach trails.' },
    { name: 'Moonlit reef', note: 'Glowing markers.' }
  ].map((item, i) => ({ ...item, width: 16, height: 16, image: 'bird-' + i })),
  [{ name: 'Race day', note: 'Festival crowds.', line: 'Win the carnival cup!' }, { name: 'Last post', note: 'One last race home.', line: 'Meet me at the lighthouse.' }]
]
const questions = ['How do you boost?', 'Which palette?', 'What is at stake?']
choices[0][0].labels = [
  { text: 'Race', x: 80, y: 10, color: '#fff', size: 8 },
  { text: 'Hold A', x: 80, y: 80, color: '#fff', size: 8, frame: 0 },
  { text: 'Release', x: 80, y: 80, color: '#fff', size: 8, frame: 3 }
]

await runScenario(async ({ act, answered, buildScenario, check, click, dom, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  const plan = {
    all: ['brief', 'level', 'sound'], guided: true, continuous: true, ahead: true, delegated: [], approved: [],
    questions, choices, subjects: ['Race strategy', 'Atmosphere', ''], shown: null, review: 7, cards: {}, sheet: [], tasks: [], decisions: [], history: [], audio: {}, picked: {}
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
  const old = [win.requestAnimationFrame, win.cancelAnimationFrame, win.Image, win.matchMedia]
  const decoded = []
  win.Image = class {
    async decode() {
      decoded.push(this.src)
      this.naturalWidth = 160
      this.naturalHeight = 144 * 12
    }
  }
  win.matchMedia = () => ({ matches: false })
  win.requestAnimationFrame = fn => { frames.set(++frameId, fn); return frameId }
  win.cancelAnimationFrame = id => frames.delete(id)
  win.HTMLCanvasElement.prototype.getContext = function () {
    return { clearRect() {}, drawImage: () => painted.add(this) }
  }
  const view = await mount(page)
  await settle(50)
  const find = s => view.node.querySelector(s)
  const card = () => find('.cs-gd-questions')
  const options = () => [...card().querySelectorAll('.cs-gd-option')]
  const press = async (text) => { await click(text, card()); await settle(20) }
  const pick = async index => { await act(async () => options()[index].click()) }
  check('the question names the open topic it will resolve', () => {
    assert.match(find('.cs-gd-position').textContent, /Race strategy/)
  })
  check('a previous reply stays compact and keeps both choices', () => {
    assert.match(find('.cs-gd-receipt summary').textContent, /Top down · Three rivals/)
  })
  check('locally illustrated choices have no automatic selection', () => {
    assert.equal(options().length, 3)
    assert.ok(options().every(o => o.getAttribute('aria-pressed') === 'false' && painted.has(o.querySelector('canvas'))))
    assert.ok(!card().querySelector('img,video,iframe'))
    assert.ok(card().querySelector('.go').disabled)
    assert.equal(options()[0].querySelector('b').textContent, 'Recommended')
    assert.deepEqual(decoded, ['clip-0', 'clip-1', 'clip-2'])
  })
  try {
    const visibleLabels = () => [...options()[0].querySelectorAll('.cs-gd-screen span:not([hidden])')].map(el => el.textContent)
    const tick = now => {
      const [[id, render]] = frames
      frames.delete(id)
      render(now)
    }
    check('changing instructions follow the sampled frame while shared labels stay visible', () => {
      assert.deepEqual(visibleLabels(), ['Race', 'Hold A'])
      tick(0)
      tick(250)
      assert.deepEqual(visibleLabels(), ['Race', 'Release'])
    })
    await pick(1)
    await pick(2)
    check('choosing keeps the comparison in sync and costs no additional decodes', () => {
      assert.equal(frames.size, 1)
      assert.equal(decoded.length, 3)
      assert.equal(options()[2].getAttribute('aria-pressed'), 'true')
    })
    await press('Pause')
    check('pause cancels playback locally', () => assert.equal(frames.size, 0))
    await press('Replay')
    check('replay uses the saved frames', () => {
      tick(500)
      assert.deepEqual(visibleLabels(), ['Race', 'Hold A'])
      assert.equal(frames.size, 1)
      assert.equal(decoded.length, 3)
      assert.deepEqual(log, [])
    })
    await act(async () => card().querySelector('[aria-label="Collapse choices"]').click())
    check('folding keeps choices without running a preview', () => {
      assert.equal(frames.size, 0)
      assert.equal(options().length, 0)
    })
    await act(async () => card().querySelector('[aria-label="Expand choices"]').click())
    await press('Next')
    check('the next choice uses only the actual sprite files', () => {
      assert.deepEqual(options().map(option => option.querySelector('img').getAttribute('src')), ['bird-0', 'bird-1', 'bird-2'])
      assert.equal(frames.size, 0)
    })
    win.matchMedia = () => ({ matches: true })
    await act(async () => options()[0].dispatchEvent(new win.KeyboardEvent('keydown', { key: '2', bubbles: true })))
    check('keyboard shortcuts and reduced motion keep the preview static', () => {
      assert.equal(options()[1].getAttribute('aria-pressed'), 'true')
      assert.equal(frames.size, 0)
    })
    await press('Back')
    check('back restores the selection without autoplay for reduced motion', () => {
      assert.equal(options()[2].getAttribute('aria-pressed'), 'true')
      assert.equal(frames.size, 0)
      assert.ok(card().textContent.includes('Replay'))
    })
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
      assert.ok(!card().querySelector('canvas,img'))
      assert.equal(options()[1].querySelector('.cs-gd-quote').textContent, 'Meet me at the lighthouse.')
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
    ;[win.requestAnimationFrame, win.cancelAnimationFrame, win.Image, win.matchMedia] = old
  }
})
