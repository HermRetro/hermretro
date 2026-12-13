import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ scenario, mount, settingsPages, settle, status, doctor, check, click }) => {
  const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'local' }
  scenario.routes = [route]
  const first = { ...scenario.firstRun, installation: 'local' }
  scenario.byMethod['plugin.hermretro.first_run'] = () => ({ ...first, state: 'connect', studio_route: false })
  const download = { version: '1.2.1', bytes: 3500000, terms: 'https://modretro.com/eula' }
  let report = status()
  const requested = []
  scenario.requestProfileHook = (target, method, params) => {
    if (method.endsWith('.device_software')) {
      requested.push([target, params])
      return params.action === 'prepare' ? { ok: true, hardware_enabled: false, download } : { ok: true, installed: true }
    }
    assert.equal(target, route)
    if (method.endsWith('.first_run')) return first
    if (method.endsWith('.status')) return report
    if (method.endsWith('.doctor')) return doctor([])
    throw new Error(method)
  }
  const settings = await mount(settingsPages[0])
  await settle()
  await click('Install device software')
  await click('Accept & install')
  await settle()
  check('Settings can install software alone on its verified route before the Studio mounts', () => {
    assert.deepEqual(requested, [[route, { action: 'prepare' }], [route, { action: 'install', reviewed: download, acceptVendorTerms: true }]])
    assert.equal(scenario.calls.some(entry => entry[0] === 'newChat' || entry.includes('plugin.hermretro.plugin_setting')), false)
    assert.equal(scenario.inserted.length, 0)
  })
  report = status({ deps: { device_cli: { state: 'unsupported', detail: 'No package for this host' } } })
  await click('Check again')
  await settle()
  check('Settings shows the unsupported host reason in the warning colour', () => {
    assert.equal(settings.node.querySelector('.cs-small.cs-warn')?.textContent, 'No package for this host')
    assert.ok(!settings.node.textContent.includes('Install device software'))
  })
  await settings.close()
})
