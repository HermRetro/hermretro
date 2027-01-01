import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export function read(data) {
  return JSON.parse(readFileSync(join(data, 'level.json'), 'utf8'))
}

export function save(data, level) {
  writeFileSync(join(data, 'level.json'), JSON.stringify(level))
  return level
}
