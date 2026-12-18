import { callStudioOnly } from '#core/backend.js'
import { RPC_GAME_INSTALL } from '#core/rpc.js'

// One queue per grid. React Query still owns each image by profile, id and
// digest, so only visible misses reach the queue, including after filtering.
export function coverLoader() {
  let queue = []
  function flush() {
    const pending = queue
    queue = []
    for (let i = 0; i < pending.length; i += 8) void read(pending.slice(i, i + 8))
  }
  return (id, sha256) => new Promise(resolve => {
    if (!queue.length) queueMicrotask(flush)
    queue.push({ file: { id, sha256 }, resolve })
  })
}

async function read(items) {
  const files = items.map(item => item.file)
  let images
  try {
    const answer = await callStudioOnly(RPC_GAME_INSTALL, { action: 'discoverCovers', files }, 30_000)
    if (answer?.ok && Array.isArray(answer.images) && answer.images.length === items.length) images = answer.images
  } catch {
    // A missing slot or unavailable batch route falls back to the verified single read.
  }
  items.forEach((item, index) => item.resolve(images?.[index]))
}
