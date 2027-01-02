import { formatBytes } from '#core/format.js'
import { gameLabel } from './game-prompts.js'
import { ago } from '#shared/ui/time.js'

const KIND_LABELS = { gbstudio: 'GB Studio', gbdk: 'GBDK' }
export const GAME_STATES = {
  ready: ['good', 'Ready'],
  changed: ['warn', 'Changed since last build'],
  failed: ['bad', 'Build failed'],
  unbuilt: ['quiet', 'Not built yet'],
  romChanged: ['bad', 'ROM changed']
}

export function gameMeta(game, { kind = true, now = Date.now() } = {}) {
  const time = game.rom?.builtAt ?? game.web?.builtAt
  const action = game.kind === 'playback' ? 'imported' : 'built'
  return [
    kind ? KIND_LABELS[game.kind] ?? game.kind ?? null : null,
    game.rom?.size ? formatBytes(game.rom.size, { unit: 'KB' }) : null,
    time ? `${action} ${ago(time, now)}` : 'never built'
  ].filter(Boolean)
}


export function fixPrompt(game) {
  return `The last build of ${gameLabel(game)} failed${game.error ? `:\n${game.error}\n` : '. '}Find the cause, fix it, rebuild, and show me the result.`
}
