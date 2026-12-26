// What the recorder hands over, and the file made of the last half minute.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { installBrowser } from './browser-fixture.mjs'
import { encode, remember } from '../../../../page/areas/chromatic/encoder.js'

const box = (name, body = '') => {
  const bytes = Buffer.from(`....${name}${body}`)
  bytes.writeUInt32BE(bytes.length)
  return bytes
}
const HEADER = Buffer.concat([box('ftyp', 'isom'), box('moov', 'tracks')])
const second = number => Buffer.concat([box('moof', `${number}`), box('mdat', `second ${number}`)])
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
  const kept = Array.from({ length: 30 }, (_, at) => second(at + 12))
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...kept])))
})

test('it starts at a piece a player can start at', async () => {
  const { end, recorder } = recording(remember)
  recorder.give(HEADER)
  for (let number = 1; number <= 30; number++) recorder.give(number === 2 ? box('mdat', 'the rest of a second') : second(number))
  recorder.last = second(31)
  assert.ok((await text(await end())).startsWith(await text(new Blob([HEADER, second(3)]))), 'the first piece kept is no start')
})

test('the last half minute follows the clock when Chromium groups fragments together', async () => {
  const { end, recorder } = recording(remember)
  recorder.give(HEADER)
  for (let number = 2; number <= 48; number += 2) {
    recorder.timecode = 1000 * number
    recorder.give(second(number - 1), second(number))
  }
  recorder.last = second(49)
  const kept = Array.from({ length: 31 }, (_, at) => second(at + 19))
  assert.equal(await text(await end()), await text(new Blob([HEADER, ...kept])))
})
