// The only program loaded is the bundled player. A ROM enters through stdin as data.
const fs = require('node:fs')
const init = require('../../../player/web/js/binjgb.js')
globalThis.emulator = { serialCallback() {} }

async function sample() {
  const core = await init({
    wasmBinary: fs.readFileSync(__dirname + '/../../../player/web/js/binjgb.wasm'),
    print() {}, printErr() {},
  })
  const data = fs.readFileSync(0)
  const ptr = core._malloc(data.length)
  if (!ptr) throw Error('ROM allocation failed')
  core.HEAPU8.set(data, ptr)
  const game = core._emulator_new_simple(ptr, data.length, 48000, 1024, 0)
  if (!game) throw Error('Cannot start this cartridge')
  const pad = core._joypad_new()
  core._emulator_set_default_joypad_callback(game, pad)
  const video = core._get_frame_buffer_ptr(game)
  const keys = ['start','A','right','up','B','left','down','select']
  let target = core._emulator_get_ticks_f64(game)
  let next = 60
  for (let frame = 1; frame <= 600; frame++) {
    if ((frame - 1) % 30 === 0) {
      const active = keys[(frame - 121) / 60]
      for (const key of keys) core['_set_joyp_' + key](game, Number(active === key))
    }
    target += 70224
    for (let count = 0; ; count++) {
      const event = core._emulator_run_until_f64(game, target)
      if (count >= 32 || !(event & 7) || event & ~7) throw Error('Execution interrupted')
      if (event & 1 && frame >= next) {
        process.stdout.write(Buffer.from(core.HEAPU8.subarray(video, video + 160 * 144 * 4)))
        next += 90
      }
      if (event & 4) break
    }
  }
}
sample().catch(() => { process.exitCode = 1 })
