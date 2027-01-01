import assert from 'node:assert/strict'
import { test } from 'node:test'

import { registerAliases } from '../../../aliases.mjs'

registerAliases()

test('reused snapshots index compact calls once and never guess at ambiguous identifiers', async () => {
  const { snapshotLookup, verifiedNumber } = await import('#pages/build/header/build-snapshots.js')
  const calls = Array.from({ length: 1000 }, (_, i) => ({ id: `c${i}`, timestamp: i + 1, ref: `r${i}` }))
  let reads = 0
  const saved = { id: '10', buildRefs: calls.map(c => c.ref), buildCalls: calls.map(c => ({
    ...c, get id() { reads++; return c.id }
  })) }
  const lookup = snapshotLookup([saved])
  for (const resultCall of calls) assert.deepEqual(lookup({ resultCall }), { id: '10', buildRef: resultCall.ref })
  assert.equal(reads, calls.length)
  assert.equal(lookup({ resultCall: { ...calls[0], timestamp: 2 } }), null)
  const duplicate = snapshotLookup([saved, { ...saved, id: '20' }])
  assert.equal(duplicate({ resultCall: calls[0] }), null)
  assert.equal(duplicate({ buildRef: 'r0' }), null)

  const game = { rom: { sha256: 'a' }, web: { sha256: 'a' } }
  const build = { state: 'built', buildRef: 'r0', romSha256: 'a', n: 1 }
  const current = { ref: 'r0', sha256: 'a' }
  assert.equal(verifiedNumber([build], game, current), 1)
  assert.equal(verifiedNumber([build, build], game, current), null)
  assert.equal(verifiedNumber([build], { ...game, web: { sha256: 'b' } }, current), null)
  assert.equal(verifiedNumber([build], game, { ...current, ref: 'r1' }), null)
})

test('an identical rebuild in another chat needs the live file and matching playable ROM to be current', async () => {
  const { historyRows } = await import('#pages/build/header/build-snapshots.js')
  const game = { state: 'ready', rom: { sha256: 'one' }, web: { sha256: 'one' } }
  const builds = [{ state: 'built', key: 'a', buildRef: 'a', romSha256: 'one' }]
  const copies = [{ id: '10', reason: 'build', at: 10, buildRefs: ['a', 'b'], previews: [
    { ref: 'b', at: 20, sha256: 'one', live: true }, { ref: 'a', at: 10, sha256: 'one', live: false }
  ] }]
  const [old, live] = historyRows(builds, copies, game)
  assert.ok(old.matches && !old.current)
  assert.ok(live.current && live.snapshot.buildRef === 'b')
  const stale = [...copies, { id: '11', buildRefs: ['c'], reason: 'build' }]
  const repeated = [...builds, { ...builds[0], key: 'c', buildRef: 'c' }]
  const replaced = stale.map(copy => ({ ...copy, previews: copy.previews?.map(item => ({ ...item, live: false })) }))
  assert.ok(!historyRows(repeated, replaced, game).some(row => row.current))
  assert.ok(!historyRows(builds, false, game).some(row => row.current))
  assert.ok(!historyRows(builds, copies, { ...game, web: { sha256: 'other' } }).some(row => row.current))
  assert.ok(!historyRows(builds, copies, { ...game, state: 'changed' }).some(row => row.current))
})

test('provider markup is hidden across segments without changing ordinary chat or the original messages', async () => {
  const { visibleWords, missingCard } = await import('#pages/build/chat/tool-markup.js')
  const user = { kind: 'user', text: 'Explain <tool_call>.' }
  const before = { kind: 'assistant', text: '2 < 3. <｜DS', at: 12 }
  const after = { kind: 'assistant', text: 'ML｜ calls><｜DSML｜ invoke name="chromatic_plan_review">...</｜DSML｜ calls>Done.', at: 13 }
  const thought = { kind: 'thought', text: '<tool_call>{"name":"chromatic_rom_build"}</tool_call>' }
  const end = { kind: 'end', status: 'complete' }
  const items = [user, before, after, thought, end]
  assert.deepEqual(visibleWords([before]), [{ ...before, text: '2 < 3. ' }])
  assert.deepEqual(visibleWords(items), [user, { ...before, text: '2 < 3. ' }, { ...after, text: 'Done.' }, end])
  assert.equal(before.text, '2 < 3. <｜DS')
  assert.equal(missingCard(items).automatic, false)
  assert.equal(missingCard([user, before, after, { ...end, status: 'interrupted' }]), null)
  assert.equal(missingCard([user, { ...thought, kind: 'assistant' }, end]), null)
  assert.equal(missingCard([user, { ...after, text: '<tool_call>{"name":"other","note":"chromatic_plan_ask"}' }, end]), null)
})

test('recovery checks every envelope and preserves prose following a standalone invocation', async () => {
  const { visibleWords, missingCard } = await import('#pages/build/chat/tool-markup.js')
  const end = { kind: 'end', status: 'complete' }
  const first = '<tool_call>{"name":"read_file"}</tool_call>'
  const second = '<tool_call>{"name":"chromatic_plan_review"}</tool_call>'
  const item = { kind: 'assistant', text: first + second }
  assert.deepEqual(visibleWords([item]), [])
  assert.deepEqual(missingCard([item, end]), { kind: 'review', automatic: true, end })
  for (const tag of ['invoke', '｜DSML｜ invoke']) {
    const text = first + '<' + tag + ' name="chromatic_plan_ask">...</' + tag + '>Still here.'
    assert.deepEqual(visibleWords([{ ...item, text }]), [{ ...item, text: 'Still here.' }])
    assert.deepEqual(missingCard([{ ...item, text }, end]), { kind: 'questions', automatic: false, end })
  }
})

test('a mismatched terminator preserves the question and only offers manual recovery', async () => {
  const { visibleWords, missingCard } = await import('#pages/build/chat/tool-markup.js')
  const end = { kind: 'end', status: 'complete' }
  const call = '<tool_call>{"name":"chromatic_plan_review"}</tool_calls>'
  for (const suffix of ['', 'Which style do you prefer?']) {
    const item = { kind: 'assistant', text: call + suffix }
    assert.deepEqual(visibleWords([item]), suffix ? [{ ...item, text: suffix }] : [])
    assert.deepEqual(missingCard([item, end]), { kind: 'review', automatic: false, end })
  }
  const malformed = { kind:'assistant', text:'<tool_call><invoke name="chromatic_plan_review">...</tool_calls>Choose?' }
  assert.deepEqual(visibleWords([malformed]), [{ ...malformed, text:'Choose?' }])
  assert.equal(missingCard([malformed, end]).automatic, false)
  const nested = '<tool_calls><tool_call>{"name":"chromatic_plan_ask"}</tool_call>private</tool_calls>'
  assert.deepEqual(visibleWords([{ kind:'assistant', text:nested+'Done.' }]), [{ kind:'assistant', text:'Done.' }])
})

test('a malformed nested call cannot expose or consume the Guided call after it', async () => {
  const { visibleWords, missingCard } = await import('#pages/build/chat/tool-markup.js')
  const end = { kind: 'end', status: 'complete' }
  const broken = '<tool_call><invoke name="read_file">...</tool_calls>'
  const review = '<tool_call>{"name":"chromatic_plan_review"}</tool_call>'
  for (const prefix of [broken, broken.repeat(3)]) {
    const item = { kind: 'assistant', text: prefix + 'Choose?' + review }
    assert.deepEqual(visibleWords([item]), [{ ...item, text: 'Choose?' }])
    assert.deepEqual(missingCard([item, end]), { kind: 'review', automatic: false, end })
  }
})

