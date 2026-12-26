import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../../aliases.mjs'

registerAliases()
const { transferFiles } = await import('#pages/games/install/import.jsx')
const { RPC_GAME_INSPECT } = await import('#core/rpc.js')
const { scenario } = await import('../../sdk-stub.mjs')

scenario.appProfile = 'hermretro'

for (const available of [true, false]) {
  test(`Add game sends padded Base64 chunks ${available ? 'with' : 'without'} Uint8Array.toBase64`, async t => {
    const original = Uint8Array.prototype.toBase64
    const encode = t.mock.fn(function () {
      // Node 22 needs a stand-in for the browser method.
      return original ? original.call(this) : Buffer.from(this).toString('base64')
    })
    const fallback = t.mock.method(globalThis, 'btoa')
    t.after(() => {
      if (original) Uint8Array.prototype.toBase64 = original
      else delete Uint8Array.prototype.toBase64
    })
    Uint8Array.prototype.toBase64 = available ? encode : undefined

    const requestId = 'import-1'
    const size = 192 * 1024
    const rom = Buffer.alloc(size + 1, Buffer.from([0xfb, 0xff, 0]))
    const sent = []
    scenario.byMethod[RPC_GAME_INSPECT] = params => {
      sent.push(params)
      return { ok: true }
    }
    await transferFiles([
      { path: 'game/game.gbc', file: new Blob([rom]) },
      { path: 'game/data', file: new Blob([Uint8Array.of(0xff, 0xfe)]) },
      { path: 'game/empty', file: new Blob() }
    ], requestId, () => true, () => {})

    assert.equal(encode.mock.callCount(), available ? 4 : 0)
    assert.equal(fallback.mock.callCount(), available ? 0 : 4)
    assert.deepEqual(sent, [
      { action: 'chunk', requestId, sequence: 0, chunks: [
        { path: 'game/game.gbc', offset: 0, data: rom.subarray(0, size).toString('base64') }
      ] },
      { action: 'chunk', requestId, sequence: 1, chunks: [
        { path: 'game/game.gbc', offset: size, data: '+w==' },
        { path: 'game/data', offset: 0, data: '//4=' },
        { path: 'game/empty', offset: 0, data: '' }
      ] },
      { action: 'files', requestId, sequence: 2, directory: true }
    ])
  })
}
