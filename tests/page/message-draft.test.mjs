import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { messageDraft, editMessage, bindDraft } = await import('../../page/pages/build/composer/draft.js')
const { restoreWorkspace, workspaceKey } = await import('../../page/app/workspace.js')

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
