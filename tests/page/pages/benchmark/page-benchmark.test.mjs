import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-benchmark', liveQueries: ['benchmark'],
    body: async helpers => {
      // The Benchmark page behind its flag, read through TanStack Query's real cache.
      const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, nav, page, scenario, settle, tab, text, typeInto, button } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const racer = { id: 'a'.repeat(16), name: 'Racer', text: 'Make a racing game.', updated: 1 }
      // The backend: one store, answering as backend/benchmark does.
      const backend = { store: 'store-1', prompts: [racer], setup: { prompt: racer.id, text: 'Make a racing game with drifting.' }, reads: 0 }
      const sent = { setup: [], save: [], remove: [] }
      let setupAnswer = params => { backend.setup = { prompt: params.prompt, text: params.text }; return { ok: true, setup: backend.setup } }
      let held = null // a prompt save held open: call it to let the answer through

      buildScenario()
      scenario.storage.page = 'benchmark'
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod[rpc('benchmark')] = () => {
        backend.reads += 1
        return { ok: true, store: backend.store, prompts: backend.prompts, setup: backend.setup }
      }
      scenario.byMethod[rpc('benchmark_setup_save')] = params => { sent.setup.push(params); return setupAnswer(params) }
      scenario.byMethod[rpc('benchmark_prompt_save')] = async params => {
        sent.save.push(params)
        if (held === 'next') await new Promise(resolve => { held = resolve })
        if (params.name === 'Racer' && params.id === null) return { ok: false, code: 'INVALID', error: 'Another prompt is already called Racer.' }
        const saved = { id: params.id ?? (params.name === 'Boats' ? 'd' : 'b').repeat(16), name: params.name, text: params.text, updated: 2 }
        backend.prompts = [...backend.prompts.filter(prompt => prompt.id !== saved.id), saved]
        return { ok: true, prompts: backend.prompts, prompt: saved.id }
      }
      scenario.byMethod[rpc('benchmark_prompt_delete')] = params => {
        sent.remove.push(params)
        if (backend.busy) return { ok: false, code: 'STATE_UNAVAILABLE', error: 'The saved prompts could not be changed.' }
        backend.prompts = backend.prompts.filter(prompt => prompt.id !== params.id)
        return { ok: true, prompts: backend.prompts }
      }
      const clock = holdTimers(500)
      const box = () => document.querySelector('.cs-bm-prompt textarea')
      const saved = () => document.querySelector('.cs-bm-prompt .cs-bm-name')
      const menu = () => document.querySelector('.cs-bm-prompt .cs-bm-menu')
      const chosen = () => saved().textContent
      const press = async node => { await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) }) }
      const open = async () => { if (!menu()) await press(saved()) }
      const shut = async () => { if (menu()) await press(saved()) }
      const choices = () => [...menu().querySelectorAll('[role="menuitemradio"]')]
      const listed = async () => {
        await open()
        const names = choices().map(node => node.textContent)
        await shut()
        return names
      }
      const choose = async name => {
        await open()
        await press(choices().find(node => node.textContent === name))
      }
      const pick = async label => {
        await open()
        await click(label, menu())
      }

      const studio = await mount(page)
      await settle()
      check('with the flag off a remembered Benchmark opens Build with its own player visit', () => {
        assert.ok(studio.node.querySelector('[data-page="build"] .cs-b-head'))
        assert.ok(![...nav().querySelectorAll('button')].some(node => node.textContent.includes('Benchmark')))
      })

      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      await studio.rerender()
      await settle()
      check('with the flag on Benchmark is the last page, after Emulator', () => {
        const labels = [...nav().querySelectorAll('button')].map(node => node.firstChild?.textContent ?? node.textContent)
        assert.deepEqual(labels.slice(-2), ['Emulator', 'Benchmark'])
      })

      await tab('Benchmark')
      await settle()
      check('the name opens nothing until pressed', () => { assert.ok(!menu()) })
      await open()
      check('the box starts from the remembered setup: its prompt chosen, its text as left', () => {
        assert.equal(box().value, 'Make a racing game with drifting.')
        assert.equal(chosen(), 'Racer')
        assert.deepEqual(choices().map(node => [node.textContent, node.getAttribute('aria-checked')]), [['Racer', 'true'], ['Unsaved prompt', 'false']])
        assert.ok(button('Save changes') && !button('Save changes').disabled && button('Save as new') && button('Delete'))
      })
      await shut()
      await clock.fire()
      check('nothing is saved before an edit', () => { assert.deepEqual(sent.setup, []) })

      await typeInto(box(), 'Make a racing game with drifting and boosts.')
      check('an edit is not saved at once', () => { assert.deepEqual(sent.setup, []) })
      await clock.fire()
      check('it is saved after the pause, to the store it was read from', () => {
        assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: racer.id, text: 'Make a racing game with drifting and boosts.' }])
      })

      await pick('Save changes')
      await settle()
      check('Save changes replaces the chosen prompt under its name, and the menu closes', () => {
        assert.deepEqual(sent.save, [{ store: 'store-1', id: racer.id, name: 'Racer', text: 'Make a racing game with drifting and boosts.' }])
        assert.ok(!menu())
      })
      await open()
      check('nothing is left to save', () => { assert.ok(button('Save changes').disabled) })

      await choose('Unsaved prompt')
      await typeInto(box(), 'Make a fishing game.')
      await open()
      check('with no prompt chosen only a new one can be saved', () => { assert.ok(!button('Save changes') && !button('Delete') && button('Save as new')) })
      await pick('Save as new')
      const name = () => document.querySelector('.cs-bm-naming input')
      await typeInto(name(), 'Racer')
      await click('Save')
      await settle()
      check('a refused name says why in the menu, beside the name still typed', () => {
        assert.equal(menu().querySelector('[role="alert"]').textContent, 'Another prompt is already called Racer.')
        assert.equal(name().value, 'Racer')
      })
      check('only the saved ones are in the part that scrolls: the name field and the refusal stay under it', () => {
        const scrolled = menu().querySelector('.cs-bm-choices')
        assert.equal(scrolled.querySelectorAll('[role="menuitemradio"]').length, choices().length)
        assert.ok(!scrolled.contains(name()) && !scrolled.contains(menu().querySelector('[role="alert"]')))
      })
      await act(async () => { box().dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true })) })
      check('a press outside closes the menu', () => assert.ok(!menu()))
      await pick('Save as new')
      check('opened again it has forgotten the name and the refusal', () => {
        assert.equal(name().value, '')
        assert.ok(!menu().querySelector('[role="alert"]'))
      })
      await act(async () => { name().dispatchEvent(new dom.window.FocusEvent('focusout', { bubbles: true, relatedTarget: box() })) })
      check('focus that leaves the menu closes it', () => assert.ok(!menu()))
      const away = async () => {
        await act(async () => {
          box().dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true }))
          box().focus()
        })
      }
      await pick('Save as new')
      await typeInto(name(), 'Racer')
      held = 'next'
      await click('Save')
      await away()
      await act(async () => { held() })
      await settle()
      await open()
      check('a refusal that comes after its menu was closed is not said in the next one', () => assert.ok(!menu().querySelector('[role="alert"]')))
      await pick('Save as new')
      await typeInto(name(), 'Fishing')
      held = 'next'
      await click('Save')
      await typeInto(box(), 'Make a fishing game. With a boat.')
      await act(async () => { held() })
      await settle()
      await clock.fire()
      check('a new prompt is saved by name and becomes the chosen one, and what was typed meanwhile stays', () => {
        assert.deepEqual(sent.save.at(-1), { store: 'store-1', id: null, name: 'Fishing', text: 'Make a fishing game.' })
        assert.equal(chosen(), 'Fishing')
        assert.ok(!menu(), 'the menu is gone')
        assert.ok(document.activeElement === saved(), 'focus is on the button')
        assert.equal(box().value, 'Make a fishing game. With a boat.')
        assert.deepEqual(sent.setup.at(-1), { store: 'store-1', prompt: 'b'.repeat(16), text: 'Make a fishing game. With a boat.' })
      })
      await open()
      held = 'next'
      await click('Save changes', menu())
      await away()
      await act(async () => { held() })
      await settle()
      check('a save answered after its menu was closed is kept, and focus stays where the owner went', () => {
        assert.deepEqual(sent.save.at(-1), { store: 'store-1', id: 'b'.repeat(16), name: 'Fishing', text: 'Make a fishing game. With a boat.' })
        assert.ok(!menu())
        assert.ok(document.activeElement === box(), 'focus is in the prompt')
      })

      await choose('Racer')
      check('choosing a saved prompt puts its text in the box and focus back on the menu\'s button', () => {
        assert.equal(box().value, 'Make a racing game with drifting and boosts.')
        assert.ok(document.activeElement === saved(), 'focus is on the button')
      })
      backend.busy = true
      await pick('Delete')
      await settle()
      check('a refused delete says why in the menu, under its actions, and keeps the prompt', () => {
        assert.equal(menu().querySelector('[role="alert"]').textContent, 'The saved prompts could not be changed.')
        assert.ok(!menu().querySelector('.cs-bm-choices [role="menuitem"], .cs-bm-choices [role="alert"]'))
        assert.equal(menu().querySelectorAll('[role="menuitem"]').length, 3)
        assert.equal(chosen(), 'Racer')
      })
      backend.busy = false
      await pick('Delete')
      await settle()
      const afterDelete = await listed()
      check('Delete removes the prompt and keeps its text in the box, unsaved', () => {
        assert.deepEqual(sent.remove, [{ store: 'store-1', id: racer.id }, { store: 'store-1', id: racer.id }])
        assert.ok(!menu(), 'the menu is gone')
        assert.equal(chosen(), 'Unsaved prompt')
        assert.equal(box().value, 'Make a racing game with drifting and boosts.')
        assert.deepEqual(afterDelete, ['Fishing', 'Unsaved prompt'])
      })

      sent.setup.length = 0
      await typeInto(box(), 'Make a puzzle game.')
      await tab('Games')
      await settle()
      check('leaving the page saves what was waiting', () => {
        assert.deepEqual(sent.setup, [{ store: 'store-1', prompt: null, text: 'Make a puzzle game.' }])
      })
      await tab('Benchmark')
      const onReturn = await listed()
      check('back on the page the box is as it was left and the list as it now is, before the store is read again', () => {
        assert.equal(box().value, 'Make a puzzle game.')
        assert.deepEqual(onReturn, ['Fishing', 'Unsaved prompt'])
      })
      backend.prompts = [...backend.prompts, { id: 'c'.repeat(16), name: 'Elsewhere', text: 'Saved from another page.', updated: 3 }]
      await tab('Games')
      await tab('Benchmark')
      await settle()
      const afterRead = await listed()
      check('a read of the same store shows the prompts it now holds', () => { assert.deepEqual(afterRead, ['Fishing', 'Elsewhere', 'Unsaved prompt']) })

      const working = setupAnswer
      setupAnswer = () => { throw new Error('gateway away') }
      sent.setup.length = 0
      await typeInto(box(), 'Make a tower game.')
      await tab('Games')
      await settle()
      setupAnswer = working
      await tab('Benchmark')
      await settle()
      await clock.fire()
      check('a draft the gateway never took is sent again once its store answers a read', () => {
        assert.equal(box().value, 'Make a tower game.')
        assert.equal(sent.setup.length, 2)
        assert.equal(backend.setup.text, 'Make a tower game.')
      })

      setupAnswer = params => { working(params); throw new Error('the answer was lost') }
      await typeInto(box(), 'Make a tower game with a dragon.')
      await clock.fire()
      setupAnswer = working
      await typeInto(box(), 'Make a tower game.')
      await clock.fire()
      check('a save whose answer was lost leaves the store unknown: the text typed back is saved again', () => {
        assert.equal(backend.setup.text, 'Make a tower game.')
      })

      await choose('Unsaved prompt')
      await typeInto(box(), 'Make a game with two boats.')
      await pick('Save as new')
      await typeInto(name(), 'Boats')
      held = 'next'
      await click('Save')
      await tab('Games')
      await tab('Benchmark')
      await choose('Elsewhere')
      await choose('Unsaved prompt')
      await act(async () => { held() })
      await settle()
      const afterLateSave = await listed()
      check('a save that answers after another choice was made, here of no prompt, leaves that choice', () => {
        assert.equal(chosen(), 'Unsaved prompt')
        assert.equal(box().value, 'Saved from another page.')
        assert.ok(afterLateSave.includes('Boats'), 'the saved prompt is still listed')
      })

      let lose = null
      setupAnswer = params => new Promise((_resolve, reject) => { lose = () => reject(new Error('the answer was lost')) })
      await typeInto(box(), 'Make a kite game.')
      await clock.fire()
      setupAnswer = working
      await typeInto(box(), 'Make a kite game with wind.')
      await tab('Games')
      await act(async () => { lose() })
      await settle()
      await tab('Benchmark')
      check('an edit made while a save was on its way is saved after it, though that save got no answer', () => {
        assert.equal(backend.setup.text, 'Make a kite game with wind.')
      })

      setupAnswer = () => ({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be saved." })
      await typeInto(box(), 'Make a tower game with moats.')
      await clock.fire()
      check('a save the backend could not make says so under the box', () => { assert.match(text(), /saved prompts could not be saved/) })

      setupAnswer = () => ({ ok: false, code: 'STORE_CHANGED', error: 'The saved prompts were read from another Hermes. Read them again.' })
      sent.setup.length = 0
      const reads = backend.reads
      backend.store = 'store-2'
      backend.setup = { prompt: null, text: 'What the other Hermes holds.' }
      await typeInto(box(), 'Make a maze game.')
      await clock.fire()
      await settle()
      check('a refused store is sent nothing more, and the store that answers now starts its own box', () => {
        assert.equal(sent.setup.length, 1)
        assert.equal(backend.reads, reads + 1)
        assert.equal(box().value, 'What the other Hermes holds.')
      })

      scenario.byMethod[rpc('benchmark')] = () => ({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be read." })
      await tab('Games')
      await tab('Benchmark')
      await settle()
      check('saved prompts that cannot be read say so, with no box to type into', () => {
        assert.match(text(), /saved prompts could not be read/)
        assert.ok(!box())
      })

      scenario.status = answered({ ...complete, hardware_enabled: false, flags: [] })
      await studio.rerender()
      await settle()
      check('removing the flag while viewing Benchmark opens a working Build visit', () => {
        assert.ok(studio.node.querySelector('[data-page="build"] .cs-b-head'))
      })
      await studio.close()
    }
  },
  {
    name: 'page-benchmark-models', liveQueries: ['benchmark', 'benchmarkModels'],
    body: async helpers => {
      const { act, answered, buildScenario, check, click, complete, dom, holdTimers, mount, page, scenario, settle, tab, typeInto, button } = helpers
      const document = dom.window.document
      const rpc = name => `plugin.hermretro.${name}`
      const opus = { provider: 'claude-sub', model: 'claude-opus-5-5[1m]' }
      const sol = { provider: 'openai-codex', model: 'gpt-6.1-sol' }
      const retired = { provider: 'claude-sub', model: 'claude-2-retired' }
      const flagships = { id: 'f'.repeat(16), name: 'Flagships', models: [opus, sol], updated: 1 }
      const backend = {
        store: 'store-1', prompts: [], lineups: [flagships],
        setup: { prompt: null, text: 'Make a racing game.', models: [opus, retired], effort: 'high' }
      }
      const sent = { setup: [], lineup: [], remove: [] }

      buildScenario()
      scenario.status = answered({ ...complete, hardware_enabled: false, flags: ['benchmark'] })
      scenario.games = answered({ games: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['model.options'] = () => ({ model: opus.model, provider: opus.provider, providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 2, models: ['claude-opus-5-5[1m]', 'claude-sonnet-5-5[1m]'] },
        { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: 1, models: ['gpt-6.1-sol'] },
        { slug: 'custom', name: 'Custom endpoint', authenticated: true, models: ['whatever'] },
        { slug: 'off', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
      scenario.byMethod[rpc('benchmark')] = () => ({ ok: true, store: backend.store, prompts: backend.prompts, lineups: backend.lineups, setup: backend.setup })
      scenario.byMethod[rpc('benchmark_setup_save')] = params => {
        const { store, ...groups } = params
        sent.setup.push(groups)
        backend.setup = { models: [], effort: 'high', ...backend.setup, ...groups }
        return { ok: true, setup: backend.setup }
      }
      scenario.byMethod[rpc('benchmark_lineup_save')] = params => {
        sent.lineup.push(params)
        const saved = { id: params.id ?? 'e'.repeat(16), name: params.name, models: params.models, updated: 2 }
        backend.lineups = [...backend.lineups.filter(lineup => lineup.id !== saved.id), saved]
        return { ok: true, lineups: backend.lineups, lineup: saved.id }
      }
      scenario.byMethod[rpc('benchmark_lineup_delete')] = params => {
        sent.remove.push(params)
        backend.lineups = backend.lineups.filter(lineup => lineup.id !== params.id)
        return { ok: true, lineups: backend.lineups }
      }
      const clock = holdTimers(500)
      const foot = () => document.querySelector('.cs-bm-box > .cs-bm-foot')
      const pill = () => foot()?.querySelector('button[aria-haspopup="dialog"]')
      const count = () => pill().querySelector(':scope > span:last-of-type').textContent
      const sheet = () => document.querySelector('.cs-bm-sheet')
      const chips = () => [...sheet().querySelectorAll('.cs-bm-chip')].map(node => node.querySelector('.cs-bm-chip-name').textContent)
      const saved = () => sheet().querySelector('.cs-bm-name')
      const menu = () => sheet().querySelector('.cs-bm-menu')
      const lineup = () => saved().textContent
      const effortPill = () => foot().querySelector('.cs-bm-pop .cs-bm-pill')
      const effort = () => effortPill().textContent
      const row = name => [...sheet().querySelectorAll('.cs-b-mp-row')].find(node => node.textContent.includes(name))
      const press = async node => {
        await act(async () => {
          node.dispatchEvent(new dom.window.MouseEvent('pointerdown', { bubbles: true }))
          node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }))
        })
      }
      const search = () => sheet().querySelector('input[aria-label="Search models"]')
      const done = () => click('Done', sheet())
      const open = async () => { if (!menu()) await press(saved()) }
      const choose = async name => {
        await open()
        await press([...menu().querySelectorAll('[role="menuitemradio"]')].find(node => node.textContent === name))
      }
      const pick = async label => {
        await open()
        await click(label, menu())
      }
      const setEffort = async label => {
        await press(effortPill())
        await press([...foot().querySelectorAll('[role="menuitemradio"]')].find(node => node.textContent === label))
      }
      const name = () => sheet().querySelector('input[aria-label="Lineup name"]')
      const saveName = () => [...sheet().querySelectorAll('button')].find(node => node.textContent === 'Save')

      // The catalog is its own read: wait for it rather than for a fixed time (a loaded machine answers late).
      const until = async (what, met) => {
        for (let turn = 0; turn < 100 && !met(); turn++) await settle()
        assert.ok(met(), what)
      }

      await mount(page)
      await settle()
      await tab('Benchmark')
      await until('the setup and the catalog are read', () => Boolean(pill()?.querySelector('[aria-label="Not available"]')))
      check('the pill counts the remembered models and marks that one is gone, beside the effort', () => {
        assert.equal(count(), '2 models')
        assert.equal(pill().querySelectorAll('.cs-bm-marks i').length, 2)
        assert.equal(effort(), 'High effort')
        assert.ok(!sheet())
      })

      await press(pill())
      check('the pill opens the lineup: its models in order, no saved lineup chosen', () => {
        assert.deepEqual(chips(), ['Claude Opus 5.5', 'Claude 2 Retired'])
        assert.equal(lineup(), 'Unsaved lineup')
      })
      check('a model the catalog no longer lists is marked, and only that one', () => {
        assert.deepEqual([...sheet().querySelectorAll('.cs-bm-chip')].map(node => Boolean(node.querySelector('[aria-label="Not available"]'))), [false, true])
      })
      check('the panel lists the bound backend\'s signed-in providers, never the unnamed endpoint', () => {
        assert.deepEqual([...sheet().querySelectorAll('.cs-b-mp-prov .cs-b-mp-pname')].map(node => node.textContent), ['Claude Subscription', 'ChatGPT or Codex Subscription'])
        assert.deepEqual([...sheet().querySelectorAll('.cs-b-mp-row .cs-b-mp-label')].map(node => node.textContent), ['Claude Opus 5.5', 'Claude Sonnet 5.5'])
        assert.equal(row('Claude Opus 5.5').getAttribute('aria-selected'), 'true')
        assert.equal(row('Claude Sonnet 5.5').getAttribute('aria-selected'), 'false')
        assert.equal(sheet().querySelectorAll('.cs-b-mp-row .cs-b-mp-tick').length, 2, 'every row shows its tick box')
      })
      await press(row('Claude Sonnet 5.5'))
      await typeInto(search(), 'sol')
      await press(row('6.1'))
      await press(sheet().querySelector('button[aria-label="Remove Claude 2 Retired"]'))
      check('ticking models adds them in the order picked, across providers, and a chip\'s × removes one', () => {
        assert.equal(chips().length, 3)
        assert.deepEqual(chips().slice(0, 2), ['Claude Opus 5.5', 'Claude Sonnet 5.5'])
      })
      await clock.fire()
      check('the save names the models alone', () => {
        assert.deepEqual(sent.setup, [{ models: [opus, { provider: 'claude-sub', model: 'claude-sonnet-5-5[1m]' }, sol] }])
      })
      await press(row('6.1'))
      await click('Done', sheet())
      await clock.fire()
      check('unticking removes a model, and Done closes the lineup: the pill counts what is left, none of it gone', () => {
        assert.ok(!sheet())
        assert.equal(count(), '2 models')
        assert.ok(!pill().querySelector('[aria-label="Not available"]'))
      })

      sent.setup.length = 0
      await setEffort('Max')
      await clock.fire()
      check('the effort is saved alone, and its menu closes with focus back on its pill', () => {
        assert.equal(effort(), 'Max effort')
        assert.ok(!foot().querySelector('.cs-bm-menu'))
        assert.ok(document.activeElement === effortPill(), 'focus is on the pill')
        assert.deepEqual(sent.setup, [{ effort: 'max' }])
      })

      const kept = backend.setup.models
      await press(pill())
      await pick('Save as new')
      await typeInto(name(), 'Forgotten')
      await press(search())
      check('a press outside the lineups\' menu closes it', () => assert.ok(!menu()))
      await press(row('Claude Sonnet 5.5'))
      await typeInto(search(), 'sol')
      await press(row('6.1'))
      await pick('Save as new')
      check('the models equal a saved lineup\'s (Flagships), and the name asked for is empty again', () => {
        assert.equal(chips().length, 2)
        assert.equal(name().value, '')
      })
      await typeInto(name(), 'Claude pair')
      await press(saveName())
      await settle()
      check('a typed name makes a new lineup, whatever the models equal', () => { assert.equal(sent.lineup[0].id, null) })
      check('a lineup is saved by name with the models on the page, and becomes the chosen one', () => {
        assert.deepEqual(sent.lineup, [{ store: 'store-1', id: null, name: 'Claude pair', models: [opus, sol] }])
        assert.notDeepEqual(kept, [opus, sol])
        assert.equal(lineup(), 'Claude pair')
        assert.ok(!menu(), 'its menu is closed')
      })
      await open()
      check('nothing is left to save', () => { assert.ok(button('Save changes').disabled) })
      await choose('Flagships')
      await clock.fire()
      check('choosing a lineup replaces the models with its own', () => {
        assert.equal(chips().length, 2)
        assert.equal(chips()[0], 'Claude Opus 5.5')
        assert.deepEqual(backend.setup.models, [opus, sol])
      })
      await pick('Delete')
      await settle()
      check('deleting the lineup leaves the models chosen', () => {
        assert.deepEqual(sent.remove, [{ store: 'store-1', id: flagships.id }])
        assert.equal(chips().length, 2)
        assert.equal(lineup(), 'Unsaved lineup')
      })

      // Another window saved a new text; this page has an effort of its own waiting.
      backend.setup = { ...backend.setup, text: 'From another window.' }
      await done()
      await setEffort('Low')
      await tab('Games')
      await settle()
      await tab('Benchmark')
      await settle()
      check('a read brings what another window saved, and this page\'s own edit stands', () => {
        assert.equal(document.querySelector('.cs-bm-prompt textarea').value, 'From another window.')
        assert.equal(effort(), 'Low effort')
        assert.equal(backend.setup.effort, 'low')
        assert.equal(backend.setup.text, 'From another window.')
      })

      await press(pill())
      await choose('Unsaved lineup')
      check('Unsaved lineup stays chosen though the models equal nothing saved or something saved', () => { assert.equal(lineup(), 'Unsaved lineup') })
      await done()

      // The same store answers a read again while the page stays (Check studio connection): what a save could not
      // put there is sent again.
      const refetch = async () => { await act(async () => { await scenario.queryClient.refetchQueries() }); await settle() }
      const working = scenario.byMethod[rpc('benchmark_setup_save')]
      scenario.byMethod[rpc('benchmark_setup_save')] = () => ({ ok: false, code: 'STATE_UNAVAILABLE', error: "The benchmark's saved prompts could not be saved." })
      await setEffort('Minimal')
      await clock.fire()
      scenario.byMethod[rpc('benchmark_setup_save')] = working
      await refetch()
      await clock.fire()
      check('an edit the store refused is saved after a read of the same setup, the page still open', () => {
        assert.equal(effort(), 'Minimal effort')
        assert.equal(backend.setup.effort, 'minimal')
      })

      // Another window chose another lineup; this page had been filled from Claude pair.
      await press(pill())
      await choose('Claude pair')
      await clock.fire()
      backend.lineups = [...backend.lineups, { id: 'd'.repeat(16), name: 'Solo', models: [sol], updated: 3 }]
      backend.setup = { ...backend.setup, models: [sol] }
      await refetch()
      await open()
      check('a read that brings another lineup\'s models chooses that lineup, not the one this page was filled from', () => {
        assert.equal(chips().length, 1)
        assert.equal(lineup(), 'Solo')
        assert.ok(button('Save changes').disabled, 'nothing to save over another lineup')
      })

      // Another window changed Solo, saved a new lineup and chose it; this page, its list of lineups now old, changes
      // only the effort: the save's answer brings the other window's models, and the page reads the store for its lineups.
      const fresh = { id: 'c'.repeat(16), name: 'Fresh', models: [sol, opus], updated: 4 }
      backend.lineups = [...backend.lineups.map(lineup => (lineup.name === 'Solo' ? { ...lineup, models: [opus] } : lineup)), fresh]
      backend.setup = { ...backend.setup, models: fresh.models }
      await done()
      await setEffort('Medium')
      await clock.fire()
      await press(pill())
      await until('the page reads the store after a save brings other models', () => lineup() === 'Fresh')
      await open()
      check('the read that brings the saved lineups chooses the one the models equal', () => {
        assert.equal(chips().length, 2)
        assert.ok(button('Save changes').disabled, 'nothing to save over it')
      })

      // The same again with a slow read, a lineup name being typed: the other window chose a new lineup. Until the read
      // answers no lineup is chosen and nothing is saved by name; an edit made meanwhile stays unsaved, though the
      // models it leaves are a saved lineup's (Solo's) once the read answers.
      await choose('Unsaved lineup')
      await done()
      const read = scenario.byMethod[rpc('benchmark')]
      const named = sent.lineup.length
      let answer = null
      scenario.byMethod[rpc('benchmark')] = () => new Promise(resolve => { answer = () => resolve(read()) })
      backend.lineups = [...backend.lineups.map(lineup => (lineup.name === 'Solo' ? { ...lineup, models: [sol] } : lineup)), { id: 'f'.repeat(16), name: 'Newer', models: [opus, sol], updated: 5 }]
      backend.setup = { ...backend.setup, models: [opus, sol] }
      await setEffort('Low')
      await press(pill())
      await pick('Save as new')
      await typeInto(name(), 'Typed')
      await clock.fire()
      await until('the page asks for the store again', () => answer !== null)
      await act(async () => { name().dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })) })
      check('until the lineups are read again none is chosen and no name is saved', () => {
        assert.deepEqual(chips(), ['Claude Opus 5.5', 'GPT-6.1 Sol'])
        assert.equal(lineup(), 'Unsaved lineup')
        assert.ok(saved().disabled)
        assert.ok(saveName().disabled)
        assert.equal(sent.lineup.length, named)
        assert.equal(name().value, 'Typed')
      })
      await press(sheet().querySelector('.cs-bm-chip button'))
      scenario.byMethod[rpc('benchmark')] = read
      await act(async () => { answer() })
      await until('the slow read answers', () => !saved().disabled)
      check('an edit made while the lineups were old stays unsaved, though a saved lineup has its models', () => {
        assert.deepEqual(chips(), ['GPT-6.1 Sol'])
        assert.equal(lineup(), 'Unsaved lineup')
        assert.ok(!menu())
      })
      await choose('Fresh')
      check('choosing a lineup fills the list from it again', () => assert.equal(chips().length, 2))
      await press(sheet().querySelector('.cs-bm-chip button'))
      await open()
      check('editing its models keeps Save changes with that lineup', () => {
        assert.equal(lineup(), 'Fresh')
        assert.ok(!button('Save changes').disabled)
      })

      backend.lineups = null
      await tab('Games')
      await tab('Benchmark')
      await settle()
      await press(pill())
      check('saved lineups that cannot be read turn their menu off and leave the lineup', () => {
        assert.ok(saved().disabled)
        assert.equal(chips().length, 1)
        assert.ok(!document.querySelector('.cs-bm-prompt .cs-bm-name').disabled)
      })
    }
  }
])
