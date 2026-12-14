import { useEffect, useState } from '#sdk'
import { workspaceKey } from '#core/workspace.js'
import { remember, stored } from '#shared/storage.js'

/** The shell owns the active selection across remounts. Storage remembers it for the next visit. */
export function useBuildSelection(ctx, selection, select) {
  const [remembered] = useState(() => {
    if (selection !== null) {
      return selection
    }
    return stored(ctx, workspaceKey(ctx, 'buildSelected'), 'new') || 'new'
  })
  const selected = selection ?? remembered

  useEffect(() => {
    if (selection === null) {
      select(selected)
      return
    }
    remember(ctx, workspaceKey(ctx, 'buildSelected'), selection)
  }, [ctx, select, selected, selection])

  return selected
}
