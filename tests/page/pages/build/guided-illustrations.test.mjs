import assert from 'node:assert/strict'
import { test } from 'node:test'
import { illustrations } from '../../../../page/pages/build/plan/examples/options.js'
import { makeFrame } from '../../../../page/pages/build/plan/examples/scenes.js'
import { hasSound, playSound } from '../../../../page/pages/build/plan/examples/signals.js'

const ask = (...names) => ({ questions: ['Which one?'], choices: [names.map(name => ({ name }))] })

test('the opening idea supplies the camera subject even before there is a brief', () => {
  const plan = ask('Side-on flight', 'Top-down circuit')
  const views = idea => illustrations(plan, 0, [], undefined, idea)
  assert.deepEqual(views('I want to build a bird racing game').map(o => o.kind), ['side', 'bird'])
  plan.choices[0][0].name = 'Side view'
  assert.deepEqual(views('Race a kart through town').map(o => o.kind), ['side', 'drive'])
  plan.choices[0][1].name = 'Bird’s eye'
  assert.deepEqual(views('Find a lost treasure').map(o => o.kind), ['jump', 'top'])
})

test('same topic reopens with earlier user picks available to the palette question', () => {
  const plan = ask('Lagoon', 'Dusk', 'Moonlit reef')
  plan.decisions = [{ kind: 'question', topic: 'Boost?', value: 'Feather trails' }]
  const examples = illustrations(plan, 0, [])
  assert.deepEqual(examples.map(e => e.theme), ['lagoon', 'sunset', 'night'])
  assert.ok(examples.every(e => e.kind === 'collect' && e.bird))
  plan.decisions.push({ kind: 'question', topic: 'Which one?', value: 'Jump' })
  assert.deepEqual(illustrations(plan, 0, []), examples)
})

test('the same boost examples can illustrate a kart race or a bird race', () => {
  const plan = ask('Near misses', 'Collect coins', 'Slipstream')
  for (const [title, vehicle] of [['Kart race', true], ['Bird race', false]]) {
    const choices = illustrations(plan, 0, [], title)
    assert.deepEqual(choices.map(o => o.kind), ['dodge', 'collect', 'follow'])
    assert.ok(choices.every(o => o.vehicle === vehicle && o.bird !== vehicle))
  }
})

test('a specific key wins, unrecognized or identical illustrations use the text', () => {
  const plan = ask('Hop', 'Jump')
  assert.equal(illustrations(plan, 0, []), null)
  for (const example of ['constructor', 'https://example.org', '__proto__', 'other']) {
    plan.choices[0][0].example = example
    assert.equal(illustrations(plan, 0, []), null)
    assert.equal(hasSound(example), false)
  }
  plan.choices[0][0].example = 'double'
  assert.equal(illustrations(plan, 0, [])[0].kind, 'double')
  assert.equal(illustrations(ask('Sunset bay', 'Yesterday'), 0, []), null)
  const colors = ask('Slate', 'Sand')
  colors.choices[0][0].palette = ['#303040', '#aaaacc']
  colors.choices[0][1].palette = ['#ffeecc', '#aa9900']
  assert.deepEqual(illustrations(colors, 0, []).map(e => e.colors), colors.choices[0].map(e => e.palette))
})

function drawing() {
  const colors = new Set()
  let commands = 0
  const ctx = {
    drawImage: layer => { for (const color of layer.colors) colors.add(color) },
    fillRect(...numbers) {
      assert.ok(numbers.every(Number.isInteger))
      assert.match(ctx.fillStyle, /^#[0-9a-f]{6}$/i)
      colors.add(ctx.fillStyle)
      commands++
    }
  }
  return { width: 128, height: 88, colors, count: () => commands, getContext: () => ctx, ownerDocument: { createElement: drawing } }
}

test('all local scenes use bounded, pixel-aligned primitives and work throughout a replay', () => {
  const kinds = [
    'jump', 'double', 'glide', 'dash', 'collect', 'clock', 'heart', 'retry', 'shield', 'fireflies',
    'swim', 'wide', 'current', 'heron', 'bird', 'dodge', 'follow', 'knight', 'mage', 'ranger',
    'side', 'top', 'line', 'fork', 'maze', 'loop', 'tap', 'hold', 'ping', 'pop', 'thud', 'zap'
  ]
  for (const kind of kinds) {
    const plan = ask('First', 'Second')
    plan.choices[0][0].example = kind
    plan.choices[0][1].example = kind === 'dash' ? 'jump' : 'dash'
    const option = illustrations(plan, 0, [], kind === 'side' ? 'Bird race' : '')[0]
    assert.equal(option.kind, kind)
    for (const extra of [{ theme: 'mono' }, { frog: true }, { vehicle: true }, { bird: true }]) {
      const canvas = drawing()
      const frame = makeFrame(canvas, { ...option, ...extra })
      for (const t of [0, 0.25, 0.45, 0.92, 1]) frame(t)
      assert.ok(canvas.count() > 0 && canvas.count() < 12000, kind)
      if (extra.theme === 'mono') assert.ok(canvas.colors.size <= 4, kind)
    }
  }
})

test('only local audio choices start a short effect and closing one frees its context', () => {
  const previous = globalThis.window
  const events = []
  const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} }
  globalThis.window = {
    AudioContext: class {
      currentTime = 0
      createOscillator() {
        return { frequency: param, connect() {}, start() { events.push('play') }, stop(time) { assert.ok(time <= 0.35) } }
      }
      createGain() { return { gain: param, connect() {} } }
      async close() { this.state = 'closed'; events.push('closed') }
    }
  }
  try {
    for (const name of ['ping', 'pop', 'thud', 'zap']) {
      assert.equal(playSound('jump'), undefined)
      const stop = playSound(name)
      stop()
      stop()
    }
    assert.deepEqual(events, Array(4).fill(['play', 'closed']).flat())
  } finally {
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  }
})
