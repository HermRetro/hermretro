import { useState } from '#sdk'
import { workspaceKey } from '#core/workspace.js'
import { remember, stored } from '#shared/storage.js'

// Notes follow an upload, for whichever update comes next. Those of the version that just went out are Publish's alone.
export function useNotes(ctx, game, kind, commit) {
  const key = workspaceKey(ctx, 'shareNotes.' + (game.gameIdentity || game.id))
  const [saved, setSaved] = useState(() => stored(ctx, key))
  const offered = saved?.commit === (commit || null) && [undefined, kind].includes(saved.only)
  function save(next) {
    remember(ctx, key, next)
    setSaved(next)
  }
  return {
    text: offered ? saved.text : undefined,
    keep: text => save({ commit: commit || null, text }),
    publish: uploaded => save({ ...saved, commit: uploaded, only: 'discover' }),
    unlinked: () => save({ commit: null, text: offered ? saved.text : undefined })
  }
}
