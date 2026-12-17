import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-options',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, settle, typeInto }) => {
      const SKINS = [{ id: 'hermes-midnight', name: 'Nous Black', swatch: '#15171c' }, { id: 'hermes-blue', name: 'Nous Blue', swatch: '#0053fd' }]
      buildScenario({ selected: 'new' })
      scenario.optionSkins = answered({ ok: true, url: 'http://127.0.0.1:9/t/demo/index.html', skins: SKINS, skin: 'hermes-midnight' })
      scenario.games = answered({ ok: true, games: [{ id: 'plain', title: 'Plain', imageVersion: null }, { id: 'newest', title: 'Newest', imageVersion: 'b'.repeat(24) }, { id: 'older', title: 'Older', imageVersion: 'a'.repeat(24) }] })
      scenario.gameImage = key => answered({ ok: true, thumb: `data:image/png;base64,${key[3]}`, cover: false })
      scenario.storage.inlinePlayer = { view: 'screen', scale: 2, finish: '', panel: true }
      scenario.byMethod['plugin.hermretro.skins_folder'] = { ok: true, path: '/h/hermretro/skins' }
      await render()

      const doc = dom.window.document
      const menu = () => doc.querySelector('.cs-opt-box')
      const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
      const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
      const tabs = () => [...doc.querySelectorAll('.cs-opt-tabs button')].map(button => button.textContent)
      const shownTab = () => doc.querySelector('.cs-opt-tabs [aria-selected="true"]')?.textContent ?? null
      const press = async name => {
        const event = new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })
        await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(event) })
        return event.defaultPrevented
      }
      const gear = () => doc.querySelector('.cs-opt-gear')

      check('the menu is closed', () => {
        assert.ok(menu() === null, 'no menu')
        assert.equal(gear().getAttribute('aria-pressed'), 'false')
        assert.ok(doc.querySelector('.cs-pad > .cs-bg:not([hidden])'))
      })
      assert.equal(await press('ArrowRight'), false, 'a closed menu takes no key')
      assert.deepEqual(scenario.storage.inlinePlayer, { view: 'screen', scale: 2, finish: '', panel: true })

      const page = doc.querySelector('.cs-pad')
      const viewport = page.closest('[data-slot="scroll-area-viewport"]')
      const scrollbar = doc.querySelector('[data-slot="scroll-area-scrollbar"]')
      const draft = page.querySelector('.cs-b-comp textarea')
      await typeInto(draft, 'A lunar rover')
      const toggle = () => act(async () => { gear().click() })
      gear().focus()
      await toggle()
      check('Settings opens Options on the Game tab over the active Build page', () => {
        assert.ok(menu())
        assert.equal(gear().getAttribute('aria-pressed'), 'true')
        assert.equal(doc.querySelector('.cs-opt h2').textContent, 'Options')
        assert.deepEqual(tabs(), ['Game', 'Player', 'Look', 'Chromatic', 'External', 'Studio', 'Labs'])
        assert.equal(shownTab(), 'Game')
        assert.equal(doc.querySelector('nav[aria-label="Studio pages"] [aria-current]')?.textContent, 'Build')
        assert.ok(page.hasAttribute('inert') && page.contains(draft))
        assert.equal(dom.window.getComputedStyle(viewport).overflowY, 'hidden')
        assert.equal(dom.window.getComputedStyle(scrollbar).display, 'none')
        assert.equal(dom.window.getComputedStyle(draft).visibility, 'visible')
        assert.ok(!menu().closest('[inert]'))
        assert.ok(doc.activeElement === menu())
      })
      let shortcut = false
      const onShortcut = () => { shortcut = true }
      dom.window.addEventListener('keydown', onShortcut)
      await press('1')
      dom.window.removeEventListener('keydown', onShortcut)
      assert.equal(shortcut, false, 'page shortcuts do not receive menu keys')
      const stops = menu().querySelectorAll('button:not(:disabled)')
      stops[stops.length - 1].focus()
      assert.equal(await press('Tab'), true)
      assert.ok(doc.activeElement === stops[0], 'Tab wraps inside Options')

      await click('Player', doc.querySelector('.cs-opt-tabs'))
      check('the Player tab shows the inline player\'s choices', () => {
        assert.deepEqual(rows(), ['View: Screen', 'Skin: Nous Black', 'Scale: 2×', 'Playtest panel: Open', 'Your skins: Open folder'])
        assert.equal(current(), null)
        assert.match(doc.querySelector('.cs-opt-shell').src, /\/t\/demo\/codex-annotations\/chromatic-hermes-midnight\.webp$/)
        assert.equal(doc.querySelector('.cs-opt-screen').src, 'data:image/png;base64,newest', 'the first game with a picture, newest first, is on its screen')
        assert.deepEqual([...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent), ['↑↓Move', '←→Change', '↵Open', 'EscBack'])
      })

      assert.equal(await press('ArrowRight'), false, 'no key acts on a row not shown')
      assert.equal(await press('Enter'), false)
      assert.equal(scenario.storage.inlinePlayer.view, 'screen')
      assert.equal(await press('ArrowDown'), true)
      check('the first arrow shows the cursor where it was, without moving it', () => assert.equal(current(), 'View'))
      assert.equal(await press('ArrowRight'), true)
      await press('ArrowDown')
      await press('ArrowLeft')
      await press('ArrowDown')
      await press('ArrowRight')
      check('arrows change the player settings the inline player keeps', () => {
        assert.deepEqual(scenario.storage.inlinePlayer, { view: 'device', scale: 3, finish: 'hermes-blue', panel: true })
        assert.deepEqual(rows().slice(0, 3), ['View: Chromatic', 'Skin: Nous Blue', 'Scale: 3×'])
        assert.equal(current(), 'Scale')
        assert.match(doc.querySelector('.cs-opt-shell').src, /chromatic-hermes-blue\.webp$/)
      })

      await act(async () => { menu().querySelector('[aria-label="Previous Playtest panel"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
      check('a click on an arrow changes its row', () => {
        assert.equal(scenario.storage.inlinePlayer.panel, false)
        assert.ok(rows().includes('Playtest panel: Closed'))
      })

      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowDown')
      await press('Enter')
      await settle()
      check('Enter on Your skins shows the skins folder', () => {
        assert.equal(current(), 'Your skins')
        assert.ok(scenario.calls.some(([, method]) => method === 'plugin.hermretro.skins_folder'))
        assert.equal(scenario.revealed, '/h/hermretro/skins')
      })

      for (let i = 0; i < 6; i++) await press('ArrowUp')
      await press('ArrowRight')
      check('up past the first row reaches the tabs, where the arrows switch tab', () => {
        assert.equal(shownTab(), 'Look')
        assert.equal(current(), null)
        assert.deepEqual(rows(), ['Background: Nous Platformer'])
        assert.ok(doc.querySelector('.cs-opt-preview .cs-bg-preview'))
        assert.deepEqual([...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent), ['↑↓Move', '←→Change', 'EscBack'], 'no Open on a tab with nothing to open')
      })

      await press('ArrowDown')
      await press('ArrowRight')
      check('Blank is saved and shows a plain preview', () => {
        assert.equal(scenario.storage.background, 'blank')
        assert.deepEqual(rows(), ['Background: Blank'])
        assert.ok(doc.querySelector('.cs-opt-preview.blank'))
        assert.ok(doc.querySelector('.cs-pad > .cs-bg:not([hidden])') === null, 'no background shown')
      })

      await click('Player', doc.querySelector('.cs-opt-tabs'))
      await press('ArrowDown')
      check('a click on a tab opens it at its first row', () => {
        assert.equal(shownTab(), 'Player')
        assert.equal(current(), 'View')
      })

      const keyOn = async (target, init) => {
        const event = new dom.window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
        await act(async () => { target.dispatchEvent(event) })
        return event.defaultPrevented
      }
      const folderAsks = () => scenario.calls.filter(([, method]) => method === 'plugin.hermretro.skins_folder').length
      const asked = folderAsks()
      for (let i = 0; i < 6; i++) await press('ArrowDown')
      const next = menu().querySelector('[aria-label="Next View"]')
      next.focus()
      const enterOnButton = await keyOn(next, { key: 'Enter' })
      const shiftArrow = await keyOn(menu(), { key: 'ArrowRight', shiftKey: true })
      const outside = doc.createElement('button')
      doc.body.appendChild(outside)
      const enterOutside = await keyOn(outside, { key: 'Enter' })
      outside.remove()
      check('Enter on a focused button never runs the cursor\'s row, and Shift or focus outside leave keys alone', () => {
        assert.equal(current(), 'Your skins')
        assert.equal(enterOnButton, true, 'a button on a row the cursor is not on takes no Enter')
        assert.equal(shiftArrow, false)
        assert.equal(enterOutside, false)
        assert.equal(folderAsks(), asked, 'the skins folder was not asked for again')
        assert.equal(scenario.storage.inlinePlayer.view, 'device')
      })
      menu().querySelector('[aria-label="Previous View"]').focus()
      for (let i = 0; i < 6; i++) await press('ArrowUp')
      await press('ArrowRight')
      const afterSwitch = doc.activeElement
      await press('ArrowDown')
      check('a tab switched from a focused row button keeps the keys in the menu', () => {
        assert.equal(shownTab(), 'Look')
        assert.ok(afterSwitch === menu(), 'focus moves to the menu')
        assert.equal(current(), 'Background')
      })
      await press('ArrowUp')
      await press('ArrowLeft')

      assert.equal(await press('Escape'), true)
      check('Esc closes the menu and leaves the draft in place', () => {
        assert.ok(menu() === null, 'no menu')
        assert.equal(gear().getAttribute('aria-pressed'), 'false')
        assert.ok(!page.hasAttribute('inert') && draft.isConnected)
        assert.notEqual(dom.window.getComputedStyle(viewport).overflowY, 'hidden')
        assert.notEqual(dom.window.getComputedStyle(scrollbar).display, 'none')
        assert.equal(draft.value, 'A lunar rover')
        assert.ok(doc.activeElement === gear())
        assert.equal(doc.querySelector('nav[aria-label="Studio pages"] [aria-current]')?.textContent, 'Build')
      })
      await toggle()
      await act(async () => { menu().querySelector('h2').click() })
      assert.ok(menu(), 'clicks inside stay in Options')
      await act(async () => { doc.querySelector('.cs-opt').click() })
      assert.ok(!menu() && !page.hasAttribute('inert'), 'clicking the backdrop dismisses Options')
      await toggle()
      await act(async () => { doc.querySelector('.cs-refresh').click() })
      assert.ok(!menu() && doc.activeElement === gear(), 'a click in the header dismisses Options')
      await toggle()
      await toggle()
      assert.ok(!menu() && !page.hasAttribute('inert'), 'Settings also closes Options')
      assert.equal(await press('ArrowLeft'), false, 'a closed menu takes no key')
      assert.equal(scenario.storage.inlinePlayer.view, 'device')
    }
  },
  {
    name: 'page-options-game',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto, holdTimers }) => {
      const SETTING = 'plugin.hermretro.plugin_setting'
      holdTimers()
      buildScenario({ selected: 'new' })
      const withStatus = extra => { scenario.status = answered({ ...complete, hardware_enabled: false, ...extra }) }
      withStatus({ live_player: false })
      scenario.games = answered({ games: [], pending: [] })
      scenario.models = answered({ model: 'claude-opus-5-5', provider: 'anthropic', providers: [
        { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-opus-5-5', 'claude-haiku-5-5'],
          capabilities: { 'claude-opus-5-5': { reasoning: true, can_disable_reasoning: false } } },
        { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: ['gpt-6.2-sol', 'gpt-5-mini'],
          capabilities: { 'gpt-6.2-sol': { fast: true, reasoning: true }, 'gpt-5-mini': { reasoning: true } } },
        { slug: 'gone', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
      const calls = []
      scenario.byMethod['session.create'] = params => {
        calls.push(['create', params])
        return { session_id: `rt-new-${calls.length}`, stored_session_id: `st-new-${calls.length}`, info: { model: params.model, provider: params.provider }, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = params => { calls.push(['build', params]); return { ok: true } }
      scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
      await render()
      await settle()

      const doc = dom.window.document
      const menu = () => doc.querySelector('.cs-opt-box')
      const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
      const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
      const title = () => doc.querySelector('.cs-opt h2').textContent
      const hints = () => [...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent)
      const press = async name => {
        await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
        await settle()
      }
      const gear = async () => { await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const mode = () => doc.querySelector('.cs-b-opts [aria-checked="true"]')?.dataset.mode ?? null
      const chip = () => doc.querySelector('.cs-b-new .cs-b-mp-chip').textContent

      check('New Game starts with Build it when nothing is saved', () => assert.equal(mode(), 'build'))

      await gear()
      await settle()
      check('Game is the first tab: Start with, Model, Effort and Playable copy, with Hermes\'s default model shown but not saved', () => {
        assert.equal(doc.querySelector('.cs-opt-tabs [aria-selected="true"]').textContent, 'Game')
        assert.deepEqual(rows(), ['Start with: Build it', 'Model: Claude Opus 5.5', 'Effort: Default', 'Playable copy: Off'])
        assert.equal(current(), null)
        assert.deepEqual(hints(), ['↑↓Move', '←→Change', '↵Open', 'EscBack'])
        assert.equal(scenario.storage.buildModel, undefined)
      })

      await act(async () => { [...doc.querySelectorAll('.cs-opt-row b')].find(label => label.textContent === 'Model').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('a click on the Model row opens its screen', () => assert.equal(title(), 'Options › Model'))
      await press('Escape')
      check('and Esc comes back to the row that was clicked', () => {
        assert.equal(title(), 'Options')
        assert.equal(current(), 'Model')
      })
      await press('ArrowUp')
      await act(async () => { [...doc.querySelectorAll('.cs-opt-row')].find(row => row.querySelector('b').textContent === 'Model').querySelector('button').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
      await settle()
      await press('Escape')
      check('a click on the Model row\'s ▶ also leaves the cursor on Model', () => {
        assert.equal(title(), 'Options')
        assert.equal(current(), 'Model')
      })
      await press('ArrowUp')

      await press('ArrowRight')
      check('Start with is saved, and the untouched New Game follows it', () => {
        assert.equal(scenario.storage.buildStartWith, 'plan')
        assert.ok(rows().includes('Start with: Plan first'))
      })

      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowRight')
      check('Effort steps over the levels the model allows and saves the default for new chats', () => {
        assert.ok(rows().includes('Effort: Minimal'), 'no Off for a model that cannot turn reasoning off')
        assert.deepEqual(scenario.storage.buildModel, { model: 'claude-opus-5-5', provider: 'anthropic', effort: 'minimal' })
      })

      await press('ArrowLeft')
      check('Default stays in the cycle, and choosing it clears the saved effort', () => {
        assert.ok(rows().includes('Effort: Default'))
        assert.deepEqual(scenario.storage.buildModel, { model: 'claude-opus-5-5', provider: 'anthropic' })
      })
      await press('ArrowRight')

      await press('ArrowUp')
      await press('Enter')
      check('Enter on Model opens its own screen with every signed-in model and the current one marked', () => {
        assert.equal(title(), 'Options › Model')
        assert.equal(doc.querySelector('.cs-opt h2 em').textContent, 'Options › ')
        assert.ok(doc.querySelector('.cs-opt-tabs') === null, 'no tabs')
        assert.deepEqual(rows(), ['Claude Opus 5.5: ✓ Anthropic', 'Claude Haiku 5.5: Anthropic', 'GPT-6.2 Sol: ChatGPT or Codex Subscription', 'GPT-5 Mini: ChatGPT or Codex Subscription'])
        assert.equal(current(), 'Claude Opus 5.5')
        assert.deepEqual(hints(), ['↑↓Move', '↵Choose', 'EscBack'])
        assert.ok(menu().contains(doc.activeElement))
      })

      await press('ArrowDown')
      await press('ArrowUp')
      await press('ArrowUp')
      await press('ArrowDown')
      await press('ArrowDown')
      check('the arrows move over the models', () => assert.equal(current(), 'GPT-6.2 Sol'))

      await press('Escape')
      check('Esc goes back to the Game tab without changing the model', () => {
        assert.equal(title(), 'Options')
        assert.equal(current(), 'Model')
        assert.ok(rows().includes('Model: Claude Opus 5.5'))
        assert.equal(scenario.storage.buildModel.model, 'claude-opus-5-5')
      })

      await press('Enter')
      await press('ArrowDown')
      await press('ArrowDown')
      await press('Enter')
      check('Enter picks a model and goes back, and Fast shows for a model that offers it', () => {
        assert.equal(title(), 'Options')
        assert.equal(current(), 'Model')
        assert.deepEqual(rows(), ['Start with: Plan first', 'Model: GPT-6.2 Sol', 'Effort: Minimal', 'Fast: Off', 'Playable copy: Off'])
        assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'minimal' })
        assert.ok(menu().contains(doc.activeElement))
      })

      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowRight')
      check('Fast is saved with the default', () => {
        assert.ok(rows().includes('Fast: On'))
        assert.equal(scenario.storage.buildModel.fast, true)
      })

      await act(async () => { menu().querySelector('button[aria-label="GPT-6.2 Sol"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
      await settle()
      check('a click on the model\'s arrow opens the screen too, with the picked model marked', () => {
        assert.equal(title(), 'Options › Model')
        assert.equal(current(), null)
        assert.ok(rows().includes('GPT-6.2 Sol: ✓ ChatGPT or Codex Subscription'))
      })
      await act(async () => { [...doc.querySelectorAll('.cs-opt-row')].find(row => row.textContent.includes('GPT-5 Mini')).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('a click on a model picks it; Fast is hidden and turned off for a model without it', () => {
        assert.equal(title(), 'Options')
        assert.deepEqual(rows(), ['Start with: Plan first', 'Model: GPT-5 Mini', 'Effort: Minimal', 'Playable copy: Off'])
        assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-5-mini', provider: 'openai-codex', effort: 'minimal', fast: false })
      })

      const playable = () => doc.querySelectorAll('.cs-opt-row')[3]
      scenario.status = { isPending: true, isFetching: true, data: undefined }
      await render()
      check('before the status arrives Playable copy shows nothing and cannot change', () => {
        assert.equal(rows()[3], 'Playable copy: ')
        assert.equal(playable().querySelectorAll('button').length, 0)
      })
      withStatus({ live_player: false })
      await render()

      scenario.byMethod[SETTING] = { ok: true, settings: { live_player: true } }
      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowRight')
      check('Playable copy writes the live_player setting', () => {
        assert.equal(current(), 'Playable copy')
        assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'live_player', value: true })
        assert.ok(rows().includes('Playable copy: On'))
      })

      await press('Escape')
      await settle()
      check('New Game shows the saved Start with and the default model picked in Options', () => {
        assert.ok(menu() === null)
        assert.equal(mode(), 'plan')
        assert.match(chip(), /GPT-5 Mini/)
        assert.match(chip(), /Minimal/)
      })

      await click('Build it', doc.querySelector('.cs-b-opts'))
      await typeInto(doc.querySelector('textarea[aria-label="Your game idea"]'), 'a lighthouse game')
      await act(async () => { doc.querySelector('.cs-b-new .cs-b-send').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('the game starts the way it was chosen, on the default model', () => {
        assert.deepEqual(calls.map(([step, params]) => step === 'build' ? params.action : step), ['prepare', 'create', 'start'])
        assert.equal(calls[2][1].plan, false)
        assert.equal(calls[1][1].model, 'gpt-5-mini')
      })

      await act(async () => { doc.querySelector('.cs-b-sw').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await act(async () => { doc.querySelector('.cs-b-sw-pop .cs-b-sw-new').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('after a start New Game goes back to the saved Start with', () => {
        assert.equal(mode(), 'plan')
        assert.equal(doc.querySelector('textarea[aria-label="Your game idea"]').value, '')
      })
    }
  },
  {
    name: 'page-options-chromatic',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, cli, status, settle, ctx }) => {
      const SETTING = 'plugin.hermretro.plugin_setting'
      const SOFTWARE = 'plugin.hermretro.device_software'
      const download = { version: '1.2.1', bytes: 3_464_189, terms: 'https://modretro.com/eula', sha256: 'ab'.repeat(32) }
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
    }
  },
  {
    name: 'page-options-labs',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle }) => {
      const SETTING = 'plugin.hermretro.plugin_setting'
      const SETTINGS = { auto_update: true, hardware_enabled: false, live_player: true, image_generation: true, flag_benchmark: false, flag_custom_games: false, flag_discover: false }
      buildScenario({ selected: 'new' })
      const withStatus = extra => { scenario.status = answered({ ...complete, hardware_enabled: false, ...extra }) }
      const OFF = { flag_benchmark: false, flag_custom_games: false, flag_discover: false }
      withStatus(OFF)
      await render()

      const doc = dom.window.document
      const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
      const hints = () => [...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent)
      const arrows = () => doc.querySelectorAll('.cs-opt-row button').length
      const pages = () => [...doc.querySelectorAll('nav[aria-label="Studio pages"] button')].map(button => button.textContent)
      const press = async name => {
        await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
        await settle()
      }

      await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Labs', doc.querySelector('.cs-opt-tabs'))
      check('Labs shows the Benchmark page, Custom games and Discover switches as the status has them', () => {
        assert.deepEqual(rows(), ['Benchmark page: Off', 'Custom games: Off', 'Discover: Off'])
        assert.equal(arrows(), 6)
        assert.deepEqual(hints(), ['↑↓Move', '←→Change', 'EscBack'])
        assert.ok(!pages().includes('Benchmark'))
      })

      scenario.status = { isPending: true, isFetching: true, data: undefined }
      await render()
      check('with no status yet the rows show nothing and cannot change', () => {
        assert.deepEqual(rows(), ['Benchmark page: ', 'Custom games: ', 'Discover: '])
        assert.equal(arrows(), 0)
      })

      withStatus({})
      await render()
      check('a status without the settings leaves the rows unchangeable too', () => {
        assert.deepEqual(rows(), ['Benchmark page: ', 'Custom games: ', 'Discover: '])
        assert.equal(arrows(), 0)
      })

      await press('ArrowDown')
      for (const saved of [false, true]) {
        withStatus({ ...OFF, flag_benchmark: saved, flags: ['benchmark'], env_flags: ['benchmark'] })
        await render()
        await press('ArrowRight')
        check(`a flag the environment turns on shows On and cannot be switched here, saved ${saved ? 'On' : 'Off'}`, () => {
          assert.equal(doc.querySelector('.cs-opt-row.on b').textContent, 'Benchmark page')
          assert.deepEqual(rows(), ['Benchmark page: On', 'Custom games: Off', 'Discover: Off'])
          assert.equal(arrows(), 4)
          assert.ok(!doc.querySelector('[aria-label="Next Benchmark page"]'), 'no arrow on the locked row')
          assert.ok(!(SETTING in scenario.paramsByMethod))
        })

        withStatus({ ...OFF, flag_custom_games: saved, flags: ['custom_games'], env_flags: ['custom_games'] })
        await render()
        check(`Custom games forced on by the environment is locked On too, saved ${saved ? 'On' : 'Off'}`, () => {
          assert.deepEqual(rows(), ['Benchmark page: Off', 'Custom games: On', 'Discover: Off'])
          assert.equal(arrows(), 4)
          assert.ok(!doc.querySelector('[aria-label="Next Custom games"]'), 'no arrow on the locked row')
          assert.ok(!(SETTING in scenario.paramsByMethod))
        })

        withStatus({ ...OFF, flag_discover: saved, flags: ['discover'], env_flags: ['discover'] })
        await render()
        check(`Discover forced on is visible and locked, saved ${saved ? 'On' : 'Off'}`, () => {
          assert.deepEqual(rows(), ['Benchmark page: Off', 'Custom games: Off', 'Discover: On'])
          assert.equal(arrows(), 4)
          assert.ok(!doc.querySelector('[aria-label="Next Discover"]'))
          assert.ok(pages().includes('Discover'))
          assert.ok(!(SETTING in scenario.paramsByMethod))
        })
      }

      const all = ['benchmark', 'custom_games', 'discover']
      withStatus({ ...OFF, flags: all, env_flags: all })
      await render()
      await press('ArrowDown')
      await press('ArrowRight')
      check('with all switches locked there is nothing to change, and the arrow key on Custom games changes nothing', () => {
        assert.equal(doc.querySelector('.cs-opt-row.on b').textContent, 'Custom games')
        assert.deepEqual(rows(), ['Benchmark page: On', 'Custom games: On', 'Discover: On'])
        assert.equal(arrows(), 0)
        assert.deepEqual(hints(), ['↑↓Move', 'EscBack'])
        assert.ok(!(SETTING in scenario.paramsByMethod))
      })

      withStatus(OFF)
      await render()

      scenario.byMethod[SETTING] = { ok: true, settings: { ...SETTINGS, flag_custom_games: true } }
      const custom = doc.querySelector('[aria-label="Next Custom games"]')
      custom.focus()
      await act(async () => { custom.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('a click on Custom games writes its setting and shows the answer', () => {
        assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_custom_games', value: true })
        assert.deepEqual(rows(), ['Benchmark page: Off', 'Custom games: On', 'Discover: Off'])
        assert.deepEqual(scenario.notices, [])
      })

      const navWithout = pages()
      scenario.status = answered({ ...complete, hardware_enabled: false, ...OFF, flag_custom_games: true, flags: ['custom_games'] })
      await render()
      check('Custom games on changes nothing else on the page', () => {
        assert.deepEqual(pages(), navWithout)
        assert.ok(!pages().includes('Benchmark'))
      })

      withStatus(OFF)
      await render()

      scenario.byMethod[SETTING] = { ok: true, settings: { ...SETTINGS, flag_discover: true } }
      await act(async () => doc.querySelector('[aria-label="Next Discover"]').click())
      await settle()
      check('the saved Discover switch waits for effective flags before showing the page', () => {
        assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_discover', value: true })
        assert.deepEqual(rows(), ['Benchmark page: Off', 'Custom games: Off', 'Discover: On'])
        assert.deepEqual(scenario.invalidated.at(-1), ['hermretro', 'status'])
        assert.ok(!pages().includes('Discover'))
      })
      withStatus({ ...OFF, flag_discover: true, flags: ['discover'] })
      await render()
      assert.ok(pages().includes('Discover'))
      scenario.byMethod[SETTING] = { ok: true, settings: SETTINGS }
      await act(async () => doc.querySelector('[aria-label="Next Discover"]').click())
      await settle()
      assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_discover', value: false })
      withStatus(OFF)
      await render()
      assert.ok(!pages().includes('Discover'))

      scenario.byMethod[SETTING] = { ok: true, settings: { ...SETTINGS, flag_benchmark: true } }
      const next = doc.querySelector('[aria-label="Next Benchmark page"]')
      next.focus()
      await act(async () => { next.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
      await settle()
      check('a click on its value writes the setting, shows the answer and asks for the status again', () => {
        assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_benchmark', value: true })
        assert.deepEqual(rows(), ['Benchmark page: On', 'Custom games: Off', 'Discover: Off'])
        assert.deepEqual(scenario.invalidated.at(-1), ['hermretro', 'status'])
        assert.deepEqual(scenario.notices, [])
      })

      scenario.status = answered({ ...complete, hardware_enabled: false, ...OFF, flag_benchmark: true, flags: ['benchmark'] })
      await render()
      check('a status answer listing the flag puts the Benchmark page in the nav', () => {
        assert.ok(pages().includes('Benchmark'))
        assert.deepEqual(rows(), ['Benchmark page: On', 'Custom games: Off', 'Discover: Off'])
      })

      scenario.byMethod[SETTING] = { ok: false, code: 'NOT_STUDIO', error: 'Not here.' }
      await press('ArrowRight')
      check('then the arrows change it from where the click left the focus, and a refusal is a notice', () => {
        assert.ok(doc.querySelector('.cs-opt-box').contains(doc.activeElement))
        assert.deepEqual(scenario.paramsByMethod[SETTING], { key: 'flag_benchmark', value: false })
        assert.deepEqual(scenario.notices, [{ kind: 'error', message: 'Not here.' }])
        assert.deepEqual(rows(), ['Benchmark page: On', 'Custom games: Off', 'Discover: Off'])
      })

      scenario.byMethod[SETTING] = () => { throw new Error('socket closed') }
      await press('ArrowLeft')
      check('a failed call is a notice too', () => {
        assert.deepEqual(scenario.notices.at(-1), { kind: 'error', message: 'socket closed' })
        assert.deepEqual(rows(), ['Benchmark page: On', 'Custom games: Off', 'Discover: Off'])
      })
    }
  }
])
