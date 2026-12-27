import { gold, paper, red, ink } from './pixels.js'
import { clock } from './pond.js'

const cloaks = {
  knight: [
    '.....rrrrr......',
    '....rrr..rr.....',
    '....kkk...r.....',
    '..kkwwskk.......',
    '.kwwwwsssk......',
    '.kwssssssk......',
    '..kbbbbbbk......',
    '.kswkwkwksk...w.',
    '..ksbbbbbkk..ws.',
    'rrkssssssk..ws..',
    'rrrkkkbbkk.ws...',
    'rrbbwsswbkgy....',
    'rrrbbbbbbgyg....',
    '.kksskkssk......',
    'ksssksksssk.....',
    '.kkk...kkk......'
  ],
  mage: [
    '....kkkk........',
    '...kbbwwk.......',
    '...kbbc.k....y..',
    '..kbbbc....yyy..',
    '..kbbcc.....y...',
    '.kbyyyyk....r...',
    'kbbbbccck...r...',
    '.kkwkkwkk...r...',
    '..kkkkkk....r...',
    '..kwsswk..kwk...',
    '.kbwwwbbkkssk...',
    '.kcbwcbbykk.r...',
    '.kbbbcbbk...r...',
    'kkccyccbbk..r...',
    'kbbbbbcccbk.r...',
    '.kkk..kkkk..r...'
  ],
  ranger: [
    '.......y........',
    '......yy........',
    '....kky.........',
    '...kgggk........',
    '..kgghhgk...k...',
    '.kgggggggk...r..',
    'kggkkkkkkk...rr.',
    '.kkwfkkwfk...sr.',
    '..kwffffk....sr.',
    '.krkkkkkk....sr.',
    'krrgghhkgkfksryy',
    '.krgggggffkyyyr.',
    '.kggyyggk....r..',
    '.kbbbbbbk...k...',
    'kbbbkkbbbk......',
    '.kkk..kkk.......'
  ]
}

const explorer = [
  '...kkkkk....',
  '..kggghhk...',
  '.kgghyyhhk..',
  '.kgkkkkkkk..',
  '.kgkwckwck..',
  '.kgkcckcck..',
  '.kggffffk...',
  'kyyyyyyyk...',
  '.kggwygfgk..',
  '.kkbbbbbkk..',
  '..kk...kk...'
]
const colors = { k: ink, w: paper, s: '#b7d9ec', b: '#414a94', c: '#8163de', r: red, y: gold, g: '#36a860', h: '#98e76a', f: '#ffcc91' }

export function hills({ rect, oval, water, leaves, stone, sand, spark }) {
  rect(0, 0, 128, 88, water[0])
  rect(0, 13, 128, 55, water[1])
  rect(0, 28, 128, 55, water[2])
  rect(0, 42, 128, 29, water[3])
  oval(97, 24, 11, 11, sand[0])
  oval(97, 23, 10, 10, sand[1])
  for (const [x, y] of [[4, 20], [38, 29], [90, 32], [111, 10]]) {
    rect(x, y, 24, 2, water[4])
    rect(x + 6, y - 2, 14, 3, water[4])
    rect(x + 9, y - 4, 6, 2, water[4])
  }
  spark(21, 9, 1)
  spark(56, 17, 2)
  for (let x = 0; x < 128; x += 2) {
    const y = 31 + Math.round(Math.abs(x % 48 - 24) * 0.7) + Math.floor(x / 48) * 4
    rect(x, y, 2, 35, x % 48 <= 24 ? stone[2] : stone[1])
    if (x % 48 > 16 && x % 48 < 30) rect(x, y, 2, 4, water[4])
    rect(x, 53 + 5 * Math.sin(x * 0.12), 2, 19, leaves[1])
  }
  for (const x of [-2, 8, 14, 52, 55, 80, 108, 120, 125]) {
    const height = x % 14 + 9
    for (let i = 0; i < height; i++) {
      const size = Math.round(i * 0.35)
      rect(x - size, 64 - height + i, size * 2 + 1, 1, leaves[0])
    }
  }
  rect(0, 64, 128, 24, stone[0])
  rect(0, 64, 128, 3, leaves[3])
  rect(0, 67, 128, 3, leaves[1])
  for (let i = 0; i < 22; i++) {
    rect(i * 6, 69, 5, (i * 13) % 7 + 1, leaves[0])
    rect(i * 7, 77 + (i * 17) % 11, 4, 2, stone[1])
  }
}

