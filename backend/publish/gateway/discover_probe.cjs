// Released gateways sent a bare cartridge. Never pass caller-controlled bytes to the loader.
const { createHash } = require('node:crypto')
const runtimeSha = '69aa17be45fec5fde585af4f39ed850b5d64107ec094a6482f316fef2fe7c945'
const fs = require('node:fs')
const init = require('../../../player/web/js/binjgb.js')
globalThis.emulator = { serialCallback() {} }
const frameBytes = 160 * 144 * 4

async function sample() {
  const input = fs.readFileSync(0)
  const wasmBinary = input.subarray(4, 4 + 98840)
  if (input.toString('latin1', 0, 4) !== 'HRP1' || wasmBinary.length !== 98840 ||
      createHash('sha256').update(wasmBinary).digest('hex') !== runtimeSha) throw Error('Invalid player')
  const data = input.subarray(4 + wasmBinary.length)
  if (data.length < 32768 || data.length > (8 << 20)) throw Error('Invalid cartridge size')
  const core = await init({ wasmBinary, print() {}, printErr() {} })
  const ptr = core._malloc(data.length)
  if (!ptr) throw Error('ROM allocation failed')
  core.HEAPU8.set(data, ptr)
  const game = core._emulator_new_simple(ptr, data.length, 48000, 1024, 0)
  if (!game) throw Error('Cannot start this cartridge')
  const pad = core._joypad_new()
  if (!pad) throw Error('Controller allocation failed')
  core._emulator_set_default_joypad_callback(game, pad)
  const video = core._get_frame_buffer_ptr(game)
  if (!video || core._get_frame_buffer_size() !== frameBytes) throw Error('Invalid frame buffer')
  const keys = ['start', 'A', 'right', 'up', 'start', 'A', 'left', 'B']
  const frames = []
  let target = core._emulator_get_ticks_f64(game)
  let next = 60
  for (let frame = 1; frame <= 600; frame++) {
    if ((frame - 1) % 30 === 0) {
      const step = frame - 1
      const active = step >= 120 && step % 60 === 0 ? keys[(step - 120) / 60] : null
      for (const key of keys) core['_set_joyp_' + key](game, Number(active === key))
    }
    target += 70224
    for (let count = 0; ; count++) {
      const event = core._emulator_run_until_f64(game, target)
      // Binjgb reports an invalid CPU instruction separately from runtime failures.
      if (event & 16) {
        process.exitCode = 3
        return
      }
      if (count >= 32 || !(event & 7) || event & ~7) throw Error('Execution interrupted')
      if (event & 1 && frame >= next) {
        next = frame + 90
        const pixels = new Uint32Array(core.HEAPU8.buffer, video, frameBytes / 4)
        if (pixels.some(pixel => pixel !== pixels[0])) {
          const view = Buffer.from(pixels.buffer, video, frameBytes)
          if (!frames.at(-1)?.equals(view)) frames.push(Buffer.from(view))
        }
      }
      if (event & 4) break
    }
    if (!(core._emulator_get_ticks_f64(game) >= target)) throw Error('Emulation stalled')
  }
  for (const frame of frames) process.stdout.write(frame)
}
sample().catch(() => { process.exitCode = 1 })
