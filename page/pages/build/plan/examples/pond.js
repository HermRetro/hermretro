import { gold, ink, paper, red } from './pixels.js'

const frog = [
  '..kkk...kkk..',
  '.khlgkkkhlgk.',
  '.kwkwgagwkwk.',
  '.kwkwghgwkwk.',
  '.kghhhhhhhgk.',
  'kghkhhhhhhkgk',
  'kghhkkkkkhhgk',
  '.kawwwwwwwak.',
  '.kgghwwwgggk.',
  'khhkggaaggkhk',
  '.kkk.kkkk.kk.'
]
const heron = [
  '............kkkk....',
  '...........kwwwwk...',
  '..........kswwkwkk..',
  '..........kswwwkoooo',
  '...........kbwkk....',
  '...........kswk.....',
  '..........kswk......',
  '....kk..kkswk.......',
  '...kbskksswwk.......',
  '..kbsssssswwk.......',
  '.kbbsssssswk........',
  'kkkbbbbbbkk.........',
  '...kkkkkk...........',
  '.....o.o............',
  '.....o.o............',
  '.....o.oo...........',
  '....oo..............'
]

function pad({ rect, oval, water, leaves }, x, y, size) {
  oval(x, y + 3, size + 1, 7, water[0])
  oval(x, y, size, 7, leaves[0])
  oval(x, y - 1, size - 1, 6, leaves[2])
  oval(x - 2, y - 3, size - 5, 3, leaves[3])
  rect(x - size + 1, y, size - 2, 1, leaves[1])
  rect(x + 3, y, size - 2, 1, water[1])
  rect(x + size - 5, y + 1, 6, 2, water[1])
}

export function clock({ rect, oval, spark }, t) {
  rect(62, 6, 6, 5, ink)
  rect(61, 6, 8, 3, gold)
  oval(65, 24, 15, 15, ink)
  oval(65, 24, 13, 13, gold)
  oval(65, 24, 11, 11, paper)
  rect(64, 14, 2, 9, ink)
  for (let i = 0; i < 10; i++) {
    const angle = t * Math.PI * 2 - 0.45
    rect(64 + i * Math.cos(angle), 23 + i * Math.sin(angle), 2, 2, red)
  }
  rect(64, 23, 3, 3, ink)
  spark(85, 16, 2, paper)
  spark(46, 33, 1, paper)
}

export function pond(p, kind, time) {
  const { rect, stamp, oval, dash, spark, water } = p
  const swim = kind === 'swim' || kind === 'current'
  const wide = kind === 'wide'
  const progress = Math.min(1, time * 1.16)
  let x = 53 + progress * 25, y = 60 - progress * 34
  let lift = 0
  if (swim) {
    pad(p, 39, 24, 10)
    pad(p, 93, 50, 11)
    if (kind === 'current') {
      for (let row = 0; row < 3; row++) {
        const drift = (row * 13 + time * 90) % 42
        for (let j = 0; j < 2; j++) {
          const bx = 16 + drift + j * 42, by = 10 + row * 13
          for (let i = 0; i < 6; i++) {
            rect(bx - i, by + i, 3, 1, water[4])
            rect(bx - i, by - i, 3, 1, water[4])
          }
          rect(bx - 19, by - 1, 20, 3, water[4])
        }
      }
      x += progress * 19
    } else {
      for (let i = 0; i < 11; i++) dash(53 + i * 2.5, 60 - i * 4)
    }
    for (let i = 0; i < 4; i++) {
      rect(x - 13 - i * 2, y + 4 + i * 4, 6, 1, water[4])
      rect(x + 7 + i * 2, y + 4 + i * 4, 6, 1, water[4])
    }
  } else if (kind === 'clock' || kind === 'heron') {
    x = 55
    y = 59
    pad(p, x, y + 8, 17)
    if (kind === 'clock') clock(p, time)
    else {
      oval(67, 47, 21, 5, water[0])
      stamp(heron, 41, 4 + Math.sin(progress * Math.PI) * 10, { k: ink, w: paper, b: '#3f477b', s: '#a3b4dc', o: gold }, 2)
      rect(80, 42, 3, 7, red)
      rect(80, 51, 3, 3, red)
    }
  } else {
    pad(p, 53, 66, 15)
    pad(p, 78, 32, wide ? 23 : 12)
    pad(p, 45, 9, 10)
    for (let i = 1; i < 8; i++) dash(53 + i * 3, 61 - 4 * i - 10 * Math.sin(Math.PI * i / 8))
    lift = 13 * Math.sin(progress * Math.PI)
    oval(x, y + 5, 8, 2, p.leaves[0])
  }
  stamp(frog, x - 13, y - 15 - lift, { k: ink, w: paper, h: '#d5f76d', g: '#8ace4b', a: '#349254', l: gold }, 2)
  spark(94, 26, 2)
  spark(33, 39, 1)
  spark(80, 76, 2)
}