function star({ spark, oval }, x, y, taken) {
  if (!taken) {
    oval(x, y, 4, 5, ink)
    oval(x, y, 3, 4, gold)
  }
  spark(x - 1, y - 1, taken ? 4 : 1, paper)
}

const heart = [
  '.kkk.kkk.',
  'krrrkrrrk',
  'kwrrrrrrk',
  'krrrrrrrk',
  '.krrrrrk.',
  '..krrrk..',
  '...krk...',
  '....k....'
]

function recovery({ rect, oval, spark, stamp, water }, kind, progress) {
  if (kind === 'heart') {
    for (const x of [30, 55, 80]) {
      const filled = x !== 80 || (progress > 0 && progress < 0.5)
      stamp(heart, x, 12, filled ? colors : { k: ink, w: '#777491', r: '#514d77' }, 2)
    }
  } else if (kind === 'retry') {
    rect(39, 24, 3, 40, ink)
    rect(42, 25, 19, 12, red)
    rect(43, 26, 14, 2, paper)
    spark(40, 23, 3, gold)
    spark(79, 39, progress ? 4 : 2, paper)
  } else if (kind === 'shield') {
    const radius = 20 + Math.round(2 * Math.sin(progress * Math.PI * 3))
    oval(64, 48, radius, radius, paper)
    oval(64, 48, radius - 2, radius - 2, water[2])
    spark(78, 34, 3, gold)
    spark(47, 58, 2, paper)
  }
}

// On a double jump the second impulse happens just before the first landing.
function doubleJump(t) {
  const first = t / 0.6
  if (first < 0.75) return 88 * first * (1 - first)
  const second = (t - 0.45) / 0.55
  return (1 - second) * (16.5 + 104 * second)
}

const trails = {
  jump: t => 29 * Math.sin(t * Math.PI),
  double: doubleJump,
  glide: t => (1 - t) * 34,
  dash: () => 0,
  collect: t => 24 * Math.sin(t * Math.PI)
}

export function platform(p, kind, time) {
  const { stamp, rect, oval, spark, dash } = p
  if (Object.hasOwn(cloaks, kind)) {
    oval(64, 64, 20, 3, p.leaves[0])
    stamp(cloaks[kind], 42, 16 - Math.sin(time * Math.PI * 4) * 1.4, colors, 3)
    spark(34, 29, 2, paper)
    spark(92, 47, time > 0.5 ? 4 : 2, gold)
    return
  }
  const path = Object.hasOwn(trails, kind) ? trails[kind] : null
  const progress = Math.min(1, time * (kind === 'dash' ? 2.6 : 1.12))
  if (kind === 'clock') clock(p, time)
  recovery(p, kind, progress)
  const x = path ? 25 + 78 * progress : 64, y = 64 - (path?.(progress) ?? 0)
  if (path) {
    for (let i = 0; i < 14; i++) {
      const height = 54 - path(i / 13)
      rect(24 + i * 6, height - 1, 4, 4, ink)
      dash(25 + i * 6, height)
    }
    if (kind === 'double') spark(60, 38, 4, gold)
    if (kind === 'collect') {
      for (let i = 1; i < 4; i++) star(p, 25 + i * 19.5, 54 - path(i / 4), progress >= i / 4)
    } else if (kind === 'dash') {
      for (let i = 0; i < 4; i++) rect(x - 14 - (i % 2) * 6, y - 15 + i * 4, 10, 2, paper)
    } else star(p, 103, 50, progress >= 0.95)
  }
  if (kind === 'fireflies') {
    for (let i = 0; i < 9; i++) spark(24 + (i * 11) % 82, 20 + (i * 17) % 33 + Math.sin(i + time * 7) * 5, 2, gold)
  }
  oval(x, 65, 12, 2, p.leaves[0])
  if (kind !== 'retry' || progress < 0.25 || progress > 0.5) stamp(explorer, x - 12, y - 22, colors, 2)
  if (kind === 'glide') {
    oval(x, y - 24, 17, 5, ink)
    oval(x, y - 25, 16, 4, gold)
    rect(x - 16, y - 21, 32, 2, red)
  }
}