// --- build-call-history ---
await (async () => {
  const { historyItems } = await import('#pages/build/chat/history.js')
  const { reduceChat } = await import('#pages/build/chat/reducer.js')
  const { buildHistory, deriveTurns, turnParts } = await import('#pages/build/transcript/turns.js')
  const { snapshotFor } = await import('#pages/build/header/build-snapshots.js')

  const rom = 'chromatic_rom_build'
  const deferred = { name: 'tool_call', args: { calls: [{ name: rom, arguments: {} }] } }
  const callId = 'call_rom'
  const ref = '01c0e4b921d447b3a7652b216df41ece'
  const secondRef = 'f'.repeat(32)
  const buildsFor = items => buildHistory(deriveTurns(items))

  test('a deferred ROM build recovers its own reference from a spilled live completion', () => {
    const payload = { ...deferred, tool_id: callId }
    const initial = reduceChat({ items: [], busy: true }, { type: 'tool.start', payload })
    const preview = '{"buildRef": "' + ref + '", "result": "Compiling'
    const result = ['<persisted-output>', 'Full output saved to: /tmp/call_rom.txt', `Preview (first ${preview.length} chars):`, preview, '...', '</persisted-output>'].join('\n')
    const finished = reduceChat(initial, { type: 'tool.complete', payload: { ...payload, result } })
    const [build] = buildsFor(finished.items)

    assert.equal(finished.items[0].tools.length, 1)
    assert.equal(build.resultCall, null)
    assert.equal(build.buildRef, ref)
  })

  test('a direct or deferred live verbose result keeps the exact reference', () => {
    const result = { buildRef: ref, result: 'Warning\n'.repeat(16_000), structuredContent: { success: true } }

    for (const call of [{ name: rom, args: {} }, deferred]) {
      const payload = { ...call, tool_id: callId, result }
      const chat = reduceChat({ items: [] }, { type: 'tool.complete', payload })
      const [build] = buildsFor(chat.items)

      assert.equal(build.resultCall, null)
      assert.equal(build.buildRef, ref)

      const bounded = JSON.stringify({ output: JSON.stringify(result).slice(0, 32768), truncated: true })
      const truncated = reduceChat({ items: [] }, { type: 'tool.complete', payload: { ...payload, result: bounded } })

      assert.equal(buildsFor(truncated.items)[0].buildRef, ref)
    }
  })

  test('a single-file first build restores by its saved reference, a later probe has none to match', () => {
    const snapshots = [{ id: '42', buildRefs: [ref] }]
    const complete = (sourcePath, buildRef, gameBuild) => ({
      type: 'tool.complete', payload: { name: rom, args: { sourcePath }, tool_id: sourcePath, result: { buildRef, gameBuild } }
    })
    const first = complete('main.c', ref, true)
    const variant = complete('src/main.c', secondRef, false)
    const build = (...events) => buildsFor(events.reduce(reduceChat, { items: [] }).items)[0]
    assert.deepEqual(snapshotFor(build(first), snapshots), { id: '42', buildRef: ref })
    assert.deepEqual(snapshotFor(build(first, variant), snapshots), { id: '42', buildRef: ref })
    const bounded = ({ payload, type }) => ({
      type, payload: { ...payload, result: { truncated: true, output: JSON.stringify(payload.result).slice(0, -1) + ',"result":"Compi' } }
    })
    assert.deepEqual(snapshotFor(build(bounded(first), bounded(variant)), snapshots), { id: '42', buildRef: ref })
    assert.equal(build(bounded(variant)).buildRef, null)
    const probe = build(variant)
    assert.equal(probe.buildRef, null)
    assert.equal(snapshotFor(probe, snapshots), null)
  })

  test('probe-only turns show the last attempt while a project build keeps priority', () => {
    const attempt = (id, gameBuild, success) => ({
      type: 'tool.complete',
      payload: {
        name: rom, args: { sourcePath: gameBuild ? 'main.c' : 'scratch/probe.c' }, tool_id: id,
        result: { gameBuild, structuredContent: { success }, ...(success ? { buildRef: secondRef } : {}) }
      }
    })
    const failure = attempt('probe-1', false, false)
    const retry = attempt('probe-2', false, true)
    const gameFailure = attempt('game', true, false)
    const outcome = (...events) => {
      const chat = events.reduce(reduceChat, { items: [] })
      const [build] = buildsFor(chat.items)
      assert.equal(build.buildRef, null)
      assert.equal(build.resultCall, null)
      assert.equal(turnParts(deriveTurns(chat.items)[0]).buildState, build.state)
      return build.state
    }
    assert.equal(outcome(failure, retry), 'built')
    assert.equal(outcome(retry, failure), 'failed')
    assert.equal(outcome(gameFailure, retry), 'failed')
    assert.equal(outcome(failure, gameFailure, retry), 'failed')
  })

  test('compact resume retains the exact result timestamp with a reused call ID', () => {
    const buildRow = { role: 'tool', tool_call_id: callId, timestamp: 2, ...deferred }
    const messages = [{ role: 'user', text: 'Build the game', timestamp: 1 }, buildRow]
    const [build] = buildsFor(historyItems(messages))

    assert.deepEqual(build.resultCall, { id: callId, timestamp: 2 })
    assert.equal(build.buildRef, null)
    const reused = [...messages, { role: 'user', text: 'Again', timestamp: 3 }, { ...buildRow, timestamp: 4 }]

    assert.deepEqual(buildsFor(historyItems(reused)).map(row => row.resultCall), [
      { id: callId, timestamp: 2 },
      { id: callId, timestamp: 4 }
    ])
    assert.deepEqual(buildsFor(historyItems([...messages, { ...buildRow, timestamp: 2.125 }]))[0].resultCall, {
      id: callId, timestamp: 2.125
    })
    assert.equal(buildsFor(historyItems([{ ...buildRow, timestamp: null }]))[0].resultCall, null)
  })

  test('reused live call IDs keep their own completion within and across turns', () => {
    const call = { tool_id: callId, ...deferred }
    const event = (type, payload = {}) => ({ type, payload })
    const payload = (turn, buildRef) => ({ ...call, turn_id: turn, result: { buildRef } })
    const chat = [
      event('message.start', { turn_id: 'first' }),
      event('tool.start', call),
      event('tool.complete', payload('first', ref)),
      event('message.complete'),
      event('message.start', { turn_id: 'second' }),
      event('tool.start', call),
      event('tool.complete', payload('first', ref)),
      event('tool.complete', payload('second', secondRef)),
      event('tool.start', call),
      event('tool.complete', payload('second', 'a'.repeat(32)))
    ].reduce(reduceChat, { items: [] })

    const steps = chat.items.filter(item => item.kind === 'tools').flatMap(item => item.tools)
    assert.deepEqual(steps.map(tool => tool.info?.buildRef), [ref, secondRef, 'a'.repeat(32)])
    assert.deepEqual(buildsFor(chat.items).map(build => build.buildRef), [ref, 'a'.repeat(32)])
  })

  test('an outer result cannot assign a reference to a wrapped batch', () => {
    const payload = { tool_id: callId, name: 'tool_call', args: { calls: [deferred.args.calls[0], { name: 'read_file' }] } }
    const started = reduceChat({ items: [] }, { type: 'tool.start', payload })
    const completed = reduceChat(started, { type: 'tool.complete', payload: { ...payload, result: { buildRef: ref } } })

    assert.equal(buildsFor(completed.items)[0].buildRef, null)
  })

  const rawStart = (id, timestamp, calls = deferred.args.calls) => ({
    role: 'assistant',
    tool_calls: [{ id, function: { name: 'tool_call', arguments: JSON.stringify({ calls }) } }],
    timestamp
  })
  const rawResult = (id, timestamp, body) => ({
    role: 'tool', tool_name: 'tool_call', tool_call_id: id, content: JSON.stringify(body), timestamp
  })
  const stepsFor = items => items.filter(item => item.kind === 'tools').flatMap(item => item.tools)

  test('a raw outer validation error fails the wrapped ROM occurrence with the same ID', () => {
    const failure = { error: 'Required argument project is missing' }
    const items = historyItems([
      { role: 'user', content: 'Build it', timestamp: 1 },
      rawStart(callId, 2), rawResult(callId, 3, { buildRef: ref }),
      rawStart(callId, 4), { ...rawResult(callId, 5, failure), name: 'tool_call' },
      { role: 'user', content: 'Try again', timestamp: 6 },
      rawStart(callId, 7), rawResult(callId, 8, { buildRef: secondRef })
    ])

    assert.deepEqual(stepsFor(items).map(step => [step.name, step.state, step.info?.error]), [
      [rom, 'done', null], [rom, 'failed', failure.error], [rom, 'done', null]
    ])
    assert.equal(new Set(stepsFor(items).map(step => step.id)).size, 3)
    assert.deepEqual(buildsFor(items).map(build => [build.state, build.buildRef, build.resultCall]), [
      ['failed', null, null], ['built', secondRef, { id: callId, timestamp: 8 }]
    ])
  })

  test('raw batch results keep their outer IDs separate from other calls', () => {
    const calls = [deferred.args.calls[0], { name: 'read_file', arguments: {} }]
    const items = historyItems([
      { role: 'user', content: 'Build it', timestamp: 1 },
      rawStart(callId, 2, calls),
      rawStart(`${callId}:0`, 3),
      rawResult(callId, 4, { error: 'tool_call takes exactly one entry for local tools' }),
      rawResult(`${callId}:0`, 5, { buildRef: ref })
    ])

    assert.deepEqual(stepsFor(items).map(step => [step.name, step.state, step.info?.buildRef]), [
      [rom, 'failed', null], ['read_file', 'failed', null], [rom, 'done', ref]
    ])
    assert.deepEqual(buildsFor(items)[0].resultCall, { id: `${callId}:0`, timestamp: 5 })
  })

  test('one rejected palette batch shows one error live, on reattach and after reload', () => {
    const calls = Array.from({ length: 16 }, (_, index) => ({ name: 'chromatic_palette_assign', arguments: { slot: index % 4 + 1 } }))
    const result = { error: 'tool_call takes exactly one entry for local tools; you sent 16.' }
    const payload = { tool_id: 'palette', name: 'tool_call', args: { calls } }
    const start = rawStart('palette', 1, calls)
    const complete = { type: 'tool.complete', payload: { tool_id: 'palette', name: 'tool_call', result } }
    const live = reduceChat({ items: [], busy: true }, { type: 'tool.start', payload })
    const resumed = { items: historyItems([start], true), busy: true }

    for (const items of [
      reduceChat(live, complete).items,
      reduceChat(resumed, complete).items,
      reduceChat({ items: [] }, { type: 'tool.complete', payload: { ...payload, result } }).items,
      historyItems([start, rawResult('palette', 2, result)]),
      historyItems([{ ...rawResult('palette', 2, result), args: { calls } }])
    ]) {
      assert.equal(stepsFor(items).filter(step => step.state === 'failed').length, 16)
      assert.deepEqual(turnParts({ items }).steps.map(step => step.info.error), [result.error])
    }
  })

  test('a hidden report alone still separates the final reply from the introduction', () => {
    const final = { kind: 'assistant', text: 'The game is ready.' }
    const report = { kind: 'tools', tools: [{ name: 'chromatic_build_report', state: 'done', report: { summary: final.text } }] }
    const parts = turnParts({ items: [report, final] })
    assert.deepEqual(parts.intro, [])
    assert.deepEqual(parts.entries, [])
    assert.deepEqual(parts.outro, [final])
  })

  test('report retries stay with the work and the final reply stays visible', () => {
    const retry = { kind: 'assistant', text: 'Combining two test entries.' }
    const final = { kind: 'assistant', text: 'The game is ready.' }
    const items = [
      { kind: 'tools', tools: [{ name: 'chromatic_rom_build', state: 'done' }] },
      { kind: 'tools', tools: [{ name: 'chromatic_build_report', state: 'failed' }] },
      retry,
      { kind: 'tools', tools: [{ name: 'chromatic_build_report', state: 'done', report: { title: 'Race' } }] }
    ]
    const parts = turnParts({ items: [...items, final] })
    assert.deepEqual(parts.outro, [final])
    assert.deepEqual(parts.entries.at(-1), { type: 'note', item: retry })
    assert.deepEqual(turnParts({ items }).outro, [retry])

    const intro = { kind: 'assistant', text: 'Checking the cover.' }
    const onlyReports = turnParts({ items: [intro, ...items.slice(1), final] })
    assert.deepEqual(onlyReports.intro, [intro])
    assert.deepEqual(onlyReports.entries, [{ type: 'note', item: retry }])
    assert.deepEqual(onlyReports.outro, [final])
  })

  test('a shared failure uses the first visible step, keeping other attempts and build evidence', () => {
    const calls = [{ name: 'tool_search' }, { name: 'read_file' }, deferred.args.calls[0]]
    const result = { error: 'Rejected' }
    const items = historyItems([
      rawStart(callId, 1, calls), rawResult(callId, 2, result),
      rawStart(callId, 3, calls), rawResult(callId, 4, result),
      rawStart('retry1', 5, [calls[1]]), rawResult('retry1', 6, { ok: true }),
      rawStart('retry2', 7, [calls[1]]), rawResult('retry2', 8, { ok: true })
    ])
    const parts = turnParts({ items })

    assert.deepEqual(parts.steps.map(step => [step.name, step.state]), [
      ['read_file', 'failed'], ['read_file', 'failed'], ['read_file', 'done'], ['read_file', 'done']
    ])
    assert.equal(parts.buildFailed, result.error)
    assert.equal(parts.buildState, 'failed')
  })

  test('a compact result for a batch member stays within its outer occurrence', () => {
    const calls = [{ name: 'read_file', arguments: {} }, deferred.args.calls[0]]
    const items = historyItems([
      rawStart(callId, 1, calls),
      { ...rawResult(callId, 2, { buildRef: ref }), args: deferred.args },
      { ...rawResult(callId, 3, { ok: true }), args: { calls: [calls[0]] } }
    ])

    assert.deepEqual(stepsFor(items).map(step => step.name), ['read_file', rom])
    assert.equal(buildsFor(items)[0].buildRef, null)
    assert.equal(buildsFor(items)[0].resultCall, null)
  })

  test('a wrapped compact resume row with no outcome evidence is an unknown build', () => {
    const items = historyItems([
      { role: 'user', text: 'Build it', timestamp: 1 },
      { role: 'tool', tool_call_id: callId, timestamp: 2, ...deferred }
    ])

    assert.equal(stepsFor(items)[0].state, 'unknown')
    assert.equal(buildsFor(items)[0].state, 'unknown')
    assert.deepEqual(buildsFor(items)[0].resultCall, { id: callId, timestamp: 2 })
  })

  test('a ROM build that finishes after Build attaches keeps its reference; a batch member still never takes the outer one', () => {
    const direct = { id: callId, function: { name: rom, arguments: '{}' } }
    const wrapped = { id: callId, function: { name: 'tool_call', arguments: JSON.stringify(deferred.args) } }
    const batch = { id: callId, function: { name: 'tool_call', arguments: JSON.stringify({ calls: [deferred.args.calls[0], { name: 'read_file' }] }) } }
    const finishLive = call => {
      const items = historyItems([{ role: 'user', text: 'Build the game', timestamp: 1 }, { role: 'assistant', tool_calls: [call], timestamp: 2 }], true)
      const outer = call.function.name

      return reduceChat({ items, busy: true, turn: null }, { type: 'tool.complete', payload: { tool_id: callId, name: outer, args: call.function.arguments, result: { buildRef: ref } } })
    }

    for (const call of [direct, wrapped]) {
      const chat = finishLive(call)

      assert.deepEqual(stepsFor(chat.items).map(step => step.state), ['done'])
      assert.equal(buildsFor(chat.items)[0].buildRef, ref)
      assert.deepEqual(snapshotFor(buildsFor(chat.items)[0], [{ id: 7, buildRefs: [ref] }]), { id: '7', buildRef: ref }, 'Restore finds it')
    }

    assert.equal(buildsFor(finishLive(batch).items)[0].buildRef, null)
  })

  test('a step keeps what it sent and what came back whole only for a reader that asks', () => {
    const rows = [
      { role: 'assistant', text: '', timestamp: 1, tool_calls: [{ id: 'w1', function: { name: 'write_file', arguments: '{"path":"a.c","content":"int main;"}' } }] },
      { role: 'tool', tool_call_id: 'w1', tool_name: 'write_file', text: '{"wrote":"a.c"}', timestamp: 2 }
    ]
    const exchanged = items => stepsFor(items).map(step => ['sent' in step, 'returned' in step])

    assert.deepEqual(exchanged(historyItems(rows)), [[false, false]])
    assert.deepEqual(stepsFor(historyItems(rows, false, null, true)).map(step => [step.sent, step.returned]), [[{ path: 'a.c', content: 'int main;' }, '{"wrote":"a.c"}']])
  })

  test('a model call is its own item only for a reader that asks, with the seconds since the message before it', () => {
    const rows = [
      { role: 'assistant', content: '', timestamp: 1, tool_calls: [{ id: 'w1', function: { name: 'write_file', arguments: '{"path":"a.c"}' } }] },
      { role: 'tool', tool_call_id: 'w1', content: '{"wrote":"a.c"}', timestamp: 2 },
      { role: 'assistant', content: '', timestamp: 4.5, tool_calls: [{ id: 'w2', function: { name: 'write_file', arguments: '{"path":"b.c"}' } }] },
      { role: 'tool', tool_call_id: 'w2', content: '{"wrote":"b.c"}', timestamp: 5 }
    ]
    const calls = items => items.filter(item => item.kind === 'call').map(({ number, took }) => [number, took])

    assert.deepEqual(calls(historyItems(rows, false, null, true)), [])
    assert.ok(stepsFor(historyItems(rows)).every(step => !('call' in step)))
    assert.deepEqual(calls(historyItems(rows, false, null, true, true)), [[1, null], [2, 2.5]])
    assert.deepEqual(historyItems(rows, false, null, true, true).map(item => item.kind), ['call', 'tools', 'call', 'tools', 'end'])
    assert.deepEqual(stepsFor(historyItems(rows, false, null, true, true)).map(step => step.call), ['0:w1', '0:w2'])
  })

  test('a wrapped call\'s members are named by their place, for a reader that asks', () => {
    const wrapped = [rawStart(callId, 1, [{ name: 'read_file', arguments: {} }, deferred.args.calls[0]])]

    assert.deepEqual(stepsFor(historyItems(wrapped, false, null, true)).map(step => [step.name, step.call, step.member]), [['read_file', `0:${callId}`, 0], [rom, `0:${callId}`, 1]])
    assert.ok(stepsFor(historyItems(wrapped)).every(step => !('member' in step)))
  })

  test('a call id used again is named by its use, and a model call after an untimed message has no time', () => {
    const rows = [
      { role: 'assistant', content: '', timestamp: 10, tool_calls: [{ id: 'w1', function: { name: 'write_file', arguments: '{"path":"a.c"}' } }] },
      { role: 'tool', tool_call_id: 'w1', content: '{"wrote":"a.c"}' },
      { role: 'assistant', content: '', timestamp: 14, tool_calls: [{ id: 'w1', function: { name: 'write_file', arguments: '{"path":"b.c"}' } }] },
      { role: 'tool', tool_call_id: 'w1', content: '{"wrote":"b.c"}', timestamp: 15 },
      { role: 'tool', tool_call_id: 'gone', content: 'orphan', timestamp: 16 },
      { role: 'assistant', content: 'Done.', timestamp: 18 }
    ]
    const items = historyItems(rows, false, null, true, true)

    assert.deepEqual(stepsFor(items).map(step => [step.call, step.sent?.path ?? null, step.returned]), [['0:w1', 'a.c', '{"wrote":"a.c"}'], ['1:w1', 'b.c', '{"wrote":"b.c"}'], ['-1:gone', null, 'orphan']])
    assert.deepEqual(items.filter(item => item.kind === 'call').map(item => item.took), [null, null, 2])
  })

  test('a build made after an approval is not named after the approval', () => {
    const payload = { ...deferred, tool_id: callId }
    const built = text => {
      const started = reduceChat({ items: [{ kind: 'user', text }], busy: true }, { type: 'tool.start', payload })
      return buildsFor(reduceChat(started, { type: 'tool.complete', payload: { ...payload, result: JSON.stringify({ buildRef: ref }) } }).items)[0].title
    }

    assert.equal(built('Approved: cover (The leap).'), 'Build 1')
    assert.equal(built('Approved: presentation (title #2 Noon, cover #3 Night).'), 'Build 1')
    assert.equal(built('Make the frog faster'), 'Make the frog faster')
    assert.equal(built('Approved: style (Dusk). Skip the rest of the reviews and build the game.'), 'Build 1')
    assert.equal(built('Approved: add the dash'), 'Approved: add the dash')
    assert.equal(built('Approved: build.'), 'Approved: build.')
    assert.equal(built('Approved: cover.\nAnd make the frog faster'), 'Approved: cover.')
  })
})()

