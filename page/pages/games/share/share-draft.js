import { useEffect, useState } from '#sdk'
import { routingVisit } from '#core/routing.js'

// Keep form edits across a closed dialog or a failed transfer for this studio visit.
// Reviews, confirmations, rights and sign-in handles never enter this cache.
const drafts = new WeakMap()
const fields = {
  export: ['name', 'destination', 'format', 'mode', 'modeChosen'],
  publish: ['account', 'repo', 'mode', 'modeChosen', 'visibility', 'license', 'copyright', 'bump']
}

export const shareKey = (ctx, game) => JSON.stringify([ctx.workspace, game.id, game.gameIdentity, game.projectRoot])

export function useShareDraft(ctx, game, kind, defaults, resume, completed) {
  const visit = routingVisit()
  const key = shareKey(ctx, game)
  const [forms, setForms] = useState(() => {
    const saved = drafts.get(visit)?.get(key) ?? {}
    return resume ? { ...saved, [kind]: resume.draft } : saved
  })
  const current = forms[kind]
  const edits = current || defaults

  function setDraft(change, target = kind) {
    setForms(old => {
      const next = typeof change === 'function' ? change(old[target] || defaults) : change
      const safe = {}
      for (const field of fields[target] || fields.publish) {
        if (next[field] !== undefined) safe[field] = next[field]
      }
      return { ...old, [target]: safe }
    })
  }

  useEffect(() => {
    if (!current && !completed) return
    const cache = drafts.get(visit) ?? new Map()
    const entries = { ...forms }
    if (completed) delete entries[kind]
    cache.delete(key)
    if (Object.keys(entries).length) cache.set(key, entries)
    if (cache.size > 24) cache.delete(cache.keys().next().value)
    drafts.set(visit, cache)
  }, [visit, key, kind, forms, completed])

  return { edits, setDraft, restored: Boolean(current) }
}
