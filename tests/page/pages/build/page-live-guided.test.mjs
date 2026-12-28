import assert from 'node:assert/strict'

import { frogPost, resumeConversation, toolCall } from '../../frog-post-fixture.mjs'
import { runScenario } from '../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  let plan = {
    live: true, guided: true, continuous: true, ahead: true, building: true, review: 0,
    all: ['level', 'sound'], delegated: [], approved: [], shown: null, questions: [], subjects: [],
    openTopics: [], cards: {}, sheet: [], tasks: [], decisions: [], history: [], audio: {}, picked: {}
  }
  const game = frogPost({ session: { storedId: 'st-frog' }, stages: plan })
  buildScenario({ selected: game.id })
  scenario.games = answered({ games: [game], device: { hardwareEnabled: false, skipped: true } })
  const log = []
  let planReads = 0
  const resume = resumeConversation(() => [{ role: 'user', content: 'Deliver letters in a storm', timestamp: 1000 }])
  scenario.byMethod['session.resume'] = params => ({ ...resume(params), running: true })
  scenario.byMethod['session.steer'] = ({ text }) => { log.push(text); return { status: 'queued' } }
  scenario.byMethod['plugin.hermretro.build'] = params => {
    if (params.action === 'plan') {
      planReads += 1
      return { ok: true, plan }
    }
    if (params.action === 'preferences') {
      log.push(['preferences', params.topics, params.finish])
      plan = { ...plan, openTopics: params.topics ?? plan.openTopics, finish: params.finish, review: plan.review + 1 }
    }
    if (params.action === 'answer') {
      log.push(['answer', params.answers])
      plan = { ...plan, review: plan.review + 1, building: true, questions: [], openTopics: [] }
    }
    return { ok: true }
  }
  const view = await mount(page)
  await settle(60)
  const find = selector => view.node.querySelector(selector)
  const press = async label => {
    await act(async () => find('[aria-label="' + label + '"]').click())
    await settle(30)
  }
  await press('Game design')
  check('a new game has steering controls before any decision exists', () => {
    assert.ok(find('[aria-label="New topic"]'))
    assert.doesNotMatch(view.node.textContent, /Approve brief|Game brief|Question 1/)
  })
  await typeInto(find('[aria-label="New topic"]'), 'Narrator')
  await press('Add topic')
  await press('Delegate Narrator')
  await click('Finish for me', find('.cs-gd-design'))
  await settle(20)
  await click('Resume choices', find('.cs-gd-design'))
  await settle(20)
  check('reserving, delegating and resuming during work make no chat requests', () => {
    assert.deepEqual(log, [
      ['preferences', ['Narrator'], false], ['preferences', [], false],
      ['preferences', undefined, true], ['preferences', undefined, false]
    ])
  })
  await press('Close game design')
  plan = {
    ...plan, building: false, review: plan.review + 1, subjects: ['Weather'], questions: ['How should the storm arrive?'],
    choices: [[
      { name: 'Radio', note: 'An early warning', line: 'Gale due at noon.', recommended: true },
      { name: 'Surprise', note: 'An urgent delivery', line: 'Run! The levee broke!' }
    ]]
  }
  const { id, function: call } = toolCall('t1', 'chromatic_plan_ask', {})
  for (const type of ['tool.start', 'tool.complete']) {
    await act(async () => emit({ type, session_id: 'rt-of-st-frog', payload: {
      turn_id: 'T1', tool_id: id, name: call.name, args: {}, result: '{"ok":true}'
    } }))
  }
  await settle(200)
  const card = find('.cs-gd-questions')
  check('one real writing decision arrives while work is running', () => {
    assert.match(card.textContent, /Gale due at noon/)
    assert.doesNotMatch(card.textContent, /Question 1|1 of 1/)
    assert.ok(card.querySelector('.go').disabled)
  })
  await act(async () => card.querySelectorAll('.cs-gd-option')[1].click())
  await click('Send', card)
  await settle(40)
  check('one answer is persisted and steered back as one short reply', () => {
    assert.deepEqual(log.slice(4), [['answer', [1]], 'My picks\n1. Surprise'])
  })
  const step = async (toolId, result) => {
    for (const type of ['tool.start', 'tool.complete']) {
      await act(async () => emit({ type, session_id: 'rt-of-st-frog', payload: {
        turn_id: 'T1', tool_id: toolId, name: 'chromatic_emulator_step', args: {}, result
      } }))
    }
    await settle(200)
  }
  // The first activity after a player reply always refreshes the turn.
  await step('resume', '{"structuredContent":{"advancedFrames":10}}')
  const beforeStep = planReads
  await step('t2', '{"structuredContent":{"advancedFrames":40}}')
  check('ordinary emulator input adds no plan requests', () => assert.equal(planReads, beforeStep))
  plan = {
    ...plan, review: plan.review + 1, building: false, shown: 'level', cards: { level: { tuning: [] } }
  }
  await step('t3', JSON.stringify({ _multimodal: true, text_summary: '{"guidedPlaytest":true}' }))
  check('a verified sample opens the playtest invitation during the turn', () => {
    assert.match(find('.cs-gd-invite').textContent, /Playable build/)
    assert.equal(planReads, beforeStep + 1)
  })
})