// --- build-trace ---
await (async () => {
  const { reduceChat } = await import('#pages/build/chat/reducer.js')
  const { historyItems } = await import('#pages/build/chat/history.js')
  const { settledThoughts } = await import('#pages/build/chat/thoughts.js')
  const { deriveTurns, madeAssets, turnParts } = await import('#pages/build/transcript/turns.js')

  const stream = (...events) => events.reduce((chat, [type, payload]) => reduceChat(chat, { type, payload }), { items: [] })
  const shape = items => items.map(item => (item.kind === 'tools' ? item.tools.map(tool => tool.name) : [item.kind, item.text ?? item.status]))

  test('streamed reasoning is one thought per run of deltas, closed by the words or the step that follows', () => {
    const chat = stream(
      ['message.start', { turn_id: 'T1' }],
      ['reasoning.delta', { text: 'Sprites ' }],
      ['reasoning.delta', { text: 'first.' }],
      ['message.delta', { text: 'Drawing.' }],
      ['reasoning.delta', { text: 'Now the map.' }],
      ['tool.start', { tool_id: 'a', name: 'chromatic_tilemap_create' }]
    )

    assert.deepEqual(shape(chat.items), [['thought', 'Sprites first.'], ['assistant', 'Drawing.'], ['thought', 'Now the map.'], ['chromatic_tilemap_create']])
    assert.deepEqual(chat.items.slice(0, 3).map(item => item.open), [false, false, false])
    assert.ok(chat.items.slice(0, 3).every(item => Number.isFinite(item.at)), 'each block keeps when it began, for the trace’s clock')
  })

  test('words are kept out of the transcript until they are whole: a step, a thought, a boundary or the turn’s end lands them', () => {
    const writing = [['message.start', { turn_id: 'T1' }], ['message.delta', { text: 'Drawing ' }], ['message.delta', { text: 'the bird.' }]]
    const held = stream(...writing)
    const landed = (...closing) => shape(stream(...writing, ...closing).items)

    assert.deepEqual(held.items, [])
    assert.equal(held.reply.text, 'Drawing the bird.')
    assert.equal(held.activity, 'writing')
    assert.deepEqual(landed(['tool.generating', { name: 'chromatic_sprite_edit' }]), [['assistant', 'Drawing the bird.']], 'the step being prepared: its arguments may take a while')
    assert.deepEqual(landed(['message.delta', { text: null }]), [['assistant', 'Drawing the bird.']])
    assert.deepEqual(landed(['message.interim', { text: 'Drawing the bird.', already_streamed: true }]), [['assistant', 'Drawing the bird.']])
    assert.deepEqual(landed(['reasoning.delta', { text: 'Next.' }]), [['assistant', 'Drawing the bird.'], ['thought', 'Next.']])
    assert.deepEqual(landed(['message.complete', { text: 'Drawing the bird.', status: 'complete' }]), [['assistant', 'Drawing the bird.'], ['end', 'complete']])
    assert.deepEqual(landed(['message.complete', { status: 'interrupted' }]), [['assistant', 'Drawing the bird.'], ['end', 'interrupted']], 'a stopped turn keeps what was written')

    const more = [['tool.generating', {}], ['message.delta', { text: 'And a nest.' }], ['message.complete', {}]]
    const whole = more.reduce((chat, [type, payload]) => reduceChat(chat, { type, payload }), { ...held, reply: { ...held.reply, at: 5 } })

    assert.deepEqual(shape(whole.items), [['assistant', 'Drawing the bird.'], ['assistant', 'And a nest.'], ['end', 'complete']])
    assert.equal(whole.reply, null)
    assert.equal(whole.items[0].at, 5, 'a message keeps when its words began')
  })

  test('words written after the page ended their turn itself still land, and a lost turn keeps its own', () => {
    const ended = stream(['message.start', {}], ['error', { message: 'gone' }], ['message.delta', { text: 'Late.' }], ['message.complete', {}])

    assert.deepEqual(shape(ended.items), [['error', 'gone'], ['end', 'error'], ['assistant', 'Late.'], ['end', 'complete']])
    assert.deepEqual(shape(stream(['message.start', {}], ['message.complete', {}], ['message.complete', {}]).items), [['end', 'complete']], 'a repeated end is still one')

    const lost = stream(['message.start', {}], ['message.delta', { text: 'Halfway' }], ['session.info', { running: false, pending: [{ admission_id: 'a', status: 'unknown' }] }])

    assert.deepEqual(shape(lost.items), [['assistant', 'Halfway']])
    assert.equal(lost.busy, false)
    assert.equal(lost.reply, null)
  })

  test('a wait notice, reasoning without text and reasoning outside a turn are not thoughts', () => {
    const chat = stream(['message.start', {}], ['thinking.delta', { text: 'waiting for the model' }], ['reasoning.delta', {}])

    assert.deepEqual(chat.items, [])
    assert.equal(chat.activity, 'thinking')
    assert.deepEqual(stream(['reasoning.delta', { text: 'late' }]).items, [])
  })

  test('reasoning that comes in one piece, after its words streamed, is a thought before those words', () => {
    const chat = stream(
      ['message.start', {}],
      ['message.delta', { text: 'Drawing.' }],
      ['reasoning.available', { text: 'Sprites first.' }],
      ['tool.start', { tool_id: 'a', name: 'chromatic_sprite_edit' }],
      ['reasoning.available', { text: 'Now build.' }]
    )

    assert.deepEqual(shape(chat.items), [['thought', 'Sprites first.'], ['assistant', 'Drawing.'], ['chromatic_sprite_edit'], ['thought', 'Now build.']])
    assert.equal(chat.items[0].at, chat.items[1].at)

    const second = stream(['message.start', {}], ['message.interim', { text: 'First.' }], ['message.delta', { text: 'Second.' }], ['reasoning.available', { text: 'Why.' }], ['message.complete', {}])

    assert.deepEqual(shape(second.items), [['assistant', 'First.'], ['thought', 'Why.'], ['assistant', 'Second.'], ['end', 'complete']], 'before the words still being written, not the message before them')
    assert.deepEqual(stream(['reasoning.available', { text: 'late' }]).items, [], 'outside a turn it is nothing')
  })

  test('resuming a compacted turn shows only the conversation and keeps the original tool result', () => {
    const request = 'What does [CONTEXT COMPACTION — REFERENCE ONLY] mean?'
    const summary = '[CONTEXT COMPACTION — REFERENCE ONLY] Earlier turns were compacted into the summary below.'
    const rows = [
      { role: 'user', row_id: 1, content: request },
      { role: 'assistant', row_id: 2, tool_calls: [{ id: 'a', name: 'read_file', args: { path: 'map.c' } }] },
      { role: 'user', row_id: 3, content: summary },
      { role: 'tool', row_id: 4, tool_call_id: 'a', timestamp: 4, content: '{"ok":true}' },
      { role: 'assistant', row_id: 5, content: summary },
      { role: 'assistant', row_id: 6, content: 'Done.' }
    ]
    const display = [
      { role: 'user', row_id: 1, text: request },
      { role: 'tool', name: 'read_file', tool_call_id: 'a' },
      { role: 'assistant', row_id: 6, text: 'Done.' }
    ]
    const items = historyItems(rows, false, display)

    assert.deepEqual(shape(items), [['user', request], ['read_file'], ['assistant', 'Done.'], ['end', 'complete']])
    assert.deepEqual(items[1].tools[0].resultCall, { id: 'a', timestamp: 4 })
    assert.deepEqual(shape(historyItems(rows.slice(0, 3), true, display.slice(0, 1))), [['user', request], ['read_file']])
  })

  test('a request stored alongside a summary shows only its own words, even in a formerly hidden wrapper', () => {
    const row = { role: 'user', row_id: 7, content: 'Summary and the current request' }
    const display = [{ role: 'user', row_id: 7, text: 'Approved' }]

    for (const message of [row, { ...row, display_kind: 'hidden' }]) {
      assert.deepEqual(shape(historyItems([message], false, display)), [['user', 'Approved']])
    }
    assert.deepEqual(historyItems([row], false, []), [])
    assert.deepEqual(historyItems([{ role: 'assistant', row_id: 8, display_kind: 'hidden', tool_calls: [{ name: 'read_file' }] }], false, []), [])
    assert.deepEqual(shape(historyItems([row])), [['user', row.content]])
    assert.deepEqual(shape(historyItems([{ role: 'user', content: 'Unnumbered' }], false, [])), [['user', 'Unnumbered']])
  })

  test('a projected caption keeps the user’s words without the image data Hermes inlines for full chat', () => {
    const url = 'data:image/png;base64,b2xkIGJ5dGVz'
    const caption = 'Keep the original sprite.'
    const display = [{ role: 'user', row_id: 7, text: caption + '\n' + url }]

    for (const image of [{ type: 'image_url', image_url: { url } }, { type: 'input_image', image_url: url }]) {
      const content = [{ type: 'text', text: 'Summary and caption' }, image]

      assert.deepEqual(shape(historyItems([{ role: 'user', row_id: 7, content }], false, display)), [['user', caption]])
    }
    const typed = 'The data I pasted is\n' + url + '\n@image:/tmp/sprite.png'
    const content = [{ type: 'text', text: typed }, { type: 'image_url', image_url: { url } }]

    for (const text of [typed, typed + '\n' + url]) {
      assert.deepEqual(shape(historyItems([{ role: 'user', row_id: 7, content }], false, [{ row_id: 7, text }])), [['user', typed]])
    }
  })

  test('Hermes’s display override replaces assistant text even when it withholds the whole reply', () => {
    const stored = { role: 'assistant', row_id: 7, content: 'Original reply' }
    const display = { role: 'assistant', row_id: 7, text: 'Unfiltered reply' }
    const replies = rows => historyItems([stored], false, rows).filter(item => item.kind === 'assistant').map(item => item.text)

    assert.deepEqual(replies([{ ...display, display_content: 'Safe reply' }]), ['Safe reply'])
    assert.deepEqual(replies([{ ...display, display_content: '' }]), [])
    assert.deepEqual(replies([display]), ['Unfiltered reply'])
    assert.deepEqual(replies(null), ['Original reply'])
  })

  test('only an active compaction changes the activity and it leaves no transcript entry', () => {
    const status = kind => ['status.update', { kind }]
    const start = ['message.start', {}]

    for (const [begin, done] of [['compacting', 'compacted'], ['compressing', 'ready']]) {
      const during = stream(start, status(begin), status('heartbeat'))
      assert.equal(during.activity, 'compacting')
      assert.deepEqual(during.items, [])
      const after = stream(start, status(begin), status(done))
      assert.equal(after.activity, 'thinking')
      assert.deepEqual(after.items, [])
      assert.equal(stream(start, ['message.delta', { text: 'Back' }], status(done)).activity, 'writing')
      assert.equal(stream(status(begin)).activity, undefined)
    }

    for (const event of [['message.interim', { text: 'Back' }], ['reasoning.available', { text: 'Plan' }], ['tool.start', { name: 'read_file' }], ['session.info', { running: false }], ['message.complete', {}]]) {
      assert.notEqual(stream(start, status('compacting'), event).activity, 'compacting')
    }
  })

  test('an interim reply after a missed compaction finish starts the quiet timer again', () => {
    const chat = stream(['message.start', {}], ['status.update', { kind: 'compacting' }])
    const lastEventAt = Date.now() - 60_000
    const resumed = reduceChat({ ...chat, lastEventAt }, { type: 'message.interim', payload: { text: 'Back' } })

    assert.equal(resumed.activity, 'thinking')
    assert.ok(resumed.lastEventAt > lastEventAt)
  })

  test('the composer skips a second compaction headline but keeps warnings and requests', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server')
    const { jsx } = await import('react/jsx-runtime')
    const { BuildStatus } = await import('#pages/build/transcript/status.js')
    const status = overrides => renderToStaticMarkup(jsx(BuildStatus, {
      chat: { busy: true, items: [], activity: 'compacting', lastEventAt: Date.now() - 60_000, ...overrides }
    }))

    assert.equal(status({}), '')
    assert.match(status({ waiting: true }), /waiting for your answer/)
    assert.match(status({ unreachable: 3 }), /Reconnecting/)
    assert.match(status({ lastEventAt: Date.now() - 200_000 }), /may be stuck/)
  })

  test('a stored assistant row’s reasoning comes back as a thought before its words and its steps', () => {
    const items = historyItems([
      { role: 'user', text: 'make a bird', timestamp: 100 },
      { role: 'assistant', text: 'On it.', reasoning: 'A robin, three views.', timestamp: 101, tool_calls: [{ id: 'a', function: { name: 'chromatic_sprite_edit', arguments: '{}' } }] },
      { role: 'tool', tool_call_id: 'a', text: '{"ok":true}', timestamp: 103 },
      { role: 'assistant', text: '', reasoning_content: 'It reads well.', timestamp: 104 },
      { role: 'assistant', text: 'Done.', reasoning: '  ', timestamp: 105 }
    ])

    assert.deepEqual(shape(items), [['user', 'make a bird'], ['thought', 'A robin, three views.'], ['assistant', 'On it.'], ['chromatic_sprite_edit'], ['thought', 'It reads well.'], ['assistant', 'Done.'], ['end', 'complete']])
    assert.equal(items[1].at, 101_000)
  })

  test('stored reasoning is read as Hermes shows it: from its display row, and out of the blocks a provider nests', () => {
    const thoughts = (row, display) =>
      historyItems([{ role: 'user', text: 'go', timestamp: 1 }, { role: 'assistant', text: 'Done.', timestamp: 2, ...row }], false, display).filter(item => item.kind === 'thought').map(item => item.text)
    const raw = { row_id: 7, reasoning: 'Aside to the user. Then the plan.' }

    assert.deepEqual(thoughts({ ...raw, display_reasoning: 'Then the plan.' }), ['Then the plan.'])
    assert.deepEqual(thoughts({ reasoning: 'Only an aside.', display_reasoning: '' }), [], 'what the gateway withheld stays out')
    assert.deepEqual(thoughts(raw, [{ ...raw, display_reasoning: 'Then the plan.' }]), ['Then the plan.'], 'the resume’s display row says what shows')
    assert.deepEqual(thoughts(raw, [{ row_id: 8, reasoning: 'Another row.' }]), [], 'a row the display rows leave out shows nothing')
    assert.deepEqual(thoughts(raw, []), [], 'display rows that are empty leave it out too')
    assert.deepEqual(thoughts(raw), [raw.reasoning], 'a gateway that gave no display rows: the stored row itself')
    assert.deepEqual(thoughts({ reasoning_details: [{ type: 'reasoning.summary', summary: 'Plan the map.' }, { type: 'reasoning.encrypted', data: 'xx' }, { text: 'Then build.' }] }), ['Plan the map.\n\nThen build.'])
    assert.deepEqual(thoughts({ reasoning_details: JSON.stringify([
      { type: 'reasoning.summary', summary: 'Checked the lock.' },
      { type: 'demo.native_assistant', messages: [{ content: [{ type: 'thinking', thinking: 'Nested thought.', signature: 'sigxyz' }, { type: 'text', text: 'Public answer' }] }] }
    ]) }), ['Checked the lock.\n\nNested thought.'], 'a native record’s thinking is read, its answer and signature are not')
    assert.deepEqual(thoughts({ reasoning_details: '{"broken' }), [])
  })

  test('a stored thought is held, kept but not drawn, until Hermes says this session’s reasoning shows', () => {
    const items = historyItems([{ role: 'user', text: 'go', timestamp: 1 }, { role: 'assistant', text: '', reasoning: 'A plan.', timestamp: 2, tool_calls: [{ id: 'a', function: { name: 'chromatic_sprite_edit', arguments: '{}' } }] }])
    const drawn = list => turnParts(deriveTurns(list)[0], null).entries.map(entry => entry.type)

    assert.deepEqual(drawn(items), ['step'])
    assert.deepEqual(drawn(settledThoughts(items, true)), ['thought', 'step'])
    assert.deepEqual(settledThoughts(items, false).map(item => item.kind), ['user', 'tools', 'end'])
  })

  const partsOf = (...items) => {
    const parts = turnParts(deriveTurns(items)[0], null)

    return { intro: parts.intro.map(item => item.text), entries: parts.entries.map(entry => `${entry.type}:${entry.tool?.name ?? entry.item.text}`), outro: parts.outro.map(item => item.text) }
  }
  const said = text => ({ kind: 'assistant', text })
  const thought = text => ({ kind: 'thought', text })
  const step = name => ({ kind: 'tools', tools: [{ id: name, name, state: 'done' }] })
  const ended = { kind: 'end', status: 'complete' }

  test('the trace holds a turn’s steps, thoughts and the words between them, in the order they happened', () => {
    assert.deepEqual(partsOf(thought('plan'), said('Starting.'), step('rom_build'), thought('check'), said('Built.')), {
      intro: [], entries: ['thought:plan', 'note:Starting.', 'step:rom_build', 'thought:check'], outro: ['Built.']
    })
  })

  test('words before anything else lead the reply, and the words after the last step or thought close it', () => {
    assert.deepEqual(partsOf(said('Sure.'), step('rom_build'), said('Half way.'), thought('now the report'), said('Built.')), {
      intro: ['Sure.'], entries: ['step:rom_build', 'note:Half way.', 'thought:now the report'], outro: ['Built.']
    })
    assert.deepEqual(partsOf(step('rom_build'), said('Half way.'), thought('still thinking')), {
      intro: [], entries: ['step:rom_build', 'note:Half way.', 'thought:still thinking'], outro: []
    }, 'while the turn works nothing moves: the words stay where they were said')
    assert.deepEqual(partsOf(step('rom_build'), said('Built.'), thought('was that all?'), ended), {
      intro: [], entries: ['step:rom_build', 'thought:was that all?'], outro: ['Built.']
    }, 'a turn that ended on a thought still closes with its last words')
    assert.deepEqual(partsOf(thought('a short answer'), said('Yes.')), { intro: [], entries: ['thought:a short answer'], outro: ['Yes.'] })
    assert.deepEqual(partsOf(said('Yes.')), { intro: ['Yes.'], entries: [], outro: [] })
    assert.deepEqual(partsOf(thought('  ')), { intro: [], entries: [], outro: [] })
  })

  test('a picture delivered in a note counts as one the turn made', () => {
    const turn = deriveTurns([thought('show it'), { kind: 'assistant', text: 'Here:\nMEDIA:assets/sprites/bird.png', at: 5 }, step('rom_build'), said('Built.')])[0]

    assert.deepEqual(madeAssets(turnParts(turn, '/g'), '/g').map(asset => asset.path), ['/g/assets/sprites/bird.png'])
  })
})()

