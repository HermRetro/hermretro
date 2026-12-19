import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'
import { FIRST_RUN, IMAGES, PLAN, SETTINGS, STUDIO, later, studioMenu } from './options-studio-fixture.mjs'

await runScenarios([
  {
    name: 'page-options-studio',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto }) => {

      buildScenario({ selected: 'new' })
      scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

      let first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
      const sent = []
      const parts = []
      scenario.byMethod[FIRST_RUN] = (params = {}) => {
        if (params.action) sent.push(params)
        switch (params.action) {
          case 'retry_install':
            first = { ...first, state: 'ready' }
            return first
          default: return first
        }
      }
      scenario.byMethod['plugin.hermretro.remove_tools'] = { ok: true, removed_bytes: 5e6 }
      scenario.requestProfileHook = (route, method, params) => {
        if (method === 'plugin.hermretro.status') return { ok: true, plugin: { version: '9.9.9', installed_in: null }, profile: { is_studio: true } }
        if (method === 'plugin.hermretro.reset_plan') return PLAN
        if (method === 'plugin.hermretro.reset') { parts.push(params.part); return { ok: true, removed_bytes: 1e6 } }
        if (method === 'session.active_list') return { sessions: [] }
        throw new Error(`unexpected ${method}`)
      }
      await render()
      first = { ...first, state: 'repair' }

      const { doc, box, title, rows, row, note, tone, dialog, press, point, open, enter, studioTab } = studioMenu({ act, dom, click, settle })
      const sentActions = () => sent.map(params => params.action)

      await studioTab()
      check('the Studio tab comes after Chromatic and before Labs', () => {
        assert.deepEqual([...doc.querySelectorAll('.cs-opt-tabs button')].map(node => node.textContent).slice(-2), ['Studio', 'Labs'])
      })
      check('Studio groups appearance, artwork and installation', () => {
        assert.deepEqual(rows(), ['Background: Nous Platformer', 'Allow image generation: On', 'Image provider & model:', 'Studio version: 9.9.9', 'Tools & reset:'])
        assert.deepEqual([...box().querySelectorAll('.cs-opt-heading')].map(node => node.textContent), ['Appearance', 'AI artwork', 'Installation'])
      })
      await open('Tools & reset')
      check('a repair found while the menu is open shows the game tools in the warning colour', () => {
        assert.deepEqual(rows(), [
          'Game tools: Repair', 'Remove downloaded tools:', 'Factory reset:'
        ])
        assert.equal(tone('Game tools'), 'warn')
        assert.equal(tone('Factory reset'), 'danger')
        assert.ok(!row('Studio profile'), 'no Studio profile row')
      })

      await enter('Game tools')
      check('Enter on Game tools runs the repair, and the tools read again are Ready in the good colour', () => {
        assert.equal(sentActions().at(-1), 'retry_install')
        assert.equal(rows()[0], 'Game tools: Ready')
        assert.equal(tone('Game tools'), 'good')
      })

      await enter('Game tools')
      check('once ready, Enter checks them again', () => assert.equal(sentActions().at(-1), 'verify'))

      first = { ...first, state: 'repair_profile' }
      await press('Escape')
      await click('Labs', doc.querySelector('.cs-opt-tabs'))
      await studioTab()
      await open('Tools & reset')
      check('a profile repair found while the menu is open adds the Studio profile row', () => {
        assert.equal(rows()[1], 'Studio profile: Repair')
        assert.equal(tone('Studio profile'), 'warn')
      })
      await enter('Studio profile')
      check('Enter on it runs the profile repair', () => assert.equal(sentActions().at(-1), 'repair_profile'))
      first = { ...first, state: 'ready' }
      await press('Escape')
      await click('Labs', doc.querySelector('.cs-opt-tabs'))
      await studioTab()
      await open('Tools & reset')
      check('a repaired profile drops the row', () => assert.ok(!row('Studio profile'), 'no Studio profile row'))

      await enter('Remove downloaded tools')
      check('Remove downloaded tools asks first', () => {
        assert.match(dialog().textContent, /Delete the downloaded tools\?/)
        assert.ok(!scenario.calls.some(call => call[1] === 'plugin.hermretro.remove_tools'))
      })
      await press('Escape', dialog().querySelector('button'))
      check('Escape in the question cancels it and keeps the menu on Studio', () => {
        assert.ok(!dialog(), 'no dialog')
        assert.equal(title(), 'Tools & reset')
      })
      await enter('Remove downloaded tools')
      const reads = () => scenario.calls.filter(call => call[1] === FIRST_RUN).length
      const beforeRemoval = reads()
      await click('Remove', dialog())
      await settle(40)
      check('Remove runs the existing removal', () => {
        assert.ok(scenario.calls.some(call => call[1] === 'plugin.hermretro.remove_tools'))
        assert.equal(scenario.notices.at(-1).kind, 'success')
        assert.ok(reads() >= beforeRemoval + 2, 'both the menu and the studio recheck setup')
        assert.ok(!dialog(), 'no dialog')
      })

      await press('Escape')
      await open('Image provider & model')
      check('Image generation is owned by Hermes and bound to the studio', () => {
        assert.equal(doc.querySelector('[data-toolset="image_gen"]').dataset.profile, 'hermretro')
        assert.ok(!sentActions().some(name => name.startsWith('image_')))
      })
      await press('Escape')

      const setting = 'plugin.hermretro.plugin_setting'
      scenario.byMethod[setting] = { ok: true, settings: { image_generation: false } }
      await point('Allow image generation')
      await press('ArrowRight')
      check('turning off image generation saves the permission and hides its provider', () => {
        assert.deepEqual(scenario.paramsByMethod[setting], { key: 'image_generation', value: false })
        assert.ok(!row('Image provider & model'))
        assert.ok(rows().includes('Allow image generation: Off'))
      })
      scenario.routes = [STUDIO]
      await open('Tools & reset')
      await open('Factory reset')
      await settle(60)
      check('Factory reset lists each part with its default', () => {
        assert.equal(title(), 'Reset')
        assert.deepEqual(rows(), [
          'Games: Keep', 'Build history: Delete', 'Studio chats: Delete', 'Studio profile: Keep', 'Plugin settings: Delete',
          'Toolchain & engine: Delete', 'Logs & captures: Delete', 'Delete everything:', 'Reset:'
        ])
        assert.ok(!row('Studio profile').querySelector('button'), 'a locked part has no arrows')
      })
      await point('Games')
      await press('ArrowRight')
      check('the arrows change a part', () => assert.equal(rows()[0], 'Games: Delete'))
      await point('Logs & captures')
      await press('ArrowRight')
      check('a part locked by another says why, and a kept part another takes says so', () => {
        assert.equal(note('Build history'), 'Deleted with Games')
        assert.equal(note('Logs & captures'), 'Game captures go with Games')
        assert.equal(note('Toolchain & engine'), undefined)
      })
      await point('Games')
      await press('ArrowRight')
      await enter('Delete everything')
      check('Delete everything sets every part it may to Delete', () => {
        assert.deepEqual(rows().slice(0, 7), [
          'Games: Delete', 'Build history: Delete', 'Studio chats: Delete', 'Studio profile: Keep', 'Plugin settings: Delete',
          'Toolchain & engine: Delete', 'Logs & captures: Delete'
        ])
      })
      await enter('Reset')
      const typed = () => dialog().querySelector('input')
      const resetButton = () => [...dialog().querySelectorAll('button')].find(node => node.textContent === 'Reset')
      check('Reset asks to type reset first', () => {
        assert.equal(dialog().querySelector('h3').textContent, 'Type reset')
        assert.equal(resetButton().disabled, true)
      })
      await typeInto(typed(), 'rese')
      await act(async () => { typed().form.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })) })
      await settle()
      check('a part of the word resets nothing', () => {
        assert.equal(resetButton().disabled, true)
        assert.deepEqual(parts, [])
      })
      await press('Escape', typed())
      check('Escape goes back to the parts', () => {
        assert.ok(!dialog(), 'no dialog')
        assert.equal(title(), 'Reset')
      })
      await enter('Reset')
      await typeInto(typed(), 'reset')
      check('the typed word allows Reset', () => assert.equal(resetButton().disabled, false))
      await click('Reset', dialog())
      await settle(120)
      check('Reset runs the existing reset with the parts chosen', () => {
        assert.deepEqual(parts, ['stop', 'history', 'logs', 'games', 'chats', 'settings', 'toolchain'])
        assert.match(doc.body.textContent, /hermretro is reset/)
      })
    }
  },
  {
    name: 'page-options-studio-guards',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle, typeInto }) => {
      buildScenario({ selected: 'new' })
      scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })

      const first = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
      const sent = []
      let resetGate = null
      scenario.byMethod[FIRST_RUN] = async (params = {}) => {
        if (params.action) sent.push(params.action)
        switch (params.action) {
          case 'image_options': return { ok: true, selected: { provider: 'fal', model: 'klein' }, providers: IMAGES }
          case 'image_models': return { ok: true, default: 'klein', models: [{ id: 'klein', label: 'Default', price: '' }] }
          default: return first
        }
      }
      scenario.byMethod['plugin.hermretro.remove_tools'] = { ok: true, removed_bytes: 5e6 }
      scenario.requestProfileHook = async (route, method) => {
        if (method === 'plugin.hermretro.status') return { ok: true, plugin: { version: '9.9.9', installed_in: null }, profile: { is_studio: true } }
        if (method === 'plugin.hermretro.reset_plan') return PLAN
        if (method === 'plugin.hermretro.reset') {
          await resetGate?.promise
          return { ok: true, removed_bytes: 1e6 }
        }
        if (method === 'session.active_list') return { sessions: [] }
        throw new Error(`unexpected ${method}`)
      }
      scenario.routes = [STUDIO]
      await render()

      const { doc, box, title, rows, dialog, press, point, open, enter, studioTab } = studioMenu({ act, dom, click, settle })
      const removals = () => scenario.calls.filter(call => call[1] === 'plugin.hermretro.remove_tools').length
      const buttons = () => [...dialog().querySelectorAll('button')]

      await studioTab()
      await open('Tools & reset')
      await enter('Remove downloaded tools')
      check('the menu behind an open dialog is inert', () => {
        assert.ok(dialog(), 'a dialog')
        assert.ok(box().querySelector('.cs-opt-main').hasAttribute('inert'))
        assert.ok(box().querySelector('.cs-opt-list').closest('[inert]'), 'the tools list is inert')
      })
      await press('Tab', buttons().at(-1))
      check('Tab from the last button goes round to the first', () => assert.ok(doc.activeElement === buttons()[0], 'focus on the first button'))
      await press('Tab', buttons()[0], { shiftKey: true })
      check('Shift+Tab from the first button goes round to the last', () => assert.ok(doc.activeElement === buttons().at(-1), 'focus on the last button'))
      await press('Escape', buttons()[0])
      check('closing the dialog wakes the menu', () => assert.ok(!box().querySelector('.cs-opt-main').hasAttribute('inert')))

      await open('Factory reset')
      await settle(60)
      await enter('Reset')
      await typeInto(dialog().querySelector('input'), 'reset')
      await act(async () => { box().querySelector('button[aria-label="Next Games"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
      await settle()
      check('changing a part after typing reset clears the word', () => {
        assert.equal(rows()[0], 'Games: Delete')
        assert.equal(dialog().querySelector('input').value, '')
        assert.equal(buttons().find(node => node.textContent === 'Reset').disabled, true)
      })

      resetGate = later()
      await typeInto(dialog().querySelector('input'), 'reset')
      await click('Reset', dialog())
      await settle(40)
      await press('Escape')
      await press('Escape')
      await press('Escape')
      check('closing the menu mid-reset keeps its progress up', () => {
        assert.ok(!box(), 'the menu is closed')
        assert.match(doc.body.textContent, /Resetting hermretro/)
      })
      resetGate.done()
      await settle(120)
      check('the reset ends in its result', () => assert.match(doc.body.textContent, /hermretro is reset/))
      await click('Close', doc.querySelector('.cs-rst-dlg'))
      await settle(40)

      await studioTab()
      await open('Tools & reset')
      await enter('Remove downloaded tools')
      const before = removals()
      await act(async () => {
        scenario.connectionId = 'other'
        scenario.connectionId = null
      })
      await settle(60)
      check('switching the connection away and back at once drops the question and removes nothing', () => {
        assert.ok(!dialog(), 'no dialog')
        assert.equal(removals(), before)
      })
    }
  }
])
