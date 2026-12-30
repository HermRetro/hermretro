import { Button, Codicon, useState } from '#sdk'
import { requestAt, studioBinding } from '#core/binding.js'
import { RPC_CAPTURE_IMAGE } from '#core/rpc.js'
import { base64 } from '#shared/base64.js'
import { captureSaved } from '#shared/player/capture-events.js'
import { tell } from '#shared/ui/notice.js'
import { coverGif } from './gif.js'
import { readPictures } from './pictures.js'

/** Saves the six seconds of the video at `url` that begin where it stands, `from()`, among the captures of `game`. */
export function GifButton({ ctx, game, listing, url, from }) {
  const [making, setMaking] = useState(false)

  async function save() {
    const binding = studioBinding()
    const { instance, epoch } = listing
    setMaking(true)
    try {
      const gif = await coverGif(await readPictures(url, from()))
      const { path } = await requestAt(binding, RPC_CAPTURE_IMAGE, { id: game.id, instance, epoch, gif: await base64(gif) })
      tell(ctx, 'success', 'GIF saved', path)
      captureSaved(game.id)
    } catch (error) {
      tell(ctx, 'error', error.message)
    } finally {
      setMaking(false)
    }
  }

  return <Button aria-label="GIF" disabled={making} onClick={save} size="inline" variant="link">
    {making ? <Codicon name="loading" size={12} spinning /> : 'GIF'}
  </Button>
}
