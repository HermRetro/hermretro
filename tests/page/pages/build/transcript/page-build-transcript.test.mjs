import assert from 'node:assert/strict'

import { frogJumpMessages, frogPost, frogSprite, lamplight, reportedRobinBuild, resumeConversation, robinBuildReport, toolCall } from '../../../frog-post-fixture.mjs'
import { localStudioRoute } from '../../../update-route-fixture.mjs'
import { runScenarios } from '../../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-transcript-palette-batch',
    body: async ({ answered, buildScenario, check, click, mount, page, scenario, settle }) => {
      const frog = frogPost()
      buildScenario({ selected: frog.id })
      scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-palette' } }] })
      const calls = Array.from({ length: 16 }, (_, i) => ({
        name: 'chromatic_palette_assign', arguments: { sceneId: `scene-${Math.floor(i / 4)}`, target: 'sprite', slot: i % 4 + 1 }
      }))
      const error = 'tool_call takes exactly one entry for local tools; you sent 16.'
      scenario.byMethod['session.resume'] = resumeConversation(() => [
        { role: 'user', content: 'Set the colours', timestamp: 1 },
        { role: 'assistant', tool_calls: [toolCall('batch', 'tool_call', { calls })], timestamp: 2 },
        { role: 'tool', tool_name: 'tool_call', tool_call_id: 'batch', content: JSON.stringify({ error }), timestamp: 3 },
        { role: 'assistant', tool_calls: calls.map((call, i) => toolCall(`retry-${i}`, 'tool_call', { calls: [call] })), timestamp: 4 },
        ...calls.map((call, i) => ({ role: 'tool', tool_name: call.name, tool_call_id: `retry-${i}`, content: '{"result":"Completed."}', timestamp: 5 })),
        { role: 'assistant', content: 'Done.', timestamp: 6 }
      ])
      const transcript = await mount(page)
      await settle(100)
      await click('17 steps', transcript.node)
      check('the rejected batch has one error row and each successful retry has its own row', () => {
        const failed = transcript.node.querySelectorAll('.cs-b-tool[data-state="failed"]')
        assert.equal(failed.length, 1)
        assert.equal(failed[0].querySelector('.cs-b-tool-detail').textContent, error)
        assert.equal(transcript.node.querySelectorAll('.cs-b-tool[data-state="done"]').length, 16)
      })
      await transcript.close()
    }
  },
  {
    name: 'page-build-transcript-media',
    body: async ({ answered, buildScenario, button, check, click, key, mount, page, scenario, settle, typeInto }) => {
      const frog = frogPost()
      const otherGame = lamplight()
      buildScenario({ selected: frog.id })
      const showConversation = storedId => {
        scenario.games = answered({ games: [{ ...frog, session: { storedId } }, otherGame], device: { hardwareEnabled: false, skipped: true } })
      }
      showConversation('st-long')
      const submits = []
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
      let flagReads = 0
      scenario.byMethod['config.get'] = () => {
        if (!flagReads++) throw new Error('the gateway is away')
        return { key: 'show_reasoning', value: '1', scope: 'session' }
      }

      const assetRoots = new Set()
      const coverAsked = new Set()
      scenario.byMethod['plugin.hermretro.asset'] = params => {
        assetRoots.add(params.root)
        if (params.path === '/home/u/games/FrogPost/cover.png') coverAsked.add(params.at)
        if (params.path.startsWith(otherGame.projectRoot + '/')) {
          return { ok: false, code: 'OTHER_GAME', error: 'That image belongs to another game.' }
        }
        return frogSprite(params.path)
      }
      // A long turn: its trace lists every step and thought in order, and reply pictures are small cards.
      const report = robinBuildReport()
      scenario.byMethod['session.resume'] = resumeConversation(() => [
        { role: 'user', content: 'make a bird game', timestamp: 2000 },
        { role: 'assistant', content: 'Planning.', timestamp: 2001, tool_calls: [
          toolCall('p1', 'skill_view', { name: 'hermretro:game-development' }), toolCall('p2', 'skill_view', { name: 'hermretro:pixel-art' }), toolCall('p3', 'chromatic_project_inspect'), toolCall('p4', 'chromatic_project_inventory'),
          toolCall('a1', 'chromatic_asset_import', { assetPath: 'assets/sprites/bird.png' }), toolCall('a2', 'chromatic_sprite_edit'), toolCall('a3', 'terminal', { command: 'python draw.py' }),
          toolCall('w1', 'chromatic_scene_update'), toolCall('w2', 'chromatic_actor_update'),
          toolCall('b1', 'chromatic_rom_build'), toolCall('b2', 'chromatic_emulator_step'), toolCall('r1', 'chromatic_build_report', report)] },
        ...['p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3', 'w1', 'w2', 'b1', 'b2', 'r1'].map((id, index) => ({
          role: 'tool', tool_call_id: id, timestamp: 2002 + index,
          ...(id === 'b1' ? { content: JSON.stringify({ structuredContent: { success: true } }) } : {})
        })),
        { role: 'assistant', reasoning: 'The robin flies. Show the sprite and the cover.', content: 'Here they are:\n\nMEDIA:/home/u/games/FrogPost/assets/sprites/bird.png\nMEDIA:/home/u/games/FrogPost/cover.png\nMEDIA:/home/u/games/Lamplight/cover.png\n\nWant it to flap all the time?', timestamp: 2100 },
        { role: 'user', content: 'add music', timestamp: 3000 },
        // As the gateway resumes it: the build went through Hermes's tool_call door, and its result row has no name.
        { role: 'assistant', content: '', timestamp: 3001, tool_calls: [toolCall('m1', 'tool_call', { calls: [{ name: 'chromatic_rom_build', arguments: {} }] })] },
        // The engine's own shape for a build that ran and stopped: success false, the reason in a diagnostic.
        { role: 'tool', tool_call_id: 'm1', content: JSON.stringify({ result: 'Operation failed (diagnostics: 1).', structuredContent: { success: false, diagnostics: [{ severity: 'error', code: 'BANK_FULL', message: 'The song is 2.4 KB too big for the cartridge.' }] } }), timestamp: 3050 },
        { role: 'assistant', content: 'The music did not fit.', timestamp: 3060 }])
      // The session's reasoning flag cannot be read at first: its stored thought stays held, and is asked for again when
      // the conversation is back on screen.
      const early = await mount(page)
      await settle(100)
      await click('Activity', early.node.querySelector('.cs-b-turn'))
      check('a stored thought is not drawn until Hermes says this session shows its reasoning', () => {
        assert.equal(early.node.querySelectorAll('.cs-b-turn .cs-b-wk-body .cs-b-tr').length, 11); assert.equal(flagReads, 1)
      })
      await early.close()
      const transcript = await mount(page)
      await settle(100)
      check('the trace the reader opened is still open when the conversation comes back', () => {
        assert.equal(transcript.node.querySelector('.cs-b-turn .cs-b-wk-head').getAttribute('aria-expanded'), 'true')
      })
      await click('11 steps', transcript.node.querySelector('.cs-b-turn'))
      check('every turn stays in the conversation, with its reply', () => {
        assert.equal(transcript.node.querySelectorAll('.cs-b-turn').length, 2)
        assert.equal(transcript.node.querySelectorAll('.cs-b-turn .cs-b-her').length, 2)
      })
      await click('Builds', transcript.node.querySelector('.cs-b-head'))
      await settle()
      await click('Show', transcript.node.querySelectorAll('.cs-b-brow')[1])
      await settle()
      check('the folded result leaves the title, build number and test counts in Details', () => {
        const card = transcript.node.querySelector('.cs-b-bc[data-build="1"]')
        assert.equal(card.querySelector('.cs-b-bc-info').textContent, 'Details')
        assert.ok(!/chromatic_build_report|Using build report/.test(transcript.node.textContent), 'the report is not a step')
      })
      check('the reply leads its build result, and its pictures are small cards in one row', () => {
        const turn = transcript.node.querySelectorAll('.cs-b-turn')[0]
        const order = [...turn.querySelector('.cs-b-her').children].map(node => node.className.split(' ')[0])
        assert.ok(order.lastIndexOf('cs-b-agent') < order.indexOf('cs-b-bc'), 'reply before the result')
        const cards = turn.querySelectorAll('.cs-b-rimgs .cs-b-rchip')
        assert.equal(cards.length, 2, 'a build’s new pictures stay in the reply')
        assert.ok(!turn.querySelector('.cs-b-ba'), 'the result shows a picture only beside the one it replaced')
      })
      check('every picture is asked for as Frog Post\u2019s, so the backend can refuse another game\u2019s', () => {
        assert.deepEqual([...assetRoots], [frog.projectRoot])
      })
      check('another game\u2019s picture in the reply stays an inert line the app does not open', () => {
        const turn = transcript.node.querySelectorAll('.cs-b-turn')[0]
        const inert = [...turn.querySelectorAll('[data-markdown][data-inert]')].map(node => node.textContent)
        assert.deepEqual(inert, ['MEDIA:/home/u/games/Lamplight/cover.png'])
      })
      await click('Details', transcript.node.querySelector('.cs-b-bc[data-build="1"]'))
      check('Details gives the summary, what changed, what was play-tested and not, the notes and the difficulty', () => {
        assert.deepEqual([...transcript.node.querySelectorAll('.cs-b-bc-details .cs-b-bc-changes li')].map(node => node.textContent), ['+Robin sprite, 3 views', '~Camera follows the player', '~cover.png'], 'Frog Post’s cover, which the report leaves out, is listed by name; Lamplight’s is not')
        assert.deepEqual([...coverAsked].sort(), [2_000_000, 2_100_000], 'the cover is asked for as the turn began and left it, never at the report’s time')
        const card = transcript.node.querySelector('.cs-b-bc-details')
        assert.match(card.querySelector('.cs-b-bc-title').textContent, /Robin in the sky/)
        assert.match(card.querySelector('.cs-b-bc-meta').textContent, /^Build #1 · /)
        assert.deepEqual([...card.querySelectorAll('.cs-b-bc-counts li')].map(node => node.textContent), ['2play-tested', '1not tested', '1note'])
        const details = card.textContent
        assert.match(details, /A little red robin.*Changed.*Play-tested.*Robin faces where it flies.*Not tested.*Sound.*You might notice.*only flaps while moving.*Difficulty.*nothing can hurt the robin/)
      })
      check('a failed compile is build #2 that didn\u2019t finish, with what went wrong, and the pill says so', () => {
        const card = transcript.node.querySelector('.cs-b-bc[data-build="2"]')
        assert.ok(card); assert.ok(card.classList.contains('bad'))
        assert.match(card.textContent, /^Build #2 didn’t finish.*2\.4 KB too big/)
        assert.ok(button('Ask HermRetro to fix it'))
        assert.match(transcript.node.querySelector('.cs-b-pill').textContent, /Build #2 didn’t finish/)
        assert.match(transcript.node.querySelectorAll('.cs-b-turn')[1].textContent, /1 step(?!s)/, 'the result row is the build step, not another one')
        assert.ok(transcript.node.querySelectorAll('.cs-b-turn')[1].querySelector('.cs-b-wk-head .cs-b-ico.error'), 'its steps line is marked failed')
      })
      check('next-step chips show only under the newest reply', () => {
        assert.equal(transcript.node.querySelectorAll('.cs-b-next-steps').length, 0, 'the last turn reported nothing to suggest')
      })
      check('a finished turn\u2019s trace is folded into its steps line, above the words that close the reply', () => {
        const turn = transcript.node.querySelector('.cs-b-turn')
        assert.equal(turn.querySelector('.cs-b-wk-head').getAttribute('aria-expanded'), 'false')
        assert.equal(turn.querySelectorAll('.cs-b-tr').length, 0)
        const order = [...turn.querySelector('.cs-b-her').children].map(node => node.className.split(' ')[0])
        assert.deepEqual(order.slice(0, 3), ['cs-b-agent', 'cs-b-wk', 'cs-b-agent'], 'the words before the first step, the trace, the closing words')
      })
      await click('Activity', transcript.node.querySelector('.cs-b-turn'))
      check('opened, it lists every step in the order it ran with its tool and command, then the stored thought', () => {
        const rows = [...transcript.node.querySelectorAll('.cs-b-turn .cs-b-wk-body .cs-b-tr')]
        assert.deepEqual(rows.slice(0, 11).map(row => row.querySelector('.cs-b-tool-id').textContent), ['skill_view', 'skill_view', 'project_inspect', 'project_inventory', 'asset_import', 'sprite_edit', 'terminal', 'scene_update', 'actor_update', 'rom_build', 'emulator_step'])
        assert.match(rows[6].textContent, /^0:01Ran a commandterminalpython draw\.py/)
        assert.equal(rows.length, 12)
        assert.ok(rows[11].querySelector('.cs-b-thought')); assert.match(rows[11].textContent, /^1:40The robin flies\. Show the sprite and the cover\.$/)
        assert.equal(scenario.paramsByMethod['session.resume'].display_projection, true, 'the stored rows as Hermes shows them')
        assert.equal(scenario.paramsByMethod['config.get'].key, 'show_reasoning'); assert.ok(scenario.paramsByMethod['config.get'].session_id, 'this session’s own flag')
        assert.equal(flagReads, 2); assert.equal(scenario.calls.filter(([, method]) => method === 'session.resume').length, 1, 'asked again on the same attachment')
      })
      await click('11 steps', transcript.node.querySelector('.cs-b-turn'))
      await click('Builds', transcript.node.querySelector('.cs-b-head'))
      await settle(30)
      await key('keydown', 'Escape')
      await transcript.close()
      // On a conversation whose newest turn reported suggestions, try those chips and the @ picker.
      showConversation('st-long2')
      scenario.byMethod['session.resume'] = resumeConversation(() => reportedRobinBuild('Want it to flap all the time?', report))
      const gamePictures = []
      scenario.byMethod['plugin.hermretro.assets'] = params => {
        gamePictures.push(params.game)
        return { ok: true, assets: [
          { path: '/home/u/games/FrogPost/cover.png', name: 'Cover', file: 'cover.png', kind: 'cover', modifiedAt: 5 },
          { path: '/home/u/games/FrogPost/assets/sprites/bird.png', name: 'Robin', file: 'bird.png', kind: 'sprite', modifiedAt: 5 },
          { path: '/home/u/games/FrogPost/assets/backgrounds/sky.png', name: 'Open Sky', file: 'sky.png', kind: 'background', modifiedAt: 5 }] }
      }
      const composer = await mount(page)
      await settle(100)
      check('the newest reply ends with its suggestions as chips', () => {
        assert.deepEqual([...composer.node.querySelectorAll('.cs-b-next-steps button')].map(node => node.textContent), ['Flap while idle', 'Fly faster'])
      })
      await click('Fly faster', composer.node.querySelector('.cs-b-next-steps'))
      await settle()
      check('a suggestion fills the message box and is not sent', () => {
        assert.equal(composer.node.querySelector('textarea[aria-label="Message Hermes"]').value, 'Fly faster')
      })
      const messageBox = composer.node.querySelector('textarea[aria-label="Message Hermes"]')
      await typeInto(messageBox, 'make @')
      await settle(50)
      check('typing @ lists the game\u2019s pictures', () => {
        assert.deepEqual(gamePictures.slice(-1), ['fff666fff666'])
        assert.deepEqual([...composer.node.querySelectorAll('.cs-b-mention-row b')].map(node => node.textContent), ['Cover', 'Robin', 'Open Sky'])
      })
      await typeInto(messageBox, 'make @rob')
      await settle(20)
      check('what follows @ filters the list', () => {
        assert.deepEqual([...composer.node.querySelectorAll('.cs-b-mention-row b')].map(node => node.textContent), ['Robin'])
      })
      await key('keydown', 'Enter', messageBox)
      await settle()
      check('Enter picks it: the @word leaves the text and the picture is attached as a mention', () => {
        assert.ok(!composer.node.querySelector('.cs-b-mention'))
        assert.equal(messageBox.value, 'make ')
        assert.match(composer.node.querySelector('.cs-b-comp .cs-b-chip.mention').textContent, /@Robin/)
      })
      await typeInto(messageBox, 'make it chubbier')
      await click('Send', composer.node.querySelector('.cs-b-comp'))
      await settle()
      check('the message names the file for the agent and shows the mention in the bubble', () => {
        assert.match(submits.at(-1).text, /^About \/home\/u\/games\/FrogPost\/assets\/sprites\/bird\.png:\nmake it chubbier$/)
        assert.match([...composer.node.querySelectorAll('.cs-b-user')].at(-1).textContent, /@Robin/)
      })
      await composer.close()
    }
  },
  {
    name: 'page-build-asset-search',
    body: async ({ act, answered, buildScenario, check, dom, key, mount, page, scenario, settle, typeInto }) => {
      const frog = frogPost()
      buildScenario({ selected: frog.id })
      scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-picker' } }] })
      scenario.byMethod['session.resume'] = resumeConversation(() => [{ role: 'user', content: 'Draw', timestamp: 1 }])
      const first = Promise.withResolvers()
      const reads = [], messages = []
      const rows = Array.from({ length: 10 }, (_, i) => ({ path: '/art/' + i, name: 'Sprite ' + i, kind: 'sprite', file: 'frog' + i + '.png' }))
      scenario.byMethod['plugin.hermretro.assets'] = params => {
        reads.push(params.after)
        if (reads.length === 1) return first.promise
        if (reads.length === 2) return { ok: false }
        return { ok: true, assets: rows.slice(7) }
      }
      scenario.byMethod['prompt.submit'] = request => messages.push(request)
      // Modern browsers can return a promise from scrollIntoView. React must never call it as cleanup.
      dom.window.HTMLElement.prototype.scrollIntoView = () => Promise.resolve()
      const view = await mount(page)
      await settle()
      const box = view.node.querySelector('textarea[aria-label="Message Hermes"]')
      const picker = () => view.node.querySelector('.cs-b-mention')
      const active = () => picker().querySelector('[aria-selected="true"]')
      await typeInto(box, 'Fix @')
      await key('keydown', 'Enter', box)
      check('Enter while assets load leaves the message in the box', () => {
        assert.match(picker().textContent, /Loading/)
        assert.equal(box.value, 'Fix @')
        assert.equal(messages.length, 0)
      })
      await act(async () => first.resolve({ ok: true, assets: rows.slice(0, 8), truncated: true, next: 'page-two' }))
      await settle()
      check('the failed second page retains earlier matches and shows a retry', () => {
        assert.match(picker().textContent, /8\+ in this game/)
        assert.match(picker().textContent, /Retry/)
        assert.equal(picker().querySelectorAll('[role=option]').length, 8)
      })
      await typeInto(box, 'Fix @frog9')
      await key('keydown', 'Enter', box)
      await settle()
      check('retry resumes and searches beyond the first page without sending', () => {
        assert.deepEqual(reads, [undefined, 'page-two', 'page-two'])
        assert.equal(messages.length, 0)
        assert.equal(active().querySelector('b').textContent, 'Sprite 9')
      })
      await typeInto(box, 'Fix @absent')
      await key('keydown', 'Enter', box)
      check('no matches is distinct from a failed search and Enter stays in the picker', () => {
        assert.match(picker().textContent, /No asset matches/)
        assert.equal(messages.length, 0)
      })
      await typeInto(box, 'Fix @')
      await key('keydown', 'ArrowUp', box)
      await act(async () => box.dispatchEvent(new dom.window.KeyboardEvent('keydown', { bubbles: true, key: 'Enter', isComposing: true })))
      check('up wraps through all distinct matches and IME confirmation does not attach', () => {
        assert.match(picker().textContent, /9–10 of 10/)
        assert.equal(active().id, box.getAttribute('aria-activedescendant'))
        assert.equal(active().querySelector('b').textContent, 'Sprite 9')
        assert.equal(reads.length, 3)
      })
      await key('keydown', 'ArrowDown', box)
      await key('keydown', 'PageDown', box)
      await key('keydown', 'Tab', box)
      check('Tab attaches the selected item on the next page exactly once', () => {
        assert.ok(!picker())
        assert.equal(view.node.querySelector('.cs-b-comp .cs-b-chip').textContent, '@Sprite 8')
        assert.equal(box.value, 'Fix ')
        assert.equal(messages.length, 0)
      })
      await view.close()
    }
  },
  {
    name: 'page-build-far-turns',
    body: async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
      // Every turn stays in the conversation: one far from the view waits for its pictures, and a picture that loads
      // above the turn being read does not move it.
      const frog = frogPost()
      buildScenario({ selected: frog.id })
      scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-far' } }], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = resumeConversation(() => [
        ...frogJumpMessages(),
        { role: 'user', content: 'thanks', timestamp: 5000 },
        { role: 'assistant', content: 'Any time.', timestamp: 5010 }
      ])
      let asked = 0
      scenario.byMethod['plugin.hermretro.asset'] = params => { asked += 1; return frogSprite(params.path) }

      // The page's observers, held here: which turns are near the view, and when the conversation grows.
      const watched = new Map()
      let grown
      globalThis.IntersectionObserver = class {
        constructor(callback) { this.callback = callback }
        observe(node) { watched.set(node, isIntersecting => this.callback([{ target: node, isIntersecting }])) }
        unobserve(node) { watched.delete(node) }
        disconnect() {}
      }
      globalThis.ResizeObserver = class {
        constructor(callback) { grown = callback }
        observe() {}
        disconnect() {}
      }

      const view = await mount(page)
      await settle(100)
      const turns = [...view.node.querySelectorAll('.cs-b-turn')]
      const seen = (node, near) => act(async () => watched.get(node)?.(near))
      assert.equal(turns.length, 2)
      // As a browser does, the observer first says where each turn it was given is: both far from the view.
      await seen(turns[0], false)
      await seen(turns[1], false)
      await settle()
      check('a turn that has not come near the view asks for none of its pictures', () => {
        assert.ok(watched.has(turns[0]) && watched.has(turns[1]))
        assert.equal(asked, 0)
      })
      await seen(turns[1], true)
      await settle()
      check('the turn in view does not load the pictures of the one above it', () => assert.equal(asked, 0))
      await seen(turns[0], true)
      await settle()
      check('its pictures load once it comes near', () => {
        assert.ok(asked > 0)
        assert.ok(!watched.has(turns[0]), 'and it is watched no longer')
      })

      // The user reads the second turn, 40 px under the top of the view; then the first turn grows by 60 px.
      const scroller = view.node.querySelector('.cs-b-tx')
      let scrollTop = 300
      Object.defineProperty(scroller, 'scrollTop', { configurable: true, get: () => scrollTop, set: value => { scrollTop = value } })
      let height = 2000
      Object.defineProperty(scroller, 'scrollHeight', { configurable: true, get: () => height })
      Object.defineProperty(scroller, 'clientHeight', { configurable: true, get: () => 500 })
      const box = (top, bottom) => () => ({ top, bottom })
      scroller.getBoundingClientRect = box(100, 600)
      turns[0].getBoundingClientRect = box(-200, 90)
      turns[1].getBoundingClientRect = box(140, 900)
      await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
      turns[1].getBoundingClientRect = box(200, 960)
      await act(async () => grown())
      check('a picture that loads above the turn being read leaves that turn where it was', () => assert.equal(scrollTop, 360))
      turns[1].getBoundingClientRect = box(140, 1100)
      scrollTop = 300
      await act(async () => grown())
      check('what grows under it moves nothing', () => assert.equal(scrollTop, 300))

      // The user reads the end of the second turn, whose top is above the view; a picture loads above the last part.
      const part = turns[1].querySelector('.cs-b-her').lastElementChild
      turns[1].getBoundingClientRect = box(-400, 900)
      part.getBoundingClientRect = box(250, 300)
      await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
      part.getBoundingClientRect = box(312, 362)
      await act(async () => grown())
      check('a picture that loads above the part being read, in its own turn, leaves that part where it was', () => assert.equal(scrollTop, 362))

      // A long message fills the view from above its top, and the next part starts under the view: pictures that
      // settle down there move that part, not what the user reads.
      const long = turns[1].querySelector('.cs-b-user')
      long.getBoundingClientRect = box(-50, 800)
      part.getBoundingClientRect = box(700, 750)
      scrollTop = 300
      await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
      part.getBoundingClientRect = box(760, 810)
      await act(async () => grown())
      check('what moves under the view moves nothing the user reads', () => assert.equal(scrollTop, 300))
      long.getBoundingClientRect = box(10, 860)
      await act(async () => grown())
      check('and the long message is still the place kept', () => assert.equal(scrollTop, 360))

      // At the bottom, the user opens a thought one line longer as a picture above it loads: the thought stays where it
      // was, and the view no longer follows the end while it is open.
      const fold = closing => act(async () => part.dispatchEvent(new dom.window.CustomEvent('cs-b-fold', { bubbles: true, detail: { closing } })))
      scrollTop = 1500
      await act(async () => scroller.dispatchEvent(new dom.window.Event('scroll')))
      part.getBoundingClientRect = box(300, 340)
      await fold(false)
      height = 2020
      part.getBoundingClientRect = box(330, 370)
      await act(async () => grown())
      part.getBoundingClientRect = box(300, 340)
      height = 2100
      await act(async () => grown())
      check('a thought opened at the bottom stays where it was as the conversation grows', () => assert.equal(scrollTop, 1530))

      // Folded again, the view is back at the end and follows it once more.
      await fold(true)
      height = 2030
      await act(async () => grown())
      height = 2100
      await act(async () => grown())
      check('a thought folded again at the bottom follows the end again', () => assert.equal(scrollTop, 2100))

      delete globalThis.IntersectionObserver
      delete globalThis.ResizeObserver
      await view.close()
    }
  },
  {
    name: 'page-build-interrupted-conversations',
    body: async ({ act, answered, buildScenario, button, check, click, emit, installAnswer, mount, page, scenario, settle, typeInto }) => {
      const frog = frogPost()
      buildScenario({ selected: frog.id })
      const showConversation = storedId => {
        scenario.games = answered({ games: [{ ...frog, session: { storedId } }], device: { hardwareEnabled: false, skipped: true } })
      }
      scenario.install = installAnswer({ state: 'idle' })
      const submits = []
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
      const buildCalls = []
      scenario.byMethod['plugin.hermretro.build'] = params => { buildCalls.push(params); return { ok: true } }
      const plainResume = params => ({ session_id: `rt-of-${params.session_id}`, messages: [
        { role: 'user', content: 'make the frog jump' }, { role: 'assistant', content: [{ type: 'text', text: 'Added a jump.' }],
          tool_calls: [{ id: 't0', function: { name: 'chromatic_rom_build' } }] },
        { role: 'tool', tool_call_id: 't0', content: '{}' }, { role: 'user', text: 'secret', display_kind: 'hidden' }] })

      // Replace a conversation removed from Hermes when the next message is sent.
      showConversation('st-gone')
      const replacement = { session_id: 'rt-new-1', stored_session_id: 'st-new-1', messages: [] }
      scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
      scenario.byMethod['session.create'] = info => ({ ...replacement, info })
      scenario.byMethod['session.resume'] = params => { if (params.session_id === 'st-gone') throw Object.assign(new Error('session not found'), { code: 4007 }); return plainResume(params) }
      const removed = await mount(page)
      await settle()
      check('a game whose conversation was removed says so and offers a new one', () => {
        assert.match(removed.node.textContent, /conversation was removed from Hermes/)
        assert.ok(button('Start a new conversation'))
      })
      await click('Start a new conversation', removed.node)
      await typeInto(removed.node.querySelector('textarea[aria-label="Message Hermes"]'), 'start again')
      await click('Send', removed.node.querySelector('.cs-b-comp'))
      await settle()
      check('the next message makes a new conversation and replaces the removed one', () => {
        assert.deepEqual(buildCalls.at(-1), { action: 'bind', game: 'fff666fff666', stored: replacement.stored_session_id, replace: 'st-gone' })
        assert.equal(submits.at(-1).text, 'start again')
      })
      await removed.close()
      // A turn Hermes lost when it restarted pauses the conversation: the page says so, and Continue drops it.
      showConversation('st-lost')
      let lostRows = [{ admission_id: 'adm-lost', status: 'unknown', text: 'make a bird', execution_generation: 1 }, { admission_id: 'adm-q', status: 'queued', text: 'continue' }]
      let lostRunning = false
      const resolved = []
      scenario.byMethod['session.resume'] = params => ({ ...plainResume(params), running: lostRunning, pending: lostRows })
      scenario.byMethod['prompt.resolve_unknown'] = params => { resolved.push(params); lostRows = lostRows.filter(row => row.admission_id !== params.admission_id); return { status: 'terminal', outcome: 'interrupted' } }
      const interrupted = await mount(page)
      await settle()
      check('a conversation paused on a lost turn says so, with the message that waits behind it', () => {
        assert.match(interrupted.node.querySelector('.cs-b-card.warn')?.textContent ?? '', /HermRetro stopped partway through.*Continue to send your waiting message/)
        assert.match(interrupted.node.querySelector('.cs-b-user.queued')?.textContent ?? '', /Waiting · sent when you continue.*continue/)
      })
      const submitsBefore = submits.length
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { status: 'queued' } }
      await typeInto(interrupted.node.querySelector('textarea[aria-label="Message Hermes"]'), 'and add clouds')
      await click('Send', interrupted.node.querySelector('.cs-b-comp'))
      await settle()
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return { ok: true } }
      check('a message sent while paused waits too, and the page does not claim to be working', () => {
        assert.deepEqual([...interrupted.node.querySelectorAll('.cs-b-user.queued')].map(node => node.lastChild.textContent), ['continue', 'and add clouds'])
        assert.ok(!interrupted.node.querySelector('.cs-b-comp button[aria-label="Stop"]'))
      })
      // While hermretro updates, Continue (which would release the waiting messages) starts nothing.
      scenario.status = answered({ ...scenario.status.data, plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } } })
      localStudioRoute(scenario)
      scenario['plugin-update'] = answered({ target: { route: null, profile: 'default' }, row: { name: 'hermretro', update_available: true, update_target: 'abc' } })
      scenario['update-busy'] = answered([])
      scenario.byMethod['plugin.hermretro.install'] = () => scenario.install.data
      scenario.byMethod['session.active_list'] = () => ({ sessions: [] })
      let finishUpdate
      scenario.byMethod['plugins.manage'] = params => params.action === 'list' ? { plugins: [scenario['plugin-update'].data.row] } : (params.action === 'update' ? new Promise(resolve => { finishUpdate = resolve }) : { ok: true })
      await interrupted.rerender()
      await click('Update ready', interrupted.node); await click('Update', interrupted.node.ownerDocument.querySelector('.cs-upd-dlg')); await settle()
      const lostContinue = () => [...interrupted.node.querySelector('.cs-b-card.warn').querySelectorAll('button')].find(node => node.textContent === 'Continue')
      const submitsUpdating = submits.length
      check('while hermretro updates, Continue is disabled', () => { assert.equal(lostContinue().disabled, true) })
      lostContinue().click(); await settle()
      check('and pressing it releases nothing: no lost turn dropped, no message sent', () => {
        assert.deepEqual(resolved, []); assert.equal(submits.length, submitsUpdating)
      })
      await act(async () => { finishUpdate({ ok: true, unchanged: true }) }); await settle()
      // Continue pressed first; an update starts while its session.resume is still on the way: when that answer
      // arrives, nothing is released.
      const normalResume = scenario.byMethod['session.resume']
      let releaseResume = null
      scenario.byMethod['session.resume'] = params => (params.omit_messages && !releaseResume
        ? new Promise(resolve => { releaseResume = () => resolve(normalResume(params)) })
        : normalResume(params))
      await click('Continue', interrupted.node.querySelector('.cs-b-card.warn')); await settle()
      await click('Update ready', interrupted.node); await click('Update', interrupted.node.ownerDocument.querySelector('.cs-upd-dlg')); await settle()
      check('the resume is still on the way when the update starts', () => { assert.ok(releaseResume, 'session.resume is pending') })
      await act(async () => { releaseResume() }); await settle()
      check('a Continue pressed before an update releases nothing once the update has started', () => {
        assert.deepEqual(resolved, []); assert.equal(submits.length, submitsUpdating)
        assert.ok(interrupted.node.querySelector('.cs-b-card.warn'), 'the conversation stays paused')
      })
      await act(async () => { finishUpdate({ ok: true, unchanged: true }) }); await settle()
      scenario.byMethod['session.resume'] = normalResume
      scenario['plugin-update'] = undefined
      await interrupted.rerender()
      await click('Continue', interrupted.node.querySelector('.cs-b-card.warn'))
      await settle()
      check('Continue drops the lost turn (not run again) and sends nothing new when messages wait', () => {
        assert.deepEqual(resolved, [{ session_id: 'rt-of-st-lost', admission_id: 'adm-lost' }])
        assert.equal(submits.length, submitsBefore + 1)
        assert.ok(!interrupted.node.querySelector('.cs-b-card.warn'))
      })
      lostRunning = true // polling can land between any two of these events on a loaded machine
      await act(async () => { emit({ type: 'message.start', session_id: 'rt-of-st-lost', payload: { turn_id: 'L1' } }) })
      await settle()
      check('then the waiting messages run in order', () => {
        assert.equal([...interrupted.node.querySelectorAll('.cs-b-turn .cs-b-user')].at(-1).textContent, 'continue')
        assert.deepEqual([...interrupted.node.querySelectorAll('.cs-b-user.queued')].map(node => node.lastChild.textContent), ['and add clouds'])
      })
      await act(async () => { emit({ type: 'message.complete', session_id: 'rt-of-st-lost', payload: { text: 'Done.' } }) })
      // Lost again with nothing waiting: Continue asks HermRetro to pick up where it stopped.
      await act(async () => { emit({ type: 'message.start', session_id: 'rt-of-st-lost', payload: { turn_id: 'L2' } }) })
      await act(async () => { emit({ type: 'message.delta', session_id: 'rt-of-st-lost', payload: { turn_id: 'L2', text: 'Halfway' } }) })
      await settle()
      check('while a turn runs the message box offers Stop', () => { assert.ok(interrupted.node.querySelector('.cs-b-comp button[aria-label="Stop"]')) })
      lostRunning = false
      lostRows = [{ admission_id: 'adm-lost-2', status: 'unknown', text: 'and add clouds', execution_generation: 3 }]
      await act(async () => { emit({ type: 'session.info', session_id: 'rt-of-st-lost', payload: { pending: lostRows, running: false } }) })
      await settle()
      check('a turn lost while the page watched stops the working state and shows the card', () => {
        assert.match(interrupted.node.querySelector('.cs-b-card.warn')?.textContent ?? '', /pick up where it stopped/)
        assert.ok(!interrupted.node.querySelector('.cs-b-comp button[aria-label="Stop"]'))
        assert.equal([...interrupted.node.querySelectorAll('.cs-b-agent')].at(-1).textContent, 'Halfway', 'with the words it had written')
      })
      await click('Continue', interrupted.node.querySelector('.cs-b-card.warn'))
      await settle()
      check('with nothing waiting, Continue drops the lost turn and asks to continue', () => {
        assert.deepEqual(resolved.at(-1), { session_id: 'rt-of-st-lost', admission_id: 'adm-lost-2' })
        assert.match(submits.at(-1).text, /cut off when Hermes restarted\. Continue where you left off/)
        assert.deepEqual([...interrupted.node.querySelectorAll('.cs-b-agent, .cs-b-turn .cs-b-user')].slice(-2).map(node => node.textContent), ['Halfway', 'Continue'], 'the lost turn keeps its words')
      })
      await interrupted.close()
    }
  },
  {
    name: 'page-build-prompt-reattach',
    body: async ({ act, answered, buildScenario, check, click, ctx, holdTimers, typeInto, mount, plugin, scenario, settle }) => {
      const clock = holdTimers()
      const frog = frogPost({ session: { storedId: 'st-frog' } })
      buildScenario({ selected: frog.id })
      scenario.games = answered({ games: [frog], device: { hardwareEnabled: false, skipped: true } })

      const start = async () => {
        const stops = []
        let page
        plugin.register({
          ...ctx,
          registerMany: entries => { page = entries.find(entry => entry.area === 'routes') },
          onDispose: stop => stops.push(stop)
        })
        const view = await mount(page)
        await settle()
        return {
          node: view.node,
          card: () => view.node.querySelector('[data-prompt="open"]'),
          close: async () => {
            await view.close()
            stops.forEach(stop => stop())
          }
        }
      }

      const submissions = []
      let runtime = 'rt-before'
      scenario.byMethod['session.resume'] = () => ({ session_id: runtime, running: false, messages: [] })
      scenario.byMethod['prompt.submit'] = params => {
        submissions.push(params)
        if (submissions.length === 1) throw new Error('Submission rejected')
        return { status: 'streaming' }
      }
      const first = await start()
      await typeInto(first.node.querySelector('textarea[aria-label="Message Hermes"]'), 'retry this text')
      await act(async () => first.node.querySelector('button[aria-label="Send"]').click())
      await settle()
      check('first submission rejected', () => assert.match(first.node.textContent, /Submission rejected/))
      await first.close()
      runtime = 'rt-after'
      const resumeCount = () => scenario.calls.filter(([, method]) => method === 'session.resume').length
      const beforeRetry = resumeCount()
      scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: false, code: 'INSTALLING', error: 'Still installing' })
      const second = await start()
      check('a busy installer leaves the saved conversation available for retry', () => {
        assert.equal(resumeCount(), beforeRetry)
        assert.match(second.node.textContent, /Could not open this conversation/)
        assert.equal(submissions.length, 1)
      })
      scenario.byMethod['plugin.hermretro.build'] = () => ({ ok: true })
      await click('Try again', second.node)
      await settle()
      check('reopened session has the same failed message', () => {
        assert.equal(resumeCount(), beforeRetry + 1)
        assert.match(second.node.textContent, /retry this text/)
        assert.match(second.node.textContent, /Submission rejected/)
        assert.equal(submissions.length, 1)
      })
      await click('Try again', second.node.querySelector('.cs-b-card.bad'))
      await settle()
      check('Try again uses the fresh session and original submission exactly once', () => {
        assert.ok(submissions[0].submission_id)
        assert.equal(submissions[0].submission_id, submissions[1].submission_id)
        assert.equal(second.node.textContent.split('retry this text').length, 2)
        assert.deepEqual(submissions.map(s => [s.session_id, s.text]), [['rt-before','retry this text'],['rt-after','retry this text']])
      })
      await second.close()

      for (const method of ['clarify', 'approval']) {
        const request = id => ({
          id, method, params: method === 'clarify' ? { question: id, choices: ['Blue'] } : { description: id, request_id: id }
        })
        const resume = id => params => ({
          session_id: 'rt-' + id, running: true, ...(params.omit_messages ? { open_requests: [request(id)] } : { messages: [] })
        })
        scenario.byMethod['session.resume'] = resume('previous')
        const before = await start()
        await clock.fire()
        check(method + ' is open when Build closes', () => assert.match(before.card()?.textContent ?? '', /previous/))
        await before.close()

        const pending = Promise.withResolvers()
        scenario.byMethod['session.resume'] = () => pending.promise
        const after = await start()
        check(method + ' controls stay hidden while reattaching', () => assert.ok(!after.card()))
        await act(async () => { pending.reject(new Error('offline')) })
        check(method + ' controls stay hidden when reattachment fails', () => {
          assert.match(after.node.textContent, /Could not open this conversation/)
          assert.ok(!after.card())
        })

        scenario.byMethod['session.resume'] = resume('current')
        await click('Try again', after.node)
        await settle()
        check(method + ' waits for a fresh request check', () => assert.ok(!after.card()))
        await clock.fire()
        check(method + ' returns with the current request', () => assert.match(after.card()?.textContent ?? '', /current/))
        const replies = []
        const rpc = method === 'clarify' ? 'clarify.lock' : 'approval.respond'
        scenario.byMethod[rpc] = params => { replies.push(params); return { status: 'ok' } }
        if (method === 'clarify') await click('Blue', after.card())
        await click(method === 'clarify' ? 'Send answer' : 'Deny', after.card())
        check(method + ' answers only the current request', () => {
          assert.deepEqual(replies, [method === 'clarify'
            ? { request_id: 'current', question_id: 'q0', answer: 'Blue' }
            : { request_id: 'current', session_id: 'rt-current', choice: 'deny' }])
          assert.ok(!after.card())
        })
        await after.close()
      }
    }
  },
  {
    name: 'page-build-unfinished',
    body: async ({ answered, buildScenario, check, click, mount, page, scenario, settle }) => {
      const NOT_RUN = 'T1 has no result on this ROM.'
      const NOT_CURRENT = 'Game files changed after the playable copy was made, so it is not the current game.'
      const frog = frogPost()
      buildScenario({ selected: frog.id })
      scenario.games = answered({ games: [{ ...frog, session: { storedId: 'st-unfinished' } }], device: { hardwareEnabled: false, skipped: true } })
      const report = {
        title: 'Lamp in the dark', summary: 'The lamp lights.', tested: ['Lamp lights'],
        checks: [
          { id: 'T1', text: 'The lamp lights', result: 'not run' },
          { id: 'T2', text: 'The door opens', result: 'failed' },
          { id: 'T3', text: 'Reach the exit', result: 'blocked' }
        ], difficulty: 'Easy.'
      }
      const shown = { ok: true, studio: { gameId: frog.id, note: null }, message: 'Shown.', unfinished: { request: 'Show me now', notVerified: [NOT_RUN], notCurrent: NOT_CURRENT } }
      scenario.byMethod['session.resume'] = resumeConversation(() => [
        { role: 'user', content: 'make a lamp', timestamp: 1000 },
        { role: 'assistant', content: '', timestamp: 1001, tool_calls: [toolCall('b1', 'chromatic_rom_build'), toolCall('r1', 'chromatic_build_report', report)] },
        { role: 'tool', tool_call_id: 'b1', content: JSON.stringify({ ok: true }), timestamp: 1010 },
        { role: 'tool', tool_call_id: 'r1', content: JSON.stringify({ ok: true, report }), timestamp: 1011 },
        { role: 'assistant', content: 'Done.', timestamp: 1012 },
        { role: 'user', content: 'show me now', timestamp: 2000 },
        { role: 'assistant', content: '', timestamp: 2001, tool_calls: [
          toolCall('b2', 'chromatic_rom_build'), toolCall('p2', 'chromatic_present_game', { unfinished: 'Show me now' }),
          toolCall('r2', 'chromatic_build_report', { ...report, unfinished: 'Show me now' })] },
        { role: 'tool', tool_call_id: 'b2', content: JSON.stringify({ ok: true }), timestamp: 2010 },
        { role: 'tool', tool_call_id: 'p2', content: JSON.stringify(shown), timestamp: 2011 },
        { role: 'tool', tool_call_id: 'r2', content: JSON.stringify({ ok: true, report: { ...report, unfinished: 'Show me now', notVerified: [NOT_RUN] } }), timestamp: 2012 },
        { role: 'assistant', content: 'Here it is, unfinished.', timestamp: 2013 }])
      const view = await mount(page)
      await settle(100)
      const card = n => view.node.querySelector(`.cs-b-bc[data-build="${n}"]`)
      check('failed and blocked checks stay visible while ordinary results are folded', () => {
        assert.match(card(1).textContent, /The door opens \(failed\).*Reach the exit \(blocked\)/)
        assert.doesNotMatch(card(1).textContent, /The lamp lights/)
      })
      check('the unfinished build says so on its card', () => {
        assert.equal(card(2).querySelector('.cs-b-bc-unfinished').textContent, 'Unfinished')
      })
      await click('Details', card(2))
      check('its details give the reason, why the copy is not current and what was not verified, once each', () => {
        const why = [...card(2).querySelectorAll('.cs-b-bc-unfinished-why p')].map(node => node.textContent)
        assert.deepEqual(why, ['Show me now', NOT_CURRENT, NOT_RUN])
      })
      await click('Builds', view.node.querySelector('.cs-b-head'))
      await settle()
      check('Builds marks the unfinished build', () => {
        const rows = [...view.node.querySelectorAll('.cs-b-brow')].map(node => node.textContent)
        assert.match(rows[0], /#2.*unfinished/)
        assert.doesNotMatch(rows[1], /unfinished/)
      })
      await view.close()
    }
  }
])
