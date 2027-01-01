import assert from 'node:assert/strict'

import { frogPost, reportedRobinBuild, resumeConversation, robinBuildReport, toolCall } from '../../../frog-post-fixture.mjs'
import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-feedback',
    body: async ({ act, answered, buildScenario, check, dom, emit, mount, page, scenario, settle, typeInto }) => {
      const frog = frogPost({
        rom: { sha256: 'w1' }, web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' },
        card: { controls: { 'D-pad': 'Fly', A: 'Flap', Start: 'Pause' } }, session: { storedId: 'st-play' }
      })
      buildScenario({ selected: frog.id })
      scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
      scenario.games = answered({ games: [frog] })
      scenario.player = answered({
        url: 'http://127.0.0.1:4567/tok/fff666fff666/index.html',
        romSha256: 'w1', buildId: 'frog-build', title: 'Frog Post', skins: []
      })
      const report = {
        ...robinBuildReport(), tested: ['tail', '#tail'], untested: ['Sound', 'Landing', 'Takeoff'],
        checks: [{ id: 'tail', text: 'Tail moves', result: 'passed' }],
        questions: [
          { check: 'Sound', question: 'Can you hear the wings?', works: 'Clearly', issues: ['Too quiet', 'Silent'] },
          { check: 'tail', question: 'Tail movement feels right?', works: 'Works', issues: ['Too fast'] }
        ]
      }
      scenario.byMethod['session.resume'] = resumeConversation(() => [
        ...reportedRobinBuild('Try flying around.', { ...robinBuildReport(), untested: ['Old check'] }),
        { role: 'user', content: 'Test again', timestamp: 2013 },
        { role: 'assistant', content: '', timestamp: 2014, tool_calls: [toolCall('r2', 'chromatic_build_report', report)] },
        { role: 'tool', tool_call_id: 'r2', content: JSON.stringify({ ok: true, report }), timestamp: 2015 },
        { role: 'assistant', content: 'Updated checks.', timestamp: 2016 },
        { role: 'user', content: 'Check browser status', timestamp: 2020 },
        { role: 'assistant', content: '', timestamp: 2021, tool_calls: [toolCall('s', 'chromatic_web_preview', { action: 'status' })] },
        { role: 'tool', tool_call_id: 's', content: JSON.stringify({ ok: true }), timestamp: 2022 },
        { role: 'assistant', content: 'Ready.', timestamp: 2023 }
      ])
      const prompts = []
      scenario.byMethod['prompt.submit'] = args => { prompts.push(args); return { ok: true } }
      const capture = 'plugin.hermretro.capture_image'
      scenario.byMethod[capture] = () => ({ error: 'No space' })
      const view = await mount(page)
      await settle(100)
      const composer = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
      await typeInto(composer(), 'Keep this draft')
      await act(async () => { view.node.querySelector('.cs-b-pc-go').click() })
      await settle()
      const ip = () => view.node.querySelector('.cs-ip')
      const press = async label => {
        const button = [...ip().querySelectorAll('button')].find(node => (node.getAttribute('aria-label') ?? node.textContent.trim()) === label)
        assert.ok(button && !button.disabled, 'missing or disabled: ' + label)
        await act(async () => { button.click() })
        await settle()
      }
      let frame = ip().querySelector('iframe').contentWindow
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
      const commands = []
      frame.postMessage = cmd => {
        commands.push(cmd.type)
        if (cmd.type === 'snap') post({ cs: 'snap', id: cmd.id, url: 'data:image/png;base64,AAAA' })
      }
      await act(async () => { post({ cs: 'state' }) })
      await act(async () => { post({ cs: 'keys', keys: ['Z'] }) })
      check('game actions sit beside the physical keys and active keys light up', () => {
        assert.match(ip().querySelector('.cs-pc').textContent, /Fly.*FlapZPauseEnterAll keys/)
        assert.equal(ip().querySelector('kbd.held')?.textContent, 'Z')
      })
      assert.ok(ip().querySelector('.cs-pt-panel'), 'the first question opens by default')
      await press('All keys')
      assert.match(ip().querySelector('.cs-pc').textContent, /FlyD-pad.*FlapA buttonZB buttonXPauseStartEnter/)
      await press('Game controls')
      const resize = async width => {
        dom.window.innerWidth = width
        await act(async () => { dom.window.dispatchEvent(new dom.window.Event('resize')) })
      }
      dom.window.innerHeight = 830
      await resize(880)
      await act(async () => { post({ cs: 'state', controls: { start: [' '] } }) })
      await act(async () => { post({ cs: 'keys', keys: ['Space'] }) })
      check('game controls sit under the game with questions beside it', () => {
        const rows = [...ip().querySelectorAll('.cs-ip-game > .cs-pc .cs-pc-row')]
        assert.deepEqual(rows.map(row => row.querySelector('.cs-pc-name').textContent), ['Fly', 'Flap', 'Pause'])
        assert.equal(rows[2].textContent, 'PauseSpace')
        assert.equal(ip().querySelector('kbd.held')?.textContent, 'Space')
        assert.ok(ip().querySelector('.cs-ip-game + .cs-ip-feedback .cs-pt-panel'))
        assert.equal(ip().querySelector('.cs-ip-fit').style.width, '480px')
      })
      await press('Free play')
      assert.ok(!ip().querySelector('.cs-pt-panel'))
      await press('Play Test')
      assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Can you hear the wings?')
      await resize(480)
      check('narrow Playtest wraps both panels below the same live frame', () => {
        assert.match(ip().querySelector('.narrow .cs-pc').textContent, /Fly.*FlapZPauseSpace/)
        assert.ok(ip().querySelector('iframe').contentWindow === frame)
        assert.equal(ip().querySelector('.cs-ip-fit').style.width, '320px')
      })
      await press('Skip')
      await press('Skip')
      await press('Skip')
      await press('Skip')
      assert.ok(!ip().querySelector('.cs-pt-panel'))
      await press('Play Test')
      assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Can you hear the wings?')
      await press('Too quiet')
      assert.ok(!ip().querySelector('textarea'))
      await press('Add note')
      await typeInto(ip().querySelector('textarea'), 'On landing')
      await press('Silent')
      assert.equal(ip().querySelector('textarea').value, 'On landing')
      await press('Too quiet')
      await press('Pinpoint')
      await press('Place pin')
      await press('Use frame')
      await press('Next')
      await press('Works')
      await press('Next')
      await press('Other')
      await press('Attach frame')
      await typeInto(ip().querySelector('textarea'), 'A neutral observation')
      await press('Next')
      check('a later status read keeps the build questions, including an explicit question on a pass', () => {
        assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Tail movement feels right?')
        assert.equal(ip().querySelector('.cs-pt-progress').textContent, '4 / 4')
      })
      await press('Works')
      await press('Review (4)')
      check('pinning holds and releases the same frame and leaves chat alone', () => {
        assert.ok(commands.includes('hold') && commands.includes('release'))
        assert.ok(ip().querySelector('iframe').contentWindow === frame)
        assert.ok(ip().querySelector('.cs-pt-thumb .cs-pt-pin'))
        assert.equal(scenario.storage.playtest, undefined)
        assert.equal(prompts.length, 0)
      })
      await press('Edit Can you hear the wings?')
      await typeInto(ip().querySelector('textarea'), 'After landing')
      await press('Review')
      await press('Remove Landing')
      await press('Back to free play')
      await press('More')
      await press('Report issue')
      await typeInto(ip().querySelector('textarea'), 'The bird is stuck')
      await press('Remove frame')
      await press('Review')
      await press('Edit Report issue')
      await typeInto(ip().querySelector('textarea'), 'Discard this edit')
      await press('Cancel')
      assert.match(ip().querySelector('.cs-pt-list').textContent, /The bird is stuck/)
      await press('Send feedback')
      check('an unsaved frame keeps the answers for another try', () => {
        assert.equal(ip().querySelectorAll('.cs-pt-answer').length, 4)
        assert.equal(scenario.storage.playtest, undefined)
        assert.equal(prompts.length, 0)
      })
      let uploads = 0
      scenario.byMethod[capture] = () => {
        uploads++
        return { path: '/captures/wings.png' }
      }
      await press('Send feedback')
      check('one accepted submission carries the edited replies, screenshot and exact pin', () => {
        assert.equal(prompts.length, 1)
        assert.equal(uploads, 1)
        assert.match(prompts[0].text, /^Frame for items 1, 2: \/captures\/wings.png\n/)
        assert.equal(prompts[0].text.split('/captures/wings.png').length, 2)
        assert.match(prompts[0].text, /Tail movement feels right\? \[tail\]/)
        assert.doesNotMatch(prompts[0].text, /base64/)
        assert.equal(prompts[0].session_id, 'rt-of-st-play')
        assert.match(prompts[0].text, /\/captures\/wings.png.*Frog Post.*Build #1.*1\. Can you hear the wings\?.*x=80, y=72.*Too quiet · After landing.*2\. Takeoff.*A neutral observation.*3\. Tail.*Works.*4\. Report issue.*The bird is stuck/s)
        assert.doesNotMatch(prompts[0].text, /Landing|Discard this edit/)
        assert.deepEqual(Object.values(scenario.storage.playtest)[0][0].answers, { ticks: { '#tail': true }, reported: { sound: 'Sound' }, notes: { takeoff: true } })
        assert.equal(composer().value, 'Keep this draft')
      })
      const finish = async () => {
        await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-play', payload: { text: 'Thanks.' } }) })
        await settle()
      }
      const launch = () => view.node.querySelector('.cs-b-pc-go')
      const open = async () => {
        await act(async () => { launch().click() })
        await settle()
        frame = ip().querySelector('iframe').contentWindow
        await act(async () => { post({ cs: 'state' }) })
      }
      await finish()
      assert.equal(launch().textContent, 'Play Test')
      await open()
      assert.equal(ip().querySelector('.cs-pt-progress').textContent, '1 / 1')
      await press('Works')
      await act(async () => { ip().querySelector('.cs-pt-options button').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })) })
      await settle()
      assert.ok(!ip())
      const session_id = 'rt-of-st-play'
      const revised = { ...report, questions: [...report.questions,
        { check: 'Landing', question: 'Is landing smooth?', works: 'Smooth', issues: ['Jerky'] }
      ] }
      await act(async () => {
        emit({ type: 'message.start', session_id })
        emit({ type: 'tool.complete', session_id, payload: {
          tool_id: 'new-report', name: 'chromatic_build_report', result: { ok: true, report: revised }
        } })
        emit({ type: 'message.complete', session_id, payload: { text: 'New question.' } })
      })
      await settle()
      await open()
      check('a report alone updates the prompt without reusing an older answer', () => {
        assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Is landing smooth?')
        assert.ok(!ip().querySelector('.cs-pt-options [aria-pressed=true]'))
      })
      await press('Smooth')
      await press('Review (2)')
      await press('Edit Landing')
      assert.equal(ip().querySelector('.cs-pt-question').textContent, 'Landing')
      await press('Review')
      await press('Send feedback')
      await finish()
      assert.match(prompts[1].text, /1\. Landing\nWorks.*2\. Is landing smooth\?\nSmooth/s)
      check('finishing the remaining question switches the single launcher to Play', () => {
        assert.equal(view.node.querySelectorAll('.cs-b-pc-go').length, 1)
        assert.equal(launch().textContent, 'Play')
      })
      await open()
      assert.ok(ip().querySelector('iframe'))
      assert.ok(!ip().querySelector('.cs-pt-panel, .cs-ip-modes'))
      delete globalThis.getComputedStyle
      await view.close()
    }
  },
  {
    name: 'page-build-first-feedback',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
      const game = frogPost({
        rom: { sha256: 'w1' }, web: { sha256: 'w1', builtAt: 2100, buildId: 'frog-build' },
        card: { controls: { Left: 'Steer', Right: 'Steer', A: 'Accelerate' } }
      })
      buildScenario({ selected: game.id })
      scenario.games = answered({ games: [game] })
      scenario.player = { isPending: true, isFetching: true }
      const stored = 'st-fresh-feedback'
      scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
      scenario.byMethod['session.create'] = info => ({ info, session_id: 'rt-of-' + stored, stored_session_id: stored, messages: [] })
      scenario.byMethod['session.resume'] = resumeConversation()
      scenario.byMethod['plugin.hermretro.presentations'] = { ok: true, now: 98, presentations: [] }
      scenario.byMethod['plugin.hermretro.build'] = () => {
        scenario.games = answered({ games: [{ ...game, session: { storedId: stored } }] })
        return { ok: true }
      }
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [{ name: 'Frog sprite', path: '/project/frog.png', kind: 'sprite' }] })
      const attempts = []
      let captures = 0
      let snapshot = ''
      scenario.byMethod['plugin.hermretro.capture_image'] = () => ({ path: `/captures/engine-${++captures}.png` })
      scenario.byMethod['prompt.submit'] = params => {
        attempts.push(params)
        if (attempts.length === 1) throw new Error('Lost acknowledgement')
        return { ok: true }
      }
      let view = await mount(page)
      await settle(100)
      const composer = () => view.node.querySelector('textarea[aria-label="Message Hermes"]')
      const press = selector => act(async () => { view.node.querySelector(selector).click() })
      await press('[aria-label="Mention an asset"]')
      await settle()
      await press('.cs-b-mention-row')
      await typeInto(composer(), 'Keep this for later')
      await press('.cs-b-pc-go')
      await settle()
      check('a pending player accepts no transient drafts', () => {
        assert.ok(view.node.querySelector('.cs-ip'))
        assert.ok(!view.node.querySelector('.cs-pt-footer'))
      })
      scenario.player = answered({
        url: 'http://127.0.0.1:4567/tok/fff666fff666/index.html', romSha256: 'w1', buildId: 'frog-build', skins: []
      })
      await view.rerender()
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      const ready = async () => {
        const frame = view.node.querySelector('.cs-ip iframe').contentWindow
        const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
        frame.postMessage = cmd => {
          if (cmd.type === 'snap') post({ cs: 'snap', id: cmd.id, url: snapshot })
        }
        await act(async () => { post({ cs: 'state', controls: { a: ['u'] } }) })
      }
      await ready()
      const ip = () => view.node.querySelector('.cs-ip')
      await press('.cs-ip [aria-label="More"]')
      await click('Ask HermRetro', ip())
      await settle()
      check('Ask returns to the unsent draft before the first conversation', () => {
        assert.ok(!ip())
        assert.ok(dom.window.document.activeElement === composer())
        assert.match(composer().value, /Keep this for later\nAbout what Frog Post shows here/)
      })
      await typeInto(composer(), 'Keep this for later')
      await press('.cs-b-pc-go')
      await settle()
      await ready()
      await click('All keys', ip())
      check('custom A and partial directions use the loaded bindings and only the supplied actions', () => {
        const controls = ip().querySelector('.cs-pc').textContent
        assert.match(controls, /SteerLeft \/ Right.*Up \/ Down.*AccelerateA buttonU/)
        assert.doesNotMatch(controls, /Move|buttonZ/)
      })
      await press('.cs-ip [aria-label="More"]')
      await click('Report issue', ip())
      await typeInto(ip().querySelector('textarea'), 'First draft')
      await press('[aria-label="Back to free play"]')
      await press('.cs-ip [aria-label="More"]')
      await click('Report issue', ip())
      await typeInto(ip().querySelector('textarea'), 'Discard me')
      await click('Cancel', ip())
      await click('Review (1)', ip())
      check('Cancel on a game without checks restores its previous issue', () => {
        assert.match(ip().textContent, /First draft/)
        assert.doesNotMatch(ip().textContent, /Discard me/)
      })
      await press('[aria-label="Remove Report issue"]')
      await click('Cancel', ip())
      check('Cancel after removing the last issue leaves it removed', () => {
        assert.doesNotMatch(ip().textContent, /Review/)
      })
      snapshot = 'data:image/png;base64,AAAA'
      await press('.cs-ip [aria-label="More"]')
      await click('Report issue', ip())
      await settle()
      assert.ok(ip().querySelector('.cs-pt-thumb'))
      assert.equal(ip().querySelector('textarea').value, '')
      await typeInto(ip().querySelector('textarea'), 'Engine cuts out')
      await press('.cs-pt-panel .go')
      await press('.cs-pt-panel .go')
      await settle(100)
      if (!ip()) await press('.cs-b-pc-go')
      await settle()
      check('a failed first submission has one retry owner', () => {
        assert.equal(attempts.length, 1)
        assert.match(view.node.textContent, /Delivery unconfirmed/)
        assert.doesNotMatch(view.node.textContent, /Try again/)
        assert.match(ip().textContent, /Review \(1\)/)
      })
      await view.close()
      view = await mount(page)
      await settle(100)
      check('the newly bound conversation owns the existing text and attachment after reopening', () => {
        assert.equal(composer().value, 'Keep this for later')
        assert.ok(view.node.querySelector('[aria-label="Remove Frog sprite"]'))
      })
      if (!ip()) await press('.cs-b-pc-go')
      await settle()
      await ready()
      await click('Review (1)', ip())
      assert.match(ip().textContent, /Engine cuts out/)
      await press('.cs-pt-panel .go')
      await settle()
      check('retry after a lost receipt reuses the saved screenshot and the original submission', () => {
        assert.equal(captures, 1)
        assert.equal(attempts.length, 2)
        assert.ok(attempts[0].submission_id)
        assert.deepEqual(attempts[1], attempts[0])
        assert.equal(attempts[1].session_id, 'rt-of-' + stored)
        assert.match(attempts[1].text, /Frame for item 1: \/captures\/engine-1\.png.*Engine cuts out/s)
      })
      delete globalThis.getComputedStyle
      await view.close()
    }
  }
])