// --- build-turn-keys ---
await (async () => {
  const { deriveTurns } = await import('#pages/build/transcript/turns.js')
  const { trackScrollPlace, placeLimit, returnToPlace } = await import('#pages/build/transcript/reading-place.js')

  test('dropping a thought from an earlier turn leaves every turn its key', () => {
    const held = { kind: 'thought', text: 'hm', held: true }
    const items = [{ kind: 'user', text: 'one' }, held, { kind: 'assistant', text: 'done' }, { kind: 'end' }, { kind: 'user', text: 'two' }, { kind: 'assistant', text: 'ok' }]
    const keys = list => deriveTurns(list).map(turn => turn.key)

    assert.deepEqual(keys(items), ['t0', 't1'])
    assert.deepEqual(keys(items.filter(item => item !== held)), keys(items))
  })

  test('a turn at work with nothing to show yet is a turn of its own, under the key its first item will have', () => {
    const ended = [{ kind: 'user', text: 'one' }, { kind: 'assistant', text: 'done' }, { kind: 'end' }]
    const keys = (list, busy) => deriveTurns(list, busy).map(turn => turn.key)

    assert.deepEqual(keys(ended, true), ['t0', 't1'])
    assert.deepEqual(deriveTurns(ended, true)[1], { key: 't1', user: null, items: [], ended: false })
    assert.deepEqual(keys([...ended, { kind: 'assistant', text: 'more' }], true), ['t0', 't1'])
    assert.deepEqual(keys(ended, false), ['t0'])
    assert.deepEqual(keys([{ kind: 'user', text: 'one' }], true), ['t0'], 'a turn that has its message is the one at work')
    assert.deepEqual(keys([], true), ['t0'], 'a conversation attached while its first turn writes')
    assert.deepEqual(keys([], false), [])
  })

  const box = (top, bottom) => ({ getBoundingClientRect: () => ({ top, bottom }) })
  // A scroller showing 100–500 px, with turns as [key, top, bottom].
  const view = turns => ({ ...box(100, 500), scrollTop: 0, querySelectorAll: () => turns.map(([key, top, bottom]) => ({ ...box(top, bottom), querySelectorAll: () => [], dataset: { turn: key } })) })
  const turns = count => Array.from({ length: count }, (_, index) => ({ key: `t${index}` }))

  test('a conversation left above its end is returned to the turn at the top of its view', () => {
    trackScrollPlace('st-a', view([['t3', -200, 40], ['t4', 60, 300], ['t5', 300, 700]]), false)
    assert.equal(placeLimit('st-a', turns(50), 40), 46, 'enough turns to draw the one they read')
    assert.equal(placeLimit('st-a', turns(6), 40), 40)

    const later = view([['t4', 400, 640], ['t5', 640, 900]])

    returnToPlace('st-a', later)
    assert.equal(later.scrollTop, 340, 'that turn is back where it was in the view, whatever was added since')
  })

  test('the turn whose end fills the top of the view is the one kept, not the next one that starts in it', () => {
    trackScrollPlace('st-d', view([['t9', -900, 320], ['t10', 320, 900]]), false)
    assert.equal(placeLimit('st-d', turns(50), 40), 41, 't9 is drawn')

    const back = view([['t9', 2000, 3220], ['t10', 3220, 3800]])

    returnToPlace('st-d', back)
    assert.equal(back.scrollTop, 2900)
  })

  test('a turn that grew shorter while away is still what the reader comes back to', () => {
    trackScrollPlace('st-c', view([['t4', -500, 900]]), false)

    const folded = view([['t4', 300, 500], ['t5', 500, 2000]])

    returnToPlace('st-c', folded)
    assert.equal(folded.scrollTop, 336, 'its last 64 px are at the top of the view, not the turn after it')
  })

  test('one followed to its end, or whose turn is gone, opens at its end', () => {
    trackScrollPlace('st-a', view([['t4', 60, 300]]), true)
    assert.equal(placeLimit('st-a', turns(50), 40), null)
    trackScrollPlace('st-b', view([['t9', 60, 300]]), false)
    assert.equal(placeLimit('st-b', turns(3), 40), null)
  })
})()

