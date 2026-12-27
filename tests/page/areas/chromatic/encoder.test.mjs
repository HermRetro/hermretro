// What the recorder hands over, and the file made of the last half minute.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { installBrowser } from './browser-fixture.mjs'
import { encode, remember } from '../../../../page/areas/chromatic/encoder.js'
import { finalPictures, HEADER, second, stalledPictures } from './replay-fixture.mjs'

const text = async blob => Buffer.from(await blob.arrayBuffer()).toString('latin1')

function recording(start, ...rest) {
  const browser = installBrowser()
  const end = start(['picture', 'sound'], ...rest)
  return { end, recorder: browser.recorders[0] }
}

test('each second is handed over as it comes, and ending waits for the last one', async () => {
  const taken = []
  const { end, recorder } = recording(encode, piece => taken.push(piece))
  assert.deepEqual([recorder.tracks, recorder.every], [['picture', 'sound'], 1000])
  assert.equal(recorder.options.videoKeyFrameIntervalDuration, 1000, 'every second starts at a whole picture')
  recorder.give('one')
  recorder.give()
  await end()
  await end()
  assert.deepEqual(await Promise.all(taken.map(text)), ['one', 'end'], 'an empty piece is none')
})

test('a short recording is remembered as it is', async () => {
  const { end, recorder } = recording(remember)
  recorder.give(HEADER)
  recorder.give(second(1), second(2))
  recorder.last = second(3)
  assert.equal(await text(await end()), await text(new Blob([HEADER, second(1), second(2), second(3)])))
})

test('of a long one the last half minute is kept, behind the header it began with', async () => {
  const { end, recorder } = recording(remember)
  recorder.give(HEADER, second(0))
  for (let number = 1; number <= 40; number++) recorder.give(second(number))
  recorder.last = second(41)
  const kept = Array.from({ length: 31 }, (_, at) => second(at + 11))
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...kept])))
})

test('a fragment split across two deliveries retains the key frame before the cutoff and all later pictures', async () => {
  const { end, recorder } = recording(remember)
  const parts = Array.from({ length: 38 }, (_, at) => second(at, at !== 7 && at !== 8))
  recorder.give(HEADER.subarray(0, 5))
  recorder.give(HEADER.subarray(5), ...parts.slice(0, 6), parts[6].subarray(0, 14))
  recorder.give(parts[6].subarray(14), parts[7], parts[8].subarray(0, -4))
  recorder.give(parts[8].subarray(-4), parts[9])
  for (const piece of parts.slice(10, -1)) recorder.give(piece)
  recorder.last = parts.at(-1)
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...parts.slice(6)])))
})

test('a lone final picture uses the preceding picture across a fragment boundary', async () => {
  const { end, recorder } = recording(remember)
  const fragments = [second(0), second(1), ...finalPictures]
  recorder.give(HEADER, ...fragments.slice(0, -1))
  recorder.last = fragments.at(-1)
  // Ends at 30.992 s. The guessed 31.008 s would discard the key frame at zero.
  const kept = await end()
  assert.equal(await text(kept), await text(new Blob([HEADER, ...fragments])))
})

test('the gap before a lone picture cannot evict history while its duration is unknown', async () => {
  const { end, recorder } = recording(remember)
  const fragments = [second(0), second(1), ...stalledPictures]
  recorder.give(HEADER)
  recorder.last = new Blob(fragments)
  // The next fragment puts the end at 30.851 s. Repeating the 300 ms gap would discard the first second.
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...fragments])))
})

test('closing the run settles the last picture and trims the excess before the save', async () => {
  const { end, recorder } = recording(remember)
  const fragments = [second(0), second(1), ...stalledPictures.slice(0, -1)]
  recorder.give(HEADER)
  recorder.last = new Blob(fragments)
  // With no following fragment, the last picture extends to 31.100 s and the key frame at one second is enough.
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...fragments.slice(1)])))
})

test('the last half minute follows the clock when Chromium groups fragments together', async () => {
  const { end, recorder } = recording(remember)
  recorder.give(HEADER)
  for (let number = 2; number <= 48; number += 2) {
    recorder.timecode = 1000 * number + (number === 48 ? 12_000 : 0)
    recorder.give(second(number - 1), second(number))
  }
  recorder.last = second(49)
  const kept = Array.from({ length: 31 }, (_, at) => second(at + 19))
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...kept])))
})

test('the next replay includes the preceding run with its own header, bounded by video time', async () => {
  const browser = installBrowser()
  const history = []
  const run = async (seconds, keep) => {
    const end = remember(['video'], () => {}, history)
    const recorder = browser.recorders.at(-1)
    recorder.give(HEADER)
    for (let at = 0; at < seconds - 1; at++) recorder.give(second(at))
    recorder.last = second(seconds - 1)
    return end(keep)
  }
  const segment = (from, length) => [HEADER, ...Array.from({ length }, (_, at) => second(from + at))]
  assert.equal(await text(await run(55, true)), await text(new Blob(segment(24, 31))))
  assert.equal(await text(await run(5, true)), await text(new Blob([...segment(29, 26), ...segment(0, 5)])))
  await run(3, false)
  assert.equal(await text(await run(4, true)), await text(new Blob([...segment(36, 19), ...segment(0, 5), ...segment(0, 3), ...segment(0, 4)])))
  assert.equal(await text(await run(45, true)), await text(new Blob(segment(14, 31))))
})

test('the next run waits for a split final piece and an empty retry adds no header', async () => {
  const history = []
  const browser = installBrowser()
  const start = () => remember(['video'], () => {}, history)
  const before = start()
  const first = browser.recorders[0]
  first.give(HEADER, second(0), second(1).subarray(0, 12))
  first.last = second(1).subarray(12)
  const retry = start()
  browser.recorders[1].last = HEADER
  const after = start()
  browser.recorders[2].last = new Blob([HEADER, second(0)])
  const saved = after()
  const empty = retry(false)
  const original = await before()
  await empty
  assert.equal(await text(original), await text(new Blob([HEADER, second(0), second(1)])))
  assert.equal(await text(await saved), await text(new Blob([original, HEADER, second(0)])))
  assert.equal(history.length, 2)
})

test('a bad MP4 box stops the buffer and does not hang a later run', async () => {
  const history = []
  const browser = installBrowser()
  let errors = 0
  const end = remember(['video'], () => errors++, history)
  browser.recorders[0].last = new Uint8Array(8)
  await assert.rejects(end(), /Incomplete recording/)
  assert.equal(errors, 1)
  const retry = remember(['video'], () => {}, history)
  const complete = new Blob([HEADER, second(0)])
  browser.recorders[1].last = complete
  assert.equal(await text(await retry()), await text(complete))
})
