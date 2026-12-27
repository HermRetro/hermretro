// An animated GIF of a game's pictures, 255 colours for all of them. In each only the pixels that changed are drawn:
// the first place of the palette stands for one that stays as it was.
const CODES = 4096
const COVER_BYTES = 3_000_000
// In steps of 5 bits, all three channels together. Compressing a video makes many colours out of one.
const NOISE = 4
const COMMONER = 8
const FLICKER = 2

const text = value => [...value].map(letter => letter.charCodeAt())
const word = value => [value & 255, value >> 8]
const channel = (colour, shift) => (colour >> shift) & 31
const steps = (one, other, shift) => Math.abs(channel(one, shift) - channel(other, shift))
const between = (one, other) => steps(one, other, 0) + steps(one, other, 5) + steps(one, other, 10)
const rgb = colour => [0, 5, 10].map(shift => (channel(colour, shift) << 3) | (channel(colour, shift) >> 2))

/** Lets the page go on. A message, as a timer takes a second while the window is hidden. */
const pause = () => new Promise(resolve => {
  const { port1, port2 } = new MessageChannel()
  port1.onmessage = () => {
    port1.close()
    port2.close()
    resolve()
  }
  port2.postMessage(null)
})

/** The colours to show, and for every colour the pictures have its place among them. */
function paletteOf(pictures) {
  const counts = new Uint32Array(1 << 15)
  for (const { colours } of pictures) for (const colour of colours) counts[colour]++
  const seen = [...counts.keys()].filter(colour => counts[colour]).sort((one, other) => counts[other] - counts[one])
  const palette = [0]
  const places = new Uint8Array(counts.length)
  for (const colour of seen) {
    let nearest = 0
    let least = Infinity
    for (let place = 1; place < palette.length; place++) {
      const distance = between(palette[place], colour)
      if (distance < least) [nearest, least] = [place, distance]
    }
    const noise = least <= NOISE && counts[palette[nearest]] > COMMONER * counts[colour]
    places[colour] = noise || palette.length === 256 ? nearest : palette.push(colour) - 1
  }
  return { palette, places }
}

function enlarge(values, width, scale) {
  if (scale === 1) return values
  const wide = width * scale
  const large = new Uint8Array(values.length * scale * scale)
  values.forEach((value, at) => {
    const start = Math.floor(at / width) * scale * wide + (at % width) * scale
    large.fill(value, start, start + scale)
  })
  for (let row = 0; row < large.length; row += wide) {
    if (row % (scale * wide)) large.copyWithin(row, row - wide, row)
  }
  return large
}

/** GIF's own compression, for values of `bits`: each run of them met before has a code, and codes grow a bit wider as
 *  there are more. */
function createCompressor(bits) {
  const known = new Uint16Array(CODES << 8)
  const clear = 1 << bits

  return function compress(values) {
    const packed = []
    let held = 0
    let holding = 0
    let size = bits + 1
    let next = clear + 2

    function put(code) {
      if (next > 1 << size) size++
      held |= code << holding
      for (holding += size; holding >= 8; holding -= 8) {
        packed.push(held & 255)
        held >>>= 8
      }
    }

    function restart() {
      put(clear)
      known.fill(0)
      size = bits + 1
      next = clear + 2
    }

    restart()
    let run = values[0]
    for (const value of values.subarray(1)) {
      const longer = (run << 8) | value
      if (known[longer]) {
        run = known[longer]
        continue
      }
      put(run)
      if (next < CODES) known[longer] = next++
      else restart()
      run = value
    }
    put(run)
    next++
    put(clear + 1)
    if (holding) packed.push(held)
    return packed
  }
}

function blocks(packed) {
  const bytes = new Uint8Array(packed.length + Math.ceil(packed.length / 255) + 1)
  let next = 0
  for (let at = 0; at < packed.length; at += 255) {
    const block = packed.slice(at, at + 255)
    bytes[next++] = block.length
    bytes.set(block, next)
    next += block.length
  }
  return bytes
}

/** `pictures` are { colours, delay }: 5 bits a channel, and hundredths of a second. Each pixel becomes `scale` wide. The
 *  page goes on between two pictures. Stop as soon as the GIF would exceed `limit` bytes. */
export async function encodeGif({ width, height, pictures }, scale, limit = Infinity) {
  const { palette, places } = paletteOf(pictures)
  const bits = Math.max(2, Math.ceil(Math.log2(palette.length)))
  const size = [...word(width * scale), ...word(height * scale)]
  const table = Array.from({ length: 1 << bits }, (_, place) => rgb(palette[place] ?? 0)).flat()
  const forever = [0x21, 0xff, 11, ...text('NETSCAPE2.0'), 3, 1, 0, 0, 0]
  const header = Uint8Array.from([...text('GIF89a'), ...size, 0xf0 | (bits - 1), 0, 0, ...table, ...forever])
  const trailer = Uint8Array.of(0x3b)
  const parts = [header]
  let bytes = header.length + trailer.length
  const compress = createCompressor(bits)
  const shown = new Uint8Array(width * height)

  for (const { colours, delay } of pictures) {
    const changed = shown.map((was, at) => {
      const same = was && between(palette[was], colours[at]) <= FLICKER
      shown[at] = same ? was : places[colours[at]]
      return shown[at] === was ? 0 : shown[at]
    })
    const frame = Uint8Array.from([0x21, 0xf9, 4, 5, ...word(delay), 0, 0, 0x2c, 0, 0, 0, 0, ...size, 0, bits])
    const data = blocks(compress(enlarge(changed, width, scale)))
    bytes += frame.length + data.length
    if (bytes > limit) return null
    parts.push(frame, data)
    await pause()
  }
  return new Blob([...parts, trailer], { type: 'image/gif' })
}

/** At game size a very busy clip can still be too large for an itch.io cover. Hold each picture for the time of
 *  two before trying again, so the clip lasts just as long. */
export async function coverGif({ width, height, pictures }) {
  let scale = 3
  for (;;) {
    const gif = await encodeGif({ width, height, pictures }, scale, COVER_BYTES)
    if (gif) return gif
    if (scale > 1) {
      scale--
      continue
    }
    if (pictures.length < 2) throw new Error('The GIF is too large.')
    const fewer = []
    for (let at = 0; at < pictures.length; at += 2) {
      const { colours, delay } = pictures[at]
      fewer.push({ colours, delay: delay + (pictures[at + 1]?.delay ?? 0) })
    }
    pictures = fewer
  }
}
