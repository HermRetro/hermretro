import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isCurrent } from '../../../../page/pages/build/viewer/pieces.js'
import { registerAliases } from '../../aliases.mjs'

registerAliases()

// --- build-helper-pick ---
await (async () => {
  const { rosterHelpers } = await import('#pages/build/chat/helpers.js')
  const { historyItems } = await import('#pages/build/chat/history.js')
  const { reduceChat } = await import('#pages/build/chat/reducer.js')
  const { BUILD_HELPER_PANEL, openHelperPanel } = await import('#pages/build/chat/store.js')
  const { findHelper, helperGroups } = await import('#pages/build/transcript/helpers/helper-groups.js')
  const { deriveTurns } = await import('#pages/build/transcript/turns.js')

  const GOALS = ['Draw the lantern room and cover', 'Write the three letters', 'Compose the lighthouse tune']
  const dispatched = { status: 'dispatched', mode: 'background', count: 3, delegation_id: 'dl-1', goals: GOALS, subagent_ids: ['sa-0', 'sa-1', 'sa-2'] }
  const refusedFirst = { ...dispatched, count: 1, goals: [GOALS[1], GOALS[1]], subagent_ids: ['sa-1'], refused: [{ task_index: 0, status: 'error', error: 'No route for this model' }] }
  const twice = { tasks: [{ goal: GOALS[1] }, { goal: GOALS[1] }] }
  const toolCall = (id, name, args) => ({ id, function: { name, arguments: JSON.stringify(args) } })
  const spawnTurn = (n, callId, args, result) => [
    { role: 'user', content: `Part ${n} of the lighthouse game`, timestamp: n * 10 },
    { role: 'assistant', content: '', timestamp: n * 10 + 1, tool_calls: [toolCall(callId, 'delegate_task', args)] },
    ...(result ? [{ role: 'tool', tool_call_id: callId, content: JSON.stringify(result), timestamp: n * 10 + 2 }] : [])
  ]
  const groupsOf = (items, helpers = {}) => helperGroups(deriveTurns(items), helpers)
  const rows = byTurn => [...byTurn.values()].flatMap(group => group.helpers)
  const pick = helper => {
    openHelperPanel('st-1', helper)
    return BUILD_HELPER_PANEL.get()
  }
  const said = helper => helper && [helper.id, helper.status, helper.summary]

  test('the open panel’s helper is found again when the transcript is read again (a reconnect)', () => {
    const live = result => {
      let chat = { items: [{ kind: 'user', text: 'Part 1 of the lighthouse game', at: 10 }], busy: false, segments: {} }

      chat = reduceChat(chat, { type: 'message.start', payload: { turn_id: 'T1' } })
      chat = reduceChat(chat, { type: 'tool.start', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', args: twice } })

      return reduceChat(chat, { type: 'tool.complete', payload: { turn_id: 'T1', tool_id: 'd1', name: 'delegate_task', result: JSON.stringify(result) } })
    }
    const reread = result => groupsOf(historyItems(spawnTurn(1, 'd1', twice, result)))
    const named = pick(rows(groupsOf(live(dispatched).items))[1])

    assert.equal(findHelper(reread(dispatched), named)?.id, 'sa-1', 'by its subagent id')

    // A helper with no id: by its call and task, though its step's id is a history one now.
    const unnamed = rows(groupsOf(live(refusedFirst).items))[0]
    const found = findHelper(reread(refusedFirst), pick(unnamed))

    assert.deepEqual([found?.index, found?.status], [0, 'failed'])
    assert.notEqual(found.key, unnamed.key)
  })

  test('after Hermes trims older history, the open panel keeps its own helper or closes, never another’s', () => {
    const first = spawnTurn(1, 'call-a', { goal: GOALS[0] }, { ...dispatched, delegation_id: 'dl-a', goals: [GOALS[0]], subagent_ids: ['sa-a'] })
    // A foreground batch whose first task Hermes refused: its result names no delegation.
    const refused = spawnTurn(2, 'call-b', { tasks: [{ goal: GOALS[1] }, { goal: GOALS[2] }] }, {
      results: [{ task_index: 0, status: 'error', error: 'No route for this model' }, { task_index: 1, status: 'completed', summary: 'The tune', subagent_id: 'sa-b' }]
    })
    // A later spawn of the same first goal, still working: its Stop would stop it.
    const working = spawnTurn(3, 'call-c', { goal: GOALS[1] }, { ...dispatched, delegation_id: 'dl-c', goals: [GOALS[1]], subagent_ids: ['sa-c'] })
    const roster = rosterHelpers({}, [{ subagent_id: 'sa-c', goal: GOALS[1], delegation_id: 'dl-c', status: 'running' }])
    const reread = (...turns) => groupsOf(historyItems(turns.flat()), roster)
    const picked = rows(reread(first, refused, working))[1]
    const panel = pick(picked)

    assert.deepEqual(said(picked), [null, 'failed', 'No route for this model'])
    assert.deepEqual(said(findHelper(reread(refused, working), panel)), said(picked), 'the oldest spawn trimmed: still the refused task')
    assert.equal(findHelper(reread(working), panel), null, 'its own spawn trimmed too: the panel closes')

    // A call id a provider used again: its goal tells the spawns apart, and the same task twice is no one's.
    const again = goal => spawnTurn(4, 'call-b', { goal }, { results: [{ task_index: 0, status: 'completed', summary: 'Again', subagent_id: 'sa-d' }] })

    assert.deepEqual(said(findHelper(reread(refused, working, again(GOALS[0])), panel)), said(picked))
    assert.equal(findHelper(reread(refused, working, again(GOALS[1])), panel), null)
  })
})()

// --- build-history-answers ---
await (async () => {
  const { answered, answersSoon } = await import('#pages/build/chat/history-answers.js')
  const { patchChat } = await import('#pages/build/chat/store.js')

  const build = { name: 'chromatic_rom_build', state: 'unknown' }
  const other = { name: 'terminal', state: 'done' }
  const items = () => [{ kind: 'user', text: 'go' }, { kind: 'thought', text: 'hm', held: true }, { kind: 'tools', tools: [build, other] }]

  test('nothing known leaves the history as it is', () => {
    const history = items()

    assert.ok(answered(history, { shown: null, confirmed: new Map() }) === history)
  })

  test('thoughts are drawn or dropped once their flag is known', () => {
    assert.deepEqual(answered(items(), { shown: true, confirmed: new Map() })[1], { kind: 'thought', text: 'hm', held: false })
    assert.deepEqual(answered(items(), { shown: false, confirmed: new Map() }).map(item => item.kind), ['user', 'tools'])
  })

  test('a confirmed build is done, also in a transcript that has grown since', () => {
    const grown = [...items(), { kind: 'assistant', text: 'more' }]
    const settled = answered(grown, { shown: null, confirmed: new Map([[build, 'exact']]) })

    assert.deepEqual(settled[2].tools.map(tool => tool.state), ['done', 'done'])
    assert.equal(settled[2].tools[0].info.buildRef, 'exact')
    assert.ok(settled[2].tools[1] === other); assert.ok(settled[1] === grown[1]); assert.equal(build.state, 'unknown')
  })

  const flush = () => new Promise(resolve => setImmediate(resolve))

  function waiting(stored, answers) {
    const wait = { drawn: false }

    void answersSoon(stored, answers).then(() => { wait.drawn = true })

    return wait
  }

  test('an opening conversation is drawn as soon as a turn starts in it, and not for another conversation', async context => {
    context.mock.timers.enable({ apis: ['setTimeout'] })
    const wait = waiting('st-busy', [new Promise(() => {})])

    patchChat('st-other', chat => ({ ...chat, busy: true }))
    await flush()
    assert.equal(wait.drawn, false)
    patchChat('st-busy', chat => ({ ...chat, busy: true }))
    await flush()
    assert.equal(wait.drawn, true)
  })

  test('else once its last answer is in', async context => {
    context.mock.timers.enable({ apis: ['setTimeout'] })
    const [first, last] = [Promise.withResolvers(), Promise.withResolvers()]
    const wait = waiting('st-idle', [first.promise, last.promise])

    first.resolve({ shown: true, confirmed: new Map() })
    await flush()
    assert.equal(wait.drawn, false)
    last.resolve({ shown: null, confirmed: new Map() })
    await flush()
    assert.equal(wait.drawn, true)
  })

  test('else after its wait', async context => {
    context.mock.timers.enable({ apis: ['setTimeout'] })
    const wait = waiting('st-slow', [new Promise(() => {})])

    context.mock.timers.tick(399)
    await flush()
    assert.equal(wait.drawn, false)
    context.mock.timers.tick(1)
    await flush()
    assert.equal(wait.drawn, true)
  })
})()

// --- build-settle-entries ---
await (async () => {
  const { firstSend, settleEntries } = await import('#pages/build/transcript/reading-place.js')

  test('a conversation that opens ends every entry animation and no other', () => {
    const animations = ['old', 'new', 'spinner'].map(target => ({
      animationName: target === 'spinner' ? 'cs-b-spin' : 'cs-b-in', effect: { target }, finished: false,
      finish() { this.finished = true }
    }))

    settleEntries({ getAnimations: () => animations })
    assert.deepEqual(animations.filter(animation => animation.finished).map(animation => animation.effect.target), ['old', 'new'])
    settleEntries(null)
  })

  test('only the one message that opened an empty conversation a moment ago arrives', () => {
    const sent = { kind: 'user', at: 9_500, submission: 'a' }

    assert.equal(firstSend([sent], 10_000), true)
    assert.equal(firstSend([{ ...sent, at: 5_000 }], 10_000), false)
    assert.equal(firstSend([{ kind: 'user', at: 9_500 }], 10_000), false)
    assert.equal(firstSend([{ kind: 'user', at: 1 }, { kind: 'assistant', at: 2 }, { ...sent, followup: true }], 10_000), false)
    assert.equal(firstSend([], 10_000), false)
  })
})()

// --- build-report ---
await (async () => {
  const { mergeUnfinished, normalizeReport, normalizeUnfinished, reportLines } = await import('#pages/build/chat/report.js')

  test('a V3 report keeps its full title and summary through the last Unicode character', () => {
    const title = 't'.repeat(79) + '🧭'
    const summary = 's'.repeat(511) + '🧭'
    for (const extra of ['', 'x']) {
      const report = normalizeReport({ title: title + extra, summary: summary + extra })
      assert.equal(report.title, title)
      assert.equal(report.summary, summary)
    }
  })

  test('the full server allowance for changes, results and linked questions survives the card', () => {
    const text = 'x'.repeat(319) + '🧭'
    const tested = Array(8).fill(text)
    const changes = [{ kind: 'changed', text }]
    const untested = ['a'.repeat(319) + '🧭']
    const notes = ['n'.repeat(161), text, 's'.repeat(320)]
    const questions = [{ check: untested[0], question: 'Sound?', works: 'Yes', issues: ['Quiet'] }]
    const report = normalizeReport({ title: 'Compass', tested, changes, untested, questions, notes })
    assert.deepEqual(report.untested, untested)
    assert.deepEqual(report.notes, notes)
    assert.deepEqual(report.questions, questions)
    assert.deepEqual(report.changes, changes.map(change => ({ ...change, asset: null })))
    assert.deepEqual(report.tested, tested)
    assert.deepEqual(normalizeReport({ title: 'Cap', tested: Array(9).fill(text + 'x') }).tested, tested)
    assert.deepEqual(normalizeReport({ title: 'Cap', notes: Array(4).fill(text + 'x') }).notes, Array(3).fill(text))
  })

  test('test-plan checks stay structured; the card lists passed, failed and untested ones apart', () => {
    const report = normalizeReport({
      title: 'Seeds and gates',
      summary: 'The gate opens with three seeds.',
      tested: ['Hop around'],
      untested: ['Sound'],
      checks: [
        { id: 'T1', text: 'Title shows', result: 'passed' },
        { id: 'T2', text: 'Gate stays shut', result: 'failed' },
        { id: 'T3', text: 'One run to the ending', result: 'not run' },
        { id: 'AUD1', text: 'Seed chime', result: 'needs review' },
        { id: 'GATE-12B', text: 'Gate key', result: 'blocked' },
        { id: 'T4', text: 'Odd result', result: 'maybe' },
        { id: '', text: 'No id', result: 'passed' },
        'T5'
      ],
      difficulty: '  Finished in one run; the last room took 3 tries. '
    })

    assert.deepEqual([report.tested, report.untested], [['Hop around'], ['Sound']])
    assert.deepEqual(report.checks.map(check => [check.id, check.result]), [['T1', 'passed'], ['T2', 'failed'], ['T3', 'not run'], ['AUD1', 'needs review'], ['GATE-12B', 'blocked'], ['T4', 'not run']])
    assert.deepEqual(reportLines(report), {
      tested: ['Hop around', 'T1 · Title shows'],
      failed: ['T2 · Gate stays shut'],
      untested: ['Sound', 'T3 · One run to the ending', 'AUD1 · Seed chime (needs review)', 'GATE-12B · Gate key (blocked)', 'T4 · Odd result']
    })
    assert.equal(report.difficulty, 'Finished in one run; the last room took 3 tries.')
  })

  test('a report holds as many checks as the backend allows', () => {
    const checks = Array.from({ length: 120 }, (_, index) => ({ id: `T${index + 1}`, text: 'Step', result: 'passed' }))

    assert.equal(normalizeReport({ title: 'Long', summary: 'Many checks.', checks }).checks.length, 100)
  })

  test('a report without checks or difficulty keeps its own lines', () => {
    const report = normalizeReport({ title: 'Robin', summary: 'It flies.', tested: ['Flap'] })

    assert.deepEqual([report.tested, report.untested, report.checks, report.difficulty], [['Flap'], [], [], null])
    assert.deepEqual(reportLines(report), { tested: ['Flap'], failed: [], untested: [] })
  })

  test('an unfinished report keeps its reason and what was not verified, and a presentation adds its own', () => {
    const report = normalizeReport({
      title: 'Lantern', summary: 'A lamp.', unfinished: '  The user asked to see it. ', notVerified: ['T1 has no result on this ROM.', '', 7]
    })
    const shown = normalizeUnfinished('The user asked to see it.', ['T1 has no result on this ROM.', 'F1 failed on this ROM.'], 'Game files changed after the playable copy was made.')

    assert.deepEqual(report.unfinished, { reason: 'The user asked to see it.', notVerified: ['T1 has no result on this ROM.'], notCurrent: null })
    assert.equal(normalizeReport({ title: 'Robin', summary: 'It flies.' }).unfinished, null)
    assert.equal(normalizeUnfinished('  ', ['x']), null, 'no reason: not unfinished')
    assert.deepEqual(mergeUnfinished(report.unfinished, shown), {
      reason: 'The user asked to see it.',
      notVerified: ['T1 has no result on this ROM.', 'F1 failed on this ROM.'],
      notCurrent: 'Game files changed after the playable copy was made.'
    })
    assert.equal(mergeUnfinished(null, null), null)
  })

  const { buildCardArt } = await import('#pages/build/transcript/build-card.js')

  test('a result lists the pictures its report leaves out as the turn left them, and a turn without a report as they are now', () => {
    const root = '/g'
    const turn = { assets: [{ path: '/g/assets/sprites/bot.png', kind: 'Sprite' }, { path: '/g/assets/backgrounds/sky.png', kind: 'Background' }], replies: [], end: { at: 9000 } }
    const versions = parts => buildCardArt(parts, root).changes.map(change => [change.text, change.image.version])

    assert.deepEqual(versions({ ...turn, report: { changes: [{ kind: 'changed', text: 'A brighter bot', asset: 'assets/sprites/bot.png' }] }, reportAt: 5000 }), [
      ['A brighter bot', 'reply:5000'],
      ['sky.png', 'reply:9000']
    ])
    assert.deepEqual(versions({ ...turn, report: { title: 'A brighter bot' }, reportAt: 5000 }), [['bot.png', 'reply:9000'], ['sky.png', 'reply:9000']], 'a report without a list of changes')
    assert.deepEqual(versions({ ...turn, report: null }), [['bot.png', 'card'], ['sky.png', 'card']])
  })
})()

// --- page-build-current-version ---
await (async () => {
  const marked = id => ({ versions: [{ id: '100', current: false }, { id, current: true }] })

  test('the version marked current is current', () => {
    assert.equal(isCurrent({ versionId: '200' }, marked('200')), true)
  })

  test('a live file rewritten with the same bytes as its last kept copy is current', () => {
    assert.equal(isCurrent({ versionId: '300' }, marked('200')), true)
  })

  test('an earlier or older picture is not current', () => {
    assert.equal(isCurrent({ versionId: '100', earlier: true }, marked('200')), false)
    assert.equal(isCurrent({ versionId: '100' }, marked('200')), false)
  })

  test('nothing is current before the info arrives or when the file is gone', () => {
    assert.equal(isCurrent({ versionId: '200' }, null), false)
    assert.equal(isCurrent({ versionId: '200' }, { ok: false }), false)
    assert.equal(isCurrent(null, marked('200')), false)
  })
})()
