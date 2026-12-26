// The Chromatic's camera sends the 160x144 picture at twice its size, as YCbCr made from 6 bits a colour. Every game
// pixel then has a colour sample of its own, and a sample gives its exact colour back. A Mac mixes each colour sample
// with the one to its left, once or twice: there a row is unmixed from the left, keeping only samples a colour gives.
// Runs in the picture's worker: nothing in here may reach the module.
export function createDecoder() {
  const WIDTH = 160
  const HEIGHT = 144
  const OPAQUE = 255 << 24
  // Solved samples, four numbers each: the sample, what was left of it, its colour (opaque when it fits exactly) and
  // what it is to the sample right of it.
  const solved = new Int32Array(4 << 16).fill(-1)

  const between = (value, most) => Math.max(0, Math.min(most, Math.round(value)))
  const mix = (left, own) => (left + 3 * own + 2) >> 2

  function colourOf(y, u, v) {
    const light = (y - 15.5) * 0.290909091
    const blue = u - 127.5
    const red = v - 127.5
    const r = between(light - blue * 0.000686801 + red * 0.399766978, 63)
    const g = between(light - blue * 0.097820022 - red * 0.204617507, 63)
    const b = between(light + blue * 0.506564464 + red * 0.000441515, 63)
    const fits = (1024 + 66 * r + 129 * g + 25 * b) >> 6 === y &&
      (8192 + 112 * b - 38 * r - 74 * g) >> 6 === u &&
      (8192 + 112 * r - 94 * g - 18 * b) >> 6 === v
    return { r, g, b, fits }
  }

  const wide = value => (value << 3) | (value >> 2)
  const level = value => (wide(value >> 1) + wide(Math.min(31, (value + 1) >> 1))) >> 1
  const pixel = ({ r, g, b, fits }) => (fits ? OPAQUE : 0) | (level(b) << 16) | (level(g) << 8) | level(r)

  function unmix(seen, left) {
    const owns = []
    for (let own = Math.ceil((4 * seen - 2 - left) / 3); mix(left, own) === seen; own++) {
      if (own >= 0 && own < 256) owns.push(own)
    }
    return owns
  }

  /** What `seen` can have been beside a sample that was `left`, and `once` after its first mix. */
  function origins(seen, left, once, passes) {
    if (passes === 1) return { owns: unmix(seen, left), likely: (4 * seen - left) / 3 }
    return {
      owns: unmix(seen, once).flatMap(first => unmix(first, left)),
      likely: (4 * (4 * seen - once) / 3 - left) / 3
    }
  }

  function solve(y, u, v, context, passes) {
    if (!passes) return { ...colourOf(y, u, v), u, v, left: u | (v << 8) | (u << 16) | (v << 24) }
    const [leftU, leftV, onceU, onceV] = [context & 255, (context >> 8) & 255, (context >> 16) & 255, context >>> 24]
    const blue = origins(u, leftU, onceU, passes)
    const red = origins(v, leftV, onceV, passes)
    let best = null
    let nearest = Infinity
    for (const ownU of blue.owns) {
      for (const ownV of red.owns) {
        const colour = colourOf(y, ownU, ownV)
        const blended = (colour.r | colour.g | colour.b) & 1
        const distance = Math.abs(ownU - blue.likely) + Math.abs(ownV - red.likely) + (blended ? 8 : 0)
        if (colour.fits && distance < nearest) {
          best = { ...colour, u: ownU, v: ownV }
          nearest = distance
        }
      }
    }
    if (!best) {
      const [ownU, ownV] = [between(blue.likely, 255), between(red.likely, 255)]
      best = { ...colourOf(y, ownU, ownV), u: ownU, v: ownV, fits: false }
    }
    return { ...best, left: best.u | (best.v << 8) | (mix(leftU, best.u) << 16) | (mix(leftV, best.v) << 24) }
  }

  /** Fills `pixels` (RGBA) from a VideoFrame's `bytes`, mixed `passes` times. Returns how many fit no colour exactly. */
  return function decode(bytes, planes, passes, pixels) {
    const [Y, U, V = { offset: U.offset + 1, stride: U.stride }] = planes
    const step = planes.length === 2 ? 2 : 1
    let misfits = 0
    for (let row = 0, at = 0; row < HEIGHT; row++) {
      const [light, blue, red] = [Y.offset + 2 * row * Y.stride, U.offset + row * U.stride, V.offset + row * V.stride]
      let left = 0
      for (let x = 0; x < WIDTH; x++, at++) {
        const y = bytes[light + 2 * x]
        const u = bytes[blue + step * x]
        const v = bytes[red + step * x]
        const mixed = x ? passes : 0
        const context = mixed ? left : 0
        const sample = y | (u << 8) | (v << 16) | (mixed << 24)
        const slot = (Math.imul(sample, 0x9E3779B1) ^ Math.imul(context, 0x85EBCA77)) >>> 16 << 2
        if (solved[slot] !== sample || solved[slot + 1] !== context) {
          const own = solve(y, u, v, context, mixed)
          solved.set([sample, context, pixel(own), own.left], slot)
        }
        const colour = solved[slot + 2]
        if (colour >= 0) misfits++
        pixels[at] = colour | OPAQUE
        left = solved[slot + 3]
      }
    }
    return misfits
  }
}
