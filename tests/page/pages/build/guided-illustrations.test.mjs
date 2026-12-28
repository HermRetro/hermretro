import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadClip, replay } from '../../../../page/pages/build/plan/examples/playback.js'

const sprite = { image: 'a saved strip', width: 8, height: 16, frames: 4, fps: 8 }

test('a strip is decoded once and cropped to the exact frame on the game clock', async () => {
  const drawn = []
  let decoded = 0
  class Sheet {
    async decode() {
      decoded++
      assert.equal(this.src, sprite.image)
      this.naturalWidth = 8
      this.naturalHeight = 64
    }
  }
  const canvas = {
    getContext: () => ({
      clearRect: (...bounds) => assert.deepEqual(bounds, [0, 0, 8, 16]),
      drawImage: (sheet, ...bounds) => {
        assert.ok(sheet instanceof Sheet)
        drawn.push(bounds)
      }
    })
  }
  const paint = await loadClip(canvas, sprite, Sheet)
  assert.ok(paint(0))
  assert.ok(paint(120))
  assert.ok(paint(252))
  assert.equal(paint(1000), false)
  assert.ok(paint(0))
  assert.equal(decoded, 1)
  assert.deepEqual(drawn, [0, 32, 48, 0].map(y => [0, y, 8, 16, 0, 0, 8, 16]))
  await assert.rejects(loadClip(canvas, { ...sprite, frames: 5 }, Sheet), /Changed preview/)
})

test('frame instructions follow the pixels on initial paint, skipped frames and replay', async () => {
  const labels = [0, 1, 3].map(frame => ({ dataset: { frame: String(frame) } }))
  const canvas = {
    parentElement: { querySelectorAll: selector => selector === '[data-frame]' ? labels : [] },
    getContext: () => ({ clearRect() {}, drawImage() {} })
  }
  class Sheet {
    async decode() { this.naturalWidth = 8; this.naturalHeight = 64 }
  }
  const paint = await loadClip(canvas, { ...sprite, labels }, Sheet)
  for (const [ms, visible] of [[0, 0], [280, -1], [400, 2], [0, 0]]) {
    paint(ms)
    assert.deepEqual(labels.map(label => label.hidden), labels.map((_, i) => i !== visible))
  }
})

test('one clock updates each option, ends at the longest clip and cancels on close', () => {
  let current, finished = false, count = 0
  const clock = {
    requestAnimationFrame: fn => { current = fn; return ++count },
    cancelAnimationFrame: id => { assert.equal(id, count); current = null }
  }
  const times = [[], []]
  const clips = times.map((log, i) => elapsed => { log.push(elapsed); return elapsed < (i + 1) * 100 })
  replay(clock, clips, () => { finished = true })
  current(80)
  current(180)
  assert.equal(finished, false)
  current(360)
  assert.equal(finished, true)
  assert.equal(count, 3)
  assert.deepEqual(times, [[0, 100, 280], [0, 100, 280]])
  const close = replay(clock, clips, () => assert.fail('cancelled'))
  current(961)
  close()
  assert.equal(current, null)
})
