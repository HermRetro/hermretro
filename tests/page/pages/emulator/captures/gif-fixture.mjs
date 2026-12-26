// Reads a GIF as a viewer does: what is on the screen after each of its pictures, and for how long.
const UNDRAWN = 0xffffffff

function unpack(data, bits) {
  const clear = 1 << bits
  const values = []
  let at = 0
  let held = 0
  let holding = 0
  let known
  let size
  let last
  const restart = () => {
    known = Array.from({ length: clear + 2 }, (_, value) => [value])
    size = bits + 1
    last = null
  }
  restart()
  for (;;) {
    for (; holding < size; holding += 8) {
      if (at === data.length) throw new Error('a picture without an end')
      held |= data[at++] << holding
    }
    const code = held & ((1 << size) - 1)
    held >>>= size
    holding -= size
    if (code === clear + 1) return values
    if (code === clear) {
      restart()
      continue
    }
    const run = known[code] ?? [...last, last[0]]
    for (const value of run) values.push(value)
    if (last && known.length < 4096) known.push([...last, run[0]])
    if (known.length === 1 << size && size < 12) size++
    last = run
  }
}

/** Each picture is { delay, bytes, pixels }, a pixel being its colour as a number, 0xrrggbb, or UNDRAWN. */
export function readGif(bytes) {
  let at = 6
  const byte = () => {
    if (at >= bytes.length) throw new Error('incomplete GIF')
    return bytes[at++]
  }
  const word = () => byte() | (byte() << 8)
  const blocks = () => {
    const data = []
    for (let size = byte(); size; size = byte()) for (const end = at + size; at < end;) data.push(byte())
    return data
  }
  const [width, height, flags] = [word(), word(), byte()]
  at += 2
  const table = Array.from({ length: 2 << (flags & 7) }, () => (byte() << 16) | (byte() << 8) | byte())
  const screen = new Uint32Array(width * height).fill(UNDRAWN)
  const pictures = []
  let loops = null
  let delay
  let kept
  for (let kind = byte(); kind !== 0x3b; kind = byte()) {
    if (kind === 0x2c) {
      const [left, top, wide, high] = [word(), word(), word(), word()]
      if (left || top || wide !== width || high !== height || byte()) throw new Error('a part of the screen')
      const bits = byte()
      const packed = blocks()
      const values = unpack(packed, bits)
      if (values.length !== screen.length) throw new Error(`${values.length} of ${screen.length} pixels`)
      values.forEach((value, pixel) => { if (value !== kept) screen[pixel] = table[value] })
      pictures.push({ delay, bytes: packed.length, pixels: screen.slice() })
    } else if (byte() === 0xf9) {
      const [how, low, high, transparent] = blocks()
      delay = low | (high << 8)
      kept = how & 1 ? transparent : null
    } else {
      const [once, low, high] = blocks().slice(11)
      if (once === 1) loops = low | (high << 8)
    }
  }
  if (at !== bytes.length) throw new Error('something follows the end')
  return { signature: Buffer.from(bytes.slice(0, 6)).toString(), width, height, loops, pictures }
}
