import { ink, gold, red, paper } from './pixels.js'

// One-shot, quiet UI effects. Never play a sound on mount or keyboard focus.
const sounds = {
  ping: ['sine', 1140, 975, 0.32],
  pop: ['triangle', 300, 1020, 0.1],
  thud: ['triangle', 210, 39, 0.25],
  zap: ['square', 990, 110, 0.16]
}
export const hasSound = name => Object.hasOwn(sounds, name)

export function playSound(name) {
  if (!hasSound(name) || !window.AudioContext) return
  const [type, from, to, length] = sounds[name]
  let context
  const close = () => {
    if (context && context.state !== 'closed') void context.close().catch(() => {})
  }
  try {
    context = new window.AudioContext()
    const tone = context.createOscillator(), gain = context.createGain(), now = context.currentTime
    tone.type = type
    tone.frequency.setValueAtTime(from, now)
    tone.frequency.exponentialRampToValueAtTime(to, now + length)
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(type === 'square' ? 0.028 : 0.075, now + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length)
    tone.connect(gain)
    gain.connect(context.destination)
    tone.onended = close
    tone.start(now)
    tone.stop(now + length)
    return close
  } catch {
    close()
  }
}

export function signal({ rect, spark, oval, water, leaves, stone }, kind, time) {
  rect(0, 0, 128, 88, stone[0])
  for (let x = 4; x < 128; x += 8) {
    for (let y = 4; y < 88; y += 8) rect(x, y, 1, 1, stone[1])
  }
  if (hasSound(kind)) {
    const [, start, end, duration] = sounds[kind]
    for (let i = 0; i < 35; i++) {
      const pos = i / 35
      const volume = (1 - pos) ** (0.31 / duration)
      const wave = Math.sin(pos * ((1 - pos) * start + pos * end) * 0.05)
      const height = Math.round((10 + 22 * Math.abs(wave)) * volume)
      rect(12 + i * 3, 44 - height, 2, height * 2 + 1, pos < time ? gold : water[3])
    }
    if (time) rect(12 + time * 103, 9, 1, 70, paper)
    return
  }
  const pressed = kind === 'hold' ? time < 0.85 : (time * 3) % 1 < 0.33
  const y = pressed && time ? 39 : 35
  oval(64, 39, 21, 21, ink)
  oval(64, 39, 18, 18, '#9f2958')
  oval(64, y, 17, 17, red)
  oval(64, y - 1, 15, 15, '#f9825a')
  for (let i = 0; i < 6; i++) {
    rect(62 - i, y - 8 + i * 3, 5, 3, ink)
    rect(62 + i, y - 8 + i * 3, 5, 3, ink)
  }
  rect(59, y + 1, 11, 3, ink)
  if (pressed) {
    spark(36, 29, 2, gold)
    spark(93, 38, 3, paper)
  }
  const parts = kind === 'hold' ? 1 : 3
  for (let i = 0; i < parts; i++) {
    const width = 78 / parts
    rect(26 + i * width, 67, width - 4, 5, time && i / parts <= time ? leaves[3] : water[3])
  }
}
