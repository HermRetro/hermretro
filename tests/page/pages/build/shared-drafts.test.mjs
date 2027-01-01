import assert from 'node:assert/strict'
import { test } from 'node:test'

import { registerAliases } from '../../aliases.mjs'

registerAliases()

// --- message-draft ---
await (async () => {
  const { messageDraft, editMessage, bindDraft } = await import('#pages/build/composer/draft.js')
  const { restoreWorkspace, workspaceKey } = await import('#core/workspace.js')

  function workspace(name, data = {}) {
    return { workspace: name, storage: { get: key => data[key], set: (key, value) => { data[key] = value } } }
  }
  const edit = (ctx, draft) => editMessage(ctx, draft, draft.value.get())

  test('a late transcript acknowledgement preserves a newer edit even after a first bind', async () => {
    const data = {}
    const ctx = workspace('one', data)
    const game = { id: 'same', gameIdentity: 'original' }
    const draft = messageDraft(ctx, null, game)
    edit(ctx, draft).setText('idea')
    edit(ctx, draft).setAttachments([{ path: '/test-only' }])
    const pending = Promise.withResolvers()
    const submit = edit(ctx, draft).submit(async (text, attachments, shown, options) => {
      bindDraft(ctx, null, game, 'same')
      await pending.promise
      options.onAccepted()
    })
    assert.equal(messageDraft(ctx, 'same'), draft)
    assert.equal(messageDraft(ctx, null, game).value.get().text, '')
    assert.equal(messageDraft(workspace('two', data), 'same').value.get().text, '')
    edit(ctx, draft).setText('second')
    pending.resolve()
    await submit
    assert.equal(draft.value.get().text, 'second')
    assert.equal(data.buildDrafts.length, 1)
    assert.ok(!JSON.stringify(data).includes('/test-only'))
    await edit(ctx, draft).submit(() => false)
    assert.equal(draft.value.get().text, 'second')
    await edit(ctx, draft).submit((text, attachments, shown, options) => options.onAccepted())
    assert.deepEqual(draft.value.get(), { text: '', attachments: [] })
    assert.deepEqual(data.buildDrafts, [])
  })

  test('drafts keep asset references and frame annotations without embedding media', () => {
    const data = {}
    const ctx = workspace('pictures', data)
    const draft = messageDraft(ctx, 'edit')
    const frame = { name: 'Frame 2', key: 'mark:2', path: 'art/frame.png', detail: 'Move the star left' }
    edit(ctx, draft).setAttachments([{ ...frame, image: 'data:image/png;base64,AA==', file: 'private' }])
    assert.deepEqual(data.buildDrafts[0].attachments, [frame])
    data.buildDrafts[0].key = JSON.stringify(['pictures', 'chat', 'restore'])
    assert.deepEqual(messageDraft(ctx, 'restore').value.get().attachments, [frame])
    edit(ctx, draft).setAttachments([])
    assert.equal(data.buildDrafts.length, 1)
  })

  test('the newest 20 messages are retained and an oversized edit never restores a stale prefix', () => {
    const data = {}
    const ctx = workspace('history', data)
    for (let n = 0; n < 21; n++) edit(ctx, messageDraft(ctx, 'chat' + n)).setText(String(n))
    assert.equal(data.buildDrafts.length, 20)
    assert.equal(data.buildDrafts.at(-1).text, '1')
    edit(ctx, messageDraft(ctx, 'chat20')).setText('a'.repeat(32769))
    assert.equal(data.buildDrafts.length, 19)
    const unavailable = { workspace: 'offline' }
    const draft = messageDraft(unavailable, 'chat')
    edit(unavailable, draft).setText('offline')
    assert.equal(edit(unavailable, draft).text, 'offline')
  })

  test('the legacy idea and selection migrate only to the first studio', () => {
    const data = { buildNewGame: { idea: 'lantern', plan: true }, buildSelected: 'old' }
    const first = workspace('one', data), next = workspace('two', data)
    restoreWorkspace(first)
    restoreWorkspace(next)
    assert.deepEqual(data[workspaceKey(first, 'buildNewGame')], { idea: 'lantern', plan: true })
    assert.equal(data[workspaceKey(first, 'buildSelected')], 'old')
    assert.equal(data[workspaceKey(next, 'buildNewGame')], undefined)
    assert.equal(data.buildNewGame, null)
  })

  test('a fresh module restores stored text only for the original game or conversation', () => {
    const ctx = workspace('restore', { buildDrafts: [
      { key: JSON.stringify(['restore', 'game', 'folder', 'original']), text: 'unbound' },
      { key: JSON.stringify(['restore', 'chat', 'conversation']), text: 'in progress' }
    ] })
    assert.equal(messageDraft(ctx, 'conversation').value.get().text, 'in progress')
    assert.equal(messageDraft(ctx, null, { id: 'folder', gameIdentity: 'original' }).value.get().text, 'unbound')
    assert.equal(messageDraft(ctx, null, { id: 'folder', gameIdentity: 'replacement' }).value.get().text, '')
  })
})()

