import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../../../aliases.mjs'

registerAliases()
const { attachRom } = await import('#pages/build/chat/rom.js')
const { messageWithAttachments } = await import('#pages/build/chat/attachments.js')
const { historyItems } = await import('#pages/build/chat/history.js')
const { routingVisit, studioConnection } = await import('#core/routing.js')
const { RPC_GAME_INSPECT } = await import('#core/rpc.js')
const { scenario } = await import('../../../sdk-stub.mjs')
scenario.appProfile = 'hermretro'
const romPath = `attached/${'a'.repeat(32)}-${'0'.repeat(32)}.gb`
const selected = (size = 1) => ({
  file: new File([Buffer.alloc(size)], 'private.gb'), visit: routingVisit(), connection: studioConnection()
})

test('a restored inspection shows the attachment separately and preserves the entire question', async () => {
  const sent = []
  scenario.byMethod[RPC_GAME_INSPECT] = params => {
    sent.push(params)
    return { ok: true, romPath, sizeBytes: 1 }
  }
  const { item } = await attachRom('stored', selected())
  assert.deepEqual(sent[0].chunks, [{ path: 'game.gb', offset: 0, data: 'AA==' }])
  const text = 'Does this support color?\nAnd what is the title?'
  const content = messageWithAttachments(text, [item])
  assert.ok(!content.includes('private.gb'))
  const history = content => historyItems([{ role: 'user', content }])[0]
  assert.equal(history(content).text, text)
  assert.deepEqual(history(content).attachments, [{ name: 'ROM', path: romPath }])
  const ordinary = content.replace(romPath, 'my own ROM')
  assert.equal(history(ordinary).text, ordinary)
  assert.equal(history(ordinary).attachments, undefined)
})

test('a malformed handle, path or short upload never reaches the prompt', async () => {
  for (const reply of [
    { romPath: '../game.gb', sizeBytes: 1 },
    { romPath: romPath + '\nextra', sizeBytes: 1 },
    { romPath, sizeBytes: 2 }
  ]) {
    const sent = []
    scenario.byMethod[RPC_GAME_INSPECT] = params => {
      sent.push(params.action)
      return { ok: true, ...reply }
    }
    await assert.rejects(attachRom('stored', selected()), /Could not confirm/)
    assert.deepEqual(sent, ['romChunk', 'romAttach', 'romDiscard'])
  }
})

test('a new gateway never gets another studio’s bytes or cleanup call', async () => {
  scenario.connectionId = 'first'
  const rom = selected(192 * 1024 + 1)
  const sent = []
  scenario.byMethod[RPC_GAME_INSPECT] = params => {
    sent.push([scenario.connectionId, params.action])
    scenario.connectionId = 'second'
    return { ok: true }
  }
  await assert.rejects(attachRom('stored', rom), /connection changed/)
  scenario.connectionId = 'first'
  await assert.rejects(attachRom('stored', rom), /connection changed/)
  assert.deepEqual(sent, [['first', 'romChunk']])
})

test('a connection change during confirmation never hands another studio an attachment', async () => {
  scenario.connectionId = 'first'
  const rom = selected()
  const sent = [], progress = []
  scenario.byMethod[RPC_GAME_INSPECT] = params => {
    sent.push(params.action)
    if (params.action === 'romAttach') scenario.connectionId = 'second'
    return { ok: true, romPath, sizeBytes: 1 }
  }
  await assert.rejects(attachRom('stored', rom, bytes => progress.push(bytes)), /connection changed/)
  assert.deepEqual(progress, [1])
  assert.deepEqual(sent, ['romChunk', 'romAttach'])
})

test('one injection cannot add duplicate attachments but distinct pins still share a frame', async () => {
  const { mergeAttachments } = await import('#pages/build/chat/attachments.js')
  const a = { path: 'frame', key: 'pin1' }
  const b = { path: 'frame', key: 'pin2' }
  const art = { path: 'frog.png' }
  assert.deepEqual(mergeAttachments([a], [a, b, b, art, { ...art }]), [a, b, art])
})
