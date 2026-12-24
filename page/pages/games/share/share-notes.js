import { useState } from '#sdk'
import { workspaceKey } from '#core/workspace.js'
import { remember, stored } from '#shared/storage.js'

export function useNotes(ctx, game) {
  const key = workspaceKey(ctx, 'shareNotes.' + game.id)
  const [saved, setSaved] = useState(() => stored(ctx, key, null))
  return {
    after: commit => saved?.commit === (commit || null) ? saved.text : undefined,
    keep(commit, text) {
      const next = { commit: commit || null, text }
      remember(ctx, key, next)
      setSaved(next)
    }
  }
}
