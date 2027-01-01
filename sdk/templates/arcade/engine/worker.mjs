import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { read, save } from './level.mjs'

export function create_game(data, { title }) {
  return save(data, { title, speed: 3 })
}

export function open_game(data) {
  return read(data)
}

export function inspect_game(data) {
  return read(data)
}

export function set_speed(data, { speed }) {
  return save(data, { ...read(data), speed: Math.min(8, Math.max(1, speed)) })
}

export function build_game(data) {
  const output = 'game.level'
  writeFileSync(join(data, output), Uint8Array.of(read(data).speed))
  return { output }
}