// --- new-game-draft ---
await (async () => {
  const { newGameDraft, registerDrafts } = await import('#areas/models/new-game-draft.js')
  const { noProviderReady } = await import('#pages/build/composer/provider-notice.js')

  const memory = initial => {
    const kept = { ...initial }

    return { kept, storage: { get: (key, fallback) => kept[key] ?? fallback, set: (key, value) => { kept[key] = value } } }
  }

  test('a draft left on an earlier visit comes back with the plugin', () => {
    const { storage } = memory({ buildNewGame: { idea: 'a moth who collects lamps', plan: true } })

    registerDrafts({ storage })
    const draft = newGameDraft({ storage })
    assert.equal(draft.value.get().idea, 'a moth who collects lamps')
    assert.equal(draft.value.get().plan, true)
  })

  test('a started game clears the draft, in memory and in storage', () => {
    const { kept, storage } = memory({})

    registerDrafts({ storage })
    const draft = newGameDraft({ storage })
    draft.edit({ idea: 'something', plan: true })
    draft.clear(draft.value.get())
    assert.equal(draft.value.get().idea, '')
    assert.equal(draft.value.get().plan, false)
    assert.equal(kept.buildNewGame, null)
  })

  test('a start clears only the draft it sent: a newer idea written meanwhile stays', () => {
    const { kept, storage } = memory({})

    registerDrafts({ storage })
    const draft = newGameDraft({ storage })
    draft.edit({ idea: 'the idea being sent', plan: false })
    const sent = draft.value.get()

    draft.edit({ idea: 'a second idea, written while the first one started' })
    draft.clear(sent)
    assert.equal(draft.value.get().idea, 'a second idea, written while the first one started')
    assert.deepEqual(kept.buildNewGame, { idea: 'a second idea, written while the first one started', plan: false })
  })

  test('New Game opens with the saved Start with, and goes back to it after a start', () => {
    const { kept, storage } = memory({ buildStartWith: 'plan' })

    registerDrafts({ storage })
    const draft = newGameDraft({ storage })
    assert.equal(draft.value.get().plan, true)
    draft.edit({ idea: 'a heron who fishes at night', plan: false })
    draft.clear(draft.value.get())
    assert.equal(draft.value.get().plan, true)
    assert.equal(kept.buildNewGame, null)

    registerDrafts({ storage: memory({}).storage })
  })

  test('the provider notice shows only when Hermes listed providers and none is signed in with a model', () => {
    assert.equal(noProviderReady(undefined), false, 'unknown while loading')
    assert.equal(noProviderReady({}), false, 'an older Hermes without a provider list')
    assert.equal(noProviderReady({ providers: [] }), true)
    assert.equal(noProviderReady({ providers: [{ slug: 'anthropic', authenticated: false, models: ['m'] }] }), true)
    assert.equal(noProviderReady({ providers: [{ slug: 'openai-codex', authenticated: true, models: [] }] }), true, 'signed in with no model')
    assert.equal(noProviderReady({ providers: [{ slug: 'openai-codex', authenticated: true, models: ['gpt'] }] }), false)
  })
})()

// --- page-new-chat-fails ---
await (async () => {
  const { scenario } = await import('@hermes/plugin-sdk')
  const { sendPromptToChat } = await import('#core/chat-insert.js')

  test('a new chat that fails to open leaves the prompt on the clipboard', async () => {
    const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
    const copied = []
    const ctx = { os: { writeClipboard: async text => { copied.push(text); return true } } }
    scenario.newChatError = new Error('no chat')
    await sendPromptToChat(ctx, 'Try the demo', { fresh: true, target: { profile: route.profile, chatRoute: route } })
    assert.deepEqual(scenario.calls.filter(entry => entry[0] === 'newChat'), [['newChat', route]])
    assert.equal(scenario.inserted.length, 0)
    assert.deepEqual(copied, ['Try the demo'])
  })
})()