// --- build-steps ---
await (async () => {
  const { stepInfo, toolFailed } = await import('#pages/build/chat/steps.js')

  // What the engine answers for a build that ran and stopped: no `ok`, no `isError`, `success: false` in its
  // structured content, the reason in its diagnostics (seen from a real GB Studio build in the dev sandbox).
  const STOPPED = {
    result: 'Operation failed (warnings: 1; diagnostics: 1).',
    structuredContent: {
      success: false,
      builder: 'gb-studio-cli',
      diagnostics: [
        { severity: 'warning', code: 'OLD_ASSET', message: 'An asset was converted again.' },
        { severity: 'error', code: 'BUILD_TIMEOUT', message: 'The compiler exceeded the requested time limit.' }
      ]
    }
  }

  test('a build the engine says did not succeed is a failed step, live (an object) and from history (JSON text)', () => {
    assert.equal(toolFailed({ result: STOPPED }), true)
    assert.equal(toolFailed({ result: JSON.stringify(STOPPED) }), true)
  })

  test('its reason is the first error diagnostic, else the summary line', () => {
    assert.equal(stepInfo('chromatic_rom_build', STOPPED).error, 'The compiler exceeded the requested time limit.')
    const bare = { result: 'Operation failed (exit 1).', structuredContent: { success: false } }
    assert.equal(stepInfo('chromatic_rom_build', bare).error, 'Operation failed (exit 1).')
    const warned = { result: 'Operation failed (warnings: 1).', structuredContent: { success: false, diagnostics: [{ severity: 'warning', message: 'An asset was converted again.' }] } }
    assert.equal(stepInfo('chromatic_rom_build', warned).error, 'Operation failed (warnings: 1).', 'a warning is not the reason')
  })

  test('a build that succeeded, or a result without structured content, is not a failure', () => {
    const built = { result: 'Completed (warnings: 1).', structuredContent: { success: true, diagnostics: [{ severity: 'warning', message: 'x' }] } }
    assert.equal(toolFailed({ result: built }), false)
    assert.equal(stepInfo('chromatic_rom_build', built).error, null)
    assert.equal(toolFailed({ result: { ok: true } }), false)
  })

  test('the plugin’s own failures still count as before', () => {
    assert.equal(toolFailed({ result: { ok: false, error: 'folder exists' } }), true)
    assert.equal(toolFailed({ result: { isError: true, error: 'no' } }), true)
    assert.equal(toolFailed({ error: 'gateway error' }), true)
  })

  test('a several-asset import keeps every imported image, and a step shows each of them', async () => {
    const { stepImages } = await import('#pages/build/transcript/step-words.js')
    const imported = { structuredContent: { imported: [{ assetPath: 'assets/sprites/coin.png' }, { assetPath: 'assets/sprites/boss.png' }, {}], count: 3 } }
    const info = stepInfo('chromatic_asset_import', imported)
    assert.deepEqual(info.assetPaths, ['assets/sprites/coin.png', 'assets/sprites/boss.png'])
    assert.equal('assetPaths' in stepInfo('chromatic_asset_import', { structuredContent: { assetPath: 'assets/sprites/coin.png' } }), false, 'one asset keeps the plain field')
    assert.deepEqual(stepImages({ state: 'done', name: 'chromatic_asset_import', info }, '/home/u/games/Frog'), ['/home/u/games/Frog/assets/sprites/coin.png', '/home/u/games/Frog/assets/sprites/boss.png'])
  })

  test('an import step names art, music, sound or assets by the kinds it imports, and shows no audio file as an image', async () => {
    const { stepImages, stepWords } = await import('#pages/build/transcript/step-words.js')
    const step = args => stepWords({ name: 'chromatic_asset_import', state: 'done', args })
    assert.deepEqual(step({ kind: 'music', assetPath: 'assets/music/theme.uge' }), ['Adding music to the game', 'Added music to the game'])
    assert.deepEqual(step({ assets: [{ kind: 'sound' }, { kind: 'sound' }] }), ['Adding sound to the game', 'Added sound to the game'])
    assert.deepEqual(step({ assets: [{ kind: 'sound' }, { kind: 'music' }] })[1], 'Added music and sound to the game')
    assert.deepEqual(step({ assets: [{ kind: 'music' }, { kind: 'sprite' }] })[1], 'Added assets to the game')
    assert.deepEqual(step({ assets: [{ kind: 'background' }, { kind: 'sprite' }] })[1], 'Added art to the game')
    assert.deepEqual(step({})[1], 'Added art to the game')
    const info = stepInfo('chromatic_asset_import', { structuredContent: { imported: [{ assetPath: 'assets/music/theme.uge' }, { assetPath: 'assets/sounds/blip.wav' }], count: 2 } })
    assert.deepEqual(stepImages({ state: 'done', name: 'chromatic_asset_import', info }, '/home/u/games/Frog'), [])
  })

  const { turnBuilt } = await import('#pages/build/transcript/turns.js')
  const turnOf = (...tools) => ({ key: 't', user: null, items: [{ kind: 'tools', tools: tools.map(([name, state], index) => ({ id: `s${index}`, name, state })) }] })

  test('a turn whose last compile stopped did not build the game, even after an earlier compile in it succeeded', () => {
    assert.equal(turnBuilt(turnOf(['chromatic_rom_build', 'done'])), true)
    assert.equal(turnBuilt(turnOf(['chromatic_rom_build', 'done'], ['chromatic_rom_build', 'failed'])), false)
    assert.equal(turnBuilt(turnOf(['chromatic_rom_build', 'failed'], ['chromatic_rom_build', 'done'])), true)
    assert.equal(turnBuilt(turnOf(['chromatic_present_game', 'done'])), true, 'a presentation alone still plays the build there is')
  })

  test('a conversation works in the project its project step made, not in a folder another step named', async () => {
    const { rootOf } = await import('#pages/build/transcript/project-root.js')
    const tools = (...steps) => [{ kind: 'tools', tools: steps.map(([name, projectRoot]) => ({ name, info: { projectRoot } })) }]
    assert.equal(rootOf(null, tools(['chromatic_toolchain_doctor', '/home/u/.hermes/hermretro/.cache/runtime'], ['chromatic_project_create', '/home/u/games/Pond'])), '/home/u/games/Pond')
    assert.equal(rootOf(null, tools(['chromatic_toolchain_doctor', '/home/u/.hermes/hermretro/.cache/runtime'])), null)
    assert.equal(rootOf({ projectRoot: '/home/u/games/Frog' }, tools(['chromatic_project_create', '/home/u/games/Pond'])), '/home/u/games/Frog')
  })

  test('a presentation keeps whether it was unfinished, and why', () => {
    const shown = {
      ok: true,
      studio: { note: 'Try the lamp' },
      unfinished: { request: 'Show me now', notVerified: ['T1 has no result on this ROM.'], notCurrent: 'Game files changed after the playable copy was made.' }
    }

    assert.deepEqual(stepInfo('chromatic_present_game', shown).unfinished, {
      reason: 'Show me now', notVerified: ['T1 has no result on this ROM.'], notCurrent: 'Game files changed after the playable copy was made.'
    })
    assert.equal(stepInfo('chromatic_present_game', { ok: true, studio: {} }).unfinished, null)
    assert.equal(stepInfo('chromatic_present_game', { ...shown, ok: false }).unfinished, null, 'a refused presentation showed nothing')
  })
})()

