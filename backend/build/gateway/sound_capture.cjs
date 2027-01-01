// Same pinned Binjgb, RGBA framebuffer and interleaved sound as player/web/js/script.js.
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const init = require('../../../player/web/js/binjgb.js')
globalThis.emulator = { serialCallback() {} }

const keys = ['start', 'select', 'A', 'B', 'up', 'down', 'left', 'right']
const framesPerBuffer = 4096
const sampleRate = 48000
const ticksPerFrame = 70224

function capture(core, ptr, size, take) {
  const game = core._emulator_new_simple(ptr, size, sampleRate, framesPerBuffer, 0)
  if (!game) throw Error('Cannot load game')
  const pad = core._joypad_new()
  if (!pad) throw Error('Cannot create joypad')
  core._emulator_set_default_joypad_callback(game, pad)
  const audio = core._get_audio_buffer_ptr(game)
  if (!audio || core._get_audio_buffer_capacity(game) < framesPerBuffer * 2) throw Error('Invalid audio buffer')
  const video = take.frames
  const screen = core._get_frame_buffer_ptr(game)
  const frameBytes = 160 * 144 * 4
  if (video && (!screen || core._get_frame_buffer_size(game) !== frameBytes)) throw Error('Invalid frame buffer')
  const start = Math.round(take.start * ticksPerFrame * sampleRate / 4194304)
  const end = start + (take.samples || 0)
  let target = core._emulator_get_ticks_f64(game)
  let samples = 0
  let next = 0
  let step = 0
  for (let frame = 0; video ? frame < take.start + video : samples < end; frame++) {
    if (frame > 5408) throw Error('Capture stalled')
    if (frame === next) {
      const [buttons, frames] = take.input[step++] || [[], 0]
      for (const key of keys) core['_set_joyp_' + key](game, Number(buttons.includes(key)))
      next += frames
    }
    target += ticksPerFrame
    for (let count = 0; ; count++) {
      const event = core._emulator_run_until_f64(game, target)
      if (count >= 32 || !(event & 7) || event & ~7) throw Error('Execution interrupted')
      if (!video && (event & 2)) {
        const first = Math.max(0, start - samples)
        const last = Math.min(framesPerBuffer, end - samples)
        if (last > first) process.stdout.write(Buffer.from(core.HEAPU8.subarray(audio + first * 2, audio + last * 2)))
        samples += framesPerBuffer
      }
      if (event & 4) break
    }
    if (video && frame >= take.start && (frame - take.start) % take.step === 0) {
      process.stdout.write(Buffer.from(core.HEAPU8.subarray(screen, screen + frameBytes)))
    }
  }
  core._emulator_delete(game)
  core._joypad_delete(pad)
}

async function run() {
  const input = fs.readFileSync(0)
  const offset = 4 + input.readUInt32LE()
  const takes = JSON.parse(input.toString('utf8', 4, offset))
  const wasmBinary = input.subarray(offset, offset + 98840)
  if (createHash('sha256').update(wasmBinary).digest('hex') !== '69aa17be45fec5fde585af4f39ed850b5d64107ec094a6482f316fef2fe7c945')
    throw Error('Invalid player')
  const rom = input.subarray(offset + wasmBinary.length)
  if (rom.length < 32768 || rom.length > (8 << 20)) throw Error('Invalid cartridge size')
  for (const take of takes) {
    // Isolate all emulator state, including the sample clock, between power-ons.
    const core = await init({ wasmBinary, print() {}, printErr() {} })
    const ptr = core._malloc(rom.length)
    if (!ptr) throw Error('ROM allocation failed')
    core.HEAPU8.set(rom, ptr)
    capture(core, ptr, rom.length, take)
  }
}
run().catch(() => { process.exitCode = 1 })
