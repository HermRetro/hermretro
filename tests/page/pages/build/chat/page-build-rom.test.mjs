import assert from 'node:assert/strict'

import { runScenario } from '../../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle, typeInto }) => {
  buildScenario()
  scenario.status.data.flags = ['guided']
  scenario.status.data.default_engine = 'gbstudio'
  scenario.games = answered({ games: [] })
  scenario.models = answered({ provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] })
  const actions = []
  const uploads = []
  const discards = []
  const messages = []
  const chunk = 192 * 1024
  const bytes = Buffer.alloc(chunk + 1, 0xfe)
  const file = new File([bytes], 'Private name.GBC')
  const handle = id => 'attached/' + 'a'.repeat(32) + '-' + String(id).repeat(32) + '.gbc'
  let session = 0
  scenario.byMethod['session.create'] = info => {
    session++
    return { info, session_id: 'live-' + session, stored_session_id: 'stored-' + session, messages: [] }
  }
  scenario.byMethod['plugin.hermretro.build'] = params => {
    actions.push(params)
    return { ok: true }
  }
  scenario.byMethod['plugin.hermretro.game_inspect'] = params => {
    uploads.push(params)
    if (session === 1 && params.sequence === 1) return { ok: false, error: 'Transfer failed.' }
    if (params.action === 'romAttach') return { ok: true, romPath: handle(session), sizeBytes: file.size }
    if (params.action === 'romDiscard') {
      const pending = Promise.withResolvers()
      discards.push(pending)
      return pending.promise
    }
    return { ok: true }
  }
  scenario.byMethod['prompt.submit'] = params => {
    messages.push(params)
    if (session === 2) throw new Error('Submission declined.')
    if (messages.length === 2) throw new Error('Network timeout')
    return { ok: true }
  }
  let view = await mount(page)
  const remount = async () => {
    await view.close()
    view = await mount(page)
    await settle()
  }
  await settle()
  const element = query => view.node.querySelector('.cs-b-new ' + query)
  const picker = () => element('input[accept=".gb,.gbc"]')
  const chip = () => element('.cs-b-chip')
  const send = () => element('.cs-b-send')
  const press = node => act(async () => node.click())
  const choose = async file => {
    const input = picker()
    Object.defineProperty(input, 'files', { configurable: true, value: file ? [file] : [] })
    await act(async () => input.dispatchEvent(new dom.window.Event('change', { bubbles: true })))
  }
  await choose(null)
  await choose(new File([], 'empty.gb'))
  await choose(new File(['test'], 'wrong.txt'))
  await choose({ name: 'big.gb', size: 8 * 1024 * 1024 + 1 })
  check('canceling and invalid files leave no draft or upload', () => {
    assert.ok(!chip() && send().disabled)
    assert.equal(session, 0)
    assert.deepEqual(uploads, [])
    assert.equal(scenario.notices.filter(n => n.message.includes('8 MiB')).length, 3)
  })
  await choose(file)
  check('a ROM alone can be sent and the draft never puts its file in storage', () => {
    assert.ok(!send().disabled)
    assert.match(chip().textContent, /Private name.GBC/)
    assert.doesNotMatch(JSON.stringify(scenario.storage), /Private name/)
  })
  await press(chip().querySelector('button'))
  assert.ok(!chip() && send().disabled)
  await choose(file)
  await press(element('[data-mode="plan"]'))
  assert.ok(!picker() && !chip())
  await press(element('[data-mode="build"]'))
  assert.ok(!chip())
  await choose(file)
  scenario.status = answered({ ...scenario.status.data, default_engine: 'gbdk' })
  await view.rerender()
  assert.ok(!picker() && !chip())
  scenario.status = answered({ ...scenario.status.data, default_engine: 'gbstudio' })
  await view.rerender()
  check('removal, Guided and other engines forget the attachment without opening a session', () => {
    assert.ok(picker() && !chip() && send().disabled)
    assert.equal(session, 0)
    assert.deepEqual(uploads, [])
  })

  await choose(file)
  await choose(new File(['bad'], 'wrong.txt'))
  check('an invalid replacement keeps the selected ROM', () => assert.match(chip().textContent, /Private name.GBC/))
  await typeInto(element('textarea'), 'What does its header say?')
  const catalog = scenario.models
  scenario.models = { ...catalog, isFetching: true }
  await view.rerender()
  await press(send())
  check('checking the provider keeps both drafts without starting a session or upload', () => {
    assert.ok(chip() && send().disabled)
    assert.equal(element('textarea').value, 'What does its header say?')
    assert.equal(session, 0)
    assert.deepEqual(uploads, [])
  })
  scenario.models = catalog
  await view.rerender()
  await press(send())
  await settle()
  check('a failed chunk keeps the reservation until the upload is discarded', () => {
    assert.deepEqual(uploads.map(row => row.action), ['romChunk', 'romChunk', 'romDiscard'])
    assert.deepEqual(uploads[2], { action: 'romDiscard', storedId: 'stored-1', requestId: uploads[0].requestId })
    assert.equal(messages.length, 0)
    assert.equal(element('progress').value, chunk)
    assert.equal(actions.at(-1).action, 'start')
    assert.ok(send().disabled)
  })
  await remount()
  check('returning during upload cleanup keeps acknowledged bytes and blocks a second start', () => {
    assert.equal(element('progress').value, chunk)
    assert.ok(send().disabled)
    assert.equal(session, 1)
  })
  await act(async () => discards[0].resolve({ ok: true }))
  check('the discarded transfer cancels the pending chat and keeps both drafts', () => {
    assert.deepEqual(actions.at(-1), { action: 'cancel', stored: 'stored-1' })
    assert.equal(element('textarea').value, 'What does its header say?')
    assert.ok(chip() && !send().disabled)
  })
  await remount()
  check('Retry stays with the file after leaving and returning to New Game', () => {
    assert.ok(!element('progress'))
    assert.match(chip().textContent, /Private name.GBC/)
    assert.equal(element('textarea').value, 'What does its header say?')
    assert.doesNotMatch(JSON.stringify(scenario.storage), /Private name/)
  })
  const retryUpload = element('.cs-b-chips .cs-v-b')
  assert.equal(retryUpload.textContent, 'Retry')
  await press(retryUpload)
  await settle()
  check('a rejected first message releases its completed handle before canceling the chat', () => {
    assert.equal(messages.length, 1)
    assert.ok(messages[0].text.includes(handle(2)))
    assert.deepEqual(uploads.at(-1), { action: 'romDiscard', storedId: 'stored-2', requestId: uploads[3].requestId, romPath: handle(2) })
    assert.equal(actions.at(-1).action, 'start')
    assert.ok(send().disabled)
  })
  await act(async () => discards[1].resolve({ ok: true }))
  check('a discarded handle leaves the file available for retry', () => {
    assert.deepEqual(actions.at(-1), { action: 'cancel', stored: 'stored-2' })
    assert.ok(chip() && !send().disabled)
  })
  await press(send())
  await settle()
  check('retry uses a fresh session and prompt with only its opaque handle and the original question', () => {
    assert.equal(discards.length, 2)
    const [first, last, final] = uploads.slice(-3)
    const expected = { storedId: 'stored-3', requestId: first.requestId }
    assert.notEqual(first.requestId, uploads[3].requestId)
    assert.deepEqual(first, { ...expected, action: 'romChunk', sequence: 0, chunks: [
      { path: 'game.gbc', offset: 0, data: bytes.subarray(0, chunk).toString('base64') }
    ] })
    assert.deepEqual(last, { ...expected, action: 'romChunk', sequence: 1, chunks: [
      { path: 'game.gbc', offset: chunk, data: bytes.subarray(chunk).toString('base64') }
    ] })
    assert.deepEqual(final, { ...expected, action: 'romAttach', sequence: 2 })
    assert.equal(messages.length, 2)
    assert.equal(messages[1].session_id, 'live-3')
    assert.match(messages[1].text, /chromatic_rom_inspect/)
    assert.ok(messages[1].text.endsWith(handle(3) + '\nWhat does its header say?'))
    assert.doesNotMatch(messages[1].text, /Private name/)
    assert.match(view.node.querySelector('.cs-b-user').textContent, /Private name.GBC/)
    assert.doesNotMatch(view.node.querySelector('.cs-b-user').textContent, /attached\//)
    assert.ok(!view.node.querySelector('input[accept=".gb,.gbc"]'))
  })
  check('a lost acknowledgement retains the conversation without saving ROM bytes or the file name', () => {
    assert.match(view.node.textContent, /Delivery unconfirmed/)
    assert.doesNotMatch(JSON.stringify(scenario.storage), /Private name|\/v7\+\//)
    assert.equal(discards.length, 2)
    assert.equal(actions.filter(row => row.action === 'cancel').length, 2)
  })
  const retry = view.node.querySelector('.cs-b-card.bad button')
  await act(async () => { retry.click(); retry.click() })
  await settle()
  check('double retry keeps the same prompt, handle, session and submission', () => {
    assert.equal(messages.length, 3)
    assert.deepEqual(messages[2], messages[1])
    assert.equal(session, 3)
    assert.equal(uploads.at(-1).action, 'romAttach')
    assert.equal(view.node.querySelectorAll('.cs-b-user').length, 1)
    assert.doesNotMatch(view.node.textContent, /Delivery unconfirmed/)
  })
  await view.close()
})
