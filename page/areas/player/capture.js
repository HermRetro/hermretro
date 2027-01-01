import { host } from '#sdk'
import { captureSaved } from '#shared/player/capture-events.js'
import { callStudio, studioError } from '#core/backend.js'
import { chatless, openGameChat } from '#core/chat-insert.js'
import { RPC_CAPTURE_IMAGE } from '#core/rpc.js'

export async function saveCapture(game, png) {
  if (!png) {
    return { path: null, failure: 'the frame could not be captured' }
  }

  try {
    const result = await callStudio(RPC_CAPTURE_IMAGE, { id: game.id, png })

    if (result?.path) captureSaved(game.id)
    return result?.path ? { path: result.path, failure: null } : { path: null, failure: result?.error || 'no path returned' }
  } catch (error) {
    return { path: null, failure: studioError(error, 'save screenshots') }
  }
}

function annotationText(game, data, path) {
  const target = data.target ?? {}
  const role = String(target.role ?? '').replace(/^game-/, '')
  const lines = [`In ${game.title}, I marked ${target.name || 'part of the screen'}${role ? ` (${role})` : ''}.`]

  if (data.note) {
    lines.push(String(data.note))
  }

  if (target.metadata && typeof target.metadata === 'object' && Object.keys(target.metadata).length) {
    lines.push(`Details: ${JSON.stringify(target.metadata).slice(0, 800)}`)
  }

  if (path) {
    lines.push(`Screenshot: ${path}`)
  }

  return lines.join('\n')
}

export async function annotateGame(ctx, game, data, canUseBackend = () => true) {
  if (!game || chatless(game) || !canUseBackend()) {
    return
  }

  const { path, failure } = await saveCapture(game, typeof data.image === 'string' ? data.image : '')

  if (!canUseBackend()) return
  await openGameChat(ctx, game, annotationText(game, data, path), canUseBackend)

  if (failure) {
    host.notify({ kind: 'warning', message: `The screenshot was not saved: ${failure}` })
  }
}

export async function askAboutGame(ctx, game, { snap, saveForChat }, canUseBackend = () => true) {
  if (!game || chatless(game) || !canUseBackend()) {
    return
  }

  async function fromPlayer() {
    const image = await snap()
    if (canUseBackend()) return saveCapture(game, image)
  }

  // The Chromatic owns its connection. A closed connection or a replaced game cancels the prompt too.
  const saved = await (saveForChat ?? fromPlayer)()
  if (!saved || !canUseBackend()) return
  const { path, failure } = saved
  const prompt = [`Here is what ${game.title} shows right now.`, path ? `Screenshot: ${path}` : null].filter(Boolean).join('\n') + '\n'
  await openGameChat(ctx, game, prompt, canUseBackend)

  if (failure) {
    host.notify({ kind: 'warning', message: `The screenshot was not saved: ${failure}` })
  }
}
