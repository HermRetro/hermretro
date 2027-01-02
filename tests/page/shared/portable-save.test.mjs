import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../aliases.mjs'

registerAliases()
const { portableSave } = await import('#shared/player/portable-save.js')

test('only the active game and exact player can update a bounded save', () => {
  const ctx = { storage: new Map() }
  const slot = 'a'.repeat(64)
  const packet = { slot, bytes: new Uint8Array([3, 4]) }
  const loads = []
  const load = (game, key = slot, length = 2) => portableSave(ctx, game, { slot: key, length }, (name, data) => {
    assert.equal(name, 'portable-load')
    loads.push(data.bytes)
  })
  assert.equal(load('one', slot, 65537), null)
  assert.equal(load('one', 'invalid'), null)
  const write = load('one')
  write('two', packet)
  write('one', { ...packet, slot: 'b'.repeat(64) })
  write('one', { slot, bytes: new Uint8Array(3) })
  assert.equal(ctx.storage.size, 0)
  write('one', packet)
  load('two')
  load('one', 'b'.repeat(64))
  load('one')
  assert.deepEqual(loads, [null, null, null, packet.bytes])
})
