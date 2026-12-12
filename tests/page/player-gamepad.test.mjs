import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../../player/web/js/script.js', import.meta.url), 'utf8')
const pad = index => ({ index, connected: true, mapping: 'standard', axes: [], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) })

function setup(pads) {
  const window = new EventTarget()
  const Gamepad = runInNewContext(source.slice(source.indexOf('class Gamepad {'), source.indexOf('class Audio {')) + '\nGamepad', {
    window, navigator: { getGamepads: () => pads }, GAMEPAD_KEYMAP_STANDARD_STR: 'standard'
  })
  const inputs = []
  const module = Object.fromEntries(['up', 'down', 'left', 'right', 'A', 'B', 'start', 'select']
    .map(key => ['_set_joyp_' + key, (_, down) => inputs.push([key, down])]))
  const controller = new Gamepad(module, 1)
  controller.init()
  return { controller, inputs }
}

test('controller handoff releases the old pad and reads the new pad from neutral', () => {
  const pads = [{ ...pad(0), mapping: '', buttons: [] }, pad(1), pad(2)]
  const { controller, inputs } = setup(pads)
  assert.equal(controller.gp.apiID, 1)
  controller.eventDisconnected({ gamepad: pads[0] })
  assert.equal(controller.gp.apiID, 1)
  controller.update()
  pads[1].buttons[15].pressed = true
  controller.update()
  controller.update()
  pads[1].connected = false
  controller.eventDisconnected({ gamepad: pads[1] })
  controller.update()
  assert.equal(controller.gp.apiID, 2)
  assert.deepEqual(inputs, [['right', true], ['right', false]])
  pads[2].connected = false
  pads[1].connected = true
  controller.update()
  controller.update()
  controller.shutdown()
  assert.deepEqual(inputs.slice(2), [['right', true], ['right', false]])
})

test('fallback axes ignore drift on startup and when returning to rest', () => {
  const gamepad = { ...pad(0), mapping: '', axes: [0.01, -0.01] }
  const { controller, inputs } = setup([gamepad])
  controller.update()
  assert.deepEqual(inputs, [])
  gamepad.axes[0] = 1
  controller.update()
  gamepad.axes[0] = 0.01
  controller.update()
  assert.deepEqual(inputs, [['right', true], ['right', false]])
  gamepad.axes[1] = -1
  controller.update()
  gamepad.axes[1] = -0.01
  controller.update()
  controller.shutdown()
  assert.deepEqual(inputs.slice(2), [['up', true], ['up', false]])
})
