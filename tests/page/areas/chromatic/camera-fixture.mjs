// A Chromatic's picture as its camera sends it: every pixel four times, as YCbCr from 6 bits a colour (video range),
// one colour sample a pixel. `mixed` is how often a Mac mixed each colour sample with the one to its left.
export const WIDTH = 160
export const HEIGHT = 144
export const PIXELS = WIDTH * HEIGHT

const wide = value => (value << 3) | (value >> 2)
// 5 bits a colour are shown as every emulator does; one between two of them (Frame Blend) as their middle.
const level = value => (wide(value >> 1) + wide(Math.min(31, (value + 1) >> 1))) >> 1

/** `colour` is 18 bits: red lowest, 6 bits each. */
export const shown = colour =>
  ((255 << 24) | (level(colour >> 12) << 16) | (level((colour >> 6) & 63) << 8) | level(colour & 63)) >>> 0

function mix(samples) {
  for (let row = 0; row < PIXELS; row += WIDTH) {
    for (let at = row, left = samples[row]; at < row + WIDTH; at++) {
      const own = samples[at]
      samples[at] = (left + 3 * own + 2) >> 2
      left = own
    }
  }
}

/** `pair`: both colour planes in one, as macOS has them; else one after the other, as Linux has them. */
export function cameraPicture(colours, { mixed = 0, pair = false } = {}) {
  const light = 4 * PIXELS
  const bytes = new Uint8Array(light + 2 * PIXELS)
  const blue = new Uint8Array(PIXELS)
  const red = new Uint8Array(PIXELS)
  colours.forEach((colour, at) => {
    const [r, g, b] = [colour & 63, (colour >> 6) & 63, colour >> 12]
    const [x, y] = [2 * (at % WIDTH), 2 * Math.floor(at / WIDTH)]
    for (const place of [0, 1, 2 * WIDTH, 2 * WIDTH + 1]) bytes[y * 2 * WIDTH + x + place] = (1024 + 66 * r + 129 * g + 25 * b) >> 6
    blue[at] = (8192 + 112 * b - 38 * r - 74 * g) >> 6
    red[at] = (8192 + 112 * r - 94 * g - 18 * b) >> 6
  })
  for (let pass = 0; pass < mixed; pass++) [blue, red].forEach(mix)
  if (pair) {
    blue.forEach((value, at) => bytes.set([value, red[at]], light + 2 * at))
    return { bytes, planes: [{ offset: 0, stride: 2 * WIDTH }, { offset: light, stride: 2 * WIDTH }] }
  }
  bytes.set(blue, light)
  bytes.set(red, light + PIXELS)
  return { bytes, planes: [{ offset: 0, stride: 2 * WIDTH }, { offset: light, stride: WIDTH }, { offset: light + PIXELS, stride: WIDTH }] }
}

/** A picture as games draw them: 8x8 tiles, each of four colours of its own (5 bits each), drawn from `seed`. */
export function gamePicture(seed = 1) {
  let state = seed
  const random = below => {
    state = Math.imul(state ^ (state >>> 15), 0x2c1b3c6d) + 0x9e3779b9 | 0
    return ((state ^ (state >>> 13)) >>> 0) % below
  }
  const colour = () => (random(32) << 1) | (random(32) << 7) | (random(32) << 13)
  const palettes = Array.from({ length: 8 }, () => Array.from({ length: 4 }, colour))
  const colours = new Uint32Array(PIXELS)
  for (let tile = 0; tile < PIXELS / 64; tile++) {
    const palette = palettes[random(8)]
    const corner = Math.floor(tile / 20) * 8 * WIDTH + (tile % 20) * 8
    for (let at = 0; at < 64; at++) colours[corner + Math.floor(at / 8) * WIDTH + (at % 8)] = palette[random(4)]
  }
  return colours
}
