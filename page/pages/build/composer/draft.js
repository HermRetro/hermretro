import { atom, useValue } from '#sdk'
import { attachmentRefs } from '#pages/build/chat/attachments.js'
import { remember, stored } from '#shared/storage.js'

const HISTORY = 'buildDrafts'
const drafts = new Map()

function key(ctx, conversation, game) {
  return conversation ? JSON.stringify([ctx.workspace, 'chat', conversation])
    : JSON.stringify([ctx.workspace, 'game', game?.id, game?.gameIdentity])
}

function history(ctx) {
  const saved = stored(ctx, HISTORY)
  return Array.isArray(saved) ? saved.filter(item => typeof item?.key === 'string' && typeof item.text === 'string') : []
}

function save(ctx, draft, previous) {
  if (!ctx.workspace || !draft.persistent) return
  const records = history(ctx).filter(item => item.key !== draft.key && item.key !== previous)
  const { text, attachments } = draft.value.get()
  const refs = attachmentRefs(attachments)
  // Keep oversized edits in memory rather than restoring a truncated message after a restart.
  if ((text || refs?.length) && text.length <= 32_768) {
    const keep = refs?.length && JSON.stringify(refs).length <= 32_768
    records.unshift({ key: draft.key, text, ...(keep ? { attachments: refs } : {}) })
  }
  remember(ctx, HISTORY, records.slice(0, 20))
}

// Move the live object too. An acknowledgement for the original game still belongs to this
// edit after its conversation is bound, including when the player caused the binding.
export function bindDraft(ctx, storedId, game, target) {
  const previous = key(ctx, storedId, game)
  const draft = drafts.get(previous)
  if (!draft) return
  drafts.delete(previous)
  draft.key = key(ctx, target)
  draft.persistent = true
  drafts.set(draft.key, draft)
  save(ctx, draft, previous)
}

export function messageDraft(ctx, storedId, game) {
  const id = key(ctx, storedId, game)
  if (!drafts.has(id)) {
    const persistent = Boolean(storedId || game?.gameIdentity)
    const saved = ctx.workspace && persistent && history(ctx).find(item => item.key === id)
    drafts.set(id, { key: id, persistent, value: atom({ text: saved?.text ?? '', attachments: attachmentRefs(saved?.attachments) ?? [] }) })
  }
  return drafts.get(id)
}

export function editMessage(ctx, draft, edit) {
  const change = patch => {
    const current = draft.value.get()
    draft.value.set({ ...current, ...patch })
    save(ctx, draft)
  }
  const setter = field => next => change({ [field]: typeof next === 'function' ? next(draft.value.get()[field]) : next })
  return {
    ...edit,
    setText: setter('text'),
    setAttachments: setter('attachments'),
    async submit(send) {
      if (draft.pending || draft.value.get() !== edit) return
      draft.pending = edit
      const accepted = () => {
        if (draft.value.get() === edit) change({ text: '', attachments: [] })
        if (draft.pending === edit) draft.pending = null
      }
      try {
        await send(edit.text.trim(), edit.attachments, undefined, { onAccepted: accepted })
      } finally {
        if (draft.pending === edit) draft.pending = null
      }
    }
  }
}

export function useMessageDraft(ctx, storedId, game) {
  const draft = messageDraft(ctx, storedId, game)
  return editMessage(ctx, draft, useValue(draft.value))
}
