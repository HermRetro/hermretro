import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'
import { studioMenu } from './options-studio-fixture.mjs'

await runScenarios([{
  name: 'page-options-external',
  body: async tools => {
    const { act, scenario, buildScenario, render, click, check, answered, status, settle } = tools
    const { doc, rows, row, dialog, open, enter, press } = studioMenu(tools)
    buildScenario({ selected: 'new' })
    scenario.status = answered(status({ hardware_enabled: false }))
    const release = { version: '1.0.0' }
    let plan = { state: 'missing', release, installed: null }
    const calls = []
    scenario.byMethod['plugin.hermretro.recorder'] = params => {
      calls.push(params.action)
      if (['install', 'remove'].includes(params.action)) {
        assert.deepEqual(params.reviewed, plan)
        plan = params.action === 'install' ? { state: 'installed', installed: release, release } : { state: 'missing', installed: null, release }
      }
      return { ok: true, plan }
    }
    await render()
    await act(async () => { doc.querySelector('.cs-opt-gear').click() })
    const external = async () => {
      await click('External', doc.querySelector('.cs-opt-tabs'))
      await settle(40)
    }
    check('opening settings does not check the recorder', () => assert.deepEqual(calls, []))
    await external()
    check('installation is discoverable only on External', () => assert.deepEqual(rows(), ['HermRetro Recorder: Install']))
    await enter('HermRetro Recorder')
    check('the platform matches Recorder releases', () => assert.ok(rows().includes('Platform: macOS (Apple Silicon)')))
    await enter('Install')
    check('the exact version is confirmed before download', () => {
      assert.match(dialog().textContent, /Install HermRetro Recorder 1.0.0/)
      assert.ok(!calls.includes('install'))
    })
    await click('Cancel', dialog())
    await enter('Install')
    await click('Install', dialog())
    await settle(40)
    check('one installation offers verification and removal', () => {
      assert.equal(calls.filter(call => call === 'install').length, 1)
      assert.ok(row('Verify') && row('Uninstall') && !row('Install'))
    })
    await enter('Verify')
    await enter('Uninstall')
    await click('Uninstall', dialog())
    await settle(40)
    check('removal restores the installation offer', () => {
      assert.deepEqual(calls.slice(-3), ['verify', 'prepare', 'remove'])
      assert.ok(row('Install') && !row('Verify'))
    })
    for (const [state, expected] of [['update', 'Update'], ['damaged', 'Repair'], ['unsupported', null], ['unreleased', null]]) {
      plan = expected ? { state, release, installed: { version: '0.9.0' } } : { state }
      await press('Escape')
      await settle(40)
      await open('HermRetro Recorder')
      check('actions for ' + state, () => {
        if (expected) assert.ok(row(expected))
        else assert.ok(!row('Install') && !row('Update') && !row('Uninstall'))
      })
    }
  }
}])
