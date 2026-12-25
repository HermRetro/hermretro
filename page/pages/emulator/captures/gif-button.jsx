import { Button, Codicon, Tip, useQueryClient, useState } from '#sdk'
import { requestAt, studioBinding } from '#core/binding.js'
import { ID } from '#core/ids.js'
import { RPC_CAPTURE_IMAGE } from '#core/rpc.js'
import { base64 } from '#shared/base64.js'
import { tell } from '#shared/ui/notice.js'
import { encodeGif } from './gif.js'
import { readPictures } from './pictures.js'

// What itch.io takes as a cover.
const LARGEST = 3_000_000
const SCALES = [3, 2, 1]

async function makeGif(url, from) {
  const clip = await readPictures(url, from)
  let gif
  for (const scale of SCALES) {
    gif = await encodeGif(clip, scale)
    if (gif.size <= LARGEST) break
  }
  return gif
}

/** Saves the six seconds of the video at `url` that begin where it stands, `from()`, among the captures of `game`. */
export function GifButton({ ctx, game, url, from }) {
  const client = useQueryClient()
  const [making, setMaking] = useState(false)

  async function save() {
    const binding = studioBinding()
    setMaking(true)
    try {
      const gif = await makeGif(url, from())
      const { path } = await requestAt(binding, RPC_CAPTURE_IMAGE, { id: game.id, gif: await base64(gif) })
      tell(ctx, 'success', 'GIF saved', path)
      void client.invalidateQueries({ queryKey: [ID, 'captures'] })
    } catch (error) {
      tell(ctx, 'error', error.message)
    } finally {
      setMaking(false)
    }
  }

  return <Tip label="6 seconds from here as a GIF">
    <Button aria-label="GIF" disabled={making} onClick={save} size="inline" variant="link">
      {making ? <Codicon name="loading" size={12} spinning /> : 'GIF'}
    </Button>
  </Tip>
}
