import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()
const { scenario } = await import('@hermes/plugin-sdk')
const { sendPromptToChat } = await import('#app/chat-insert.js')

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
