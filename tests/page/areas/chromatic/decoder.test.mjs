// The pixels a Chromatic's camera sent, back from the colours it sent them as.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { createDecoder } from '../../../../page/areas/chromatic/decoder.js'
import { cameraPicture, gamePicture, PIXELS, shown } from './camera-fixture.mjs'

function read(colours, sent, passes = sent.mixed) {
  const { bytes, planes } = cameraPicture(colours, sent)
  const pixels = new Uint32Array(PIXELS)
  const misfits = createDecoder()(bytes, planes, passes, pixels)
  return { misfits, wrong: pixels.reduce((wrong, pixel, at) => wrong + (pixel !== shown(colours[at])), 0) }
}

test('every colour a Chromatic can send comes back exactly', () => {
  for (let from = 0; from < 1 << 18; from += PIXELS) {
    const colours = Uint32Array.from({ length: PIXELS }, (_, at) => (from + at) % (1 << 18))
    assert.deepEqual(read(colours, { mixed: 0 }), { misfits: 0, wrong: 0 }, `from colour ${from}`)
  }
})

test("a game's picture comes back exactly from a Mac, whose colours are mixed once or twice", () => {
  for (const mixed of [0, 1, 2]) {
    for (const pair of [false, true]) {
      for (const seed of [1, 2, 3]) {
        assert.deepEqual(read(gamePicture(seed), { mixed, pair }), { misfits: 0, wrong: 0 }, `mixed ${mixed} times, seed ${seed}`)
      }
    }
  }
})

test('reading a picture as mixed another number of times shows in how many samples fit no colour', () => {
  for (const mixed of [0, 1, 2]) {
    for (const passes of [0, 1, 2].filter(passes => passes !== mixed)) {
      assert.ok(read(gamePicture(), { mixed }, passes).misfits > PIXELS / 10, `mixed ${mixed} times, read as ${passes}`)
    }
  }
})
