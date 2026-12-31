import { randomUuid } from '#sdk'
import { callStudioOnly } from '#core/backend.js'
import { routingVisit, studioConnection } from '#core/routing.js'
import { RPC_GAME_INSPECT } from '#core/rpc.js'
import { ROM_INSPECT_TOOL } from '#core/tools.js'
import { base64 } from '#shared/base64.js'

const CHUNK = 192 * 1024
const ROM_PATH = /^attached\/[0-9a-f]{32}-[0-9a-f]{32}\.gbc?$/
const PREFIX = `Inspect the attached ROM read-only with ${ROM_INSPECT_TOOL} using romPath `

export const sameStudio = rom => rom.visit === routingVisit() && rom.connection === studioConnection()

// No filename or local path goes to the model. Only the broker's per-chat handle can be inspected.
export async function attachRom(storedId, rom, onProgress) {
  const { file } = rom
  const path = /\.gbc$/i.test(file.name) ? 'game.gbc' : 'game.gb'
  const requestId = randomUuid()
  let handle
  const discard = async () => {
    if (!sameStudio(rom)) return
    const params = { action: 'romDiscard', storedId, requestId }
    if (handle) params.romPath = handle
    await callStudioOnly(RPC_GAME_INSPECT, params).catch(() => {})
  }
  let sequence = 0
  const send = async (action, fields) => {
    if (!sameStudio(rom)) throw new Error('The studio connection changed.')
    const answer = await callStudioOnly(RPC_GAME_INSPECT, { action, storedId, requestId, sequence, ...fields })
    if (!sameStudio(rom)) throw new Error('The studio connection changed.')
    if (!answer?.ok) throw new Error(answer?.error || 'Could not attach the ROM.')
    return answer
  }
  try {
    for (let offset = 0; offset < file.size; offset += CHUNK) {
      const data = await base64(file.slice(offset, offset + CHUNK))
      await send('romChunk', { chunks: [{ path, offset, data }] })
      sequence++
      onProgress?.(Math.min(file.size, offset + CHUNK))
    }
    const { romPath, sizeBytes } = await send('romAttach')
    if (typeof romPath === 'string' && ROM_PATH.test(romPath)) handle = romPath
    if (!handle || sizeBytes !== file.size) throw new Error('Could not confirm the ROM attachment.')
    return { item: { path: handle, name: file.name, detail: PREFIX + handle }, discard }
  } catch (error) {
    await discard()
    throw error
  }
}

// The message history has the handle, but the original local filename was never submitted.
export function restoredRom(text) {
  if (!text.startsWith(PREFIX)) return { text }
  const [path, ...lines] = text.slice(PREFIX.length).split('\n')
  if (!ROM_PATH.test(path)) return { text }
  return { text: lines.join('\n'), attachments: [{ path, name: 'ROM' }] }
}
