import { atom } from '#sdk'
import { restoreStartPlan, setStartPlanListener, START_PLAN } from '#app/models/start-plan.js'
import { workspaceKey } from '#app/workspace.js'
import { remember, stored } from '#shared/storage.js'

const drafts = new Map()

export function registerDrafts(ctx) {
  drafts.clear()
  restoreStartPlan(ctx)
  setStartPlanListener(plan => {
    for (const draft of drafts.values()) {
      if (!draft.value.get().idea) draft.edit({ plan })
    }
  })
}

// Each workspace keeps its own pending start. A late reply can only clear the exact edit it sent.
export function newGameDraft(ctx) {
  const key = workspaceKey(ctx, 'buildNewGame')
  if (!drafts.has(key)) {
    const saved = stored(ctx, key)
    const value = atom({
      idea: typeof saved?.idea === 'string' ? saved.idea : '',
      plan: typeof saved?.plan === 'boolean' ? saved.plan : START_PLAN.get()
    })
    const edit = change => {
      const next = { ...value.get(), ...change }
      value.set(next)
      remember(ctx, key, next.idea || next.plan !== START_PLAN.get() ? next : null)
    }
    const clear = sent => {
      if (value.get() === sent) edit({ idea: '', plan: START_PLAN.get() })
    }
    drafts.set(key, { value, starting: atom(false), edit, clear })
  }
  return drafts.get(key)
}
