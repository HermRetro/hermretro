export const gameLabel = game => `"${game.title}"${game.projectRoot ? ` (${game.projectRoot})` : ''}`

export function buildPrompt(game) {
  return `Build ${gameLabel(game)}, playtest its ROM and show me the game in the HermRetro emulator.`
}
