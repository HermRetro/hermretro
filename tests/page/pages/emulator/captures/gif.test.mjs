// The GIF made of a recording, read back as a viewer reads it.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { encodeGif } from '../../../../../page/pages/emulator/captures/gif.js'
import { readGif } from './gif-fixture.mjs'

const colour = (red, green, blue) => red | (green << 5) | (blue << 10)
const shown = value => [0, 5, 10].map(shift => (value >> shift) & 31).reduce((rgb, channel) => (rgb << 8) | (channel << 3) | (channel >> 2), 0)
const made = async (width, height, pictures, scale = 1) =>
  readGif(new Uint8Array(await (await encodeGif({ width, height, pictures }, scale)).arrayBuffer()))
const picture = (colours, delay = 3) => ({ colours: Uint16Array.from(colours), delay })

/** The same numbers every time, below `limit`. */
function numbers(seed) {
  let state = seed
  return limit => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff
    return (state >> 16) % limit
  }
}

test('the byte limit includes the last block and trailer', async () => {
  const clip = { width: 1, height: 1, pictures: [picture([1]), picture([5])] }
  const gif = await encodeGif(clip, 1)
  const bytes = new Uint8Array(await gif.arrayBuffer())
  assert.throws(() => readGif(bytes.subarray(0, -1)), /incomplete GIF/)
  assert.equal((await encodeGif(clip, 1, gif.size)).size, gif.size)
  assert.equal(await encodeGif(clip, 1, gif.size - 1), null)
})

test('each picture is shown as it was, enlarged, for its time, over and over', async () => {
  const [A, B, C, black] = [colour(31, 0, 0), colour(0, 31, 0), colour(4, 9, 30), 0]
  const pictures = [picture([A, B, C, black, A, B], 3), picture([A, B, C, C, black, B], 3), picture([B, B, B, B, B, B], 4)]
  const gif = await made(3, 2, pictures, 2)
  assert.deepEqual([gif.signature, gif.width, gif.height, gif.loops], ['GIF89a', 6, 4, 0])
  assert.deepEqual(gif.pictures.map(({ delay }) => delay), [3, 3, 4])
  gif.pictures.forEach(({ pixels }, at) => {
    const wanted = Array.from(pixels, (_, pixel) => shown(pictures[at].colours[Math.floor(pixel / 12) * 3 + Math.floor((pixel % 6) / 2)]))
    assert.deepEqual([...pixels], wanted)
  })
})

test('pictures with more in them than the codes can hold come out right', async () => {
  const next = numbers(7)
  const colours = Array.from({ length: 200 }, (_, at) => colour(at % 6 * 6, (at / 6 | 0) % 6 * 6, (at / 36 | 0) * 5))
  const pictures = [1, 2].map(() => picture(Array.from({ length: 160 * 144 }, () => colours[next(200)])))
  const gif = await made(160, 144, pictures)
  gif.pictures.forEach(({ pixels }, at) => assert.ok(pixels.every((pixel, place) => pixel === shown(pictures[at].colours[place]))))
})

// Some of these end just as the codes get wider, and some just as there is no room for another.
for (const [width, colours] of [[15, 3], [9000, 16]]) test(`pictures of ${width} pixels end where they should`, async () => {
  const next = numbers(5)
  const all = Array.from({ length: colours }, (_, at) => colour((at & 3) * 10, (at >> 2) * 10, 0))
  const pictures = Array.from({ length: 200 }, () => picture(Array.from({ length: width }, () => all[next(colours)])))
  const gif = await made(width, 1, pictures)
  gif.pictures.forEach(({ pixels }, at) => assert.ok(pixels.every((pixel, place) => pixel === shown(pictures[at].colours[place]))))
})

test('what stays as it was costs next to nothing', async () => {
  const next = numbers(3)
  const still = Array.from({ length: 160 * 144 }, () => colour(next(8) * 4, next(8) * 4, 0))
  const { pictures: [first, same] } = await made(160, 144, [picture(still), picture(still)])
  assert.ok(same.bytes * 20 < first.bytes, `${same.bytes} of ${first.bytes}`)
  assert.deepEqual(same.pixels, first.pixels)
})

test('the noise of a compressed video is left out: a rare colour near a common one, and a pixel that flickers', async () => {
  const [sky, dusk, haze] = [colour(10, 10, 20), colour(10, 10, 16), colour(10, 14, 20)]
  const [noise, cloud, star] = [colour(9, 9, 18), colour(12, 12, 21), colour(31, 31, 31)]
  const sprite = [colour(20, 0, 0), colour(21, 1, 0), colour(21, 1, 1)]
  const common = [[sky, 80], [dusk, 10], [haze, 9], ...sprite.map(value => [value, 80])].flatMap(([value, many]) => Array(many).fill(value))
  const gif = await made(342, 1, [[star, sprite[0]], [noise, sprite[0]], [noise, sprite[1]], [noise, sprite[2]]]
    .map(([rare, moving]) => picture([cloud, rare, moving, ...common])))
  const at = pixel => gif.pictures.map(({ pixels }) => pixels[pixel])
  assert.deepEqual(at(0), [cloud, cloud, cloud, cloud].map(shown), 'five steps from a common colour is another colour')
  assert.deepEqual(at(1), [star, sky, sky, sky].map(shown), 'four is noise')
  assert.deepEqual(at(2), [sprite[0], sprite[0], sprite[0], sprite[2]].map(shown), 'two steps are a flicker, three are not')
  assert.deepEqual([at(83)[0], at(93)[0]], [dusk, sky].map(shown), 'eight times as rare is not rare yet, nine times is')
})

test('of more colours than a GIF can have, the rarest are shown as the nearest', async () => {
  const many = Array.from({ length: 512 }, (_, at) => colour((at & 7) * 4, (at >> 3 & 7) * 4, (at >> 6) * 4))
  const common = many.filter((_, at) => at % 5 < 2)
  const { pictures: [{ pixels }] } = await made(922, 1, [picture([...many, ...common, ...common])])
  assert.ok(common.every((value, at) => pixels[512 + at] === shown(value)), 'the common ones are exact')
  const palette = [...new Set(pixels)]
  assert.equal(palette.length, 255)
  const apart = (one, other) => [19, 11, 3].reduce((sum, shift) => sum + Math.abs(((one >> shift) & 31) - ((other >> shift) & 31)), 0)
  assert.ok(many.every((value, at) => palette.every(other => apart(shown(value), pixels[at]) <= apart(shown(value), other))))
})

test('the page goes on between two pictures, without a timer: those take a second in a hidden window', async ({ mock }) => {
  const timers = mock.method(globalThis, 'setTimeout')
  const pictures = Array.from({ length: 20 }, () => picture(Array(160 * 144).fill(0)))
  // A fast machine can encode several pictures in a millisecond. Count event loop turns, independent of the clock.
  let turns = 0
  function tick() {
    turns++
    if (turns < pictures.length) setImmediate(tick)
  }
  setImmediate(tick)
  await encodeGif({ width: 160, height: 144, pictures }, 1)
  assert.ok(turns >= pictures.length - 1, `${turns} turns`)
  assert.equal(timers.mock.callCount(), 0)
})
