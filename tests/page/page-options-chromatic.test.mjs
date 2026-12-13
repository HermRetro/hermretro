import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

const SETTING = 'plugin.hermretro.plugin_setting'
const SOFTWARE = 'plugin.hermretro.device_software'
const download = { version: '1.2.1', bytes: 3_464_189, terms: 'https://modretro.com/eula', sha256: 'ab'.repeat(32) }

await runScenario(async ({ act, dom, scenario, buildScenario, render, click, check, answered, cli, status, settle, ctx }) => {
  buildScenario({ selected: 'new' })
  scenario.status = answered(status({ hardware_enabled: false }))
  scenario.storage.setup = { onboarded: true, firmwareDone: true, devmodeDone: true }
  await render()

  const doc = dom.window.document
  const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
  const tones = () => [...doc.querySelectorAll('.cs-opt-row > span')].map(span => span.className)
  const hints = () => [...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent)
  const press = async name => {
    await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
    await settle()
  }

  await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
  check('Chromatic comes after Look', () => {
    assert.deepEqual([...doc.querySelectorAll('.cs-opt-tabs button')].map(button => button.textContent).slice(0, 4), ['Game', 'Player', 'Look', 'Chromatic'])
  })

  await click('Chromatic', doc.querySelector('.cs-opt-tabs'))
  check('Chromatic shows the hardware switch, the software and the official guide', () => {
    assert.deepEqual(rows(), ['Hardware tools: Off', 'Device software: Install', 'Firmware & activation: Open'])
    assert.equal(tones()[1], 'cs-opt-warn')
    assert.deepEqual(hints(), ['↑↓Move', '←→Change', '↵Open', 'EscBack'])
  })

  const statusKey = JSON.stringify(scenario.queries.findLast(query => query.key === 'status').queryKey)
  const otherKey = JSON.stringify(['hermretro', 'status', 'another-chat', 'default', 'elsewhere'])
  const other = { ok: true, hardware_enabled: false }
  scenario.queryData.set(otherKey, other)
  scenario.byMethod[SETTING] = { ok: true, settings: { hardware_enabled: true } }
  scenario.queryData.set(statusKey, { ...scenario.status.data, polled: true })
  await press('ArrowDown')
  await press('ArrowRight')
  check('the hardware switch writes hardware_enabled into the newest status and reads the status again', () => {
    assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'hardware_enabled', value: true })
    assert.equal(scenario.queryData.get(statusKey).hardware_enabled, true)
    assert.equal(scenario.queryData.get(statusKey).polled, true, 'the save merges into the newest status')
    assert.ok(scenario.queryData.get(otherKey) === other, 'another status entry is left as it was')
    assert.equal(scenario.written.has(otherKey), false, 'and is never written, so its error and time stay too')
    assert.deepEqual(rows(), ['Hardware tools: On', 'Device software: Install', 'Firmware & activation: Open'])
    assert.deepEqual(scenario.invalidated.at(-1), ['hermretro', 'status'])
  })

  const requests = []
  scenario.byMethod[SOFTWARE] = params => {
    requests.push(params)
    return params.action === 'prepare' ? { ok: true, hardware_enabled: true, download } : { ok: true, installed: true }
  }
  await press('ArrowDown')
  await press('Enter')
  check('Device software reviews the version, size and terms in Options', () => {
    const dialog = doc.querySelector('.cs-opt-dlg')
    assert.match(dialog.textContent, /1.2.1.*3.5 MB/)
    assert.match(dialog.textContent, /ModRetro’s terms/)
    assert.ok(!dialog.querySelector('input'))
  })
  await click('Cancel', doc.querySelector('.cs-opt-dlg'))
  assert.deepEqual(requests, [{ action: 'prepare' }])
  await press('Enter')
  await click('Accept & install')
  await settle()
  check('installation is explicit, never opens chat and does not touch the switch', () => {
    assert.deepEqual(requests.at(-1), { action: 'install', reviewed: download, acceptVendorTerms: true })
    assert.deepEqual(scenario.inserted, [])
    assert.equal(scenario.calls.filter(call => call.includes(SETTING)).length, 1)
    assert.ok(!doc.querySelector('.cs-opt-dlg'))
  })
  const opened = []
  ctx.os.openExternal = url => opened.push(url)
  await press('ArrowDown')
  await press('Enter')
  assert.match(opened[0], /^https:\/\/support.modretro.com\/.*quickstart/)
  const gear = async () => { await act(async () => doc.querySelector('.cs-opt-gear').click()); await settle() }
  const softwareRow = () => doc.querySelector('.cs-opt-row [aria-label="Install"]')
  for (const result of [{ ok: false, error: 'Download interrupted' }, { ok: true, installed: true }]) {
    const held = Promise.withResolvers()
    let installs = 0
    scenario.byMethod[SOFTWARE] = params => {
      if (params.action === 'prepare') return { ok: true, hardware_enabled: true, download }
      installs++
      return held.promise
    }
    await act(async () => softwareRow().click())
    await click('Accept & install')
    await gear()
    assert.ok(!doc.querySelector('.cs-opt'))
    const before = scenario.invalidated.length
    await gear()
    await click('Chromatic', doc.querySelector('.cs-opt-tabs'))
    assert.ok(!softwareRow(), 'reopening cannot submit the same install again')
    await gear()
    await act(async () => held.resolve(result))
    await settle()
    check('a ' + (result.ok ? 'successful' : 'failed') + ' download reports its result after Options closes', () => {
      assert.equal(installs, 1)
      assert.ok(scenario.invalidated.slice(before).some(key => key[1] === 'status'))
      if (!result.ok) assert.equal(scenario.notices.at(-1).message, result.error)
    })
    await gear()
    await click('Chromatic', doc.querySelector('.cs-opt-tabs'))
  }
  scenario.status = answered(status({ hardware_enabled: true, deps: { device_cli: cli('installed') } }))
  await render()
  check('a verified copy is shown without another Install action', () => {
    assert.deepEqual(rows(), ['Hardware tools: On', 'Device software: Installed', 'Firmware & activation: Open'])
    assert.equal(tones()[1], 'cs-opt-good')
    assert.ok(!doc.querySelector('[aria-label="Install"]'))
  })
})
