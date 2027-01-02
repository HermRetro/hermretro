import assert from 'node:assert/strict'
import { runScenarios } from '../../harness.mjs'

await runScenarios([{
  name: 'page-build-managed-engines',
  body: async ({ act, answered, buildScenario, check, dom, render, scenario, settle }) => {
    buildScenario({ selected: 'new' })
    scenario.storage.buildNewGame = { idea: 'Catch the stars', plan: true }
    scenario.games = answered({ games: [] })
    scenario.models = answered({ provider: 'test', model: 'script', providers: [{ slug: 'test', models: ['script'], authenticated: true }] })
    const pin = { api: 1, id: 'hermretro.v3', version: '3', sha256: 'a'.repeat(64), contract: 'c'.repeat(64) }
    const original = { ...pin, id: 'modretro', sha256: 'b'.repeat(64) }
    scenario.status = answered({ ...scenario.status.data, default_engine: 'hermretro_v3', flags: ['guided'], engine_choices: [
      { name: 'V3', pin, guided: true, attachRom: false },
      { name: 'Original', pin: original, guided: true, attachRom: true }
    ] })
    const starts = []
    scenario.byMethod['session.create'] = info => ({ info, session_id: 'rt', stored_session_id: 'st', messages: [] })
    scenario.byMethod['plugin.hermretro.build'] = params => { if (params.action === 'start') starts.push(params); return { ok: true } }
    scenario.byMethod['prompt.submit'] = () => ({ ok: true })
    await render()
    await settle()
    const field = selector => dom.window.document.querySelector('.cs-b-new ' + selector)
    const select = async id => act(async () => {
      const engine = field('select')
      engine.value = id
      engine.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
    })
    await act(async () => field('[data-mode="build"]').click())
    assert.ok(!field('[aria-label="Attach ROM"]'))
    await select(original.sha256)
    assert.ok(field('[aria-label="Attach ROM"]'))
    await act(async () => field('[data-mode="plan"]').click())
    assert.ok(!field('[aria-label="Attach ROM"]'))
    await select(pin.sha256)
    await act(async () => field('.cs-b-send').click())
    await settle()
    check('Guided starts a managed game on the selected release', () => {
      assert.deepEqual(starts, [{ action: 'start', stored: 'st', name: null, plan: true, engineRelease: pin }])
    })
  }
}, {
  name: 'page-build-engines',
  body: async ({ act, answered, buildScenario, check, dom, render, scenario, settle }) => {
    buildScenario({ selected: 'new' })
    scenario.storage.buildNewGame = { idea: 'Catch the stars', plan: true }
    scenario.games = answered({ games: [] })
    scenario.models = answered({ provider: 'test', model: 'script', providers: [{ slug: 'test', models: ['script'], authenticated: true }] })
    const pin = { api: 1, id: 'example.arcade', version: '1.0.0', sha256: 'b'.repeat(64), contract: 'c'.repeat(64) }
    const status = { ...scenario.status.data, flags: ['guided'], default_engine: 'gbstudio' }
    const choices = [{ name: 'Default', pin: null }, { name: 'Arcade', pin }]
    scenario.status = answered({ ...status, engine_choices: [] })
    const starts = []
    scenario.byMethod['session.create'] = info => ({ info, session_id: 'rt', stored_session_id: 'st', messages: [] })
    scenario.byMethod['plugin.hermretro.build'] = params => { if (params.action === 'start') starts.push(params); return { ok: true } }
    scenario.byMethod['prompt.submit'] = () => ({ ok: true })
    const form = () => dom.window.document.querySelector('.cs-b-new')
    const engine = () => form().querySelector('.cs-b-engine select')
    await render()
    await settle()
    check('a player-only studio offers installation and cannot start a chat', () => {
      assert.match(form().textContent, /Install an engine/)
      assert.ok(form().querySelector('.cs-b-send').disabled)
      assert.ok(!engine())
    })
    scenario.status = answered({ ...status, engine_choices: choices })
    await render()
    assert.ok(form().querySelector('.cs-b-opts'))
    await act(async () => {
      engine().value = pin.sha256
      engine().dispatchEvent(new dom.window.Event('change', { bubbles: true }))
    })
    check('installed engines disable incompatible modes and keep the idea', () => {
      assert.equal(engine().value, pin.sha256)
      assert.equal(form().querySelector('textarea').value, 'Catch the stars')
      assert.ok(!form().querySelector('.cs-b-opts'))
      assert.ok(!form().querySelector('[aria-label="Attach ROM"]'))
    })
    scenario.status = answered({ ...status, engine_choices: choices.slice(0, 1) })
    await render()
    assert.ok(form().querySelector('.cs-b-send').disabled)
    assert.equal(engine().value, 'unavailable')
    scenario.status = answered({ ...status, engine_choices: [{ name: 'Arcade', pin: { ...pin, contract: 'e'.repeat(64) } }] })
    await render()
    check('a changed contract requires a new choice even with an identical archive digest', () => {
      assert.equal(engine().value, 'unavailable')
      assert.ok(form().querySelector('.cs-b-send').disabled)
      assert.equal(form().querySelector('textarea').value, 'Catch the stars')
    })
    scenario.status = answered({ ...status, engine_choices: choices })
    await render()
    await act(async () => { form().querySelector('.cs-b-send').click() })
    await settle()
    check('the New Game binding receives the exact pin before the prompt', () => {
      assert.deepEqual(starts, [{ action: 'start', stored: 'st', name: null, plan: false, engineRelease: pin }])
    })
  }
}])
