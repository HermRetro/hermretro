import { atom } from '#sdk'
import { workspaceKey } from '#core/workspace.js'
import { remember, stored } from '#shared/storage.js'

const drafts = new Map()

export function registerDrafts() {
  drafts.clear()
}

// Each workspace keeps its own pending start. A late reply can only clear the exact edit it sent.
export function newGameDraft(ctx) {
  const key = workspaceKey(ctx, 'buildNewGame')
  if (!drafts.has(key)) {
    const saved = stored(ctx, key)
    const value = atom({
      idea: typeof saved?.idea === 'string' ? saved.idea : '',
      ...(saved?.engineRelease?.sha256 ? { engineRelease: saved.engineRelease } : {})
    })
    const edit = change => {
      const next = { ...value.get(), ...change }
      if (!next.engineRelease) delete next.engineRelease
      value.set(next)
      remember(ctx, key, next.idea || next.engineRelease ? next : null)
    }
    const clear = sent => {
      if (value.get() === sent) edit({ idea: '' })
    }
    // The browser file handle belongs to this workspace only and never goes to storage.
    drafts.set(key, { value, attachment: atom(null), starting: atom(false), edit, clear })
  }
  return drafts.get(key)
}
