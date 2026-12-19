import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'
import { SETTINGS, later, studioMenu } from './options-studio-fixture.mjs'

await runScenarios([
  {
    name: 'page-options-providers',
    body: async ({ act, dom, scenario, buildScenario, render, click, check, answered, complete, settle }) => {
      buildScenario({ selected: 'new' })
      scenario.status = answered({ ...complete, ...SETTINGS, hardware_enabled: false })
      scenario.firstRun = { ...scenario.firstRun, state: 'ready', image_decision: 'set', snapshot: 's1', operation: 'op1' }
      const defaults = { provider: 'earlier', model: 'one', effort: 'high', fast: true }
      scenario.storage.buildModel = { ...defaults }
      const lookups = []
      let catalog = { providers: [
        { slug: 'earlier', name: 'First provider', authenticated: true, models: ['one'] },
        { slug: 'inactive', authenticated: false, models: ['two'] },
        { slug: 'connected', authenticated: true, models: [] }
      ] }
      scenario.byMethod['model.options'] = params => {
        lookups.push(params)
        return catalog
      }
      await render()
      const { doc, box, open, rows, row, tone, press } = studioMenu({ act, dom, click, settle })
      await act(async () => doc.querySelector('.cs-opt-gear').click())
      await open('Model providers')
      check('the menu lists connected accounts independently of their model lists', () => {
        assert.deepEqual(rows(), ['First provider: Connected', 'connected: Connected', 'Manage in Hermes:', 'Refresh models:'])
        assert.equal(tone('First provider'), 'good')
        assert.ok(!row('First provider').querySelector('button'))
        assert.ok(!box().querySelector('select, .cs-fr-providers'))
        assert.doesNotMatch(box().textContent, /Use for new games|Reasoning level/)
      })
      await press('ArrowDown')
      await press('Enter')
      check('the initial cursor opens Hermes for the studio', () => assert.match(scenario.navigations.at(-1), /agentProfile=hermretro/))

      const refreshCount = () => lookups.filter(params => params.refresh).length
      const before = refreshCount()
      const pending = later()
      catalog = pending.promise
      await press('ArrowDown')
      await press('Enter')
      check('refresh asks Hermes to rediscover providers once and disables its action', () => {
        assert.equal(refreshCount(), before + 1)
        assert.deepEqual(lookups.at(-1), { refresh: true })
        assert.ok(!row('Refresh models').querySelector('button'))
      })
      catalog = { providers: [{ slug: 'new-plugin', authenticated: true, models: ['one'] }] }
      await act(async () => pending.done(catalog))
      await settle()
      check('refresh replaces the rows and keeps focus on the action', () => {
        assert.deepEqual(rows(), ['new-plugin: Connected', 'Manage in Hermes:', 'Refresh models:'])
        assert.ok(row('Refresh models').matches('.on'))
      })

      Object.defineProperty(doc, 'visibilityState', { value: 'visible' })
      const focus = async () => {
        await act(async () => { dom.window.dispatchEvent(new dom.window.Event('focus')) })
        await settle()
      }
      catalog = { providers: [] }
      await focus()
      check('returning from sign-out clears the list and keeps both actions', () => {
        assert.deepEqual(lookups.at(-1), {})
        assert.deepEqual(rows(), ['Connected providers: None', 'Manage in Hermes:', 'Refresh models:'])
      })
      catalog = { providers: [{ slug: 'returned-plugin', authenticated: true, models: ['one'] }] }
      await focus()
      check('returning from sign-in reads the available plugin without forcing network discovery', () => {
        assert.deepEqual(lookups.at(-1), {})
        assert.equal(rows()[0], 'returned-plugin: Connected')
      })
      const old = later()
      const signedIn = catalog
      catalog = old.promise
      const forced = refreshCount()
      await act(async () => row('Refresh models').querySelector('button').click())
      await settle()
      assert.ok(!row('Refresh models').querySelector('button'))
      catalog = { providers: [] }
      await focus()
      await act(async () => doc.dispatchEvent(new dom.window.Event('visibilitychange')))
      await settle()
      await act(async () => old.done(signedIn))
      await settle()
      check('returning during a manual refresh picks up sign-out without forcing another refresh', () => {
        assert.equal(rows()[0], 'Connected providers: None')
        assert.equal(refreshCount(), forced + 1)
        assert.ok(row('Refresh models').querySelector('button'))
      })
      catalog = signedIn
      await focus()
      assert.equal(rows()[0], 'returned-plugin: Connected')
      catalog = {}
      await act(async () => row('Refresh models').querySelector('button').click())
      await settle()
      check('a failed read clears stale connections and allows a retry', () => {
        assert.equal(rows()[0], 'Connected providers: Unavailable')
        assert.ok(row('Refresh models').querySelector('button'))
        assert.equal(scenario.notices.at(-1).kind, 'error')
      })
      await press('Escape')
      check('Escape returns to Studio with the game defaults intact', () => {
        assert.ok(row('Model providers'))
        assert.deepEqual(scenario.storage.buildModel, defaults)
      })
    }
  },
  {
    name: 'page-options-model-screen',
    body: async ({ act, dom, scenario, buildScenario, render, check, answered, complete, settle, typeInto, holdTimers }) => {
      const opus = 'claude-opus-5-5'
      const anthropic = models => ({ slug: 'anthropic', name: 'Anthropic', authenticated: true, models,
        capabilities: { [opus]: { reasoning: true, can_disable_reasoning: false }, 'claude-haiku-5-5': { reasoning: false } } })
      const codex = models => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models,
        capabilities: { 'gpt-6.2-sol': { fast: true, reasoning: true }, 'gpt-5-mini': { reasoning: true } } })
      holdTimers()
      buildScenario({ selected: 'new' })
      scenario.status = answered({ ...complete, hardware_enabled: false, live_player: true })
      scenario.games = answered({ games: [], pending: [] })
      scenario.storage.buildModel = { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'none' }
      const offer = providers => { scenario.models = answered({ model: opus, provider: 'anthropic', providers }) }
      offer([anthropic([opus, 'claude-haiku-5-5']), codex(['gpt-6.2-sol', 'gpt-5-mini'])])
      const creates = []
      scenario.byMethod['session.create'] = params => {
        creates.push(params)
        return { session_id: `rt-${creates.length}`, stored_session_id: `st-${creates.length}`, info: { model: params.model, provider: params.provider }, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = { ok: true }
      scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
      let scrolled = 0
      dom.window.HTMLElement.prototype.scrollIntoView = () => { scrolled += 1 }
      await render()
      await settle()

      const doc = dom.window.document
      const rows = () => [...doc.querySelectorAll('.cs-opt-row')].map(row => `${row.querySelector('b').textContent}: ${row.querySelector('span').textContent.replace(/[◀▶︎]/g, '').trim()}`)
      const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
      const title = () => doc.querySelector('.cs-opt h2').textContent
      const press = async name => {
        await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
        await settle()
      }
      const clickOn = async node => {
        await act(async () => { node.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        await settle()
      }
      const label = text => [...doc.querySelectorAll('.cs-opt-row b')].find(node => node.textContent === text)

      await clickOn(doc.querySelector('.cs-b-new .cs-b-mp-chip'))
      await clickOn(doc.querySelector('.cs-b-mp-rail [aria-label="Anthropic"]'))
      await clickOn(doc.querySelector(`.cs-b-mp-row[title="${opus} · Anthropic"]`))
      check('New Game\'s own picker drops a carried effort the next model rejects', () => {
        assert.equal(scenario.storage.buildModel.model, opus)
        assert.ok(!('effort' in scenario.storage.buildModel))
      })
      scenario.storage.buildModel = { model: 'gpt-6.2-sol', provider: 'openai-codex', effort: 'none' }
      await render()

      await clickOn(doc.querySelector('.cs-opt-gear'))
      check('a saved Off shows for a model that can turn reasoning off', () => assert.ok(rows().includes('Reasoning effort: Off')))

      await press('ArrowDown')
      await press('ArrowDown')
      await press('Enter')
      await press('ArrowUp')
      await press('ArrowUp')
      await press('Enter')
      check('a model that cannot turn reasoning off drops the carried Off', () => {
        assert.ok(rows().includes('New chat model: Claude Opus 5.5'))
        assert.ok(rows().includes('Reasoning effort: Default'))
        assert.ok(!('effort' in scenario.storage.buildModel))
      })
      await press('ArrowDown')
      const seen = []
      for (let i = 0; i < 8; i++) {
        await press('ArrowRight')
        seen.push(rows()[2])
      }
      check('its Effort never offers Off', () => assert.ok(!seen.includes('Reasoning effort: Off'), seen.join(', ')))

      await press('ArrowUp')
      await press('Enter')
      await press('ArrowDown')
      await press('Enter')
      check('a model with a fixed effort drops the chosen effort too', () => {
        assert.ok(rows().includes('New chat model: Claude Haiku 5.5'))
        assert.ok(!label('Reasoning effort'))
        assert.ok(!('effort' in scenario.storage.buildModel))
      })

      await press('Enter')
      await press('ArrowDown')
      check('the Model screen starts on the current model and moves', () => assert.equal(current(), 'GPT-6.2 Sol'))
      offer([anthropic(['claude-sonnet-5-5', opus, 'claude-haiku-5-5']), codex(['gpt-6.2-sol', 'gpt-5-mini'])])
      await render()
      check('a refreshed list with a model above keeps the cursor on the same model', () => assert.equal(current(), 'GPT-6.2 Sol'))
      offer([anthropic(['claude-sonnet-5-5', opus, 'claude-haiku-5-5']), codex(['gpt-5-mini'])])
      await render()
      check('a refreshed list without that model puts the cursor on a row that is there', () => assert.equal(current(), 'Claude Sonnet 5.5'))
      check('the cursor never scrolls anything but the list', () => assert.equal(scrolled, 0))
      check('a row is one line of a fixed height, so the list shows whole rows', () => {
        const row = dom.window.getComputedStyle(doc.querySelector('.cs-opt-row'))
        assert.equal(row.getPropertyValue('height'), '41px')
        assert.equal(row.getPropertyValue('white-space'), 'nowrap')
        assert.equal(dom.window.getComputedStyle(doc.querySelector('.cs-opt-row b')).getPropertyValue('text-overflow'), 'ellipsis')
      })
      check('model rows declare their model column as minmax(50%, 1fr)', () => {
        const columns = dom.window.getComputedStyle(doc.querySelector('.cs-opt-row.pick')).getPropertyValue('grid-template-columns')
        assert.match(columns, /minmax\(50%, ?1fr\)/)
      })
      await press('Escape')

      await clickOn(label('New chat model'))
      check('a click anywhere on the Model row opens its screen', () => assert.equal(title(), 'Model'))
      await press('Escape')

      const tab = [...doc.querySelectorAll('.cs-opt-tabs button')].find(button => button.textContent === 'Build')
      tab.focus()
      await clickOn(tab)
      await press('ArrowDown')
      await press('ArrowDown')
      await press('Enter')
      check('after a click on a tab, the arrows bring the focus back so Enter opens the row', () => assert.equal(title(), 'Model'))
      await press('Escape')
      await press('Escape')

      await typeInto(doc.querySelector('textarea[aria-label="Your game idea"]'), 'a moth game')
      await clickOn(doc.querySelector('.cs-b-new .cs-b-send'))
      check('the next chat is made without the dropped effort', () => {
        assert.equal(creates.at(-1).model, 'claude-haiku-5-5')
        assert.ok(!('reasoning_effort' in creates.at(-1)))
      })
    }
  },
  {
    name: 'page-options-model-late',
    body: async ({ act, dom, scenario, buildScenario, render, check, answered, settle }) => {
      const ANTHROPIC = { slug: 'anthropic', name: 'Anthropic', authenticated: true, models: ['claude-opus-5-5', 'claude-haiku-5-5'] }
      const CODEX = { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: ['gpt-6.2-sol', 'gpt-5-mini'] }
      buildScenario({ selected: 'new' })
      scenario.games = answered({ games: [], pending: [] })
      scenario.storage.buildModel = { model: 'gpt-5-mini', provider: 'openai-codex' }
      await render()

      const doc = dom.window.document
      const current = () => doc.querySelector('.cs-opt-row.on b')?.textContent ?? null
      const labels = () => [...doc.querySelectorAll('.cs-opt-row b')].map(label => label.textContent)
      const press = async name => {
        await act(async () => { (doc.activeElement ?? doc.body).dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })) })
        await settle()
      }
      const reopen = async () => {
        await press('Escape')
        await press('Enter')
      }
      const answer = async providers => {
        scenario.models = answered({ model: 'claude-opus-5-5', provider: 'anthropic', providers })
        await render()
        await settle()
      }

      await act(async () => { doc.querySelector('.cs-b-new .cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('New Game\'s Effort waits for the models', () => {
        const levels = [...doc.querySelectorAll('.cs-b-mp-levels button')]
        assert.ok(levels.length > 0)
        assert.ok(levels.every(level => level.disabled))
      })
      await act(async () => { doc.querySelector('.cs-b-new .cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })

      await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowDown')
      await press('ArrowRight')
      check('the Effort row waits for the models too, and saves nothing meanwhile', () => {
        assert.ok(!labels().includes('Reasoning effort'))
        assert.deepEqual(scenario.storage.buildModel, { model: 'gpt-5-mini', provider: 'openai-codex' })
      })
      await press('ArrowUp')
      await press('Enter')
      check('the Model screen opens empty while the models load, and the arrows leave its cursor alone', () => {
        assert.equal(doc.querySelector('.cs-opt h2').textContent, 'Model')
        assert.deepEqual(labels(), [])
        assert.deepEqual([...doc.querySelectorAll('.cs-opt-foot span')].map(hint => hint.textContent), ['EscBack'], 'nowhere to move, nothing to choose')
      })
      await press('ArrowDown')
      await press('ArrowUp')

      await answer([ANTHROPIC, CODEX])
      check('models that arrive after it opened put the cursor on the current one', () => {
        assert.equal(labels().length, 4)
        assert.equal(current(), 'GPT-5 Mini')
      })

      delete scenario.models
      await reopen()
      await answer([ANTHROPIC])
      check('a list without the current model starts at its first row', () => assert.equal(current(), 'Claude Opus 5.5'))
      await press('ArrowDown')
      await answer([ANTHROPIC, CODEX])
      check('once the cursor was moved, models that arrive later leave it where it is', () => assert.equal(current(), 'Claude Haiku 5.5'))

      await answer([])
      check('an empty model list offers the provider screen', () => assert.deepEqual(labels(), ['Model providers']))
      await press('Escape')
      await press('ArrowDown')
      await press('ArrowDown')
      assert.equal(current(), 'Refresh playable copy')
      await answer([ANTHROPIC, CODEX])
      check('a newly available effort row keeps the cursor on its setting', () => {
        assert.ok(labels().includes('Reasoning effort'))
        assert.equal(current(), 'Refresh playable copy')
      })
    }
  }
])
