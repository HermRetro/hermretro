import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from '../../../aliases.mjs'

registerAliases()
const { playtestRecord, rememberChecks, savedChecks } = await import('#pages/build/player/playtest-records.js')
const { playtestChecks } = await import('#pages/build/player/use-playtest.js')

const game = { id: 'frog', web: { buildId: 'green', sha256: 'same-rom' }, session: { storedId: 'first' } }
const report = { untested: ['Jump'] }
const answer = outcome => [{ item: { key: 'jump', text: 'Jump' }, outcome }]

test('checkmarks belong to the played build, even with reused build numbers and identical ROMs', () => {
  const ctx = { storage: new Map(), workspace: 'studio' }
  const build = { n: 1, buildRef: 'ref1' }
  const record = (settings = {}) => playtestRecord(ctx, game, build, 'first', { url: 'player', buildId: 'green', romSha256: 'same-rom', ...settings })
  const status = key => playtestChecks(ctx, key, report).items[0].state
  const launcher = playtestRecord(ctx, game, build)
  ctx.storage.set('playtest', { frog: { 1: { ticks: { jump: true }, reported: {} } } })
  assert.equal(status(launcher), 'untested')
  assert.ok(rememberChecks(ctx, record(), answer('works')))
  assert.equal(status(launcher), 'done')
  assert.equal(status(playtestRecord(ctx, game, build, 'next-chat')), 'untested')
  assert.equal(status(playtestRecord({ ...ctx, workspace: 'another' }, game, build)), 'untested')
  assert.equal(status(playtestRecord(ctx, game, { n: 1, buildRef: 'different' })), 'untested')
  assert.equal(status(record({ buildId: 'blue' })), 'untested')
  assert.equal(status(record({ buildId: null, romSha256: null })), 'untested')
  rememberChecks(ctx, record({ buildId: 'blue' }), answer('issue'))
  assert.equal(status(record({ buildId: 'blue' })), 'reported')
  assert.equal(status(launcher), 'done')
  assert.equal(status(playtestRecord(ctx, game, { n: 2 })), 'fixed')
  assert.equal(status(playtestRecord(ctx, game, { n: 2 }, 'another')), 'untested')
})

test('check history stays bounded and a storage failure is reported separately from sending', () => {
  const ctx = { storage: new Map() }
  const record = n => playtestRecord(ctx, game, { n })
  for (let n = 1; n <= 20; n++) rememberChecks(ctx, record(n), answer('works'))
  assert.equal(Object.keys(savedChecks(ctx, record(20))).length, 12)
  ctx.storage.set = () => { throw new Error('full') }
  assert.equal(rememberChecks(ctx, record(21), answer('works')), false)
  assert.equal(savedChecks(ctx, record(21))[21], undefined)
})

test('a failed read leaves the other conversations intact', () => {
  const ctx = { storage: { get() { throw new Error('unavailable') }, set() { assert.fail('unexpected write') } } }
  const record = playtestRecord(ctx, game, { n: 1 })
  assert.deepEqual(savedChecks(ctx, record), {})
  assert.equal(rememberChecks(ctx, record, answer('works')), false)
})

test('only the remaining marks share a frame header when sent', async () => {
  const { markAttachments, feedbackFrames } = await import('#pages/build/player/feedback.js')
  const { attachmentRefs, messageWithAttachments } = await import('#pages/build/chat/attachments.js')
  const marks = [1, 2, 3].map(n => ({ n, name: 'Star ' + n, role: 'game-sprite',
    metadata: { Hardware: n + ',8 8x8px', Build: 'ROM SHA-256 abc; frame 90' } }))
  const attachments = markAttachments(marks, '/captures/one.png', 4)
  const next = markAttachments([marks[0]], '/captures/two.png', 5)
  const sent = messageWithAttachments('Move the stars', [...attachments.slice(1), ...next])
  const refs = attachmentRefs([...attachments.slice(1), ...next].map(item => ({ ...item, image: 'data:image/png;base64,abc' })))
  assert.equal(messageWithAttachments('Move the stars', JSON.parse(JSON.stringify(refs))), sent)
  assert.ok(refs.every(item => !('image' in item)))
  assert.equal(attachmentRefs([{ ...refs[0], frameDetail: 'blob:preview' }]), null)
  assert.equal(sent.split('ROM SHA-256').length, 3)
  assert.equal(sent.split('/captures/one.png').length, 2)
  assert.match(sent, /Build #4.*one.png\nMark 2: Star 2.*2,8 8x8px.*\nMark 3: Star 3.*\nBuild #5.*two.png\nMark 1: Star 1.*\nMove the stars/)
  assert.deepEqual([...feedbackFrames([{ image: 'a' }, {}, { image: 'b' }, { image: 'a' }])], [
    { image: 'a', items: [1, 4] }, { image: 'b', items: [3] }
  ])
})