test('only confirmed compiler results count, in live events and restored history', async () => {
  const { reduceChat } = await import('#pages/build/chat/reducer.js')
  const { historyItems } = await import('#pages/build/chat/history.js')
  const { deriveTurns, buildHistory, turnBuilt } = await import('#pages/build/transcript/turns.js')
  const status = items => {
    const turns = deriveTurns(items)
    return [buildHistory(turns)[0]?.state, turnBuilt(turns[0])]
  }
  const start = { runtime: 'live', busy: true, items: [{ kind: 'user', text: 'game' }], turn: 'this' }
  const tool = { name: 'chromatic_rom_build', tool_id: 'f' }
  const active = reduceChat(start, { type: 'tool.start', payload: tool })
  const end = (chat, payload) => reduceChat(chat, { type: 'message.complete', payload })
  assert.equal(end(active, { turn_id: 'previous' }), active)
  assert.deepEqual(status(end(active).items), ['unknown', false])
  assert.deepEqual(status(end(active, { status: 'cancelled' }).items), ['unknown', false])
  for (const [result, state] of [['Completed.', 'unknown'], [{ ok: false }, 'failed'], [{ ok: true }, 'built']]) {
    const finished = reduceChat(active, { type: 'tool.complete', payload: { ...tool, result } })
    assert.deepEqual(status(end(finished).items), [state, state === 'built'])
    const history = historyItems([{ role: 'user', content: 'game', user_submission_id: 'mine' },
      { role: 'tool', tool_call_id: 'f', name: tool.name, content: JSON.stringify(result) }])
    assert.equal(history[0].submission, 'mine')
    assert.deepEqual(status(history), [state, state === 'built'])
  }
})

test('streaming reuses completed turns and builds until a source row changes', async () => {
  const { deriveTurns, buildHistory } = await import('#pages/build/transcript/turns.js')
  const items = [{ kind: 'user', text: 'Game' }, { kind: 'tools', tools: [{ name: 'chromatic_rom_build', state: 'done' }] }, { kind: 'end' }]
  const before = deriveTurns(items)
  const original = buildHistory(before)
  const after = deriveTurns([...items, { kind: 'thought', text: 'next' }], true)
  assert.equal(before[0], after[0])
  assert.equal(buildHistory(after)[0], original[0])
  const changed = deriveTurns([items[0], { kind: 'tools', tools: [{ name: 'chromatic_rom_build', state: 'failed' }] }, items[2]])
  assert.notEqual(before[0], changed[0])
  assert.equal(buildHistory(changed)[0].state, 'failed')
})
