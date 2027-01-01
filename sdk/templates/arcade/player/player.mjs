// Catch the falling stars with the arrow keys. Each miss costs one of three lives.
export function createPlayer(bytes) {
  const speed = bytes[0]
  if (bytes.length !== 1 || speed < 1 || speed > 8) throw new Error('Invalid level')
  const pixels = new Uint8ClampedArray(160 * 144 * 4)
  const screen = new Uint32Array(pixels.buffer)
  const gold = 0xff62dfff
  let x = 70
  let starX = 80
  let y = 16
  let lives = 3
  let score = 0

  function rect(left, top, width, height, color) {
    for (let row = top; row < top + height; row++) {
      const i = row * 160 + left
      screen.fill(color, i, i + width)
    }
  }

  function advance(keys) {
    if (!lives) {
      if (keys.includes('a')) {
        lives = 3
        score = 0
      }
      return
    }
    const direction = Number(keys.includes('right')) - Number(keys.includes('left'))
    x = Math.max(0, Math.min(140, x + direction * speed))
    y += 1 + Math.min(3, score >> 3)
    if (y >= 126) {
      if (starX >= x - 2 && starX < x + 22) score++
      else lives--
      y = 16
      starX = (starX * 13 + 17) % 146 + 7
    }
  }

  return {
    step(keys) {
      advance(keys)
      screen.fill(0xff311819)
      for (let i = 0; i < 41; i++) rect((i * 83) % 160, (i * 17) % 144, 1, 1, 0xff80685f)
      for (let i = 0; i < lives; i++) rect(6 + 7 * i, 5, 5, 4, 0xff8967ff)
      for (let i = 0; i < score % 32; i++) rect(152 - 4 * i, 5, 2, 4, gold)
      rect(starX - 3, y, 7, 1, gold)
      rect(starX, y - 3, 1, 7, gold)
      rect(starX - 1, y - 1, 3, 3, 0xffeeffff)
      rect(x, 128, 20, 4, lives ? 0xffddd45a : 0xff8967ff)
      return pixels
    }
  }
}
