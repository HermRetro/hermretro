// A deterministic sandbox frame, including a long delay before the next callback.
// Evaluate the probe in another realm as Playwright does, without loading a browser.
import assert from 'node:assert/strict'
import { EventEmitter, getEventListeners } from 'node:events'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { endurance } from '../../../../tools/dev/studio/endurance.mjs'

function fixture({ interrupted = false, observer = true, audio = true, dropLate = false } = {}) {
  let now = 0
  let disconnected = false
  let disposed = false
  let clicks = 0
  const clock = Object.assign(new EventTarget(), { state: 'suspended', currentTime: 0 })
  let started = 0
  const sources = []
  function start() { started++ }
  clock.createBufferSource = () => {
    const source = { buffer: { duration: 0.1 }, start }
    sources.push(source)
    return source
  }
  const document = new EventTarget()
  const ram = { updateExtRam() { now += 3 } }
  const channel = {
    started: false, startSec: 0,
    pushBuffer() {
      if (dropLate && started === 2) return
      clock.createBufferSource().start(clock.currentTime)
      this.startSec = clock.currentTime + 0.1
    }
  }
  const video = { renderer: { ctx: {} }, renderTexture() { now += 2 }, uploadTexture() { now += 1 } }
  const module = { _emulator_run_until_f64() { now += 2 } }
  const rewind = { pushBuffer() { now += 1 } }
  const player = Object.assign(Object.create({
    requestAnimationFrame() {},
    runUntil(ticks) {
      this.ticks = ticks
      this.module._emulator_run_until_f64()
      this.rewind.pushBuffer()
      this.video.uploadTexture()
      if (audio) {
        if (this.audio.startSec < clock.currentTime) this.audio.startSec = 0
        this.audio.pushBuffer()
      }
    }
  }), { audio: channel, video, ticks: 0, module, rewind })
  const methods = () => [ram.updateExtRam, video.renderTexture, video.uploadTexture, channel.pushBuffer,
    clock.createBufferSource, rewind.pushBuffer, module._emulator_run_until_f64]
  const original = methods()
  const frame = {
    evaluate: (fn, arg) => runInNewContext('(' + fn.toString() + ')(arg)', {
      arg, emulator: player, vm: ram, Audio: { ctx: clock }, document, CPU_TICKS_PER_SECOND: 1000,
      performance: { now: () => now },
      PerformanceObserver: observer ? class {
        static supportedEntryTypes = ['longtask']
        observe() {}
        takeRecords() {
          return Array.from({ length: 10 }, (_, i) => ({ startTime: i, duration: 100 + i, name: 'private' }))
        }
        disconnect() { disconnected = true }
      } : undefined,
      clearInterval() {},
      setTimeout(done) {
        for (const at of [10, 30, 530, 610, 660, 710, 760, 810, 860, 910, 960]) {
          now = at
          clock.currentTime = now / 1000
          player.requestAnimationFrame()
          player.runUntil(now)
          video.renderTexture()
          ram.updateExtRam()
        }
        if (interrupted) {
          document.hidden = true
          document.dispatchEvent(new Event('visibilitychange'))
          document.hidden = false
        }
        now = 1000
        clock.currentTime = 1
        done()
      }
    }),
    locator: selector => ({
      click() {
        assert.equal(selector, '#mainCanvas')
        clicks++
        channel.started = true
        clock.state = 'running'
      }
    }),
    waitForFunction: fn => assert.equal(frame.evaluate(fn), true)
  }
  const page = new EventEmitter()
  page.locator = () => ({
    waitFor() {},
    elementHandle: () => ({ contentFrame: () => frame, dispose() { disposed = true } })
  })
  function restored() {
    assert.equal(clicks, 1)
    assert.ok(disposed)
    assert.equal(disconnected, observer)
    assert.equal(page.listenerCount('pageerror'), 0)
    assert.equal(getEventListeners(clock, 'statechange').length, 0)
    assert.equal(getEventListeners(document, 'visibilitychange').length, 0)
    assert.equal(getEventListeners(document, 'hermretro-playback-change').length, 0)
    assert.ok(!Object.hasOwn(player, 'runUntil'))
    assert.ok(!Object.hasOwn(player, 'requestAnimationFrame'))
    assert.deepEqual(methods(), original)
    assert.ok(sources.every(source => source.start === start))
  }
  return { page, restored }
}

test('a callback gap is distinct from draw, emulation and save work', async () => {
  const { page, restored } = fixture()
  const result = JSON.parse(JSON.stringify(await endurance(page, 1)))
  restored()
  assert.equal(result.displayedFps, 11)
  assert.equal(result.speedPercent, 96)
  assert.equal(result.longestGapMs, 500)
  assert.equal(result.longestCallbackGapMs, 500)
  assert.equal(result.maxDrawMs, 2)
  assert.equal(result.maxRunMs, 4)
  assert.deepEqual(result.audio, { buffers: 11, scheduled: 11, late: 1, maxLateMs: 400, clockSeconds: 1 })
  assert.deepEqual(result.saves, { writes: 11, maxMs: 3 })
  assert.deepEqual(result.gapsAtLeastMs, { 50: 9, 100: 1, 250: 1, 500: 1 })
  assert.equal(result.worstGaps.length, 8)
  assert.deepEqual(result.worstGaps[0], {
    atMs: 34, durationMs: 500, callbackGapMs: 500, drawMs: 2, runMs: 4, saveMs: 3,
    phases: { emulation: 2, rewind: 1, upload: 1, audio: 0 }
  })
  assert.deepEqual(result.phases.emulation, { calls: 11, totalMs: 22, maxMs: 2 })
  assert.deepEqual(result.phases.audio, { calls: 11, totalMs: 0, maxMs: 0 })
  assert.equal(result.longTasks.count, 10)
  assert.equal(result.longTasks.worst.length, 8)
  assert.deepEqual(result.longTasks.worst[0], { atMs: 9, durationMs: 109 })
})

test('a call without a scheduled source fails even when the audio clock advances', async () => {
  const { page, restored } = fixture({ dropLate: true })
  await assert.rejects(endurance(page, 1), /Web Audio scheduled 2 of 11/)
  restored()
})

test('without long-task support the result marks that metric unavailable', async () => {
  const { page, restored } = fixture({ observer: false })
  assert.equal((await endurance(page, 1)).longTasks, null)
  restored()
})

test('a transient visibility hold or silent audio clock invalidates the run and removes every probe', async () => {
  for (const options of [{ interrupted: true }, { audio: false }]) {
    const { page, restored } = fixture(options)
    await assert.rejects(endurance(page, 1), /stopped/)
    restored()
  }
})
