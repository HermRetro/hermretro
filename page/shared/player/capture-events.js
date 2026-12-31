// Only an open gallery needs to hear about a completed write. The next
// opening reads the current folder, including changes made outside Studio.
const listeners = new Set()

export function watchCaptures(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function captureSaved(gameId) {
  if (gameId) for (const listener of listeners) listener(gameId)
}
