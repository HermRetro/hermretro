import { remember, stored } from '#shared/storage.js'

// Each game and exact player release gets a single bounded slot. Only the host chooses its storage key.
export function portableSave(ctx, gameId, { slot, length }, send) {
  if (typeof slot !== 'string' || !/^[a-f0-9]{64}$/.test(slot) || !Number.isInteger(length) || length < 1 || length > 65536) return null
  const key = gameId && `portable.${gameId}.${slot}`
  const saved = key && stored(ctx, key)
  const valid = Array.isArray(saved) && saved.length === length && saved.every(n => Number.isInteger(n) && n >= 0 && n < 256)
  send('portable-load', { slot, bytes: valid ? new Uint8Array(saved) : null })
  return (current, data) => {
    if (!key || current !== gameId || data.slot !== slot || !(data.bytes instanceof Uint8Array) || data.bytes.length !== length) return
    remember(ctx, key, Array.from(data.bytes))
  }
}
