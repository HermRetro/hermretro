import { ink, paper, gold, red } from './pixels.js'

const kart = [
  '.....kkkkkk........',
  '....kwwwkssk.......',
  '.kkkkwsskssskkkk...',
  '.kwwwwwwwwwwwwwwkk.',
  '.kwrkkkrrrrrrkkkrk.',
  'ksskbbbksssskbbbksk',
  '.kkkbwbkkkkkbwbkkk.',
  '...kbbbk....kbbbk..',
  '....kkk......kkk...'
]
const body = [
  '...........kkkk...',
  '..........kwwwwk..',
  'kk......kkwwwwbk..',
  '.kbkkkkkwwwwwwwkyy',
  '..kbbwwwwwwwwwwky.',
  '.kbbkbbbbsswwwk...',
  'kk...kkkkkkkkk....'
]
const wing = [
  'kk........',
  '.kbkk.....',
  '.kbwwkk...',
  '..kbwwwk..',
  '..kbbwwwk.',
  '...kksswwk'
]
const colors = { k: ink, w: paper, r: red, s: '#87cded', b: '#374d77', y: gold }
const down = wing.slice().reverse()

export function sideRace({ rect, stamp, oval, stone, spark }, _kind, time, vehicle) {
  const x = 36 + 57 * time
  const y = vehicle ? 55 : 34 + Math.sin(time * 6) * 9
  if (vehicle) {
    rect(0, 62, 128, 26, stone[1])
    for (let i = -1; i <= 6; i++) {
      rect(i * 24 - (time * 96) % 24, 62, 12, 3, paper)
      rect(i * 24 - (time * 96) % 24, 79, 12, 2, gold)
    }
    oval(x, y + 9, 22, 2, stone[0])
    stamp(kart, x - 18, y - 9, colors, 2)
  } else {
    stamp(body, x - 18, y - 6, colors, 2)
    const up = Math.cos(time * Math.PI * 12) > 0
    stamp(up ? wing : down, x - 15, y + (up ? -12 : 2), colors, 2)
    for (const [px, py] of [[65, 43], [83, 35], [101, 25]]) spark(px, py, x < px ? 3 : 1, gold)
  }
  for (let i = 0; i < 3; i++) rect(x - 34 + (i % 2) * 4, y - 3 + i * 4, 12, 1, paper)
}
