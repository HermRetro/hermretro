import { host } from '#sdk'
import { injectBuildDraft } from '#pages/build/chat/store.js'
import { attachToBuild } from '#pages/build/composer/composer.js'
import { saveCapture } from '#areas/player/index.js'

export async function askAboutMoment({ bridge, game, stored, canUseBackend, sameFrame }) {
  if (!canUseBackend()) return
  const image = await bridge.snap()
  if (!sameFrame() || !canUseBackend()) return
  const { path, failure } = await saveCapture(game, image)
  if (!sameFrame() || !canUseBackend()) return

  const text = `About what ${game.title} shows here: `
  if (path) {
    attachToBuild(stored, [{ key: path, path, name: 'this frame' }], text)
  } else {
    injectBuildDraft(stored, text)
    host.notify({ kind: 'warning', message: `The screenshot was not saved: ${failure}` })
  }
}
