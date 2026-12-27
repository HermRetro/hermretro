import { pixels } from './pixels.js'
import { race, lagoon, road } from './lagoon.js'
import { pond } from './pond.js'
import { hills, platform } from './hills.js'
import { sideRace } from './side-race.js'
import { map } from './routes.js'
import { hasSound, signal } from './signals.js'

function scene(kind, frog, bird, vehicle) {
  if (kind === 'side') return [hills, sideRace]
  if (hasSound(kind) || kind === 'tap' || kind === 'hold') return [null, signal]
  if (['line', 'loop', 'fork', 'maze', 'top'].includes(kind)) return [null, map]
  if ((frog && ['jump', 'clock'].includes(kind)) || ['swim', 'wide', 'current', 'heron'].includes(kind)) return [lagoon, pond]
  if ((kind === 'collect' && (bird || vehicle)) || ['dodge', 'follow', 'bird', 'drive'].includes(kind)) {
    return [vehicle ? road : lagoon, race]
  }
  return [hills, platform]
}

// Keep static scenery out of the animation loop. A frame is a normalized one-shot demo.
export function makeFrame(canvas, example) {
  const { kind, theme, frog, bird, vehicle } = example
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const [background, draw] = scene(kind, frog, bird, vehicle)
  const p = pixels(ctx, theme)
  const layer = background && canvas.ownerDocument.createElement('canvas')
  if (layer) {
    layer.width = canvas.width
    layer.height = canvas.height
    background(pixels(layer.getContext('2d'), theme))
  }
  return time => {
    if (layer) ctx.drawImage(layer, 0, 0)
    draw(p, kind, time, vehicle)
  }
}
