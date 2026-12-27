import { gold, ink, paper, red } from './pixels.js'

// Map nodes in travel order. Only a fork needs a second route.
const paths = {
  top: [[39, 59], [20, 40], [37, 22], [65, 37], [85, 21], [106, 35], [83, 61], [62, 53], [39, 59]],
  loop: [[29, 52], [32, 26], [59, 19], [95, 27], [97, 54], [71, 63], [29, 52]],
  fork: [[23, 43], [42, 43], [59, 21], [82, 21], [99, 43]],
  maze: [[20, 62], [20, 23], [81, 23], [81, 42], [45, 42], [45, 62], [103, 62], [103, 27]],
  line: [[19, 57], [40, 48], [63, 42], [87, 33], [106, 27]]
}

function point(route, t) {
  const index = t * (route.length - 1)
  const at = Math.min(route.length - 2, Math.floor(index))
  return route[at].map((start, axis) => start + (index - at) * (route[at + 1][axis] - start))
}

export function map(p, kind, time) {
  const { rect, oval, spark, leaves, sand, water } = p
  rect(0, 0, 128, 88, water[1])
  for (let i = 0; i < 68; i++) rect((i * 17) % 128, (i * 51) % 88, i % 5 + 1, 1, water[3])
  for (let x = 5; x < 123; x += 2) {
    const top = Math.abs(x - 64) / 8 + 7 + 2 * Math.sin(x / 6)
    const bottom = 78 - Math.abs(x - 64) / 9 + 3 * Math.sin(x / 9)
    for (const [inset, color] of [[-3, water[3]], [-1, sand[1]], [1, leaves[0]], [3, leaves[2]]]) {
      rect(x, top + inset, 2, bottom - top - inset * 2, color)
    }
  }
  for (let i = 0; i < 36; i++) {
    const x = 13 + (i * 19) % 101, y = 18 + (i * 31) % 47
    oval(x, y, 3, 3, leaves[0])
    oval(x, y - 2, 2, 2, leaves[1])
    rect(x - 1, y - 4, 2, 1, leaves[3])
  }
  const path = paths[kind]
  const routes = kind === 'fork' ? [path, [[42, 43], [59, 60], [82, 60], [99, 43]]] : [path]
  for (const route of routes) {
    for (const [size, color] of [[8, ink], [6, sand[0]], [4, sand[1]]]) {
      for (let i = 0; i <= 160; i++) {
        const [x, y] = point(route, i / 160)
        rect(x - size / 2, y - size / 2, size, size, color)
      }
    }
    for (const [x, y] of route) {
      oval(x, y, 4, 4, ink)
      oval(x, y, 2, 2, paper)
    }
  }
  const [x, y] = path.at(-1)
  rect(x - 1, y - 15, 2, 15, ink)
  rect(x + 1, y - 15, 10, 7, red)
  rect(x + 2, y - 14, 6, 1, paper)
  const [px, py] = point(path, 0.17 + time * 0.83)
  oval(px, py - 2, 6, 6, ink)
  oval(px, py - 2, 4, 4, gold)
  spark(px, py - 3, 2, paper)
}
