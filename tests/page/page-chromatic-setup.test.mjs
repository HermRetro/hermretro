import assert from 'node:assert/strict'
import { gamesStudio } from './games-fixture.mjs'
import { runScenario } from './harness.mjs'

await runScenario(async helpers => {
  const { scenario, dom, act, click, tab, settle, check } = helpers
  const { studio } = await gamesStudio(helpers)
  await tab('Games')
  const doc = dom.window.document
  const actions = []
  const download = { name: '@modretro/chromatic-cli-darwin-arm64', version: '1.2.1', sha256: 'a'.repeat(64), terms: 'https://modretro.com/eula', bytes: 3464189 }
  let plan = { ok: true, download, hardware_enabled: false }
  let install = () => ({ ok: false, error: 'Checksum mismatch' })
  let enable = false
  let scan
  scenario.byMethod['plugin.hermretro.device_install'] = params => {
    actions.push(params.action)
    if (params.action === 'prepare') return plan
    if (params.action === 'devices') return scan?.promise ?? { ok: true, session: 'one', devices: [{ choice: 'a', player: 1 }] }
    if (params.action === 'confirm') return { ok: true, title: 'Comet Drift', confirm: 'single-use', sha256: 'ab'.repeat(32), sizeBytes: 1024 }
    return { ok: true }
  }
  scenario.byMethod['plugin.hermretro.device_software'] = params => {
    actions.push(params.action)
    return install()
  }
  scenario.byMethod['plugin.hermretro.plugin_setting'] = params => {
    actions.push(params)
    return { ok: true, settings: { hardware_enabled: enable } }
  }
  const start = async () => {
    actions.length = 0
    const card = [...doc.querySelectorAll('.cs-gcard')].find(card => card.textContent.includes('Comet Drift'))
    await act(async () => card.querySelector('.caret').click())
    await click('Install on Chromatic', card)
    await settle()
  }
  const accept = async () => {
    await act(async () => doc.querySelector('input[type=checkbox]').click())
    await click('Accept & install')
    await settle()
  }
  await start()
  check('first use requires a separate hardware opt-in before acceptance', () => {
    assert.equal(doc.querySelector('input[type=checkbox]').checked, false)
    assert.ok([...doc.querySelectorAll('button')].find(button => button.textContent === 'Accept & install').disabled)
  })
  await click('Cancel', doc.querySelector('[role=dialog]'))
  assert.deepEqual(actions, ['prepare'])
  await start()
  await accept()
  check('a failed download leaves hardware off and never scans', () => {
    assert.deepEqual(actions, ['prepare', 'install'])
    assert.equal(scenario.notices.at(-1).message, 'Checksum mismatch')
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.device_software'], { action: 'install', reviewed: download, acceptVendorTerms: true })
  })
  const setting = { key: 'hardware_enabled', value: true }
  plan = { ...plan, download: null }
  await start()
  await click('Enable hardware tools')
  await settle()
  check('a verified copy needs no download and a switch that stays off prevents discovery', () => {
    assert.deepEqual(actions, ['prepare', setting])
  })
  plan = { ...plan, download }
  install = () => ({ ok: true, installed: true })
  enable = true
  await start()
  await accept()
  check('successful setup continues through discovery but still requires the separate game confirmation', () => {
    assert.deepEqual(actions, ['prepare', 'install', setting, 'devices', 'confirm'])
    assert.match(doc.querySelector('.cs-flash').textContent, /Comet Drift.*SHA-256.*erases/)
    assert.deepEqual(scenario.inserted, [])
  })
  await click('Cancel', doc.querySelector('[role=dialog]'))
  plan = { ok: true, hardware_enabled: true, download: null }
  await start()
  await act(async () => {
    scenario.connectionId = 'other'
    scenario.connectionId = null
  })
  await settle()
  check('returning to the same profile releases the old confirmation without writing', () => {
    assert.deepEqual(actions, ['prepare', 'devices', 'confirm', 'cancel'])
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.device_install'], { action: 'cancel', session: 'one' })
    assert.ok(!doc.querySelector('.cs-flash'))
  })
  scan = Promise.withResolvers()
  await start()
  await act(async () => { scenario.connectionId = 'elsewhere' })
  await act(async () => scan.resolve({ ok: true, session: 'late', devices: [{ choice: 'a' }] }))
  await settle()
  assert.deepEqual(actions, ['prepare', 'devices'], 'no cancellation on the other connection')
  await act(async () => { scenario.connectionId = null })
  await settle()
  check('a scan that finishes while away releases only its session on return', () => {
    assert.deepEqual(actions, ['prepare', 'devices', 'cancel'])
    assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.device_install'], { action: 'cancel', session: 'late' })
  })
  plan = { ok: true, hardware_enabled: false, download }
  const held = Promise.withResolvers()
  install = () => held.promise
  await start()
  await accept()
  await act(async () => {
    scenario.connectionId = 'other'
    scenario.connectionId = null
    held.resolve({ ok: true, installed: true })
  })
  await settle()
  check('switching away and back during the download cannot enable hardware or scan', () => {
    assert.deepEqual(actions, ['prepare', 'install'])
  })
  await studio.close()
})
