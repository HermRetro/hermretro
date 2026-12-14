import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'
import { localStudioRoute } from '../../update-route-fixture.mjs'

await runScenarios([
  {
    name: 'page-update',
    body: async ({ act, dom, scenario, root, render, settle, click, button, check, shows, tab, answered, status, doctor, installAnswer }) => {
      localStudioRoute(scenario)
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')
      const scrim = () => document.querySelector('.cs-upd-scrim')
      const popover = () => scrim()?.textContent.replace(/\s+/g, ' ') ?? ''
      // The dialog's own buttons (the corner card and the Setup row have an Update too).
      const inDialog = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const openChip = async () => { await act(async () => { chip().focus(); chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      // The app on the default profile, where the plugin was installed; the hermretro profile answers the page.
      const installed = { profile: 'default', linked: false }
      const base = (extra = {}) => ({ ...status(), plugin: { version: '1.2.3', installed_in: installed }, ...extra })
      const check_ = (row, target = { route: null, profile: 'default' }) => answered({ target, row: { name: 'hermretro', key: 'hermretro', ...row } })
      const calls = []
      let updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      scenario.byMethod['plugins.manage'] = params => {
        calls.push(params)
        if (params.action === 'update') return updateAnswer(params)
        if (params.action === 'toggle') return { ok: true, unchanged: false, gateway_reloaded: true, restart_required: false }
        return { plugins: [] }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { calls.push({ action: 'finish' }); return { ok: true } }
      scenario.byMethod['session.active_list'] = () => ({ sessions: [] })  // nothing is being built (page-update-busy covers that)
      const reconciled = []
      dom.window.hermesDesktop = { reconcileDesktopPlugins: async () => { reconciled.push(true); return [] } }
      const fresh = async (storage = {}) => {
        await act(async () => { root.render(null) })
        scenario.storage = { setup: { onboarded: true }, page: 'games', ...storage }
        scenario.status = answered(base()); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'idle' })
        scenario.notices.length = 0; calls.length = 0; reconciled.length = 0
        await render()
      }

      // Nothing new: no chip, and the Setup page says the version is current.
      scenario['plugin-update'] = check_({ update_available: undefined })
      await fresh()
      check('no chip while Hermes has no newer version', () => { assert.ok(!chip()) })
      check('the update check asks the profile the plugin was installed into, every 30 minutes', () => {
        const query = scenario.queries.filter(entry => entry.key === 'plugin-update').at(-1)
        assert.deepEqual(query.queryKey, ['hermretro', 'plugin-update', 'default']); assert.equal(query.enabled, true)
        assert.equal(query.refetchInterval, 30 * 60_000)
      })
      // A newer version: the chip, then the popover.
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })
      await fresh({ page: 'setup' })
      check('the header shows an "Update ready" chip', () => { assert.ok(chip()); assert.equal(chip().textContent, 'Update ready') })
      await openChip()
      check('the chip opens the dialog with Update and Later, and What\'s new while there are no notes', () => {
        assert.match(popover(), /A new version is ready/)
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
      check('it asks the app to refresh the page\'s own copy, and remembers the update for the reloaded page', () => {
        assert.equal(reconciled.length, 1)
        assert.equal(scenario.storage.update.result, 'updated'); assert.equal(scenario.storage.update.restart, false)
      })
      check('until the app reloads the page, the chip says it is updated', () => { assert.equal(chip().textContent, 'Updated') })

      // The page has not adopted the hermretro profile (the app is on another profile that answers): the profile is
      // still found among the app's routes and reloaded there.
      const elsewhere = { ...base(), profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: true, installed: false, ours: false } } }
      scenario.ambient = elsewhere
      scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'hermretro', connectionId: 'local' }]
      const viaRoute = []
      scenario.requestProfileHook = (route, method, params) => {
        viaRoute.push([route.profile, method, params?.action, params?.enable])
        if (method === 'session.active_list') return { sessions: [] }
        return { ok: true, gateway_reloaded: true }
      }
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games' }
      scenario.status = answered(elsewhere); calls.length = 0; reconciled.length = 0
      await render()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('an hermretro profile the page never adopted is still found and reloaded through its route', () => {
        assert.deepEqual(viaRoute.filter(([, method]) => method === 'plugins.manage'), [['hermretro', 'plugins.manage', 'toggle', false], ['hermretro', 'plugins.manage', 'toggle', true]])
        assert.equal(calls[0].action, 'update')
      })
      localStudioRoute(scenario); scenario.ambient = null

      // The page the app loads next says how it went, once.
      const marker = scenario.storage.update
      const initial = scenario.firstRun
      scenario.firstRun = { ...initial, profile_state: 'owned', installation: 'here', snapshot: 'snap', operation: 'complete' }
      await fresh({ update: marker })
      scenario.firstRun = initial
      check('the reloaded page opens the dialog on the update and forgets the marker', () => {
        assert.match(popover(), /You’re on 1\.2\.3/); assert.match(popover(), /Ready to use/)
        assert.equal(scenario.notices.length, 0); assert.equal(scenario.storage.update, null)
      })
      await click('Done', scrim())
      check('Done closes it and the chip stops saying Updated', () => { assert.ok(!scrim()); assert.notEqual(chip()?.textContent, 'Updated') })
      await fresh({ update: { result: 'updated', restart: false, at: Date.now() - 60 * 60_000 } })
      check('an old marker is not announced', () => { assert.ok(!scrim()) })

      // Something only a restart loads.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: false, restart_required: true })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('when Hermes could not load it, the chip asks for a restart of Hermes', () => {
        assert.equal(chip().textContent, 'Restart to finish'); assert.match(popover(), /installed\. Restart Hermes to finish loading it/)
      })

      // Only the page's copy is old (the app cannot refresh it): reopening the app loads it.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      const reconcile = dom.window.hermesDesktop
      dom.window.hermesDesktop = {}
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('when only the page could not be refreshed, the chip asks to quit and reopen Hermes', () => {
        assert.match(popover(), /installed\. Quit and reopen Hermes to finish loading it/)
      })
      dom.window.hermesDesktop = reconcile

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

      // The corner card: once per version. Later, or a click anywhere else, puts it away; the chip stays.
      const card = () => document.querySelector('.cs-upd-card')
      await fresh()
      check('a new version shows the corner card', () => { assert.ok(card()); assert.ok(!scrim()) })
      await click('Later', card())
      check('Later puts the card away for this version and keeps the chip', () => {
        assert.ok(!card()); assert.ok(chip()); assert.deepEqual(scenario.storage.updateLater, { version: null, target: 'abc123' })
      })
      await fresh({ updateLater: { version: null, target: 'abc123' } })
      check('a reopened page does not show it again for that version', () => { assert.ok(!card()); assert.ok(chip()) })
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'def456' })
      await fresh({ updateLater: { version: null, target: 'abc123' } })
      check('a newer version shows the card again', () => { assert.ok(card()) })
      await act(async () => { document.body.dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })
      check('a click anywhere else puts it away like Later', () => { assert.ok(!card()); assert.equal(scenario.storage.updateLater.target, 'def456') })
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      await fresh()
      await click('Update', card()); await settle(40)
      check('the card\'s Update runs the update in the full dialog', () => {
        assert.ok(!card()); assert.equal(calls[0]?.action, 'update'); assert.equal(chip().textContent, 'Updated')
      })

      // The releases: what each version newer than the installed one changed, newest first, and the version it goes to.
      const notes = [
        { version: '1.2.5', date: '2026-11-24T00:00:00Z', notes: [{ kind: 'new', text: 'Skins for the player' }, { kind: 'fixed', text: 'Builds keep one ROM' }] },
        { version: '1.2.4', date: '2026-11-20T00:00:00Z', notes: [{ kind: 'fixed', text: 'The player plays the newest build' }] },
        { version: '1.2.3', date: '2026-11-10T00:00:00Z', notes: [{ kind: 'new', text: 'Already installed' }] }
      ]
      scenario.releases = answered({ ok: true, releases: notes })
      scenario['plugin-update'] = check_({ update_available: undefined })
      await fresh()
      check('a release newer than the installed one shows the card even before Hermes\'s own check finds it', () => {
        const text = card().textContent.replace(/\s+/g, ' ')
        assert.match(text, /1\.2\.3.*1\.2\.5/); assert.match(text, /NewSkins for the player/); assert.match(text, /The player plays the newest build/)
        assert.ok(!/Already installed/.test(text))
      })
      check('the releases are asked every 30 minutes', () => {
        const query = scenario.queries.filter(entry => entry.key === 'releases').at(-1)
        assert.equal(query.enabled, true); assert.equal(query.refetchInterval, 30 * 60_000)
      })
      await openChip()
      check('the chip opens the full dialog with the same notes and no What\'s new link', () => {
        assert.ok(!card()); assert.match(popover(), /v1\.2\.5/); assert.match(popover(), /v1\.2\.4/); assert.ok(!/What's new/.test(popover()))
      })
      await fresh({ update: { result: 'updated', restart: false, at: Date.now(), from: '1.2.1' } })
      check('after an update the dialog lists what the releases it brought changed', () => {
        assert.match(popover(), /You’re on 1\.2\.3/); assert.match(popover(), /Already installed/); assert.ok(!/Skins for the player/.test(popover()))
      })
      // Put away before the notes arrived: the notes arriving do not bring the same version back.
      scenario['plugin-update'] = check_({ update_available: true, update_target: 'abc123' })
      scenario.releases = undefined
      await fresh({ updateLater: { version: null, target: 'abc123' } })
      scenario.releases = answered({ ok: true, releases: notes })
      await render()
      check('a version put away before its notes arrived stays put away once they do', () => { assert.ok(!card()); assert.ok(chip()) })

      // An install Hermes pinned to a commit: a newer release offers nothing Hermes would do.
      scenario['plugin-update'] = check_({ update_available: undefined, pinned_sha: 'f'.repeat(40) })
      await fresh()
      check('a pinned install gets no card and no chip for a newer release', () => { assert.ok(!card()); assert.ok(!chip()) })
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
      localStudioRoute(scenario)
      scenario.models = { data: { provider: 'example', model: 'Example 1',
        providers: [{ slug: 'example', name: 'Example', authenticated: true, models: ['Example 1'] }] } }
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')
      const scrim = () => document.querySelector('.cs-upd-scrim')
      const popover = () => scrim()?.textContent.replace(/\s+/g, ' ') ?? ''
      // The dialog's own buttons (the corner card and the Setup row have an Update too).
      const inDialog = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const openChip = async () => { await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const base = () => ({ ...status(), plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } } })
      // Everything the update asks Hermes, in order: 'busy' for each look at the hermretro profile's chats.
      const log = []
      let sessions = () => []
      let updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true, restart_required: false })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: sessions() } }
      scenario.byMethod['plugins.manage'] = params => {
        log.push(params.action === 'toggle' ? `toggle:${params.enable}` : params.action)
        if (params.action === 'update') return updateAnswer(params)
        return { ok: true, unchanged: false, gateway_reloaded: true, restart_required: false }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      dom.window.hermesDesktop = { reconcileDesktopPlugins: async () => [] }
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
        assert.deepEqual(log, ['busy', 'update', 'finish', 'busy', 'busy', 'busy', 'toggle:false', 'toggle:true'])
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
      await act(async () => { scrim().dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })
      check('while updating, neither Escape nor a click beside the dialog closes it', () => { assert.ok(scrim()); assert.match(popover(), /Updating/) })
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
      localStudioRoute(scenario)
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')?.textContent ?? null
      const dialog = () => document.querySelector('.cs-upd-scrim')?.textContent.replace(/\s+/g, ' ') ?? ''
      const openDialog = async () => { await act(async () => { document.querySelector('.cs-upd-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const log = []
      let toggleAnswer = () => ({ ok: true, gateway_reloaded: true, restart_required: false })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: [] } }
      scenario.byMethod['plugins.manage'] = params => {
        log.push(params.action === 'toggle' ? `toggle:${params.enable}` : params.action)
        return params.action === 'toggle' ? toggleAnswer(params) : { plugins: [] }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      const reconciled = []
      dom.window.hermesDesktop = { reconcileDesktopPlugins: async () => { reconciled.push(true); return [] } }
      const stale = (installedIn = { profile: 'default', linked: false }) =>
        answered({ ...status(), plugin: { version: '1.2.3', installed_in: installedIn }, restart_needed: true })
      const fresh = async ({ busy = [], installedIn } = {}) => {
        await act(async () => { root.render(null) })
        scenario.storage = { setup: { onboarded: true }, page: 'games' }
        scenario.status = stale(installedIn); scenario.doctor = answered(doctor([])); scenario.install = installAnswer({ state: 'idle' })
        scenario['update-busy'] = answered(busy)
        log.length = 0; reconciled.length = 0
        await render(); await settle(40)
      }

      await fresh()
      check('the page loads it by itself: the hermretro profile refreshed from where hermretro is installed, then switched off and on there', () => {
        assert.deepEqual(log, ['busy', 'finish', 'busy', 'toggle:false', 'toggle:true'])
      })
      check('then the app refreshes the page, which is told how it went', () => {
        assert.equal(reconciled.length, 1)
        assert.equal(scenario.storage.update.result, 'updated'); assert.equal(scenario.storage.update.from, '1.2.3')
      })
      log.length = 0
      await render(); await settle(40)
      check('it is loaded once, never again in a loop', () => { assert.deepEqual(log, []) })
      // The page the app loads next opens on the new version.
      const marker = scenario.storage.update
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games', update: marker }
      scenario.status = answered({ ...status(), plugin: { version: '1.2.4', installed_in: { profile: 'default', linked: false } } })
      await render(); await settle(40)
      check('the reloaded page opens the dialog on the new version', () => { assert.match(dialog(), /You’re on 1\.2\.4/) })
      // A second update made elsewhere while this page stays open: loaded too, once Hermes caught up with the first.
      await click('Done', document.querySelector('.cs-upd-scrim'))
      log.length = 0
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
        assert.equal(chip(), 'Restart to finish')
      })
      await openDialog()
      check('the dialog says what to do', () => { assert.match(dialog(), /The new version is installed\. Restart Hermes to finish loading it/) })

      toggleAnswer = params => (params.enable ? { ok: false, error: 'no' } : { ok: true })
      await fresh()
      check('a plugin left switched off is said by the chip, and nothing tells the next page it updated', () => {
        assert.equal(chip(), 'Finish update'); assert.equal(scenario.storage.update ?? null, null)
      })
      scenario.status = notLoaded
      await render()
      check('the failure stays said once hermretro stops answering', () => { assert.equal(chip(), 'Finish update') })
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
      dom.window.hermesDesktop = {}
      await fresh()
      await openDialog()
      check('when the page could not be refreshed, the dialog asks to quit and reopen Hermes', () => {
        assert.match(dialog(), /Quit and reopen Hermes to finish loading it/)
      })
      dom.window.hermesDesktop = { reconcileDesktopPlugins: async () => { reconciled.push(true); return [] } }

      // The app on the profile hermretro was installed into, the hermretro profile reached through its route: the
      // settings refresh goes to the install profile, the build checks and the switch off and on to the hermretro profile.
      const elsewhere = { ...stale().data, profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: true, installed: false, ours: false } } }
      const routed = []
      scenario.ambient = elsewhere
      scenario.routes = [{ profile: 'default', connectionId: 'local' }, { profile: 'hermretro', connectionId: 'local' }]
      scenario.requestProfileHook = (route, method, params) => {
        routed.push(`${route.profile}:${method === 'plugins.manage' ? `toggle:${params.enable}` : method}`)
        return method === 'session.active_list' ? { sessions: [] } : { ok: true, gateway_reloaded: true, restart_required: false }
      }
      await act(async () => { root.render(null) })
      scenario.storage = { setup: { onboarded: true }, page: 'games' }
      scenario.status = answered(elsewhere); log.length = 0
      await render(); await settle(40)
      check('each step goes to its profile', () => {
        assert.deepEqual(log, ['finish'])
        assert.deepEqual(routed, ['hermretro:session.active_list', 'hermretro:session.active_list', 'hermretro:toggle:false', 'hermretro:toggle:true'])
      })
    }
  },
  {
    name: 'page-update-retry',
    body: async ({ act, dom, scenario, root, render, settle, click, button, check, holdTimers, answered, status, doctor, installAnswer }) => {
      localStudioRoute(scenario)
      const document = dom.window.document
      scenario.byMethod['plugin.hermretro.install'] = () => installAnswer({ state: 'idle' }).data
      const chip = () => document.querySelector('.cs-upd-chip')
      const scrim = () => document.querySelector('.cs-upd-scrim')
      const popover = () => scrim()?.textContent.replace(/\s+/g, ' ') ?? ''
      // The dialog's own buttons (the corner card and the Setup row have an Update too).
      const inDialog = label => [...(scrim()?.querySelectorAll('button') ?? [])].find(node => node.textContent === label)
      const openChip = async () => { await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const log = []
      const updates = []
      let sessions = () => []
      let updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      let toggleOn = () => ({ ok: true, gateway_reloaded: true })
      scenario.byMethod['session.active_list'] = () => { log.push('busy'); return { sessions: sessions() } }
      scenario.byMethod['plugins.manage'] = params => {
        log.push(params.action === 'toggle' ? `toggle:${params.enable}` : params.action)
        if (params.action === 'update') { updates.push(params); return updateAnswer(params) }
        if (params.action === 'toggle' && params.enable) return toggleOn()
        return { ok: true, gateway_reloaded: true }
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      dom.window.hermesDesktop = { reconcileDesktopPlugins: async () => [] }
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

      // Switching hermretro back on in the hermretro profile fails: installed, not finished.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      toggleOn = () => ({ ok: false })
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('an update that installed but could not finish says so, never "nothing was changed"', () => {
        assert.equal(chip().textContent, 'Finish update')
        assert.match(popover(), /The new version is installed, but hermretro could not be switched back on in the hermretro profile/)
        assert.ok(!/Nothing was changed/.test(popover())); assert.ok(scenario.storage.updatePending)
      })
      // The page is reopened: Hermes no longer offers an update (it is installed), the half-done one is still shown.
      await fresh({ updatePending: scenario.storage.updatePending }, undefined)
      check('a reopened page still shows the unfinished update', () => { assert.equal(chip()?.textContent, 'Finish update') })
      updateAnswer = () => ({ ok: true, unchanged: true })
      toggleOn = () => ({ ok: true, gateway_reloaded: true })
      await openChip(); await click('Finish update', scrim()); await settle(40)
      check('Finish update runs the remaining steps although Hermes answers "unchanged"', () => {
        assert.deepEqual(log, ['busy', 'update', 'finish', 'busy', 'toggle:false', 'toggle:true'])
        assert.equal(chip().textContent, 'Updated'); assert.equal(scenario.storage.updatePending, null)
      })

      // The profile settings step fails, by an error or by its answer: installed, not finished; Finish update redoes it.
      updateAnswer = () => ({ ok: true, unchanged: false, gateway_reloaded: true })
      for (const [form, answer] of [['an error', () => { throw new Error('backend gone') }], ['ok: false', () => ({ ok: false, error: 'profile locked' })]]) {
        scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return answer() }
        await fresh()
        await openChip(); await click('Update', scrim()); await settle(40)
        check(`a profile settings step that fails with ${form} leaves the update unfinished and reloads nothing`, () => {
          assert.equal(chip().textContent, 'Finish update'); assert.match(popover(), /the hermretro profile's settings were not updated/)
          assert.ok(!log.includes('toggle:false')); assert.ok(scenario.storage.updatePending)
        })
      }
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      updateAnswer = () => ({ ok: true, unchanged: true })
      if (!scrim()) await openChip()
      log.length = 0
      await click('Finish update', scrim()); await settle(40)
      check('Finish update redoes the profile settings step, then reloads', () => {
        assert.deepEqual(log, ['busy', 'update', 'finish', 'busy', 'toggle:false', 'toggle:true']); assert.equal(chip().textContent, 'Updated')
      })

      // Hermes installs the new version but its answer is lost (no JSON-RPC code: a timeout or a dropped connection).
      scenario.byMethod['plugin.hermretro.studio_profile'] = () => { log.push('finish'); return { ok: true } }
      updateAnswer = () => { throw new Error('request timed out') }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a lost answer from Hermes leaves the update unfinished, never "nothing was changed"', () => {
        assert.equal(chip().textContent, 'Finish update'); assert.match(popover(), /Hermes's answer was lost \(request timed out\)/)
        assert.ok(scenario.storage.updatePending); assert.ok(!/Nothing was changed/.test(popover()))
      })
      updateAnswer = () => ({ ok: true, unchanged: true })
      log.length = 0
      if (!scrim()) await openChip()
      await click('Finish update', scrim()); await settle(40)
      check('the retry finds it installed ("unchanged") and still finishes every step', () => {
        assert.deepEqual(log, ['busy', 'update', 'finish', 'busy', 'toggle:false', 'toggle:true']); assert.equal(chip().textContent, 'Updated')
      })
      // A Hermes refusal (with a code) changed nothing: a plain failure that forgets the marker.
      updateAnswer = () => { throw Object.assign(new Error('Plugin is being updated by another process'), { code: 4021 }) }
      await fresh()
      await openChip(); await click('Update', scrim()); await settle(40)
      check('a refusal from Hermes is a plain failure and leaves nothing pending', () => {
        assert.equal(chip().textContent, 'Update failed'); assert.equal(scenario.storage.updatePending, null)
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
      localStudioRoute(scenario)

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
