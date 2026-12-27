import { car, feather, frond, stone as rockSprite, swift } from './sprites.js'
import { gold, ink, paper, red } from './pixels.js'

// Deterministic ripples and shoreline. Draw this layer once, even during a replay.
export function lagoon({ rect, stamp, water, sand, leaves }) {
  const left = y => Math.round(11 + 8 * Math.sin((y + 22) / 17) + 5 * Math.sin((y + 7) / 8) + 2 * Math.cos(y / 4))
  const right = y => Math.round(115 + 7 * Math.sin((y - 9) / 19) + 6 * Math.cos(y / 9) + Math.cos(y / 3) * 2)
  const bands = [[14, water[2]], [8, water[3]], [4, water[4]], [3, sand[0]], [0, sand[1]], [-5, leaves[0]], [-7, leaves[1]], [-9, leaves[2]]]
  rect(0, 0, 128, 88, water[1])
  for (let y = 0; y < 88; y += 2) {
    for (const [offset, color] of bands) {
      rect(0, y, Math.max(0, left(y) + offset), 2, color)
      rect(right(y) - offset, y, 24 + offset, 2, color)
    }
  }
  let seed = 7933
  const random = n => {
    seed = (seed * 16807) % 2147483647
    return Math.floor(seed / 2147483647 * n)
  }
  for (let i = 0; i < 159; i++) {
    const x = random(128), y = random(88), width = random(4) + 1
    if (x > left(y) + 9 && x + width < right(y) - 9) {
      const color = water[i % 4 === 0 ? 0 : i % 3 === 0 ? 3 : 2]
      rect(x, y, width, 1, color)
      if (i % 7 === 0) rect(x + width - 1, y - 1, 2, 1, color)
    } else if (x < left(y) - 8 || x > right(y) + 8) rect(x, y, 2, 1, leaves[3])
  }
  for (const [x, y] of [[-2, 3], [9, 12], [0, 18], [1, 75], [116, 24], [119, 31], [111, 62], [119, 70], [103, 73]]) {
    rect(x + 6, y + 5, 2, 7, leaves[0])
    rect(x + 5, y + 10, 2, 4, leaves[0])
    stamp(frond, x, y, { d: leaves[0], l: leaves[2], h: leaves[3] })
  }
}

export function road(p) {
  lagoon(p)
  const { rect, stone } = p
  rect(22, 0, 84, 88, stone[0])
  rect(24, 0, 80, 88, stone[1])
  for (const x of [24, 100]) {
    for (let y = 0; y < 88; y += 8) rect(x, y, 4, 8, y % 16 ? red : paper)
  }
  for (let i = 0; i < 8; i++) {
    rect(51, i * 12, 1, 6, stone[2])
    rect(76, i * 12, 1, 6, stone[2])
  }
}

function obstacle({ rect, water, stamp, stone }, x, y, vehicle) {
  if (vehicle) {
    rect(x - 9, y + 4, 18, 3, ink)
    for (let row = 0; row < 6; row++) {
      const width = row + 1
      rect(x - width, y - 6 + row * 2, width * 2, 2, row % 3 === 2 ? paper : red)
    }
    return
  }
  rect(x - 10, y + 2, 19, 3, water[0])
  rect(x - 7, y + 5, 13, 1, water[0])
  rect(x - 8, y + 1, 16, 3, water[3])
  rect(x - 10, y + 3, 4, 1, water[4])
  rect(x + 5, y + 2, 4, 1, water[4])
  rect(x - 5, y + 4, 6, 1, water[4])
  stamp(rockSprite, x - 7, y - 6, { k: stone[0], l: stone[3], h: stone[2], m: stone[1], b: stone[0] })
}

const racer = { k: ink, o: '#ffb63d', w: '#fffde4', s: '#afdef1', b: '#394680', c: '#4283df' }
const rival = { k: ink, o: '#ffc145', w: '#ff8660', s: '#f54c4b', b: '#9f2958', c: '#ffbd55' }

export function race(p, kind, time, vehicle) {
  const { rect, stamp, spark, dash, water, oval } = p
  const bob = Math.round(Math.sin(time * Math.PI * 6))
  const distance = Math.min(1, time / 0.86)
  function player(x, y, colors = racer) {
    oval(x + 2, y + 6, 10, 2, vehicle ? p.stone[0] : water[0])
    if (vehicle) stamp(car, x - 7, y - 9, colors)
    else stamp(swift, x - 12, y - 8 + bob, colors)
  }
  function meter(fraction, steps) {
    if (!time) return
    rect(5, 75, 39, 8, ink)
    const width = 36 / steps
    for (let i = 0; i < steps; i++) rect(7 + i * width, 77, width - 1, 4, i / steps < fraction ? gold : p.stone[1])
  }
  function burst(x, y) {
    rect(x - 4, y + 10, 1, 10, paper)
    rect(x + 3, y + 10, 1, 8, paper)
  }
  if (kind === 'dodge') {
    obstacle(p, 90, 23, vehicle)
    obstacle(p, 35, 49, vehicle)
    const curve = y => 62 + Math.cos((y - 23) * Math.PI / 26) * 9
    for (let i = 0; i < 19; i++) {
      const y = (i * 5 + Math.floor(time * 30) % 5) - 3
      dash(curve(y), y)
    }
    spark(46, 46, 3, gold)
    spark(48, 42, 1, paper)
    spark(79, 23, 3, gold)
    spark(77, 19, 1, paper)
    const y = 58 - distance * 46
    if (y < 24) burst(curve(y), y)
    player(curve(y), y)
    meter(y < 24 ? 1 : y < 50 ? 0.5 : 0, 2)
  } else if (kind === 'collect') {
    for (let i = 0; i < 6; i++) dash(47 - i, 62 + i * 5)
    const x = 48 + distance * 33, y = 62 - distance * 51
    let count = 0
    for (const [fx, fy] of [[58, 44], [72, 29], [80, 12]]) {
      if (y <= fy + 6) {
        count++
        if (y > fy - 6) spark(fx + 12, fy, 3, gold)
      } else {
        if (vehicle) {
          oval(fx, fy, 5, 6, ink)
          oval(fx, fy, 4, 5, gold)
          rect(fx - 1, fy - 3, 2, 6, paper)
        } else stamp(feather, fx - 6, fy - 6 + bob, { k: '#713540', y: gold, w: paper, o: '#f69226' })
        spark(fx + 8, fy, 1, gold)
      }
    }
    if (count === 3) burst(x, y)
    player(x, y)
    meter(count / 3, 3)
  } else if (kind === 'follow') {
    const pass = Math.min(1, Math.max(0, (time - 0.48) / 0.46))
    const lead = 17 + pass * 40
    for (let i = 0; i < 27; i++) {
      const x = i * i * 0.01 - 1
      if ((i + Math.floor(time * 15)) % 9 < 6) {
        rect(57 - x, lead + 9 + i, 2, 1, water[4])
        rect(71 + x, lead + 9 + i, 2, 1, water[4])
      }
      if (i % 5 === 1) rect(63, i + lead + 11, 2, 3, water[3])
    }
    const charge = Math.min(1, time / 0.48)
    const x = 64 - 19 * Math.sin(pass * 2.6), y = 59 - charge * 9 - pass * 36
    burst(x, y)
    player(64, lead, rival)
    player(x, y)
    meter(charge, 6)
  } else {
    player(64, 55 - distance * 32)
    burst(64, 55 - distance * 32)
  }
  for (const [x, y] of [[37, 19], [95, 44], [28, 68], [88, 80]]) spark(x, y, time > 0.6 ? 2 : 1)
}
