import { bindingCurrent, requestAt } from '#core/binding.js'
import { RPC_DEVICE_RECORDING } from '#core/rpc.js'
import { base64 } from '#shared/base64.js'
import { onMac } from './devices.js'

const PIECE = 512 * 1024
const PATIENCE = 30_000
const MOST_WAITING = 30
const PASSING = ['BUSY', 'CHANGED']

export const askRecording = (binding, params) => requestAt(binding, RPC_DEVICE_RECORDING, params, 10_000)

/** Asked again until it is answered: what was stored already is stored the same way twice. */
async function insist(binding, params) {
  const until = Date.now() + PATIENCE
  for (;;) {
    try {
      return await askRecording(binding, params)
    } catch (error) {
      const refused = error.answered && !PASSING.includes(error.code)
      if (refused || !bindingCurrent(binding) || Date.now() > until) throw error
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
  }
}

/** A recording stored among the captures of `game` while it is made, one piece after the other. `refused` runs when
 *  no more of it can be stored. */
export async function createClip(binding, game, { refused = () => {}, last30 = false } = {}) {
  const target = { id: game.id, instance: game.instance }
  const { clip } = await askRecording(binding, { action: 'begin', ...target, last30, mac: onMac() })
  let at = 0
  let waiting = 0
  let stored = Promise.resolve()
  let problem = null

  function refuse(error) {
    if (problem) return
    problem = error
    refused()
  }

  async function store(data) {
    for (let from = 0; from < data.size; from += PIECE) {
      const piece = data.slice(from, from + PIECE)
      await insist(binding, { action: 'append', ...target, clip, at, data: await base64(piece) })
      at += piece.size
    }
    waiting -= 1
  }

  return {
    add(data) {
      waiting += 1
      if (waiting > MOST_WAITING) refuse(new Error('The recording could not be saved fast enough.'))
      stored = stored.then(() => store(data))
      stored.catch(refuse)
    },
    /** Saves what was stored: where, and the problem that kept the rest out. The backend saves it by itself when the
     *  studio cannot be asked any more. */
    async finish() {
      await stored.catch(() => {})
      if (at && !bindingCurrent(binding)) return { problem: 'The recording stopped. Its video will be in the game’s captures.' }
      const { path } = await insist(binding, { action: 'finish', id: game.id, clip }).catch(error => { throw problem ?? error })
      return { path, problem: problem?.message }
    }
  }
}
