import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { runScenarios } from '../../harness.mjs'
import { localStudioRoute } from '../../update-route-fixture.mjs'

const banner = readFileSync(new URL('../../../../desktop/plugin.js', import.meta.url), 'utf8')
const build = [banner.match(/build: esbuild (.+)/)[1], banner.match(/sources: sha256 (.+)/)[1]].join(':')
const progress = 'updatePending["local","default"]'
const receipt = 'update["local","default"]'

function activation(scenario) {
  const original = scenario.requestProfileHook
  scenario.requestProfileHook = (route, method, params) => {
    if (method === 'plugin.hermretro.status' && params.activation_only) {
      return { ok: true, desktop_build: scenario.desktopBuild ?? build, process: scenario.pid ?? 10, restart_needed: false,
        plugin: { ...scenario.status.data.plugin, root: scenario.roots?.[route.profile] ?? '/plugins/hermretro' } }
    }
    return original(route, method, params)
  }
}

await runScenarios([
  {
    name: 'page-update',
    body: async ({ act, dom, scenario, root, render, settle, click, button, check, shows, tab, answered, status, doctor, installAnswer }) => {
      localStudioRoute(scenario); activation(scenario)
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')
      const scrim = () => document.querySelector('.cs-upd-scrim')
      const popover = () => scrim()?.textContent.replace(/\s+/g, ' ') ?? ''
      const inDialog = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const openChip = async () => { await act(async () => { chip().focus(); chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      // The app on the default profile, where the plugin was installed; the hermretro profile answers the page.
      const installed = { profile: 'default', linked: false }
      const base = (extra = {}) => ({ ...status(), plugin: { version: '1.2.3', installed_in: installed, root: '/plugins/hermretro' }, ...extra })
      const check_ = (row, target = { route: scenario.routes.find(r => r.profile === 'default' && r.connectionId === 'local'), profile: 'default' }) => answered({ target, row: { name: 'hermretro', key: 'hermretro', ...row } })
      const calls = []
      let updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      scenario.byMethod['plugins.manage'] = params => {
        if (params.action === 'list') return { plugins: [scenario['plugin-update'].data.row] }
        calls.push(params)
        if (params.action === 'update') return updateAnswer(params)
        if (params.action === 'toggle') return { ok: true, unchanged: false, gateway_reloaded: true, restart_required: false }
        return { plugins: [] }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { calls.push({ action: 'finish' }); return { ok: true } }
      scenario.byMethod['session.active_list'] = () => ({ sessions: [] })  // nothing is being built (page-update-busy covers that)
      const fresh = async (storage = {}) => {
        await act(async () => { root.render(null) })
        scenario.storage = { setup: { onboarded: true }, page: 'games', ...storage }
        scenario.status = answered(base()); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'idle' })
        scenario.notices.length = 0; calls.length = 0
        await render()
      }

      // Nothing new: no chip, and the Setup page says the version is current.
      scenario['plugin-update'] = check_({ update_available: undefined })
      await fresh()
      check('no chip while Hermes has no newer version', () => { assert.ok(!chip()) })
      check('the update check asks the profile the plugin was installed into, every 30 minutes', () => {
        const query = scenario.queries.filter(entry => entry.key === 'plugin-update').at(-1)
        assert.deepEqual(query.queryKey, ['hermretro', 'plugin-update', 'default', 'local']); assert.equal(query.enabled, true)
        assert.equal(query.refetchInterval, 30 * 60_000)
      })
      // A newer version: the chip, then the popover.
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })
      await fresh({ page: 'setup' })
      check('the header shows an "Update ready" chip', () => { assert.ok(chip()); assert.equal(chip().textContent, 'Update ready') })
      await click('Later', scrim())
      await openChip()
      check('the chip opens the dialog with Update and Later, and What\'s new while there are no notes', () => {
        assert.match(popover(), /Update available/)
        assert.ok(inDialog('Update')); assert.match(popover(), /What's new/); assert.ok(inDialog('Later'))
      })

      check('focus moves into the dialog', () => { assert.ok(scrim().contains(document.activeElement)) })
      const key = async name => { await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true })) }) }
      await key('Escape')
      check('Escape closes it and focus goes back to the chip', () => { assert.ok(!scrim()); assert.ok(document.activeElement === chip(), 'focus returns to the update chip') })
      await openChip()

      // Update now: Hermes's update, the hermretro profile refreshed and reloaded, then the page refreshed.
      await click('Update', scrim())
      await settle(40)
      check('Update runs Hermes\'s update, refreshes the hermretro profile, then switches the plugin off and on there', () => {
        assert.deepEqual(calls.map(call => call.action === 'toggle' ? `toggle:${call.enable}` : call.action), ['update', 'finish', 'toggle:false', 'toggle:true'])
        assert.equal(calls[0].name, 'hermretro')
      })
      check('a matching bundle and both current profiles finish without a reload', () => {
        assert.equal(chip().textContent, 'Updated')
        assert.equal(scenario.storage[receipt], null)
      })

      scenario.roots = { hermretro: '/separate/installation' }
      await fresh()
      await click('Update', scrim()); await settle(40)
      check('an independent studio installation blocks the update before any mutation', () => {
        assert.deepEqual(calls, []); assert.match(popover(), /installation for each profile/)
      })
      scenario.roots = null
      const sha = 'a'.repeat(40)
      scenario['plugin-update'] = check_({ version: '1.2.3' })
      await fresh({ [receipt]: { at: Date.now(), from: '1.2.3', sha, source: 'git' } })
      check('a confirmed Git revision at the same version can finish without a catalog SHA', () => {
        assert.equal(chip().textContent, 'Updated'); assert.equal(scenario.storage[receipt], null)
        assert.deepEqual(calls, [])
      })
      await fresh({ [receipt]: { at: Date.now(), from: '1.2.3', sha, source: 'catalog/hermretro' } })
      check('a catalog receipt cannot be completed by a Git install', () => {
        assert.equal(chip().textContent, 'Finish update'); assert.ok(scenario.storage[receipt])
      })
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })

      const newerSha = 'b'.repeat(40)
      scenario['plugin-update'] = check_({ version: '1.2.3', installed_sha: newerSha })
      await fresh({ [receipt]: { at: 1, from: '1.2.3', revision: sha, sha, source: 'git' } })
      check('a conflicting Git SHA retires the old request without claiming credit for the same version', () => {
        assert.equal(scenario.storage[receipt], null); assert.ok(!scrim()); assert.ok(!chip()); assert.deepEqual(calls, [])
      })
      scenario['plugin-update'] = check_({ version: '1.2.3', catalog_name: 'hermretro', installed_sha: newerSha })
      const superseded = { at: 1, from: '1.2.1', sha, expected: '1.2.2', source: 'catalog/hermretro', deferred: true }
      scenario.desktopBuild = 'old'
      await fresh({ [receipt]: superseded })
      check('Market replacing a deferred catalog version verifies the new pin separately', () => {
        assert.equal(chip().textContent, 'Finish update')
        assert.equal(scenario.storage[receipt].sha, newerSha)
        assert.equal(scenario.storage[receipt].expected, '1.2.3')
        assert.ok(scenario.storage[receipt].external); assert.deepEqual(calls, [])
      })
      scenario.desktopBuild = build
      await fresh({ ...scenario.storage })
      check('the independently verified catalog release can announce its own changes', () => {
        assert.equal(scenario.storage[receipt], null); assert.match(popover(), /What’s.*new/); assert.deepEqual(calls, [])
      })
      scenario['plugin-update'] = check_({ update_available: true, update_target: sha })
      scenario.releases = answered({ ok: true, releases: [{ version: '1.2.4', sha, notes: [] }] })
      updateAnswer = () => ({ ok: true, sha: newerSha })
      await fresh()
      await click('Update', scrim()); await settle(40)
      check('the selected Git commit and release survive a different SHA in the Hermes reply', () => {
        assert.equal(chip().textContent, 'Finish update')
        assert.equal(scenario.storage[receipt].revision, sha)
        assert.equal(scenario.storage[receipt].sha, newerSha)
        assert.equal(scenario.storage[receipt].expected, '1.2.4')
      })
      scenario.releases = undefined
      updateAnswer = () => ({ ok: true, gateway_reloaded: true })

      // The page has not adopted the hermretro profile (the app is on another profile that answers): the profile is
      // still found among the app's routes and reloaded there.
      const elsewhere = { ...base(), profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: true, installed: false, ours: false } } }
      scenario.ambient = elsewhere
      scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'hermretro', connectionId: 'local' }]
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })
      const viaRoute = []
      scenario.requestProfileHook = (route, method, params) => {
        if (method === 'plugin.hermretro.status' && params.activation_only) return { ...elsewhere, ok: true, desktop_build: build, restart_needed: false }
        if (route.profile === 'default') return scenario.byMethod[method](params)
        viaRoute.push([route.profile, method, params?.action, params?.enable])
        if (method === 'session.active_list') return { sessions: [] }
        return { ok: true, gateway_reloaded: true }
      }
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games' }
      scenario.status = answered(elsewhere); calls.length = 0
      await render()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('an hermretro profile the page never adopted is still found and reloaded through its route', () => {
        assert.deepEqual(viaRoute.filter(([, method, action]) => method === 'plugins.manage' && action === 'toggle'), [['hermretro', 'plugins.manage', 'toggle', false], ['hermretro', 'plugins.manage', 'toggle', true]])
        assert.equal(calls[0].action, 'update')
      })
      localStudioRoute(scenario); activation(scenario); scenario.ambient = null
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })

      // The page the app loads next says how it went, once.
      const marker = { at: Date.now(), result: 'updated', from: '1.2.2' }
      const initial = scenario.firstRun
      scenario.firstRun = { ...initial, profile_state: 'owned', installation: 'here', snapshot: 'snap', operation: 'complete' }
      await fresh({ update: marker, updateLater: { target: 'abc123' } })
      scenario.firstRun = initial
      check('the reloaded page opens the dialog on the update and forgets the marker', () => {
        assert.match(popover(), /You’re on 1\.2\.3/); assert.match(popover(), /Ready to use/)
        assert.equal(scenario.notices.length, 0); assert.equal(scenario.storage.update ?? null, null)
      })
      await click('Done', scrim())
      check('Done closes it and the chip stops saying Updated', () => { assert.ok(!scrim()); assert.notEqual(chip()?.textContent, 'Updated') })
      await fresh({ updateLater: { target: 'abc123' }, update: { result: 'updated', restart: false, at: Date.now() - 60 * 60_000 } })
      check('an old marker is not announced', () => { assert.ok(!scrim()) })

      // Something only a restart loads.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: false, restart_required: true })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('when Hermes could not load it, the chip asks for a restart of Hermes', () => {
        assert.equal(chip().textContent, 'Finish update'); assert.match(popover(), /Restart the default gateway/)
      })

      await fresh({ [receipt]: { ...scenario.storage[receipt], from: '1.2.2' } })
      check('loading newer studio code does not clear the installing gateway restart', () => {
        assert.equal(chip().textContent, 'Finish update')
        assert.ok(!scrim())
      })

      await act(async () => { root.render(null) })
      scenario.connectionId = 'local'
      scenario.restartAnswer = false
      await fresh({ [receipt]: scenario.storage[receipt] })
      await openChip()
      await click('Restart gateway', scrim())
      await settle(40)
      check('declining the gateway restart preserves the receipt and never reinstalls', () => {
        assert.ok(scenario.storage[receipt]); assert.ok(inDialog('Restart gateway')); assert.equal(calls.length, 0)
      })
      scenario.restartAnswer = true
      await click('Restart gateway', scrim())
      await settle(40)
      check('a successful SDK response alone cannot confirm the old process restarted', () => {
        assert.equal(chip().textContent, 'Finish update'); assert.ok(scenario.storage[receipt])
      })
      scenario.pid = 11
      await click('Check again', scrim())
      await settle(40)
      check('after restart both gateways and the running page must agree before success', () => {
        assert.equal(chip().textContent, 'Updated'); assert.equal(scenario.storage[receipt], null)
        assert.equal(calls.length, 0)
        assert.equal(scenario.calls.filter(c => c[0] === 'restartGateway').length, 2)
      })
      await act(async () => { root.render(null) })
      scenario.storage.update = { restart: true, from: '1.2.2', at: Date.now(), profile: 'hermretro', connectionId: 'local' }
      scenario.status = answered(base({ restart_needed: false, plugin: { version: '1.2.3', installed_in: { profile: 'hermretro' } } }))
      await render()
      check('a legacy receipt with no PID accepts a newer healthy studio after restart', () => {
        assert.equal(chip().textContent, 'Updated')
        assert.match(popover(), /You’re on 1\.2\.3/)
      })

      scenario.desktopBuild = 'other-build'
      // Only the page's copy is old (the app cannot refresh it): reopening the app loads it.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('when only the page could not be refreshed, the chip asks to quit and reopen Hermes', () => {
        assert.match(popover(), /Reload desktop plugins.*quit and reopen Hermes Desktop/)
      })

      await click('Open commands', scrim())
      assert.ok(scenario.calls.some(call => call[0] === 'runAction' && call[1] === 'nav.commandPalette'))
      assert.ok(!scrim())
      const savedActivation = { ...scenario.storage[receipt], at: 1 }
      await fresh({ [receipt]: savedActivation })
      assert.equal(chip().textContent, 'Finish update')
      assert.ok(!scrim())
      await openChip(); await click('Later', scrim())
      scenario.desktopBuild = build
      await fresh({ ...scenario.storage })
      check('Later survives a Desktop reload and leaves completion on the chip', () => {
        assert.equal(chip().textContent, 'Updated'); assert.ok(!scrim())
        assert.equal(scenario.storage[receipt], null)
      })
      await openChip()
      check('the chip can reopen a deferred completion', () => assert.match(popover(), /Ready to use/))

      await click('Done', scrim())
      await fresh({ ...scenario.storage })
      check('the same stale offer cannot reopen after deferred completion', () => assert.ok(!scrim()))
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })

      // The security check wants a yes first: shown with Hermes's findings (the retry scenario is below).
      updateAnswer = () => ({ ok: false, scan_blocked: true, scan_verdict: 'caution', scan_findings: [{ severity: 'high', file: 'x.yml', line: 3, description: 'something' }] })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a caution scan shows the findings and changes nothing yet', () => {
        assert.match(popover(), /Review the new version/); assert.match(popover(), /HIGH x\.yml:3 something/)
        assert.deepEqual(calls.map(call => call.action), ['update'])
      })

      // A dangerous verdict is never offered.
      updateAnswer = () => ({ ok: false, scan_blocked: true, scan_verdict: 'dangerous', scan_findings: [] })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a dangerous verdict fails without an Install anyway', () => {
        assert.equal(chip().textContent, 'Update failed'); assert.ok(!button('Install anyway'))
      })

      // A failure: the reason, Try again, and the way to Hermes's own Plugins page.
      // Hermes's own refusal: a JSON-RPC error with a code (4021, a failed pull).
      updateAnswer = () => { throw Object.assign(new Error('GitHub could not be reached.'), { code: 4021 }) }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a failed update says why and that nothing changed', () => {
        assert.match(popover(), /GitHub could not be reached\. Nothing was changed; you are still on 1\.2\.3\./)
        assert.ok(button('Try again'))
      })
      await click('Open Hermes Market')
      check('the fallback opens hermretro in Hermes Market > Plugins', () => {
        assert.equal(scenario.navigations.at(-1), '/capabilities?tab=plugins&plugin=hermretro')
      })

      await fresh()
      check('a new target opens the prompt ahead of Refresh', () => {
        assert.ok(scrim())
        assert.ok(chip().parentElement.nextElementSibling.matches('.cs-refresh'))
      })
      const first = dom.window.document.activeElement
      await key('Tab')
      check('Tab moves inside the offer without dismissing it', () => {
        assert.ok(scrim()?.contains(dom.window.document.activeElement))
        assert.ok(dom.window.document.activeElement !== first, 'Tab advances to the next control')
      })
      for (const name of ['Shift', 'j', 'ArrowRight', 'Enter', ' ']) await key(name)
      check('unrelated keydowns leave the offer visible', () => assert.ok(scrim()))
      await key('Escape')
      check('Escape dismisses it and leaves Update ready', () => { assert.ok(!scrim()); assert.ok(chip()) })
      const dismissed = { ...scenario.storage }
      await fresh(dismissed)
      check('the same release stays dismissed on a cold start', () => assert.ok(!scrim()))
      await openChip()
      await act(async () => { scrim().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('the backdrop dismisses a reopened prompt', () => assert.ok(!scrim()))
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'def456' })
      await fresh(dismissed)
      check('a different target opens automatically', () => assert.ok(scrim()))
      await click('Later', scrim())
      const saved = { ...scenario.storage }
      const notes = [
        { version: '1.2.6', sha: 'next', notes: [{ kind: 'new', text: 'Too new' }] },
        { version: '1.2.5', sha: 'def456', notes: [{ kind: 'new', text: 'Skins for the player' }, { kind: 'fixed', text: 'Builds keep one ROM' }] },
        { version: '1.2.4', sha: 'reviewed', notes: [{ kind: 'fixed', text: 'The player plays the newest build' }] },
        { version: '1.2.3', notes: [{ kind: 'new', text: 'Already installed' }] }
      ]
      scenario.releases = answered({ ok: true, releases: notes })
      await render()
      check('late notes stay dismissed', () => assert.ok(!scrim()))
      await openChip()
      check('Git uses the matching commit and includes intervening notes', () => {
        assert.match(popover(), /1\.2\.3.*1\.2\.5/)
        assert.match(popover(), /Highlights.*Skins for the player.*All changes.*2 releases/)
        assert.ok(!/Already installed|Too new/.test(popover()))
        assert.ok(scrim().querySelector('details'))
      })
      scenario['plugin-update'] = check_({ update_available: undefined })
      await fresh()
      check('GitHub never creates an offer', () => assert.ok(!chip() && !scrim()))
      scenario['plugin-update'] = check_({ update_available: true, pinned_sha: 'pinned', update_target: 'next' })
      await fresh()
      check('Git pins stay put', () => assert.ok(!chip() && !scrim()))
      const catalog = { update_available: true, pinned_sha: 'installed', catalog_name: 'hermretro', catalog_sha: 'reviewed' }
      scenario['plugin-update'] = check_({ ...catalog, catalog_version: 'v1.2.4' })
      await fresh()
      check('a reviewed pin can advance only through the catalog target', () => {
        assert.match(popover(), /1\.2\.3.*1\.2\.4.*The player plays the newest build/)
        assert.ok(!/Skins|Too new|Already installed/.test(popover()))
      })
      const wrong = { profile: 'default', connectionId: 'elsewhere' }
      scenario.routes.unshift(wrong)
      scenario.byMethod['plugin.hermretro.status'] = params => ({ ok: true, follows_catalog: params.catalog_only })
      const listed = await scenario.fns['plugin-update']()
      check('catalog provenance is verified on the local owning profile', () => {
        assert.equal(listed.target.route.connectionId, 'local')
        assert.equal(listed.row.update_available, true)
      })
      scenario.byMethod['plugin.hermretro.status'] = () => ({ ok: true, follows_catalog: false })
      const held = await scenario.fns['plugin-update']()
      check('explicit catalog overrides stay pinned', () => assert.equal(held.row.update_available, false))
      delete scenario.byMethod['plugin.hermretro.status']
      scenario['plugin-update'] = check_({ ...catalog, catalog_sha: 'unknown', catalog_version: 'unknown' })
      await fresh()
      check('missing catalog version never leaks future release notes', () => assert.ok(!/Skins|Too new|Already installed/.test(popover())))
      scenario['plugin-update'] = check_({ update_available: false })
      await fresh({ ...saved, 'updateVersion["local","default"]': '1.2.1' })
      check('a cold start after an external update shows only the installed changes', () => {
        assert.match(popover(), /What’s new.*1\.2\.1.*1\.2\.3.*Already installed/)
        assert.ok(!/Skins|Too new/.test(popover()))
      })
      await key('x')
      check('typing does not dismiss the installed changes', () => assert.ok(scrim()))
      await key('Escape')
      await fresh({ ...scenario.storage })
      check('the installed changes appear only once', () => assert.ok(!scrim()))
      const live = scenario.status
      scenario.status = { ...live, isFetching: true, data: { ...live.data, plugin: { ...live.data.plugin, version: '1.2.2' } } }
      await render()
      scenario.status = live
      await render()
      check('a cached chat followed by current status does not replay installed changes', () => assert.ok(!scrim()))
      await act(async () => { root.render(null) })
      scenario.storage.update = { restart: false, from: '1.2.1', at: Date.now() }
      scenario.status = { ...live, isPlaceholderData: true }
      await render()
      check('a placeholder status cannot consume completion', () => assert.ok(scenario.storage.update))
      scenario.status = live
      await render()
      check('live status consumes completion', () => assert.equal(scenario.storage.update ?? null, null))
      scenario.releases = undefined

      // A fresh installation waits for explicit consent before checking for updates.
      await act(async () => { root.render(null) })
      const verified = scenario.firstRun
      scenario.firstRun = { ok: true, state: 'welcome' }
      scenario.storage = {}
      await render()
      check('first-time setup takes over the page', () => {
        assert.ok(document.querySelector('.cs-fr-primary')); assert.ok(!chip())
      })
      scenario.firstRun = verified

      // A linked development checkout: Hermes does not update it, so there is no check and no chip.
      await act(async () => { root.render(null) })
      scenario['plugin-update'] = undefined
      scenario.storage = { setup: { onboarded: true }, page: 'setup' }
      scenario.status = answered(base({ plugin: { version: '1.2.3', installed_in: { profile: null, linked: true } } }))
      scenario.doctor = answered(doctor([]))
      await render()
      check('a linked checkout gets no update check and says how it is updated', () => {
        assert.equal(scenario.queries.filter(entry => entry.key === 'plugin-update').at(-1).enabled, false)
        assert.ok(!chip())
      })
    }
  },
  {
    name: 'page-update-busy',
    body: async ({ act, dom, scenario, root, render, settle, click, button, check, shows, tab, typeInto, answered, status, doctor, installAnswer, holdTimers }) => {
      localStudioRoute(scenario); activation(scenario)
      scenario.models = { data: { provider: 'example', model: 'Example 1',
        providers: [{ slug: 'example', name: 'Example', authenticated: true, models: ['Example 1'] }] } }
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')
      const scrim = () => document.querySelector('.cs-upd-scrim')
      const popover = () => scrim()?.textContent.replace(/\s+/g, ' ') ?? ''
      const inDialog = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const openChip = async () => { await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const base = () => ({ ...status(), plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } } })
      // Everything the update asks Hermes, in order: 'busy' for each look at the hermretro profile's chats.
      const log = []
      let sessions = () => []
      let updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: sessions() } }
      scenario.byMethod['plugins.manage'] = params => {
        if (params.action === 'list') return { plugins: [scenario['plugin-update'].data.row] }
        log.push(params.action === 'toggle' ? `toggle:${params.enable}` : params.action)
        if (params.action === 'update') return updateAnswer(params)
        return { ok: true, unchanged: false, gateway_reloaded: true, restart_required: false }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      const building = (title = 'Comet Drift') => ({ id: 's1', title, status: 'working' })
      scenario['plugin-update'] = answered({ target: { route: null, profile: 'default' }, row: { name: 'hermretro', update_available: true, update_target: 'abc' } })
      const fresh = async ({ busy = [], install = 'idle', page = 'games' } = {}) => {
        await act(async () => { root.render(null) })
        scenario.storage = { setup: { onboarded: true }, page }
        scenario.status = answered(base()); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: install, run_id: install === 'running' ? 'run-a' : null })
        scenario['update-busy'] = answered(busy)
        log.length = 0
        await render()
      }

      // A chat is building: Update waits for it, and says where.
      await fresh({ busy: ['Comet Drift'] })
      await openChip()
      check('while a chat builds, the dialog says which', () => {
        assert.match(popover(), /A game is being built in "Comet Drift"\. You can update when it finishes\./)
      })
      await click('Update', scrim()); await settle(40)
      check('Update then waits for the build, changing nothing yet', () => {
        assert.match(popover(), /"Comet Drift" is building\. The update starts as soon as it finishes\./)
        assert.equal(inDialog('Waiting…').disabled, true); assert.ok(inDialog('Cancel'))
        assert.ok(!log.includes('update'))
      })
      scenario['update-busy'] = answered([])
      await render(); await settle(40)
      check('once the build finishes, the update starts by itself', () => {
        assert.ok(log.includes('update')); assert.equal(chip().textContent, 'Updated')
      })
      await fresh({ busy: ['Comet Drift'] })
      await openChip(); await click('Update', scrim()); await click('Cancel', scrim())
      scenario['update-busy'] = answered([])
      await render(); await settle(40)
      check('Cancel forgets the waiting update', () => { assert.ok(!log.includes('update')) })
      await fresh({ busy: ['Comet Drift'] })
      check('the busy check runs every 5 seconds while an update is ready', () => {
        const query = scenario.queries.filter(entry => entry.key === 'update-busy').at(-1)
        assert.equal(query.enabled, true); assert.equal(query.refetchInterval, 5_000)
      })
      await fresh({ busy: ['Comet Drift', 'Moon Maze', 'Third'], page: 'setup' })
      await openChip()
      check('the update dialog names the ongoing builds when opened from a retired Setup bookmark', () => {
        assert.match(popover(), /Games are being built in 3 chats/)
        assert.ok(!document.querySelector('.cs-facts'))
      })

      // The toolchain install is running.
      await fresh({ install: 'running' })
      await openChip()
      check('while the game tools install, the dialog says so and Update would wait for it', () => {
        assert.match(popover(), /The game tools are being installed/); assert.equal(inDialog('Update').disabled, false)
      })

      // A build started after the last check: caught right before anything changes.
      sessions = () => [building()]
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a build that started since the last check holds the update before Hermes changes anything', () => {
        assert.deepEqual(log, ['busy'])
        assert.match(popover(), /"Comet Drift" is building\. The update starts as soon as it finishes/); assert.equal(inDialog('Waiting…').disabled, true)
      })

      // The check itself fails: no update on a guess.
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); throw new Error('profile not reachable') }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('when the chats cannot be checked, nothing is updated', () => {
        assert.deepEqual(log, ['busy']); assert.equal(chip().textContent, 'Update failed')
        assert.match(popover(), /Could not check whether a game is being built \(profile not reachable\)/)
      })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: sessions() } }

      // A build started while Hermes updated: the hermretro profile reloads only after it finishes.
      let looks = 0
      sessions = () => { looks += 1; return looks === 2 || looks === 3 ? [building('Moon Maze')] : [] }
      const clock = holdTimers()  // the update's wait for the build to finish, on the fake clock
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(300)
      check('a build started during the update is waited for, and the popover says so', () => {
        assert.match(popover(), /Waiting for "Moon Maze" to finish building/)
        assert.ok(!log.includes('toggle:false'), 'not reloaded while it builds')
      })
      for (let round = 0; round < 8 && !log.includes('toggle:true'); round++) await clock.fire()
      check('once it finishes, the hermretro profile reloads', () => {
        assert.deepEqual(log, ['busy', 'update', 'busy', 'busy', 'busy', 'finish', 'busy', 'toggle:false', 'toggle:true'])
        assert.equal(chip().textContent, 'Updated')
      })

      // Nothing new starts from the Build page while an update runs.
      sessions = () => []
      let finish
      updateAnswer = () => new Promise(resolve => { finish = resolve })
      scenario.games = answered({ games: [] })
      await fresh({ page: 'build' })
      const send = () => document.querySelector('.cs-b-new .cs-b-send')
      await typeInto(document.querySelector('.cs-b-new textarea'), 'A lighthouse game')
      check('with an idea typed, New Game can start', () => { assert.equal(send().disabled, false) })
      await openChip(); await click('Update', scrim()); await settle(40)
      await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) })
      await act(async () => { scrim().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('while updating, neither Escape nor a click beside the dialog closes it', () => {
        assert.ok(scrim())
        assert.match(popover(), /Updating/)
        assert.ok(scrim().contains(document.activeElement), 'focus stays inside when the actions disappear')
      })
      check('while updating, New Game cannot start a game', () => {
        assert.ok(send(), 'the New Game composer is shown'); assert.equal(send().disabled, true)
        assert.match(send().getAttribute('title'), /hermretro is updating/)
      })
      await act(async () => { finish({ ok: true, unchanged: true }) }); await settle(40)
      check('afterwards it starts games again', () => {
        assert.equal(send().disabled, false); assert.match(send().getAttribute('title'), /Start (building|planning)/)
      })
      await tab('Games')
    }
  },
  {
    name: 'page-update-reload',
    body: async ({ act, dom, scenario, root, render, settle, click, check, answered, notLoaded, status, doctor, installAnswer }) => {
      // An update made outside the page (a terminal, Hermes Market > Plugins): Hermes runs older hermretro code than is on
      // disk, and the page loads it by itself, once, without a restart.
      localStudioRoute(scenario); activation(scenario)
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')?.textContent ?? null
      const dialog = () => document.querySelector('.cs-upd-scrim')?.textContent.replace(/\s+/g, ' ') ?? ''
      const openDialog = async () => { await act(async () => { document.querySelector('.cs-upd-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const log = []
      let toggleAnswer = () => ({ ok: true, gateway_reloaded: true, restart_required: false })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: [] } }
      scenario.byMethod['plugins.manage'] = params => {
        if (params.action === 'list') return { plugins: [scenario['plugin-update'].data.row] }
        log.push(params.action === 'toggle' ? `toggle:${params.enable}` : params.action)
        return params.action === 'toggle' ? toggleAnswer(params) : { plugins: [] }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      const stale = (installedIn = { profile: 'default', linked: false }) =>
        answered({ ...status(), plugin: { version: '1.2.3', installed_in: installedIn }, restart_needed: true })
      const fresh = async ({ busy = [], installedIn } = {}) => {
        await act(async () => { root.render(null) })
        scenario.storage = { setup: { onboarded: true }, page: 'games' }
        scenario.desktopBuild = "other-build"
        scenario.status = stale(installedIn); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'idle' })
        scenario['update-busy'] = answered(busy)
        log.length = 0
        await render(); await settle(40)
      }

      await fresh()
      check('the page loads it by itself: the hermretro profile refreshed from where hermretro is installed, then switched off and on there', () => {
        assert.deepEqual(log, ['busy', 'busy', 'finish', 'busy', 'toggle:false', 'toggle:true'])
      })
      check('the pending Desktop refresh survives navigation', () => {
        assert.equal(scenario.storage[receipt].result, 'updated'); assert.equal(scenario.storage[receipt].from, '1.2.3')
      })
      log.length = 0
      await render(); await settle(40)
      check('it is loaded once, never again in a loop', () => { assert.deepEqual(log, []) })
      // The page the app loads next opens on the new version.
      const marker = scenario.storage[receipt]
      scenario.desktopBuild = build
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games', update: marker }
      scenario.status = answered({ ...status(), plugin: { version: '1.2.4', installed_in: { profile: 'default', linked: false } } })
      await render(); await settle(40)
      check('the reloaded page opens the dialog on the new version', () => { assert.match(dialog(), /What’s new.*1\.2\.4/) })
      // A second update made elsewhere while this page stays open: loaded too, once Hermes caught up with the first.
      await click('Done', document.querySelector('.cs-upd-scrim'))
      log.length = 0
      const current = scenario.status
      scenario.status = { ...stale(), isFetching: true }; await render(); await settle(40)
      scenario.status = current; await render(); await settle(40)
      check('an old restart flag while refetching never reloads a current studio', () => {
        assert.deepEqual(log, [])
        assert.equal(scenario.storage.update ?? null, null)
      })
      scenario.status = stale(); await render(); await settle(40)
      check('a later outside update in the same page is loaded too', () => { assert.deepEqual(log.slice(-2), ['toggle:false', 'toggle:true']) })

      // A build starts after the last cached check: the live check refuses the load, and it is not retried on that same
      // cached answer, only on a newer one.
      let building = true
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: building ? [{ title: 'Comet Drift', status: 'working' }] : [] } }
      await fresh()
      await render(); await settle(40); await render(); await settle(40)
      check('a build the live check finds stops the load, and the stale cached answer does not retry it', () => {
        assert.equal(log.filter(entry => entry === 'busy').length, 1); assert.ok(!log.some(entry => entry.startsWith('toggle')))
        assert.equal(scenario.storage.update ?? null, null)
      })
      building = false
      scenario['update-busy'] = { ...answered([]), dataUpdatedAt: Date.now() + 60_000 }
      await render(); await settle(40)
      check('a newer check that finds nothing building loads it', () => { assert.deepEqual(log.slice(-2), ['toggle:false', 'toggle:true']) })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: [] } }

      // A linked checkout: the dev loop reloads it.
      await fresh({ installedIn: { profile: null, linked: true } })
      check('a linked checkout is left alone', () => { assert.deepEqual(log, []); assert.equal(chip(), null) })

      await fresh({ busy: ['Comet Drift'] })
      check('while a game is being built, nothing is loaded', () => { assert.ok(!log.some(entry => entry.startsWith('toggle'))) })
      scenario['update-busy'] = answered([])
      await render(); await settle(40)
      check('once the build finishes, it is loaded', () => { assert.deepEqual(log.slice(-2), ['toggle:false', 'toggle:true']) })

      toggleAnswer = () => ({ ok: true, gateway_reloaded: false, restart_required: true })
      await fresh()
      check('when Hermes can load it only on a restart, the chip and its dialog say to restart Hermes', () => {
        assert.equal(chip(), 'Finish update')
      })
      await openDialog()
      check('the dialog says what to do', () => { assert.match(dialog(), /Restart the hermretro gateway/) })

      toggleAnswer = params => (params.enable ? { ok: false, error: 'no' } : { ok: true })
      await fresh()
      check('a plugin left switched off is said by the chip, and nothing tells the next page it updated', () => {
        assert.equal(chip(), 'Finish update'); assert.equal(scenario.storage.update ?? null, null)
      })
      scenario.status = notLoaded
      await render()
      check('the failure stays said once hermretro stops answering', () => { assert.equal(chip(), 'Finish update') })
      await openDialog()
      check('while status is unavailable, recovery details and Market remain accessible without retrying', () => {
        assert.match(dialog(), /could not be switched back on.*Open Hermes Market/)
        const finish = [...document.querySelectorAll('.cs-upd-scrim button')].find(button => button.textContent === 'Finish update')
        assert.equal(finish.disabled, true)
      })
      await act(async () => { document.querySelector('.cs-upd-x').click() })
      scenario.status = stale()
      await render()
      await openDialog()
      check('its dialog names what failed', () => { assert.match(dialog(), /hermretro could not be switched back on in the hermretro profile/) })
      toggleAnswer = () => ({ ok: true, gateway_reloaded: true, restart_required: false })
      log.length = 0
      await click('Finish update', document.querySelector('.cs-upd-scrim')); await settle(40)
      check('Finish update loads it again', () => { assert.deepEqual(log.slice(-2), ['toggle:false', 'toggle:true']) })

      // Installed into a profile the app cannot reach: its settings cannot be refreshed, so nothing is reloaded.
      await fresh({ installedIn: { profile: 'work', linked: false } })
      await openDialog()
      check('an install profile that cannot be reached fails the load before anything changes', () => {
        assert.match(dialog(), /Could not reach the work profile, where hermretro is installed/)
        assert.ok(!log.some(entry => entry.startsWith('toggle')))
        assert.equal(scenario.storage.update ?? null, null)
      })

      // The app cannot refresh the page's copy: reopening it does.
      await fresh()
      await openDialog()
      check('when the page could not be refreshed, the dialog asks to quit and reopen Hermes', () => {
        assert.match(dialog(), /quit and reopen Hermes Desktop/)
      })

      // The app on the profile hermretro was installed into, the hermretro profile reached through its route: the
      // settings refresh goes to the install profile, the build checks and the switch off and on to the hermretro profile.
      const elsewhere = { ...stale().data, plugin: { ...stale().data.plugin, root: '/plugins/hermretro' }, profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: true, installed: false, ours: false } } }
      const routed = []
      scenario.ambient = elsewhere
      scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'hermretro', connectionId: 'local' }]
      scenario.requestProfileHook = (route, method, params) => {
        if (method === 'plugin.hermretro.status' && params.activation_only) {
          routed.push(route.profile + ':activation')
          return { ...elsewhere, ok: true, restart_needed: false, desktop_build: build, process: 21 }
        }
        routed.push(`${route.profile}:${method === 'plugins.manage' ? `toggle:${params.enable}` : method}`)
        return method === 'session.active_list' ? { sessions: [] } : { ok: true, gateway_reloaded: true, restart_required: false }
      }
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games' }
      scenario.status = answered(elsewhere); log.length = 0
      await render(); await settle(40)
      check('each step goes to its profile', () => {
        assert.deepEqual(log, [])
        assert.deepEqual(routed, [
          'default:activation', 'hermretro:activation', 'hermretro:session.active_list', 'hermretro:session.active_list',
          'default:plugin.hermretro.studio_profile', 'hermretro:session.active_list', 'hermretro:activation', 'hermretro:toggle:false', 'hermretro:toggle:true',
          'default:activation', 'hermretro:activation'
        ])
        assert.equal(chip(), 'Updated')
      })
    }
  },
  {
    name: 'page-update-retry',
    body: async ({ act, dom, scenario, root, render, settle, click, button, check, holdTimers, answered, status, doctor, installAnswer }) => {
      localStudioRoute(scenario); activation(scenario)
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')
      const scrim = () => document.querySelector('.cs-upd-scrim')
      const popover = () => scrim()?.textContent.replace(/\s+/g, ' ') ?? ''
      const inDialog = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const openChip = async () => { await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const log = []
      const updates = []
      let sessions = () => []
      let updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      let toggleOn = () => ({ ok: true, gateway_reloaded: true })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: sessions() } }
      scenario.byMethod['plugins.manage'] = params => {
        if (params.action === 'list') return { plugins: [scenario['plugin-update'].data.row] }
        log.push(params.action === 'toggle' ? `toggle:${params.enable}` : params.action)
        if (params.action === 'update') { updates.push(params); return updateAnswer(params) }
        if (params.action === 'toggle' && params.enable) return toggleOn()
        return { ok: true, gateway_reloaded: true }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      const row = available => answered({ target: { route: null, profile: 'default' }, row: { name: 'hermretro', update_available: available, update_target: 'abc' } })
      const fresh = async (storage = {}, available = true) => {
        await act(async () => { root.render(null) })
        scenario.storage = { setup: { onboarded: true }, page: 'games', ...storage }
        scenario.status = answered({ ...status(), plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } } })
        scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'idle' })
        scenario['plugin-update'] = row(available); scenario['update-busy'] = answered([])
        log.length = 0; updates.length = 0
        await render()
      }

      // Both of Hermes's questions in one update: each yes is kept for the next try.
      updateAnswer = params => !params.force
        ? { ok: false, scan_blocked: true, scan_verdict: 'caution', scan_findings: [{ severity: 'high', file: 'a.yml', line: 1, description: 'x' }] }
        : !params.accept_capabilities
          ? { ok: false, consent_required: true, delta_lines: ['+ tool chromatic_new'] }
          : { ok: true, unchanged: false, gateway_reloaded: true }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      await click('Install anyway'); await settle(40)
      check('after the scan review, Hermes asks about the widened plugin', () => { assert.match(popover(), /adds to what hermretro can do/); assert.match(popover(), /\+ tool chromatic_new/) })
      await click('Install anyway'); await settle(40)
      check('the last try carries both answers, so the update goes through', () => {
        assert.deepEqual(updates.map(params => [Boolean(params.force), Boolean(params.accept_capabilities)]), [[false, false], [true, false], [true, true]])
        assert.equal(chip().textContent, 'Updated')
      })

      // A build starts while Hermes's question is on screen (after the last cached check): Install anyway is caught by the
      // live check, waits for the build, and keeps the yes.
      updateAnswer = params => (params.force ? { ok: true, unchanged: false, gateway_reloaded: true } : { ok: false, scan_blocked: true, scan_verdict: 'caution', scan_findings: [] })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      sessions = () => [{ title: 'Comet Drift', status: 'working' }]
      await click('Install anyway'); await settle(40)
      check('Install anyway while a game builds waits for it', () => { assert.equal(updates.length, 1); assert.ok(inDialog('Waiting…')) })
      sessions = () => []
      scenario['update-busy'] = { ...answered([]), dataUpdatedAt: Date.now() + 60_000 }
      await render(); await settle(40)
      check('and once it finishes, the update goes with the yes already given', () => {
        assert.deepEqual(updates.map(params => Boolean(params.force)), [false, true]); assert.equal(chip().textContent, 'Updated')
      })

      await fresh()
      await click('Update', scrim()); await settle(40)
      sessions = () => [{ title: 'Comet Drift', status: 'working' }]
      await click('Install anyway'); await settle(40)
      sessions = () => []
      scenario['plugin-update'].data.row.update_target = 'different'
      scenario['update-busy'] = { ...answered([]), dataUpdatedAt: Date.now() + 60_000 }
      await render(); await settle(40)
      check('a changed target discards queued scan consent', () => {
        assert.equal(updates.length, 1)
        assert.ok(inDialog('Update'))
      })

      await fresh()
      await click('Update', scrim()); await settle(40)
      scenario['plugin-update'].data.row.update_target = 'new-target'
      await render()
      check('a changed offer retires an open review without dismissing the new target', () => {
        assert.ok(inDialog('Update'))
        assert.ok(!inDialog('Install anyway'))
        assert.equal(updates.length, 1)
      })

      await fresh()
      await click('Update', scrim()); await settle(40)
      const manage = scenario.byMethod['plugins.manage']
      scenario.byMethod['plugins.manage'] = params => params.action === 'list'
        ? { plugins: [{ name: 'hermretro', update_target: 'replaced', update_available: true }] } : manage(params)
      await click('Install anyway'); await settle(40)
      check('a change found during approval goes back to the offer instead of retrying', () => {
        assert.equal(updates.length, 1)
        assert.ok(!inDialog('Try again'))
        assert.equal(scenario.queryData.get(JSON.stringify(['hermretro', 'plugin-update', 'default', 'local'])).row.update_target, 'replaced')
      })
      scenario.byMethod['plugins.manage'] = manage

      await fresh({ updatePending: { at: 1, error: 'Lost reply' } })
      await openChip(); await click('Finish update', scrim()); await settle(40)
      check('an inconclusive legacy request goes back to a fresh offer without installing', () => {
        assert.equal(updates.length, 0)
        assert.equal(scenario.storage.updatePending, null)
        assert.ok(inDialog('Update'))
      })

      // Switching hermretro back on in the hermretro profile fails: installed, not finished.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      toggleOn = () => ({ ok: false })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('an update that installed but could not finish says so, never "nothing was changed"', () => {
        assert.equal(chip().textContent, 'Finish update')
        assert.match(popover(), /The new version is installed, but hermretro could not be switched back on in the hermretro profile/)
        assert.ok(!/Nothing was changed/.test(popover())); assert.ok(scenario.storage[progress])
      })
      // The page is reopened: Hermes no longer offers an update (it is installed), the half-done one is still shown.
      await fresh({ [progress]: scenario.storage[progress] }, undefined)
      check('a reopened page still shows the unfinished update', () => { assert.equal(chip()?.textContent, 'Finish update') })
      updateAnswer = () => ({ ok: true, unchanged: true })
      toggleOn = () => ({ ok: true, gateway_reloaded: true })
      await openChip(); await click('Finish update', scrim()); await settle(40)
      check('Finish update runs the remaining steps without a second install', () => {
        assert.deepEqual(log, ['busy', 'busy', 'finish', 'busy', 'toggle:false', 'toggle:true'])
        assert.equal(chip().textContent, 'Updated'); assert.equal(scenario.storage[progress], null)
      })

      // The profile settings step fails, by an error or by its answer: installed, not finished; Finish update redoes it.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      for (const [form, answer] of [['an error', () => { throw new Error('backend gone') }], ['ok: false', () => ({ ok: false, error: 'profile locked' })]]) {
        scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return answer() }
        await fresh()
        await openChip(); await click('Update', scrim()); await settle(40)
        check(`a profile settings step that fails with ${form} leaves the update unfinished and reloads nothing`, () => {
          assert.equal(chip().textContent, 'Finish update'); assert.match(popover(), /the hermretro profile's settings were not updated/)
          assert.ok(!log.includes('toggle:false')); assert.ok(scenario.storage[progress])
        })
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      updateAnswer = () => ({ ok: true, unchanged: true })
      if (!scrim()) await openChip()
      log.length = 0
      await click('Finish update', scrim()); await settle(40)
      check('Finish update redoes the profile settings step, then reloads', () => {
        assert.deepEqual(log, ['busy', 'busy', 'finish', 'busy', 'toggle:false', 'toggle:true']); assert.equal(chip().textContent, 'Updated')
      })

      // Hermes installs the new version but its answer is lost (no JSON-RPC code: a timeout or a dropped connection).
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      updateAnswer = () => { throw new Error('request timed out') }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a lost answer from Hermes leaves the update unfinished, never "nothing was changed"', () => {
        assert.equal(chip().textContent, 'Finish update'); assert.match(popover(), /Hermes's answer was lost \(request timed out\)/)
        assert.ok(scenario.storage[progress]); assert.ok(!/Nothing was changed|new version is installed/.test(popover()))
      })
      updateAnswer = () => ({ ok: true, unchanged: true })
      log.length = 0
      if (!scrim()) await openChip()
      await click('Finish update', scrim()); await settle(40)
      check('a lost reply followed by unchanged is inconclusive', () => {
        assert.deepEqual(log, [])
        assert.equal(chip().textContent, 'Finish update')
      })
      const uncertain = scenario.storage[progress]
      await click('Dismiss request', scrim()); await settle(40)
      check('discarding an inconclusive request allows fresh review without replaying installation', () => {
        assert.equal(scenario.storage[progress], null); assert.ok(inDialog('Update')); assert.deepEqual(log, [])
      })
      await fresh({ [progress]: uncertain }, false)
      scenario['plugin-update'].data.row.version = '1.2.4'
      scenario.status.data.plugin.version = '1.2.4'
      await render(); await openChip(); await click('Finish update', scrim()); await settle(40)
      check('a newer manual installation clears a lost Git reply without another install', () => {
        assert.equal(scenario.storage[progress], null); assert.equal(updates.length, 0)
        assert.equal(chip().textContent, 'Updated'); assert.match(popover(), /What’s.*new/)
      })
      const remote = { ...uncertain, connectionId: 'remote' }
      await fresh({ updatePending: remote })
      await click('Update', scrim()); await settle(40)
      check('an unrelated legacy request survives a local update and does not block it', () => {
        assert.equal(updates.length, 1); assert.deepEqual(scenario.storage.updatePending, remote)
      })
      // A Hermes refusal (with a code) changed nothing: a plain failure that forgets the marker.
      updateAnswer = () => { throw Object.assign(new Error('Plugin is being updated by another process'), { code: 4021 }) }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a refusal from Hermes is a plain failure and leaves nothing pending', () => {
        assert.equal(chip().textContent, 'Update failed'); assert.equal(scenario.storage[progress], null)
      })
      // The app cannot list its profiles while the status says the hermretro profile exists: not read as "no profile".
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      await fresh()
      scenario.status = answered({ ...status(), plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } },
        profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: true, installed: true, ours: true } } })
      scenario.ambient = null
      scenario.routesError = new Error('connection registry unavailable')
      await act(async () => { root.render(null) }); await render()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a failed profile lookup stops the update before anything changes', () => {
        assert.ok(!log.includes('update'), log.join(', ')); assert.equal(chip().textContent, 'Update failed')
        assert.match(popover(), /Could not reach the hermretro profile \(connection registry unavailable\)/)
      })
      scenario.routesError = null
      // The lookup works but lists no hermretro profile although the status says there is one.
      scenario.routes = [{ profile: 'default', connectionId: 'local' }]
      log.length = 0
      await act(async () => { root.render(null) }); await render()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a hermretro profile the status reports but the app does not list stops the update too', () => {
        assert.ok(!log.includes('update'), log.join(', ')); assert.match(popover(), /the hermretro profile is not reachable right now/)
      })
      localStudioRoute(scenario); activation(scenario)

      // A build starts during the download, then the check fails: never read as idle, so no reload.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      let looks = 0
      sessions = () => {
        looks += 1
        if (looks === 1) return []
        if (looks === 2) return [{ title: 'Comet Drift', status: 'working' }]
        throw new Error('profile not reachable')
      }
      await fresh()
      const clock = holdTimers()
      await openChip(); await click('Update', scrim()); await settle(40)
      for (let round = 0; round < 8 && log.filter(entry => entry === 'busy').length < 7; round++) await clock.fire()
      check('a failed check after a busy one never reloads the hermretro profile', () => {
        assert.ok(!log.includes('toggle:false'), `no reload: ${log.join(', ')}`)
        assert.equal(chip().textContent, 'Finish update', log.join(',')); assert.match(popover(), /Could not check whether a game is being built/)
      })
    }
  }
])
