import { host } from '#sdk'

const pending = new WeakSet()

// Keep the existing frame and its keyboard scope when the stage fills the window.
export async function enterFullscreen(stage) {
  if (!stage || pending.has(stage) || document.fullscreenElement === stage) return
  pending.add(stage)
  try {
    await stage.requestFullscreen()
    if (document.fullscreenElement === stage) stage.focus({ preventScroll: true })
  } catch {
    if (stage.isConnected) host.notify({ kind: 'warning', message: 'Full screen unavailable.' })
  } finally {
    pending.delete(stage)
  }
}
