import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runScenarios } from '../../harness.mjs'
import { localStudioRoute } from '../../update-route-fixture.mjs'

const banner = readFileSync(new URL('../../../../desktop/plugin.js', import.meta.url), 'utf8')
const build = [banner.match(/build: esbuild (.+)/)[1], banner.match(/sources: sha256 (.+)/)[1]].join(':')
const receipt = 'update["local","default"]'
const progress = 'updatePending["local","default"]'
const sha = 'a'.repeat(40)
const replacement = 'b'.repeat(40)
const pending = { from: '1.2.3', offer: { source: 'git', revision: sha, latest: null }, at: 1 }

await runScenarios([{
  name: 'page-activation',
  body: async ({ act, dom, scenario, root, render, settle, click, check, answered, status, doctor, installAnswer }) => {
    localStudioRoute(scenario)
    const document = dom.window.document
    const chip = () => document.querySelector('.cs-upd-chip')?.textContent
    const dialog = () => document.querySelector('.cs-upd-scrim')
    const open = async () => act(async () => document.querySelector('.cs-upd-chip').click())
    const finish = async () => { await open(); await click('Finish update', dialog()); await settle(40) }
    const processes = { default: 21, hermretro: 31 }
    const installed = { installed_in: { profile: 'default', linked: false }, root: '/plugins/hermretro' }
    let version = '1.2.4'
    let desktop = build
    let row = {}
    let toggleRestart = false
    let installs = 0
    const mutations = []
    const request = scenario.requestProfileHook
    scenario.requestProfileHook = (route, method, params) => {
      if (method === 'plugin.hermretro.status' && params.activation_only) {
        return { ok: true, restart_needed: false, plugin: { ...installed, version }, desktop_build: desktop, process: processes[route.profile] }
      }
      return request(route, method, params)
    }
    scenario.byMethod['session.active_list'] = () => ({ sessions: [] })
    scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
    scenario.byMethod['plugin.hermretro.studio_profile'] = () => {
      mutations.push('settings')
      // The studio restarts during the first settings sync, before the toggle that asks for another restart.
      processes.hermretro = 32
      return { ok: true }
    }
    scenario.byMethod['plugins.manage'] = params => {
      if (params.action === 'list') return { plugins: [row] }
      mutations.push(params.action)
      if (params.action === 'update') {
        installs++
        version = '1.2.4'
        row = { name: 'hermretro', version, installed_sha: replacement }
        return { ok: true, sha: replacement, restart_required: true }
      }
      return { ok: true, restart_required: toggleRestart }
    }
    const start = async (storage, extra = {}, stale = false) => {
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games', ...storage }
      scenario.status = answered({ ...status(), plugin: { ...installed, version: stale ? '1.2.3' : version }, restart_needed: stale })
      scenario.install = installAnswer({ state: 'idle' })
      scenario.doctor = answered(doctor([]))
      row = { name: 'hermretro', version, ...extra }
      scenario['plugin-update'] = answered({ target: { route: scenario.routes[1], profile: 'default' }, row })
      scenario['update-busy'] = answered([])
      await render(); await settle(40)
    }

    toggleRestart = true
    await start({ [progress]: { ...pending, confirmed: true, restart: true, processes: { default: 20, hermretro: 30 } } })
    await finish()
    const resumed = scenario.storage[receipt]
    check('a resumed toggle keeps the original installer PID and waits for the current studio to restart', () => {
      assert.equal(resumed.gateway, 'hermretro')
      assert.deepEqual(resumed.processes, { default: 20, hermretro: 32 })
    })
    await start({}, {}, true)
    const outside = scenario.storage[receipt]
    check('a newer version in the same studio process cannot satisfy an external restart request', () => {
      assert.deepEqual(outside.gateways, ['hermretro'])
      assert.equal(outside.processes.hermretro, 32)
    })
    toggleRestart = false
    version = '1.2.3'
    await start({}, { update_available: true, update_target: sha })
    await click('Update', dialog()); await settle(40)
    const conflict = scenario.storage[receipt]

    check('a changed SHA in the update reply keeps the restart that Hermes required for that SHA', () => {
      assert.equal(conflict.sha, replacement)
      assert.equal(conflict.processes.default, 21)
      assert.equal(conflict.gateway, 'default')
    })
    processes.default++
    await start({ [receipt]: conflict }, { installed_sha: replacement })
    check('the replacement finishes after the requested gateway actually restarts', () => assert.equal(chip(), 'Updated'))

    const deferred = { from: '1.2.3', expected: version, source: 'catalog/hermretro', sha, deferred: true, at: 1 }
    await start({ [receipt]: deferred }, { installed_sha: replacement, catalog_name: 'hermretro' })
    const dismissed = { chip: chip(), open: Boolean(dialog()) }

    check('a replacement at the same release version respects Later', () => {
      assert.deepEqual(dismissed, { chip: 'Updated', open: false })
    })

    desktop = 'awaiting-reload'
    await start({ [progress]: pending })
    await finish()
    await click('Later', dialog())
    const recovered = scenario.storage[receipt]
    desktop = build
    version = '1.2.5'
    await start({ ...scenario.storage })
    check('a later Market release supersedes a recovered Git install even without a listed SHA', () => {
      assert.equal(recovered.source, 'git')
      assert.equal(chip(), 'Updated')
      assert.match(dialog().textContent, /1\.2\.5/)
      assert.equal(scenario.storage[receipt], null)
      assert.equal(installs, 1)
    })

    // A Git feed can offer a version and then return its commit. A later Market install may list only its version.
    const previous = { from: '1.2.3', expected: '1.2.4', sha, restart: true, processes: { ...processes }, at: 1 }
    mutations.length = 0
    await start({ [receipt]: { ...previous, source: 'git', revision: 'v1.2.4', gateways: ['default'], deferred: true } })
    check('a later release without a listed SHA never inherits the old version target’s restart', () => {
      assert.equal(chip(), 'Updated')
      assert.equal(scenario.storage[receipt], null)
    })
    await start({ [progress]: { ...previous, offer: { source: 'git', revision: '1.2.4', latest: '1.2.4' }, confirmed: true } })
    await finish()
    check('a replaced version target cannot resume its settings sync or toggles', () => {
      assert.deepEqual(mutations, [])
      assert.equal(scenario.storage[progress], null)
    })
    version = previous.expected
    await start({ [receipt]: { ...previous, revision: replacement, source: 'git', gateways: ['default'] } })
    check('two different Git commits still retain the restart when the list omits the SHA', () => {
      assert.equal(chip(), 'Finish update')
      assert.equal(scenario.storage[receipt].processes.default, processes.default)
    })
  }
}])
