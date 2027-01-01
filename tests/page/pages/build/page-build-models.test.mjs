import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { registerAliases } from '../../aliases.mjs'
import { artFile, artUrl, pageArt } from '../../art-fixture.mjs'
import { frogPost, lamplight, resumeConversation } from '../../frog-post-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-model-picker',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, key, mount, page, scenario, settle, typeInto }) => {
      const clock = holdTimers()
      const frog = frogPost({ session: { storedId: 'st-old' } })
      const lampGame = lamplight()
      buildScenario({ selected: lampGame.id })
      scenario['page-art'] = answered(pageArt())
      scenario.games = answered({ games: [frog, lampGame], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = resumeConversation()
      scenario.byMethod['prompt.submit'] = () => ({ ok: true })

      // Open Lamplight's session so it can receive a question while Frog Post is on screen.
      const otherGame = await mount(page)
      await settle()
      await otherGame.close()
      scenario.storage.buildSelected = frog.id

      // Model and effort: one button in the message box opens providers, models and effort together.
      scenario.models = answered({ model: 'claude-opus-5-5[1m]', provider: 'claude-sub', providers: [
        { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 3, models: ['claude-opus-5-5[1m]', 'claude-sonnet-5-5[1m]', 'claude-haiku-4-5-20251001'],
          capabilities: { 'claude-opus-5-5[1m]': { reasoning: true }, 'claude-sonnet-5-5[1m]': { reasoning: true }, 'claude-haiku-4-5-20251001': { reasoning: true } } },
        { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: 2, models: ['gpt-6.1-sol', 'gpt-6-sol-900k'],
          capabilities: { 'gpt-6.1-sol': { fast: true, reasoning: true }, 'gpt-6-sol-900k': { fast: true, reasoning: true } } },
        { slug: 'west', name: 'Custom:Sandbox', authenticated: true, is_user_defined: true, aliases: ['custom:sandbox', 'custom:west', 'west'], total_models: 1, models: ['script'] },
        { slug: 'sandbox', name: 'sandbox', authenticated: true, is_user_defined: true, aliases: ['custom:sandbox', 'sandbox'], total_models: 1, models: ['script'] },
        { slug: 'openrouter', name: 'OpenRouter', authenticated: true, total_models: 1, models: ['script'] },
        { slug: 'custom:openrouter', name: 'Router', authenticated: true, is_user_defined: true, aliases: ['custom:openrouter', 'custom:router', 'router'], total_models: 1, models: ['script'] },
        { slug: 'lab', name: 'Off', authenticated: true, is_user_defined: true, aliases: ['custom:lab', 'custom:off', 'lab', 'off'], total_models: 1, models: ['x-1'] },
        { slug: 'connected', name: 'Connected', authenticated: true, models: [] },
        { slug: 'off', name: 'Signed Out Co', authenticated: false, models: ['x-1'] }] })
      scenario.sets = []
      scenario.byMethod['config.set'] = params => { scenario.sets.push(params); return { key: params.key, value: params.value } }
      const conversation = await mount(page)
      await settle()
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-old', payload: { model: 'claude-opus-5-5[1m]', provider: 'claude-sub', reasoning_effort: 'high' } }) })
      await settle()
      // Another game asks a question while this one is open: the title says so.
      await act(async () => { emit({ type: 'clarify.request', session_id: 'rt-new-1', payload: { request_id: 'other-q', question: 'Which lamp?' } }) })
      await settle()
      check('a question in another game shows as "1 needs you" beside the title', () => {
        assert.equal(conversation.node.querySelector('.cs-b-needs')?.textContent, '1 needs you')
        assert.match(conversation.node.querySelector('.cs-b-needs').getAttribute('title'), /Lamplight/)
      })
      await act(async () => { emit({ type: 'clarify.settled', session_id: 'rt-new-1', payload: { request_id: 'other-q' } }) })
      await settle()
      check('once it is answered the badge goes away', () => { assert.ok(!conversation.node.querySelector('.cs-b-needs')) })
      const chip = () => conversation.node.querySelector('.cs-b-mp-chip')
      const pop = () => conversation.node.querySelector('.cs-b-mp-pop')
      check('the message box shows the conversation\'s model and effort in plain words', () => {
        assert.equal(chip().textContent, 'ClClaude Opus 5.5·High')
      })
      await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('the panel has a rail of connected providers only, the current one\'s models, and the effort levels', () => {
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-prov .cs-b-mp-pname')].map(node => node.textContent), ['Claude Subscription', 'ChatGPT or Codex Subscription', 'Custom:Sandbox', 'sandbox', 'OpenRouter', 'Router', 'Off'])
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-row .cs-b-mp-label')].map(node => node.textContent), ['Claude Opus 5.5', 'Claude Sonnet 5.5', 'Claude Haiku 4.5'])
        // A provider without an official logo keeps its letters (two when another starts the same); ChatGPT or Codex
        // Subscription shows OpenAI's logo (see the `page-build-logos` scenario below).
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-prov')].map(node => node.firstChild.textContent || node.firstChild.dataset.brand), ['Cl', 'OpenAI', 'Cu', 'S', 'OpenRouter', 'R', 'Of'], 'providers starting with C get two letters')
        assert.equal(pop().querySelector('.cs-b-mp-prov[aria-pressed="true"]').getAttribute('aria-label'), 'Claude Subscription')
        assert.equal(pop().querySelector('.cs-b-mp-row[aria-selected="true"]').textContent, 'ClClaude Opus 5.51M')
        assert.match(pop().querySelector('.cs-b-mp-head').textContent, /^Claude Subscription· 3 models$/)
        assert.deepEqual([...pop().querySelectorAll('[aria-label="Effort"] button')].map(node => node.textContent), ['Off', 'Minimal', 'Low', 'Medium', 'High', 'X-high', 'Max'])
        assert.equal(pop().querySelector('[aria-label="Effort"] button[aria-checked="true"]').textContent, 'High')
        assert.ok(!pop().querySelector('[aria-label="Speed"]'), 'no Standard / Fast for a Claude model')
      })
      await typeInto(pop().querySelector('input[aria-label="Search models"]'), 'sol')
      await act(async () => { pop().querySelectorAll('.cs-b-mp-row')[0].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('picking a model switches this conversation only, and the button shows it', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-old', key: 'model', value: 'gpt-6.1-sol --provider openai-codex --session' })
        assert.ok(!pop())
        assert.match(chip().textContent, /GPT-6\.1 Sol·High/)
      })
      await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Medium', pop())
      await settle()
      check('an effort level is one click and applies to this conversation', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-old', key: 'reasoning', value: 'medium' })
        assert.match(chip().textContent, /GPT-6\.1 Sol·Medium/)
      })
      const field = pop().querySelector('input')
      await act(async () => {
        field.dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'Escape', isComposing: true }))
      })
      assert.ok(pop(), 'cancelling text composition leaves the picker open')
      await key('keydown', 'Escape')
      check('Escape closes the panel and returns to the model button', () => {
        assert.ok(!pop())
        assert.ok(dom.window.document.activeElement === chip())
      })
      await act(async () => chip().click())
      const composer = conversation.node.querySelector('textarea[aria-label="Message Hermes"]')
      await act(async () => pop().querySelector('input').focus())
      await act(async () => composer.focus())
      assert.ok(!pop() && dom.window.document.activeElement === composer, 'leaving the picker keeps focus on the destination')
      // While HermRetro works, a pick waits for the turn to end.
      await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'add a boss')
      await click('Send', conversation.node.querySelector('.cs-b-comp'))
      await settle()
      const before = scenario.sets.length
      await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Max', pop())
      await settle()
      await key('keydown', 'Escape')
      await clock.fire()
      check('a pick made while HermRetro works is held, marked "next message", and not sent yet', () => {
        assert.equal(scenario.sets.length, before)
        assert.match(chip().textContent, /Max/); assert.match(chip().textContent, /next message/)
      })
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Boss added.' } }) })
      await settle()
      check('when the turn ends the held pick is applied', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-old', key: 'reasoning', value: 'max' })
        assert.ok(!/next message/.test(chip().textContent))
      })
      await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'now a second boss')
      await click('Send', conversation.node.querySelector('.cs-b-comp'))
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Second boss.' } }) })
      await settle()
      check('a reply names its model when it changed since the message before', () => {
        const labels = [...conversation.node.querySelectorAll('.cs-b-who')].map(node => node.textContent)
        assert.deepEqual(labels, ['GPT-6.1 Sol · Max'], 'only where the model changed: the first message on a model has nothing to compare with')
      })
      const queuedSubmits = []
      scenario.byMethod['prompt.submit'] = params => { queuedSubmits.push(params.text); return { ok: true } }
      scenario.byMethod['config.set'] = () => { throw new Error('Model unavailable') }
      const queueWithPick = async (turn, text) => {
        await act(async () => emit({ type: 'message.start', session_id: 'rt-of-st-old', payload: { turn_id: turn } }))
        await act(async () => chip().click())
        await click('High', pop())
        await key('keydown', 'Escape')
        await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), text)
        await click('Send', conversation.node.querySelector('.cs-b-comp'))
      }
      const firstReply = () => conversation.node.querySelector('.cs-b-user.queued')
      await queueWithPick('ordinary', 'add a bridge')
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Done.' } }))
      await settle()
      check('a failed switch at normal completion waits for manual retry', () => {
        assert.deepEqual(queuedSubmits, [])
        assert.match(firstReply().textContent, /Try again/)
      })
      await click('Try again', firstReply())
      await settle()
      assert.deepEqual(queuedSubmits, ['add a bridge'])
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Done.' } }))
      queuedSubmits.length = 0
      await queueWithPick('third', 'add a third boss')
      await typeInto(conversation.node.querySelector('textarea[aria-label="Message Hermes"]'), 'then a fourth')
      await click('Send', conversation.node.querySelector('.cs-b-comp'))
      const pending = [{ admission_id: 'third', status: 'unknown' }]
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-of-st-old', running: false, pending })
      scenario.byMethod['prompt.resolve_unknown'] = () => ({ status: 'terminal' })
      await act(async () => emit({ type: 'session.info', session_id: 'rt-of-st-old', payload: { running: false, pending } }))
      await settle()
      const card = conversation.node.querySelector('.cs-b-card.warn')
      check('a failed held change pauses the whole queue behind a lost turn', () => {
        assert.deepEqual(queuedSubmits, [])
        assert.match(card.textContent, /pick up where it stopped/)
      })
      await click('Continue', card)
      await settle()
      assert.equal(queuedSubmits.length, 1)
      assert.match(queuedSubmits[0], /Continue where you left off/)
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Done.' } }))
      await settle()
      assert.match(firstReply().textContent, /Try again/)
      // A model that asks before it is used (cost).
      let asked = 0
      scenario.byMethod['config.set'] = params => {
        scenario.sets.push(params)
        if (params.key === 'model' && !params.confirm_expensive_model) { asked += 1; return { confirm_required: true, confirm_message: 'Opus costs 5× more.' } }
        return { key: params.key, value: params.value }
      }
      await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Claude Subscription', pop())
      await act(async () => { pop().querySelectorAll('.cs-b-mp-row')[0].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('a model that asks first shows its question in the panel, and the switch waits', () => {
        assert.doesNotMatch(firstReply().textContent, /Try again/)
        assert.equal(asked, 1); assert.match(pop().querySelector('.cs-b-mp-confirm').textContent, /Opus costs 5× more\./)
        assert.match(chip().textContent, /GPT-6\.1 Sol/)
      })
      await click('Use it', pop())
      await settle()
      check('Use it switches, confirmed', () => {
        assert.deepEqual(scenario.sets.at(-1), { session_id: 'rt-of-st-old', key: 'model', value: 'claude-opus-5-5[1m] --provider claude-sub --session', confirm_expensive_model: true })
        assert.match(chip().textContent, /Claude Opus 5\.5/)
      })
      await click('Try again', firstReply())
      await settle()
      assert.deepEqual(queuedSubmits.slice(1), ['add a third boss'])
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Done.' } }))
      await settle()
      assert.deepEqual(queuedSubmits.slice(1), ['add a third boss', 'then a fourth'])
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-old', payload: { text: 'Done.' } }))
      // A named custom endpoint: the session names it custom:<name>, its row in the list by the name alone. Another
      // endpoint whose display name gives it the same alias, listed first, is not it.
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-old', payload: { model: 'script', provider: 'custom:sandbox' } }) })
      await settle()
      check('a conversation on a named custom endpoint shows its model, not signed out', () => {
        assert.match(chip().textContent, /Script/); assert.ok(!chip().classList.contains('warn'))
        assert.equal(chip().querySelector('.cs-b-mp-mark').textContent, 'S')
      })
      check('its picker, still open, moves to that endpoint with its model checked', () => {
        assert.equal(pop().querySelector('.cs-b-mp-prov[aria-pressed="true"]').getAttribute('aria-label'), 'sandbox')
        assert.deepEqual([...pop().querySelectorAll('.cs-b-mp-row[aria-selected="true"] .cs-b-mp-label')].map(node => node.textContent), ['Script'])
      })
      // A legacy endpoint whose slug is custom:openrouter, listed after the built-in OpenRouter.
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-old', payload: { model: 'script', provider: 'custom:openrouter' } }) })
      await settle()
      check('a conversation on a legacy custom endpoint is that endpoint, not the built-in before it', () => {
        assert.equal(pop().querySelector('.cs-b-mp-prov[aria-pressed="true"]').getAttribute('aria-label'), 'Router')
      })
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-old', payload: { model: 'x-1', provider: 'connected' } }) })
      await settle()
      check('a connected provider with no models is not described as signed out', () => {
        assert.match(chip().textContent, /Model unavailable/)
        assert.doesNotMatch(chip().textContent, /signed out/)
      })
      // A provider that is no longer signed in, though a custom endpoint's display name gives it the same alias.
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-old', payload: { model: 'x-1', provider: 'off' } }) })
      await settle()
      check('a conversation on a signed-out provider says so on the button', () => {
        assert.match(chip().textContent, /off is signed out/); assert.ok(chip().classList.contains('warn'))
      })
      await conversation.close()
      // New Game starts on the picked model, and remembers it for the next one.
      scenario.storage.buildSelected = 'new'
      delete scenario.byMethod['config.set']
      const creates = []
      scenario.byMethod['session.create'] = params => {
        creates.push(params)
        return { session_id: 'rt-new-2', stored_session_id: 'st-new-2', info: params, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
      const draft = await mount(page)
      await settle()
      await act(async () => { draft.node.querySelector('.cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await act(async () => { draft.node.querySelectorAll('.cs-b-mp-row')[1].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await act(async () => { draft.node.querySelector('.cs-b-mp-chip').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Low', draft.node.querySelector('.cs-b-mp-pop'))
      await typeInto(draft.node.querySelector('textarea[aria-label="Your game idea"]'), 'a frog racing game')
      await act(async () => { draft.node.querySelector('.cs-b-new .cs-b-send[aria-label="Start building"]').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('New Game makes its conversation on the picked model and effort, and remembers them', () => {
        assert.equal(creates.at(-1).model, 'claude-sonnet-5-5[1m]'); assert.equal(creates.at(-1).provider, 'claude-sub'); assert.equal(creates.at(-1).reasoning_effort, 'low')
        assert.deepEqual(scenario.storage.buildModel, { model: 'claude-sonnet-5-5[1m]', provider: 'claude-sub', effort: 'low' })
      })
      await draft.close()
    }
  },
  {
    name: 'page-build-model-routing',
    body: async ({ buildScenario, scenario, page, act, emit, mount, settle, typeInto, click, tab, check, answered, holdTimers }) => {
      holdTimers() // Test turns end explicitly through completion events, not the open-request poll.
      buildScenario({ selected: 'new' })
      scenario.games = answered({ games: [], pending: [] })
      const codex = { model: 'gpt-6.2-sol', provider: 'openai-codex' }
      const claude = { model: 'claude-opus-5-5[1m]', provider: 'claude-subscription-directsdk-experimental' }
      scenario.models = answered({ ...claude, providers: [
        { slug: claude.provider, name: 'Claude Subscription', authenticated: true, models: [claude.model] },
        { slug: codex.provider, name: 'ChatGPT or Codex Subscription', authenticated: true, models: [codex.model] }
      ] })

      const calls = []
      let created = 0
      let route = null
      let returnOld = false
      // The canonical gateway treats a title as a lookup key, not a display label. Seed an old thread with that title.
      const old = { session_id: 'rt-old', stored_session_id: 'st-old', info: claude, messages: [{ role: 'user', content: 'an old game' }] }
      scenario.byMethod['session.create'] = params => {
        calls.push(['create', params])
        if (params.title === 'New game' || returnOld) return old
        const n = ++created
        const info = route ?? (params.model ? { model: params.model, provider: params.provider } : codex)
        return { session_id: `rt-new-${n}`, stored_session_id: `st-new-${n}`, info, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = params => {
        if (params.action !== 'prepare') calls.push(['bind', params])
        return { ok: true }
      }
      scenario.byMethod['prompt.submit'] = params => { calls.push(['submit', params]); return { status: 'queued' } }

      let view = await mount(page)
      await settle()
      const press = selector => act(async () => view.node.querySelector(selector).click())
      const idea = () => view.node.querySelector('textarea[aria-label="Your game idea"]')
      const send = () => press('.cs-b-new .cs-b-send')
      const choose = async (providerName, model) => {
        await press('.cs-b-mp-chip')
        await press(`.cs-b-mp-rail button[aria-label="${providerName}"]`)
        await press(`.cs-b-mp-row[title="${model} · ${providerName}"]`)
      }
      const backToNew = async () => {
        await press('.cs-b-sw')
        await press('.cs-b-sw-pop .cs-b-sw-new')
      }

      await choose('Claude Subscription', claude.model)
      check('clicking the visible default model pins that exact route for future drafts', () => {
        assert.deepEqual(scenario.storage.buildModel, claude)
      })
      await choose('ChatGPT or Codex Subscription', codex.model)
      await typeInto(idea(), 'a racing game')
      await send()
      await settle()
      check('New Game does not reuse the old titled thread and opens on the chosen model', () => {
        assert.deepEqual(calls.map(([step]) => step), ['create', 'bind', 'submit'])
        assert.deepEqual(calls[0][1], { hidden: true, source: 'gui', ...codex })
        assert.equal(calls[1][1].stored, 'st-new-1')
        assert.equal(calls[2][1].session_id, 'rt-new-1')
        assert.equal(calls[2][1].text, 'a racing game')
        assert.match(view.node.querySelector('.cs-b-mp-chip').textContent, /GPT-6\.2 Sol/)
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-new-1', payload: { text: 'First reply.' } }))
      await backToNew()
      await choose('Claude Subscription', claude.model)
      await typeInto(idea(), 'a flying game')
      await send()
      await settle()
      check('a second game opens a different thread on its own choice', () => {
        assert.deepEqual(calls.map(([step]) => step), ['create', 'bind', 'submit', 'create', 'bind', 'submit'])
        assert.deepEqual(calls[3][1], { hidden: true, source: 'gui', ...claude })
        assert.equal(calls[4][1].stored, 'st-new-2')
        assert.equal(calls[5][1].session_id, 'rt-new-2')
        assert.equal(calls[5][1].text, 'a flying game')
        assert.doesNotMatch(view.node.textContent, /First reply/)
        assert.match(view.node.querySelector('.cs-b-mp-chip').textContent, /Claude Opus 5\.5/)
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-new-2', payload: { text: 'Second reply.' } }))
      await backToNew()
      await typeInto(idea(), 'a jumping game')
      returnOld = true
      await send()
      await settle()
      check('an existing thread is refused even when its model and provider match', () => {
        assert.equal(calls.length, 7)
        assert.equal(calls.at(-1)[0], 'create')
        assert.match(scenario.notices.at(-1).message, /existing conversation.*not sent/i)
      })
      returnOld = false
      await choose('ChatGPT or Codex Subscription', codex.model)
      route = { ...codex, provider: 'nous' }
      await send()
      await settle()
      check('a wrong provider blocks binding and submission and keeps the idea for retry', () => {
        assert.equal(calls.length, 8)
        assert.equal(calls.at(-1)[0], 'create')
        assert.equal(idea().value, 'a jumping game')
        assert.equal(scenario.notices.at(-1).kind, 'error')
        assert.match(scenario.notices.at(-1).message, /gpt-6\.2-sol.*openai-codex.*not sent/i)
      })
      route = { ...codex, model: 'gpt-5-mini' }
      await send()
      await settle()
      check('a wrong model from the right provider also blocks the send', () => {
        assert.equal(calls.length, 9)
        assert.equal(idea().value, 'a jumping game')
      })
      route = null
      await send()
      await settle()
      check('retry binds and submits to the fresh session when the route matches', () => {
        assert.deepEqual(calls.slice(9).map(([step]) => step), ['create', 'bind', 'submit'])
        assert.equal(calls[10][1].stored, 'st-new-5')
        assert.equal(calls[11][1].session_id, 'rt-new-5')
        assert.equal(calls[11][1].text, 'a jumping game')
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-new-5', payload: { text: 'Third reply.' } }))
      await view.close()

      scenario.storage.buildSelected = 'new'
      delete scenario.storage.buildModel
      view = await mount(page)
      await settle()
      const defaultStart = calls.length
      await typeInto(idea(), 'a platform game')
      check('the draft shows the cached studio default before the send', () => {
        assert.match(view.node.querySelector('.cs-b-mp-chip').textContent, /Claude Opus 5\.5/)
        assert.equal(scenario.storage.buildModel, undefined, 'the default is not a saved user pick')
      })
      await send()
      await settle()
      check('the unpinned route shown in the draft is still explicit at creation', () => {
        assert.deepEqual(calls[defaultStart], ['create', { hidden: true, source: 'gui', ...claude }])
        assert.equal(calls[defaultStart + 2][1].session_id, 'rt-new-6')
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-new-6', payload: { text: 'Fourth reply.' } }))
      await view.close()

      const game = { id: 'fff666fff666', title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', session: { storedId: 'st-missing', exists: false, thisProfile: true } }
      const path = `${game.projectRoot}/assets/sprites/frog.png`
      scenario.games = answered({ games: [game], pending: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [{ name: 'Frog sprite', path, kind: 'sprite' }] })
      scenario.storage.buildSelected = game.id
      view = await mount(page)
      await settle()
      await click('Start a new conversation', view.node)
      await press('button[aria-label="Mention an asset"]')
      await settle()
      await press('.cs-b-mention-row')
      const edit = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
      const sendEdit = 'button[aria-label="Send"]'
      const removeFrog = 'button[aria-label="Remove Frog sprite"]'
      await typeInto(edit(), 'make the frog jump')
      const beforeEdit = calls.length
      route = { ...claude, provider: 'nous' }
      await press(sendEdit)
      await settle()
      check('a failed first edit keeps the text and attachment and does not touch the binding', () => {
        assert.deepEqual(calls.slice(beforeEdit).map(([step]) => step), ['create'])
        assert.equal(edit().value, 'make the frog jump')
        assert.match(view.node.querySelector('.cs-b-comp .cs-b-chips').textContent, /Frog sprite/)
        assert.equal(view.node.querySelector(sendEdit).disabled, false)
        assert.equal(view.node.querySelector(removeFrog).disabled, false)
      })

      route = null
      let finishCreate, finishBind
      const create = scenario.byMethod['session.create']
      const bind = scenario.byMethod['plugin.hermretro.build']
      scenario.byMethod['session.create'] = params => {
        const reply = create(params)
        return new Promise(resolve => { finishCreate = () => resolve(reply) })
      }
      scenario.byMethod['plugin.hermretro.build'] = params => {
        if (params.action === 'prepare') return bind(params)
        const reply = bind(params)
        return new Promise(resolve => { finishBind = () => resolve(reply) })
      }
      // Both clicks run before React can render the button disabled. The guard must also be synchronous.
      await act(async () => {
        const button = view.node.querySelector(sendEdit)
        button.click()
        button.click()
      })
      await settle()
      await press(removeFrog)
      check('while creating the first thread another send or attachment removal cannot change it', () => {
        assert.deepEqual(calls.slice(beforeEdit + 1).map(([step]) => step), ['create'])
        assert.equal(view.node.querySelector(sendEdit).disabled, true)
        assert.equal(edit().disabled, true)
        assert.equal(view.node.querySelector(removeFrog).disabled, true)
      })
      await act(async () => finishCreate())
      await settle()
      check('the first edit stays disabled until the replacement is bound', () => {
        assert.deepEqual(calls.slice(beforeEdit + 1).map(([step]) => step), ['create', 'bind'])
        assert.equal(view.node.querySelector(sendEdit).disabled, true)
        assert.equal(edit().value, 'make the frog jump')
        assert.equal(view.node.querySelector(removeFrog).disabled, true)
      })
      const submit = scenario.byMethod['prompt.submit']
      scenario.byMethod['prompt.submit'] = params => {
        submit(params)
        throw new Error('The first submit was rejected')
      }
      await act(async () => finishBind())
      await settle()
      check('once bound, a rejected first submit leaves the full edit for transcript retry only', () => {
        assert.deepEqual(calls.slice(beforeEdit + 1).map(([step]) => step), ['create', 'bind', 'submit'])
        assert.deepEqual(calls[beforeEdit + 2][1], { action: 'bind', game: game.id, stored: 'st-new-8', replace: 'st-missing' })
        assert.equal(calls[beforeEdit + 3][1].session_id, 'rt-new-8')
        assert.equal(calls[beforeEdit + 3][1].text, `About ${path}:\nmake the frog jump`)
        assert.equal(edit().value, '')
        assert.equal(view.node.querySelector(sendEdit).disabled, true)
        assert.ok(view.node.querySelector('.cs-b-comp .cs-b-chips') === null, 'the composer has no model chips')
        assert.equal(view.node.querySelector('.cs-b-user').textContent.includes('make the frog jump'), true)
      })
      scenario.byMethod['prompt.submit'] = submit
      await click('Try again', view.node.querySelector('.cs-b-card.bad'))
      await settle()
      check('the transcript retries on the bound thread with the original attachment and text', () => {
        assert.deepEqual(calls.slice(beforeEdit + 1).map(([step]) => step), ['create', 'bind', 'submit', 'submit'])
        assert.equal(calls.at(-1)[1].session_id, 'rt-new-8')
        assert.equal(calls.at(-1)[1].text, `About ${path}:\nmake the frog jump`)
        assert.equal(edit().value, '')
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-new-8', payload: { text: 'The frog jumps.' } }))
      await view.close()

      scenario.byMethod['plugin.hermretro.build'] = params => {
        if (params.action === 'prepare') return bind(params)
        const result = bind(params)
        const changed = { ...game, session: { ...game.session, storedId: params.stored, exists: true } }
        scenario.games = answered({ games: [changed], pending: [], device: { hardwareEnabled: false, skipped: true } })
        return result
      }
      view = await mount(page)
      await settle()
      await click('Start a new conversation', view.node)
      await typeInto(edit(), 'make the frog swim')
      const beforeNavigation = calls.length
      await press(sendEdit)
      await settle()
      await tab('Games')
      assert.ok(edit() === null, 'Build unmounted')
      await tab('Build')
      await settle()
      check('reopening Build cannot start another replacement while the first create is pending', () => {
        const restart = [...view.node.querySelectorAll('button')].find(node => node.textContent === 'Start a new conversation')
        assert.equal(restart?.disabled, true)
        assert.equal(edit().disabled, true)
        assert.deepEqual(calls.slice(beforeNavigation).map(([step]) => step), ['create'])
      })
      await act(async () => finishCreate())
      await settle()
      await view.rerender() // Deliver the updated library response to the reopened Build page.
      check('the first replacement completes on its own thread after reopening Build', () => {
        assert.deepEqual(calls.slice(beforeNavigation).map(([step]) => step), ['create', 'bind', 'submit'])
        assert.equal(calls.at(-1)[1].session_id, 'rt-new-9')
        assert.equal(calls.at(-1)[1].text, 'make the frog swim')
        assert.match(view.node.querySelector('.cs-b-user').textContent, /make the frog swim/)
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-new-9', payload: { text: 'The frog swims.' } }))
      await view.close()

      // Another window replaces the missing conversation after this one chooses Start a new conversation.
      const winner = scenario.games
      scenario.games = answered({ games: [game], pending: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.create'] = create
      view = await mount(page)
      await settle()
      await click('Start a new conversation', view.node)
      await typeInto(edit(), 'do not send this unfinished draft')
      scenario.games = winner
      await view.rerender()
      await settle()
      check('a library refresh cancels the restart intent when someone else has already replaced the binding', () => {
        assert.equal(edit().value, '')
        assert.match(view.node.querySelector('.cs-b-user').textContent, /make the frog swim/)
      })
      const beforeWinner = calls.length
      await typeInto(edit(), 'make the frog dive')
      await press(sendEdit)
      await settle()
      check('after the binding changes the next send uses the winning conversation without another create or bind', () => {
        assert.deepEqual(calls.slice(beforeWinner).map(([step]) => step), ['submit'])
        assert.equal(calls.at(-1)[1].session_id, 'rt-new-9')
        assert.equal(calls.at(-1)[1].text, 'make the frog dive')
      })
      await view.close()
    }
  },
  {
    name: 'page-build-model-fallback',
    body: async ({ act, answered, buildScenario, check, click, complete, dom, notLoaded, render, scenario, settle, typeInto }) => {
      const status = 'plugin.hermretro.status'
      const a = { profile: 'hermretro', connectionId: 'A' }
      const b = { profile: 'hermretro', connectionId: 'B' }
      const pending = Promise.withResolvers()
      const selected = Promise.withResolvers()
      const created = []
      let switching = false, reads = 0
      buildScenario({ selected: 'new' })
      scenario.connectionId = 'A'
      scenario.games = answered({ games: [], pending: [] })
      scenario.models = answered({ provider: 'local', model: 'example', providers: [
        { slug: 'local', authenticated: true, name: 'Local', models: ['example'] }
      ] })
      scenario.routes = [a]
      scenario.byMethod[status] = () => {
        if (switching) throw notLoaded.error
        return { ...complete, profile: { is_studio: false, studio: { installed: true } } }
      }
      scenario.requestProfileHook = (route, method) => {
        if (method === 'session.create') created.push(route.connectionId)
        if (method !== status) return
        if (route === a && switching) throw notLoaded.error
        if (route === b && ++reads > 1) {
          selected.resolve()
          return pending.promise
        }
        return complete
      }
      await render()
      const healthy = await scenario.fns.status()
      assert.equal(healthy.doctorTarget.route, a)
      scenario.status = answered(healthy)
      await render()
      const doc = dom.window.document
      await typeInto(doc.querySelector('.cs-b-new textarea'), 'a tiny train')
      const start = doc.querySelector('.cs-b-new .cs-b-send')
      assert.equal(start.disabled, false)
      switching = true
      scenario.routes = [b]
      const switched = scenario.fns.status()
      await Promise.race([selected.promise, switched.then(() => assert.fail('B was not held'))])
      await act(async () => start.click())
      await settle()
      check('a draft from A cannot start a chat on the newly selected B', () => {
        assert.deepEqual(created, [])
        assert.equal(doc.querySelector('.cs-b-new textarea').value, 'a tiny train')
      })
      pending.resolve(complete)
      scenario.status = answered(await switched)
      assert.equal(scenario.status.data.doctorTarget.route, b)
      scenario.models = answered({ providers: [] })
      await render()
      const url = '/settings?panel=settings&full=1&tab=agent%3Aproviders&agentProfile=hermretro&pview=accounts&connection=B'
      await click('Open provider settings')
      check('the provider notice opens accounts for the studio on B', () => assert.deepEqual(scenario.navigations, [url]))
      await act(async () => doc.querySelector('.cs-b-mp-chip').click())
      await act(async () => doc.querySelector('[aria-label="Connect another provider"]').click())
      check('the model picker opens the same accounts', () => assert.deepEqual(scenario.navigations, [url, url]))
    }
  },
  {
    name: 'page-build-model-gateway', liveQueries: ['models'],
    body: async ({ act, answered, buildScenario, check, mount, page, scenario, settle }) => {
      const MODELS = { first: 'gpt-6.2-sol', second: 'gpt-6.1-sol' }
      const asked = []

      buildScenario({ selected: 'new' })
      scenario.games = answered({ games: [], pending: [] })
      scenario.connectionId = 'first'
      scenario.byMethod['model.options'] = () => {
        const model = MODELS[scenario.connectionId]

        asked.push(scenario.connectionId)

        return { model, provider: 'openai-codex', providers: [{ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: [model] }] }
      }

      const view = await mount(page)
      const rows = () => [...view.node.querySelectorAll('.cs-b-mp-row')].map(node => node.title.split(' \u00b7 ')[0])
      const listing = async models => {
        for (let turn = 0; turn < 100 && rows().join() !== models.join(); turn++) await settle()

        return rows()
      }
      const moveTo = id => act(async () => { scenario.connectionId = id })
      const kept = id => scenario.queryClient.getQueryCache().findAll().find(query => query.queryKey[1] === 'models' && query.queryKey[2] === id)

      await settle()
      await act(async () => view.node.querySelector('.cs-b-mp-chip').click())
      const onFirst = await listing([MODELS.first])
      check('New Game lists the models of the gateway the app is on', () => {
        assert.deepEqual(onFirst, [MODELS.first])
      })

      await moveTo('second')
      const onSecond = await listing([MODELS.second])
      check('and those of another gateway once the app is on that one', () => {
        assert.deepEqual(onSecond, [MODELS.second])
      })

      const before = asked.length
      await act(async () => { await kept('first').fetch().catch(() => {}) })
      assert.equal(asked.length, before)
      MODELS.first = 'replacement'
      await moveTo('first')
      const back = await listing([MODELS.first])
      check('a return visit loads a new catalog from its own gateway', () => {
        assert.deepEqual(asked.slice(before), ['first'])
        assert.deepEqual(back, [MODELS.first])
      })
    }
  },
  {
    name: 'page-build-selected-providers',
    body: async ({ buildScenario, scenario, page, act, mount, settle, typeInto, check, answered, holdTimers }) => {
        holdTimers()
        buildScenario({ selected: 'new' })
        scenario.games = answered({ games: [], pending: [] })
        scenario.firstRun = {
          ...scenario.firstRun,
          provider_decision: 'imported',
          provider_ids: ['custom:sandbox', 'off', 'custom:ambiguous']
        }
        const other = { provider: 'custom:ambiguous', model: 'script' }
        const endpoint = (slug, aliases) => ({
          slug,
          name: slug.toUpperCase(),
          aliases,
          is_user_defined: true,
          authenticated: true,
          models: ['script']
        })
        const rows = [
          endpoint('west', ['custom:sandbox', 'custom:ambiguous']),
          endpoint('sandbox', ['custom:sandbox']),
          endpoint('lab', ['off', 'custom:ambiguous']),
          { slug: 'off', name: 'Real off', authenticated: false, models: ['script'] }
        ]
        const calls = []
        scenario.byMethod['session.create'] = (params) => {
          calls.push(params)
          return { session_id: 'rt', stored_session_id: 'st', info: params, messages: [] }
        }
        scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
        scenario.byMethod['prompt.submit'] = () => ({ status: 'queued' })
        scenario.storage.buildModel = { ...other }
        scenario.models = { isPending: true }
        const view = await mount(page)
        await settle()
        const press = (selector) => act(async () => view.node.querySelector(selector).click())
        const idea = () => view.node.querySelector('textarea[aria-label="Your game idea"]')
        const send = async () => {
          await press('.cs-b-new .cs-b-send')
          await settle()
        }
        await typeInto(idea(), 'a racing game')
        check('Start waits for model discovery', () => assert.ok(view.node.querySelector('.cs-b-new .cs-b-send').disabled))
        await send()
        check('pending catalog never uses the previous pick', () => assert.equal(calls.length, 0))
        scenario.models = { isError: true, data: { ...other, providers: rows } }
        await view.rerender()
        await send()
        check('failed catalog leaves the idea unsent', () => {
          assert.equal(calls.length, 0)
          assert.equal(idea().value, 'a racing game')
        })
        scenario.models = answered({ ...other, providers: rows })
        await view.rerender()
        await send()
        check('a saved ambiguous alias cannot capture another endpoint', () =>
          assert.equal(calls.length, 0)
        )
        scenario.models = answered({ provider: 'sandbox', model: 'script', providers: rows })
        scenario.storage.buildModel = { provider: 'west', model: 'retired' }
        await view.rerender()
        await send()
        check('a retired model offers recovery and keeps the idea unsent', () => {
          assert.equal(calls.length, 0)
          assert.equal(view.node.querySelector('.cs-b-model-warning').textContent, 'Model unavailable')
          assert.equal(view.node.querySelector('.cs-b-mp-chip').textContent, 'Choose model')
          assert.equal(idea().value, 'a racing game')
        })
        scenario.models = answered({ ...other, providers: rows })
        delete scenario.storage.buildModel
        await view.rerender()
        await send()
        check('skipping defaults does not allow an implicit provider', () => assert.equal(calls.length, 0))
        await press('.cs-b-mp-chip')
        check('all authenticated providers are offered regardless of legacy selection', () => {
          const offered = [...view.node.querySelectorAll('.cs-b-mp-prov')].map((node) => node.getAttribute('aria-label'))
          assert.deepEqual(offered.sort(), ['LAB', 'SANDBOX', 'WEST'])
          assert.ok(!offered.includes('Real off'))
        })
        await press('.cs-b-mp-prov[aria-label="SANDBOX"]')
        await press('.cs-b-mp-row[title="script · SANDBOX"]')
        await send()
        check('the explicitly selected endpoint is sent to Hermes', () => {
          assert.ok(!view.node.querySelector('.cs-b-model-warning'))
          assert.equal(calls.length, 1)
          assert.equal(calls[0].provider, 'sandbox')
          assert.equal(calls[0].model, 'script')
        })
        await view.close()
      }
  },
  {
    name: 'page-build-logos',
    body: async ({ buildScenario, act, dom, emit, scenario, page, settle, mount, check, answered }) => {
      registerAliases()
      const { LOGOS, providerBrand } = await import('#shared/art/providers/index.js')

      check('every logo has a light and a dark file that is in art/providers/, and the official page it came from', () => {
        for (const [brand, logo] of Object.entries(LOGOS)) {
          assert.ok(artFile(`providers/${logo.light}`).length, brand)
          assert.ok(artFile(`providers/${logo.dark}`).length, brand)
          assert.match(logo.source, /^https:\/\//, brand)
          assert.ok(logo.name, brand)
        }
      })
      check('the shipped page carries the provider artwork notice', () => {
        assert.match(readFileSync(new URL('../../../../desktop/plugin.js', import.meta.url), 'utf8').slice(0, 800), /not covered by the MIT licence/)
      })
      check('the shipped page carries no logo, Hermes bust or cartridge, in the rows the bundler writes', () => {
        const bundle = readFileSync(new URL('../../../../desktop/plugin.js', import.meta.url), 'utf8')
        const logos = Object.values(LOGOS).flatMap(logo => [logo.light, logo.dark]).map(name => `providers/${name}`)
        for (const name of ['cart-hermretro.png', 'hermes.png', ...logos].filter(name => name.endsWith('.png'))) {
          assert.ok(!bundle.includes(JSON.stringify(artFile(name).toString('base64').slice(0, 96))), name)
        }
        assert.ok(!bundle.includes('data:image/svg+xml'))
      })
      check('provider aliases and unknown providers', () => {
        assert.equal(providerBrand('openai-codex').name, 'OpenAI')
        assert.equal(providerBrand('claude-subscription-directsdk-experimental').name, 'Claude')
        assert.equal(providerBrand('NOUS').name, 'Nous Research', 'slugs match whatever their case')
        assert.equal(providerBrand('custom'), null)
        assert.equal(providerBrand(undefined), null)
        assert.equal(providerBrand('unknown-provider'), null)
      })

      buildScenario({ selected: 'fff666fff666' })
      scenario.games = answered({ games: [{ id: 'fff666fff666', title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
      device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
      scenario.models = answered({ model: 'gpt-6.2-sol', provider: 'openai-codex', providers: [
        { slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, models: ['gpt-6.2-sol'] },
        { slug: 'novita', name: 'Novita AI', authenticated: true, models: ['deepseek-v4'] },
        { slug: 'stepfun', name: 'StepFun', authenticated: true, models: ['step-4'] },
        { slug: 'custom', name: 'Custom endpoint', authenticated: true, models: ['local-1'] }] })
      scenario.theme = 'dark'

      const view = await mount(page)
      await settle()
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-frog', payload: { model: 'gpt-6.2-sol', provider: 'openai-codex', reasoning_effort: 'medium' } }) })
      await settle()
      const chip = () => view.node.querySelector('.cs-b-mp-chip')
      const pop = () => view.node.querySelector('.cs-b-mp-pop')
      const tiles = () => [...pop().querySelectorAll('.cs-b-mp-prov')].map(node => node.firstChild)
      await act(async () => { chip().dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      const letters = () => tiles().map(node => node.dataset.brand ?? node.textContent)

      check('letter marks until the pictures arrive', () => {
        assert.ok(!chip().querySelector('.cs-b-mp-mark img'), 'no logo on the button')
        assert.deepEqual(letters(), ['Ch', 'N', 'S', 'Cu'])
      })
      scenario['page-art'] = { isError: true, error: new Error('gateway closed'), isFetching: false, data: undefined }
      await view.rerender()
      check('letter marks when the backend cannot send them', () => assert.deepEqual(letters(), ['Ch', 'N', 'S', 'Cu']))
      scenario['page-art'] = answered({ ok: false, code: 'UNAVAILABLE', error: 'gone' })
      await view.rerender()
      check('letter marks when the backend has none', () => assert.deepEqual(letters(), ['Ch', 'N', 'S', 'Cu']))
      scenario['page-art'] = answered(pageArt())
      await view.rerender()

      check('the button, the rail and the model rows show the provider\u2019s logo, hidden from screen readers', () => {
        const mark = chip().querySelector('.cs-b-mp-mark')
        assert.equal(mark.dataset.brand, 'OpenAI')
        assert.equal(mark.getAttribute('aria-hidden'), 'true')
        assert.equal(mark.querySelector('img').getAttribute('alt'), '')
        assert.deepEqual(tiles().map(node => node.dataset.brand ?? node.textContent), ['OpenAI', 'Novita AI', 'StepFun', 'Cu'], 'no logo: letters, two when another provider starts the same')
        assert.equal(pop().querySelector('.cs-b-mp-row .cs-b-mp-glyph').dataset.brand, 'OpenAI')
        assert.equal(pop().querySelector('.cs-b-mp-prov[aria-label="ChatGPT or Codex Subscription"]').title, 'ChatGPT or Codex Subscription', 'the name stays on the tile')
      })
      check('an SVG logo is shown as the backend sent it', () => {
        assert.equal(tiles()[2].querySelector('img').getAttribute('src'), artUrl('providers/stepfun.svg'))
      })
      check('dark theme: the brand\u2019s version for dark backgrounds, and a plate under a mark that has none', () => {
        assert.equal(chip().querySelector('.cs-b-mp-mark img').getAttribute('src'), artUrl('providers/openai-dark.png'))
        assert.ok(tiles()[1].classList.contains('plate'), 'Novita has no version for dark backgrounds')
        assert.ok(!tiles()[2].classList.contains('plate'), 'StepFun\u2019s white disc shows on dark')
      })
      const darkLogo = chip().querySelector('.cs-b-mp-mark img').getAttribute('src')

      scenario.theme = 'light'
      await view.rerender()
      check('light theme: the light version, and no plate', () => {
        assert.equal(chip().querySelector('.cs-b-mp-mark img').getAttribute('src'), artUrl('providers/openai.png'))
        assert.notEqual(chip().querySelector('.cs-b-mp-mark img').getAttribute('src'), darkLogo)
        assert.ok(!tiles()[1].classList.contains('plate'))
        assert.ok(tiles()[2].classList.contains('plate'), 'StepFun\u2019s white disc gets a dark plate on light')
      })
    }
  }
])
