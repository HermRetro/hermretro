import assert from 'node:assert/strict'

import { frogPost, resumeConversation, toolCall } from '../../frog-post-fixture.mjs'
import { runScenario } from '../../harness.mjs'

const PIXEL = 'data:image/png;base64,iVBORw0KGgo='
const STAGES = ['brief', 'style', 'art', 'level', 'levels', 'presentation']
const brief = { title: 'Frog Post', summary: 'Deliver letters.', plays: ['Hop'], details: [], controls: [] }
const options = ['Dusk', 'Noon', 'Night'].map(name => ({ name, image: PIXEL }))
const clip = digest => ({ digest, samples: 2, peaks: [25, 100] })

await runScenario(async ({ act, answered, buildScenario, check, click, ctx, dom, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
  holdTimers()
  let review = 1
  const session = fields => ({
    all: STAGES, guided: true, ahead: true, delegated: [], audio: {}, approved: ['brief'], shown: null, review: ++review, questions: [],
    building: false, sheet: [], cards: { brief }, picked: {}, tasks: [], ...fields
  })
  let plan = session()
  const frog = frogPost({ session: { storedId: 'st-frog' }, stages: plan })
  buildScenario({ selected: 'pending:st-frog' })
  let created = false
  const shelf = fields => answered({
    games: created ? [{ ...frog, ...fields }] : [],
    pending: created ? [] : [{ storedId: 'st-frog', name: frog.title, stages: plan }],
    device: { hardwareEnabled: false, skipped: true }
  })
  scenario.games = shelf()
  const log = []
  let refusal = null
  const resume = resumeConversation(() => [{ role: 'user', content: 'a frog delivers the post', timestamp: 1000 }])
  scenario.byMethod['session.resume'] = params => ({ ...resume(params), running: true })
  scenario.byMethod['prompt.submit'] = params => { log.push(['submit', params.text]); return { status: 'streaming' } }
  const steer = params => { log.push(['steer', params.text]); return { status: 'queued' } }
  scenario.byMethod['session.steer'] = steer
  scenario.byMethod['plugin.hermretro.build'] = params => {
    if (params.action === 'plan') return { ok: true, plan }
    if (!['approve', 'withdraw', 'answer'].includes(params.action)) return { ok: true }
    if (refusal) return refusal
    log.push(params.action === 'answer' ? ['answer', params.review, params.answers] : [params.action, params.review])
    plan = session({ approved: plan.approved, cards: plan.cards })
    return { ok: true }
  }
  const view = await mount(page)
  await settle(60)
  const find = selector => view.node.querySelector(selector)
  const press = async (text, scope = find('.cs-gd-review')) => { await click(text, scope); await settle() }
  const event = (type, payload) => act(async () => emit({ type, session_id: 'rt-of-st-frog', payload }))
  let step = 0
  const tool = async (name, args = {}, result = { ok: true }) => {
    const { id, function: call } = toolCall(`t${++step}`, name, args)
    await event('tool.start', { turn_id: 'T1', tool_id: id, name: call.name, args })
    await event('tool.complete', { turn_id: 'T1', tool_id: id, name: call.name, result: JSON.stringify(result) })
  }
  const show = async fields => {
    plan = session(fields)
    scenario.games = shelf({ stages: plan, rom: { sha256: 'frog1' }, web: { sha256: 'frog1', builtAt: 2100 } })
    await tool('chromatic_plan_review', { stage: fields.shown })
    await settle(200)
  }
  const users = () => [...view.node.querySelectorAll('.cs-b-turn .cs-b-user')].map(row => row.textContent)

  await event('message.start', { turn_id: 'T1' })
  await show({ continuous: true, building: true, openTopics: ['Pond design', 'Jump feel'] })
  await press('Jump feel')
  check('a reserved topic can steer the running turn without mutating a decision', () => {
    assert.deepEqual(log, [['steer', 'Ask me about Jump feel now with examples from my game.']])
    assert.match(find('.cs-gd-topics').textContent, /Pond designJump feel/)
  })
  log.length = 0
  const routes = [
    { name: 'Islands', note: 'Hop around two loops.', image: PIXEL, width: 96, height: 64 },
    { name: 'Banks', note: 'Follow the river.', image: PIXEL, width: 96, height: 64 }
  ]
  const offerRoutes = async () => {
    plan = session({
      continuous: true, questions: ['Which route?'], choices: [routes],
      openTopics: ['Route design', 'Jump feel'], subjects: ['Route design']
    })
    scenario.games = shelf({ stages: plan })
    await tool('chromatic_plan_ask', { questions: plan.questions, topics: plan.subjects })
    await settle(200)
  }
  await offerRoutes()
  check('a new design question appears in the running turn without a request from the player', () => {
    assert.match(find('.cs-gd-review').textContent, /Which route\?/)
    assert.deepEqual(log, [])
  })
  await act(async () => find('.cs-gd-option:nth-child(2)').click())
  await tool('write_file', { path: '/game/art/glow.py' })
  await settle(200)
  check('independent work preserves the selected route', () => assert.match(find('.cs-gd-option[aria-pressed=true]').textContent, /Banks/))
  created = true
  scenario.games = shelf({ stages: plan })
  await view.rerender()
  await settle(200)
  check('the same decision keeps its pick when the project replaces its pending chat', () => {
    assert.match(find('.cs-gd-option[aria-pressed=true]')?.textContent ?? '', /Banks/)
  })
  await offerRoutes()
  check('a fresh review with the same labels starts without a pick', () => {
    assert.ok(!find('.cs-gd-option[aria-pressed=true]'))
    assert.ok(find('.cs-gd-questions .go').disabled)
    assert.deepEqual(log, [])
  })
  await act(async () => find('.cs-gd-option:nth-child(2)').click())
  await press('Send')
  check('one pick reaches the active agent without copying the examples into chat', () => {
    assert.deepEqual(log, [['answer', review - 1, [1]], ['steer', 'My picks\n1. Banks']])
    assert.ok(!find('.cs-gd-review'))
  })
  log.length = 0
  await show({ shown: 'style', cards: { brief, style: { options } } })
  check('a card appears while the agent is still working', () => assert.match(find('.cs-gd-review').textContent, /Art style/))
  await act(async () => find('.cs-b-pm-shot:nth-child(2)').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })))
  await tool('write_file', { path: '/game/src/main.c' })
  check('later work leaves the choice in place', () => assert.match(find('.cs-gd-review').textContent, /Use Noon/))
  await press('Use Noon')
  check('an approval reaches the running turn', () => {
    assert.deepEqual(log, [['approve', review - 1], ['steer', 'Approved: style (Noon).']])
    assert.ok(!find('.cs-gd-review'))
    assert.match(users().at(-1), /Approved: style \(Noon\)/)
  })

  log.length = 0
  await show({ shown: 'levels', approved: ['brief', 'style', 'art', 'level'], cards: { brief, levels: { options: options.slice(0, 1) } } })
  await press('Request changes')
  await typeInto(find('.cs-gd-review textarea'), 'Add a pond')
  const kept = () => {
    assert.deepEqual(log, [])
    assert.equal(find('.cs-gd-review textarea').value, 'Add a pond')
    assert.ok(!find('.cs-b-queued'))
  }
  const stale = { ok: false, code: 'STALE', error: 'That review is no longer current.' }
  let refuse
  refusal = new Promise(resolve => { refuse = () => resolve(stale) })
  await press('Send')
  await event('message.complete', { text: 'Maps drawn.' })
  await settle(50)
  check('nothing is sent while the card is being taken back, even as the turn ends', () => assert.deepEqual(log, []))
  await act(async () => refuse())
  await settle(50)
  check('a change to a card that moved on is not sent and stays written', kept)
  refusal = null
  await event('message.start', { turn_id: 'T1' })
  const { set } = ctx.storage
  ctx.storage.set = () => { throw new Error('full') }
  await press('Send')
  check('a change that cannot be kept leaves the card open', kept)
  ctx.storage.set = set
  await press('Send')
  check('a change takes the card back before it reaches the agent', () => {
    assert.deepEqual(log, [['withdraw', review - 1], ['steer', 'Add a pond']])
    assert.ok(!find('.cs-gd-review'))
  })

  log.length = 0
  const sounds = {
    music: [{ name: 'Dawn', scene: 'Pond', solo: clip('dawn') }],
    effects: ['Hop', 'Dive'].map(name => ({ name, scene: 'Pond', inGame: clip(name) }))
  }
  await tool('chromatic_rom_build', {}, { structuredContent: { success: true } })
  await show({ shown: 'level', approved: ['brief', 'style', 'art'], cards: { brief, level: { name: 'Home Pond', playtest: [], sounds } } })
  const invite = () => find('.cs-gd-invite')
  check('the first level names the build made in this turn', () => assert.match(invite().textContent, /Build 01.*Home Pond.*Sound studio/))
  await press('Play Test', invite())
  await press('Sound studio', invite())
  await press('Keep all music')
  check('an effect without a solo recording plays as heard in the game', () => {
    assert.equal(find('.cs-gd-cue button').disabled, false)
    assert.doesNotMatch(find('.cs-gd-review').textContent, /Solo/)
  })
  await act(async () => find('[aria-label="Mute Dive"]').click())
  await press('Keep selected')
  check('choosing sounds returns to the played level without approving it', () => {
    assert.match(invite().textContent, /Approve level/)
    assert.deepEqual(log, [])
  })
  await press('Approve level', invite())
  check('the approval names the build and what was muted', () => {
    assert.deepEqual(log.at(-1), ['steer', 'Approved: first level (Home Pond · Build 01 · Muted: Dive).'])
  })

  log.length = 0
  scenario.byMethod['session.steer'] = () => { throw Object.assign(new Error('idle'), { data: { reason: 'session_idle' } }) }
  await show({ shown: 'levels', approved: ['brief', 'style', 'art', 'level'], cards: { brief, levels: { options: options.slice(0, 1) } } })
  await press('Approve layouts')
  await event('message.complete', { text: 'Done.' })
  await settle(50)
  check('an approval that misses the turn starts the next one', () => {
    assert.deepEqual(log.map(([kind]) => kind), ['approve', 'submit'])
    assert.equal(log[1][1], 'Approved: levels.')
  })

  log.length = 0
  await show({ shown: 'style', cards: { brief, style: { options } } })
  await event('message.complete', { text: 'Three styles.' })
  await settle(50)
  await press('New options')
  await event('message.start', { turn_id: 'T1' })
  check('a card answered with a message closes before the agent takes it back', () => {
    assert.deepEqual(log, [['submit', 'Show new style options for this review.']])
    assert.ok(!find('.cs-gd-review'))
  })
  await show({ shown: 'style', cards: { brief, style: { options } } })
  check('the next card of that stage opens during the turn', () => assert.ok(find('.cs-gd-review')))

  log.length = 0
  scenario.byMethod['session.steer'] = steer
  await typeInto(find('.cs-b-comp textarea'), 'Make the sky darker')
  await act(async () => find('.cs-b-send').click())
  await settle(50)
  check('the message box answers an open card during the turn', () => {
    assert.deepEqual(log, [['withdraw', review - 1], ['steer', 'Make the sky darker']])
    assert.ok(!find('.cs-gd-review'))
  })

  log.length = 0
  await tool('chromatic_rom_build', {}, { structuredContent: { success: true } })
  const level = { shown: 'level', approved: ['brief', 'style', 'art'], cards: { brief, level: { name: 'Home Pond', playtest: ['Is the jump right?'] } } }
  await show(level)
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/frog/index.html', romSha256: 'frog1', skins: [] })
  await press('Play Test', invite())
  await settle(100)
  const player = () => find('.cs-ip')
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  const ready = async () => {
    const frame = player().querySelector('iframe').contentWindow
    const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
    frame.postMessage = command => { if (command.type === 'snap') post({ cs: 'snap', id: command.id, url: PIXEL }) }
    await act(async () => post({ cs: 'state' }))
  }
  scenario.byMethod['plugin.hermretro.capture_image'] = () => ({ path: '/captures/jump.png' })
  await ready()
  const tap = async label => {
    const button = [...player().querySelectorAll('button')].find(node => [node.getAttribute('aria-label'), node.textContent.trim()].includes(label))
    assert.ok(button && !button.disabled, label)
    await act(async () => button.click())
    await settle()
  }
  for (const label of ['No', 'Pinpoint', 'Place pin', 'Use frame']) await tap(label)
  const written = []
  ctx.storage.set = (key, value) => { written.push([key, JSON.stringify(value)]); set(key, value) }
  scenario.byMethod['prompt.submit'] = () => { throw new Error('connection lost') }
  const send = async () => {
    log.length = 0
    await tap('Review (1)')
    await tap('Send feedback')
  }
  const again = async () => {
    await show(level)
    if (!player()) {
      await press('Play Test', invite())
      await settle(100)
    }
    await ready()
  }
  for (const reason of ['session_idle', undefined]) {
    scenario.byMethod['session.steer'] = () => { throw Object.assign(new Error('connection lost'), { data: { reason } }) }
    await send()
    check(`playtest feedback stays with the player alone when it is ${reason ? 'refused' : 'unconfirmed'}`, () => {
      assert.match(player().textContent, /Review \(1\)|1 *Is the jump right\?No/)
      assert.equal(scenario.storage.playtest, undefined)
      assert.deepEqual(written.filter(([key]) => key.startsWith('buildQueue')), [])
    })
    if (!reason) continue
    await event('message.start', { turn_id: 'T1' })
    await again()
  }
  scenario.byMethod['prompt.submit'] = params => { log.push(['submit', params.text]); return { status: 'queued' } }
  log.length = 0
  await tap('Send feedback')
  const recorded = () => Object.values(scenario.storage.playtest).flat().map(row => row.answers)
  check('a retry after the card closed still records what was reported', () => {
    assert.deepEqual(log.map(([kind]) => kind), ['submit'])
    assert.match(log[0][1], /jump.png.*Is the jump right\?/s)
    assert.deepEqual(recorded().map(build => build.reported), [{ 'is the jump right?': 'Is the jump right?' }])
  })
  scenario.byMethod['session.steer'] = steer
  await tool('chromatic_rom_build', {}, { structuredContent: { success: true } })
  await again()
  await tap('Yes')
  await send()
  check('playtest feedback reaches the running turn once', () => {
    assert.deepEqual(log.map(([kind]) => kind), ['withdraw', 'steer'])
    assert.deepEqual(recorded().at(-1).ticks, { 'is the jump right?': true })
  })
  delete globalThis.getComputedStyle
  await view.close()
})
