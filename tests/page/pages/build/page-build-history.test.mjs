import assert from 'node:assert/strict'

import { localStudioRoute } from '../../update-route-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-history-large-list',
    body: async ({ buildScenario, scenario, page, mount, settle, click, check, answered }) => {
      const game = 'fff666fff666'
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Frog Post', projectRoot: '/games/Frog',
        source: true, kind: 'gbstudio', state: 'changed', session: null }] })
      const builds = Array.from({ length: 1000 }, (_, i) => ({ id: String(i + 1), at: 1000 * (i + 1), reason: 'build' }))
      let reads = 0
      scenario.byMethod['plugin.hermretro.builds'] = () => {
        reads++
        return { ok: true, builds, canReview: true }
      }
      const view = await mount(page)
      await settle()
      assert.equal(reads, 0)
      const header = view.node.querySelector('.cs-b-head')
      await click('Builds', header)
      await settle()
      const list = view.node.querySelector('.cs-b-sw-list')
      const rows = () => list.querySelectorAll('.cs-b-brow')
      check('a thousand entries mount just one page when opened', () => assert.equal(rows().length, 24))
      for (let batch = 2; batch <= 5; batch++) {
        await click('Show more', list)
        assert.equal(rows().length, batch * 24)
      }
      check('scrolling through history reuses the same snapshot read', () => assert.equal(reads, 1))
      await view.close()
    }
  },
  {
    name: 'page-history-preview-and-undo',
    body: async ({ act, buildScenario, scenario, page, mount, settle, click, check, answered, key, dom }) => {
      const game = 'fff666fff666'
      const sha = 'a'.repeat(64)
      const ref = 'b'.repeat(32)
      const other = 'c'.repeat(32)
      const alternate = 'e'.repeat(32)
      const output = sha
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost',
        kind: 'gbstudio', state: 'ready', rom: { sha256: sha }, web: { sha256: sha }, session: { storedId: 'st-frog' } }] })
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: [
        { role: 'user', content: 'Older pond', timestamp: 1000 },
        { role: 'assistant', content: '', timestamp: 1001, tool_calls: [{ id: 'pond', function: { name: 'chromatic_rom_build', arguments: '{}' } }] },
        { role: 'tool', tool_call_id: 'pond', content: JSON.stringify({ structuredContent: { success: true, sha256: output }, buildRef: ref }), timestamp: 1002 },
        { role: 'assistant', content: 'Built.', timestamp: 1003 }
      ] })
      const requests = []
      scenario.byMethod['plugin.hermretro.builds'] = params => {
        requests.push(params)
        return params.checkRef ? { ok: true, kept: true, current: { ref: other, sha256: sha } } : listing
      }
      const listing = { ok: true, canReview: true, builds: [
        { id: '30', at: 3000, reason: 'before-restore' },
        { id: '20', at: 2000, reason: 'build', buildRefs: [other], previews: [{ ref: other, sha256: sha, at: 2000, live: true }] },
        { id: '10', at: 1000, reason: 'build', buildRefs: [ref, alternate, 'repeat'], previews: [
          { ref: 'repeat', sha256: output, at: 1600 }, { ref: alternate, sha256: 'f'.repeat(64), at: 1400 }, { ref, sha256: output, at: 1000, live: false }
        ] }
      ] }
      const calls = []
      const pending = Promise.withResolvers()
      const released = []
      const late = Promise.withResolvers()
      scenario.byMethod['plugin.hermretro.build_preview'] = args => {
        if (args.release) {
          released.push(args.release)
          return { ok: true }
        }
        if (args.buildRef === alternate) return late.promise
        calls.push(['preview', args])
        return { ok: true, release: `guest-${calls.length}`, url: 'http://127.0.0.1:4321/guest/index.html', romSha256: calls.length === 1 ? 'bad' : output }
      }
      scenario.byMethod['plugin.hermretro.build_review'] = args => {
        calls.push(['review', args])
        return pending.promise
      }
      scenario.byMethod['plugin.hermretro.build_restore'] = args => {
        calls.push(['restore', args])
        return { ok: false, code: 'CHANGED', error: 'Files changed' }
      }
      const view = await mount(page)
      await settle(60)
      check('the closed header checks just one reference and never assigns identical bytes to the wrong chat', () => {
        assert.deepEqual(requests, [{ game, checkRef: ref }])
        assert.equal(view.node.querySelector('.cs-b-pill').textContent, 'Built · up to date')
      })
      await click('Builds', view.node.querySelector('.cs-b-head'))
      await settle()
      const panel = view.node.querySelector('.cs-b-builds')
      const [backup, numbered, saved, extra, duplicate] = panel.querySelectorAll('.cs-b-brow')
      check('one saved copy can have a second distinct playable output without repeating the chat ROM', () => {
        assert.match(extra.textContent, /Preview/)
        assert.ok(!duplicate, 'no duplicate row for the same ROM')
        assert.doesNotMatch(saved.textContent, /Restore/)
      })
      check('the verified build from another chat is current and the newest chat message stays historical', () => {
        assert.match(saved.textContent, /Current/)
        assert.doesNotMatch(numbered.textContent, /Current|playing now/)
        assert.doesNotMatch(view.node.querySelector('.cs-b-pill').textContent, /#1/)
        assert.match(backup.textContent, /Undo restore/)
        assert.deepEqual(calls, [])
      })
      const list = panel.querySelector('.cs-b-sw-list')
      list.scrollTop = 91
      await click('Preview', numbered)
      await settle()
      check('a preview with the wrong ROM cannot open and is retryable', () => {
        assert.deepEqual(released, ['guest-1'])
        assert.deepEqual(calls, [['preview', { game, id: '10', buildRef: ref }]])
        assert.ok(!panel.querySelector('iframe'))
        assert.match(panel.querySelector('.cs-b-preview').textContent, /Retry/)
      })
      await click('Retry', panel.querySelector('.cs-b-preview'))
      await settle()
      assert.match(panel.querySelector('iframe').src, /guest/)
      list.scrollTop = 0
      const escape = source => act(async () => {
        dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source, data: { cs: 'escape' } }))
      })
      const frame = panel.querySelector('iframe')
      await escape(dom.window)
      assert.ok(frame.isConnected, 'another window cannot close the preview')
      await escape(frame.contentWindow)
      check('leaving the guest returns to the preview button without touching live files', () => {
        assert.ok(!panel.querySelector('iframe'))
        assert.equal(view.node.ownerDocument.activeElement.textContent, 'Preview')
        assert.equal(calls.length, 2)
        assert.equal(list.scrollTop, 91)
        assert.deepEqual(released, ['guest-1', 'guest-2'])
      })
      await click('Preview', extra)
      await click('‹ Builds', panel)
      await act(async () => late.resolve({ ok: true, release: 'late', url: 'http://127.0.0.1:4321/late', romSha256: 'f'.repeat(64) }))
      check('even a late preview is released and never takes focus or reloads history', () => {
        assert.ok(!panel.querySelector('iframe'))
        assert.deepEqual(released, ['guest-1', 'guest-2', 'late'])
        assert.deepEqual(requests, [{ game, checkRef: ref }, { game, stored: null }])
      })
      await click('Undo restore', backup)
      check('undo is reviewed before any write', () => {
        assert.deepEqual(calls[2], ['review', { game, id: '30' }])
        assert.ok(backup.querySelector('button').disabled)
        assert.equal(calls.length, 3)
      })
      await act(async () => pending.resolve({ ok: true, review: 'earlier', changed: 3, removed: 2 }))
      await settle()
      assert.match(backup.textContent, /3 to update · 2 to remove/)
      await click('Restore backup', backup)
      await settle()
      check('an intervening edit invalidates confirmation without submitting a rebuild', () => {
        assert.deepEqual(calls[3], ['restore', { game, id: '30', review: 'earlier' }])
        assert.match(backup.textContent, /Undo restore/)
        assert.doesNotMatch(backup.textContent, /Cancel/)
        assert.equal(view.node.ownerDocument.activeElement.textContent, 'Undo restore')
      })
      await key('keydown', 'Escape')
      await view.close()
    }
  },
  {
    name: 'page-history-long-list',
    body: async ({ buildScenario, scenario, page, mount, settle, click, check, answered, key }) => {
      const game = 'fff666fff666'
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost',
        kind: 'gbstudio', state: 'changed', session: null }] })
      const requests = []
      const builds = Array.from({ length: 52 }, (_, index) => ({ id: String(index + 1), at: 1000 * (index + 1), reason: 'build' }))
      builds.push({ id: '53', at: 1, reason: 'before-restore' })
      scenario.byMethod['plugin.hermretro.builds'] = args => {
        requests.push(args)
        return { ok: true, builds, canReview: true }
      }
      scenario.byMethod['plugin.hermretro.build_review'] = { ok: true, review: 'proof', changed: 1, removed: 0 }
      const view = await mount(page)
      await settle()
      const header = view.node.querySelector('.cs-b-head')
      assert.deepEqual(requests, [])
      await click('Builds', header)
      await settle()
      const list = view.node.querySelector('.cs-b-sw-list')
      const rows = () => list.querySelectorAll('.cs-b-brow')
      const active = () => view.node.ownerDocument.activeElement
      check('only the first batch is mounted, including the safety backup', () => {
        assert.equal(rows().length, 24)
        assert.match(rows()[0].textContent, /Undo restore/)
      })
      await key('keydown', 'ArrowDown', active())
      assert.equal(active().textContent, 'Undo restore')
      await key('keydown', 'End', active())
      assert.equal(active().textContent, 'Show more')
      await click('Show more', list)
      assert.equal(rows().length, 48)
      assert.ok(rows()[24].contains(active()))
      await key('keydown', 'ArrowDown', active())
      assert.ok(rows()[25].contains(active()))
      await click('Restore', rows()[25])
      await settle()
      assert.equal(active().textContent, 'Cancel')
      await key('keydown', 'Escape')
      check('Escape cancels a confirmation in place without losing the current row', () => {
        assert.ok(rows()[25].contains(active()))
        assert.equal(active().textContent, 'Restore')
      })
      await click('Show more', list)
      check('the last page keeps every snapshot and reuses the original result', () => {
        assert.ok(rows()[48].contains(active()))
        assert.equal(rows().length, 53)
        assert.doesNotMatch(list.textContent, /Show more/)
        assert.deepEqual(requests, [{ game, stored: null }])
      })
      await key('keydown', 'Escape')
      await click('Builds', header)
      await settle()
      assert.equal(view.node.querySelectorAll('.cs-b-brow').length, 24)
      await view.close()
    }
  },
  {
    name: 'page-history-other-chats',
    body: async ({ buildScenario, scenario, page, mount, settle, click, check, answered, key, holdTimers }) => {
      const game = 'fff666fff666'
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost',
        kind: 'gbstudio', state: 'ready', session: { storedId: 'st-frog' } }] })
      const messages = Array.from({ length: 36 }, (_, index) => {
        const id = `pond-${index}`
        const timestamp = 1000 + index * 10
        return [
          { role: 'user', content: id, timestamp },
          { role: 'assistant', content: '', timestamp: timestamp + 1, tool_calls: [{ id, function: { name: 'chromatic_rom_build', arguments: '{}' } }] },
          { role: 'tool', tool_call_id: id, content: JSON.stringify({ structuredContent: { success: true }, buildRef: id }), timestamp: timestamp + 2 },
          { role: 'assistant', content: 'Built.', timestamp: timestamp + 3 }
        ]
      }).flat()
      scenario.byMethod['session.resume'] = { session_id: 'rt-frog', running: false, messages }
      const builds = Array.from({ length: 9 }, (_, i) => ({ id: String(i + 1), reason: 'build', at: 1000 * (i + 1),
        buildRefs: [`other-${i}`], previews: [{ ref: `other-${i}`, sha256: 'a'.repeat(64), at: 1000 * (i + 1) }] }))
      scenario.byMethod['plugin.hermretro.builds'] = params => params.checkRef
        ? { ok: true, kept: false, current: null } : { ok: true, builds, canReview: true }
      const released = []
      scenario.byMethod['plugin.hermretro.build_preview'] = args => {
        if (args.release) released.push(args.release)
        return { ok: true, release: 'stalled', url: 'http://127.0.0.1:4321/stalled/index.html', romSha256: 'a'.repeat(64) }
      }
      const view = await mount(page)
      await settle(60)
      await click('Builds', view.node.querySelector('.cs-b-head'))
      await settle()
      const panel = view.node.querySelector('.cs-b-builds')
      const count = () => panel.querySelectorAll('.cs-b-brow').length
      check('a long conversation leaves room for saved builds from other chats', () => {
        assert.equal(count(), 24)
        assert.equal(panel.querySelectorAll('.cs-b-bn').length, 18)
        assert.equal(panel.querySelectorAll('[aria-label^="Preview saved"]').length, 6)
      })
      assert.ok(panel.querySelector('[aria-label="Show more builds"]'))
      await click('Show more', panel)
      assert.equal(count(), 42)
      assert.ok(panel.querySelector('[aria-label="Show more saved snapshots"]'))
      await click('Show more', panel)
      assert.equal(count(), 45)
      const clock = holdTimers(8000)
      await click('Preview', panel.querySelector('.cs-b-brow:last-child'))
      await settle()
      assert.equal(clock.delays().filter(delay => delay === 8000).length, 1)
      await clock.fire()
      check('a stalled player has one timeout and releases its guest before retry', () => {
        assert.deepEqual(released, ['stalled'])
        assert.match(panel.querySelector('[role="alert"]').textContent, /didn’t start/)
        assert.ok(!panel.querySelector('iframe'))
      })
      await key('keydown', 'Escape')
      assert.equal(count(), 45)
      await view.close()
    }
  },
  {
    name: 'page-build-builds',
    body: async ({ act, buildScenario, holdTimers, scenario, page, click, dom, settle, key, mount, check, answered, installAnswer }) => {
      buildScenario({ selected: 'fff666fff666' })
      scenario.games = answered({ games: [{ id: 'fff666fff666', title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
      device: { hardwareEnabled: false, skipped: true } })
      const callOf = (id, name) => ({ id, function: { name, arguments: '{}' } })
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
        { role: 'user', content: 'make the frog jump', timestamp: 1000 },
        { role: 'assistant', content: '', timestamp: 1001, tool_calls: [callOf('b1', 'chromatic_rom_build')] },
        { role: 'tool', tool_call_id: 'b1', content: JSON.stringify({ ok: true }), timestamp: 1020 },
        { role: 'assistant', content: 'It jumps.', timestamp: 1030 },
        { role: 'user', content: 'make it jump higher', timestamp: 2000 },
        { role: 'assistant', content: '', timestamp: 2001, tool_calls: [callOf('b2', 'chromatic_rom_build')] },
        { role: 'tool', tool_call_id: 'b2', content: JSON.stringify({ ok: true }), timestamp: 2020 },
        { role: 'assistant', content: '', timestamp: 2021, tool_calls: [callOf('frames', 'chromatic_emulator_step')] },
        { role: 'tool', tool_call_id: 'frames', content: JSON.stringify({ images: [
          { file: 'MEDIA:/home/u/games/FrogPost/playtests/start.png' }, { file: 'MEDIA:/home/u/games/FrogPost/playtests/end.png' }, { file: 'MEDIA:/home/u/games/FrogPost/playtests/start.png' }
        ] }), timestamp: 2022 },
        { role: 'assistant', content: 'Higher now.\nMEDIA:/home/u/games/FrogPost/jump.wav', timestamp: 2030 }] })
      const asked = []
      let snapshots = []
      scenario.byMethod['plugin.hermretro.builds'] = params => { asked.push(params); return { ok: true, builds: snapshots } }
      let releaseImage
      const slowImage = new Promise(resolve => { releaseImage = resolve })
      scenario.byMethod['plugin.hermretro.asset'] = async ({ path }) => {
        if (path.endsWith('/end.png')) await slowImage
        return { ok: true, path, name: path.split('/').pop(), width: 160, height: 144, dataUrl: 'data:image/png;base64,iVBORw0KGgo=' }
      }
      const view = await mount(page)
      await settle(100)
      await click('Details', view.node.querySelector('.cs-b-bc[data-build="2"]'))
      check('a captured frame sequence replays in its build’s details, with the work log folded', () => {
        assert.equal(view.node.querySelector('.cs-b-bc[data-build="2"]').closest('.cs-b-turn').querySelector('.cs-b-wk-head').getAttribute('aria-expanded'), 'false')
        assert.equal(view.node.querySelector('input[aria-label="Playtest frame"]').max, '3')
        assert.match(view.node.querySelector('.cs-b-replay').textContent, /Frame 1 of 3/)
      })
      const clock = holdTimers(350)
      await click('Replay frames', view.node.querySelector('.cs-b-replay'))
      await clock.fire()
      await clock.fire()
      check('an audio reply keeps its replay and the replay waits for an uncached frame', () => {
        assert.match(view.node.textContent, /jump\.wav/)
        assert.match(view.node.querySelector('.cs-b-replay').textContent, /Frame 2 of 3.*Pause/)
      })
      await click('Pause', view.node.querySelector('.cs-b-replay'))
      await act(async () => releaseImage())
      await settle()
      assert.match(view.node.querySelector('.cs-b-replay').textContent, /Frame 2 of 3.*Resume/)
      await click('Resume', view.node.querySelector('.cs-b-replay'))
      await clock.fire()
      await clock.fire()
      check('the sequence retains the repeated first capture at the end', () => {
        const result = view.node.querySelector('.cs-b-replay')
        assert.match(result.textContent, /Frame 3 of 3.*Replay frames/)
        assert.ok(result.querySelector('button[aria-label="Look closer at start.png"]'))
      })
      const frameOpener = view.node.querySelector('.cs-b-replay button[aria-label="Look closer at start.png"]')
      await act(async () => frameOpener.click())
      await settle()
      const dialog = view.node.querySelector('[role="dialog"]')
      const framePath = dialog?.querySelector('.cs-v-name')?.title
      await key('keydown', 'Escape', dialog)
      check('a replay frame opens its picture and returns focus to the replay thumbnail', () => {
        assert.equal(framePath, '/home/u/games/FrogPost/playtests/start.png')
        assert.ok(dom.window.document.activeElement === frameOpener, 'focus returns to the frame opener')
      })
      const openMenu = async () => {
        await click('Builds', view.node.querySelector('.cs-b-head'))
        await settle(30)
        const rows = [...view.node.querySelectorAll('.cs-b-brow')]
        const restore = rows[1] && [...rows[1].querySelectorAll('button')].find(node => node.textContent === 'Restore')
        await key('keydown', 'Escape')
        return { rows: rows.map(node => node.textContent), restore }
      }

      // The sole occurrence could be from a concurrent chat that built the same game.
      snapshots = [{ id: 'snap-1', at: 1_010_000, builds: [1_010_000], reason: 'build' }]
      const kept = await openMenu()
      check('the Builds menu asks plugin.hermretro.builds for this game and lists the builds newest first', () => {
        assert.deepEqual(asked.at(-1), { game: 'fff666fff666', stored: 'st-frog' })
        assert.equal(kept.rows.length, 3); assert.match(kept.rows[0], /#2make it jump higher/); assert.match(kept.rows[1], /#1make the frog jump/)
      })
      check('a lone time-only occurrence inside the turn cannot identify build #1', () => {
        assert.equal(kept.restore?.disabled, true)
        assert.match(kept.rows[2], /^Saved snapshot.*Restore$/)
      })
      snapshots = [{ id: 'backup', at: 1_010_000, builds: [], reason: 'before-restore' }]
      const backup = await openMenu()
      check('a backup is listed separately and the numbered Restore stays disabled', () => {
        assert.equal(backup.restore.disabled, true)
        assert.equal(backup.rows.length, 3)
        assert.match(backup.rows[2], /^Backup before restore.*Restore$/)
      })
      snapshots = [
        { id: 'snap-1', at: 1_010_000, builds: [1_010_000], reason: 'build' },
        { id: 'snap-2', at: 1_012_000, builds: [1_012_000], reason: 'build' }
      ]
      const ambiguous = await openMenu()
      check('two historical snapshots stay selectable and leave the numbered Restore disabled', () => {
        assert.equal(ambiguous.restore.disabled, true)
        assert.equal(ambiguous.rows.filter(row => row.startsWith('Saved snapshot')).length, 2)
      })
      await click('Builds', view.node.querySelector('.cs-b-head'))
      await settle()
      check('the earlier build is one line in the conversation, with its turn above it', () => {
        const earlier = view.node.querySelector('.cs-b-bc.line[data-build="1"]')
        assert.equal(earlier.querySelector('.cs-b-bc-info').textContent, 'Details')
        assert.ok(!earlier.querySelector('.cs-b-pc'), 'only the newest build has the game beside it')
        assert.match(earlier.closest('.cs-b-turn').textContent, /It jumps\./)
      })
      const scrolledTo = []
      dom.window.HTMLElement.prototype.scrollIntoView = function () { scrolledTo.push(this) }
      await click('Show', view.node.querySelectorAll('.cs-b-brow')[1])
      await settle()
      delete dom.window.HTMLElement.prototype.scrollIntoView
      check('Show scrolls to the earlier build and highlights its turn', () => {
        const shown = view.node.querySelector('.cs-b-turn[data-flash]')
        assert.ok(shown.querySelector('.cs-b-bc[data-build="1"]'))
        assert.ok(scrolledTo.length === 1 && scrolledTo[0] === shown, 'the highlighted turn is the one scrolled to')
      })
      await view.close()

      scenario.storage.buildSelected = 'fff666fff666'
      const titleScreen = 'data:image/png;base64,TITLE'
      scenario.games = answered({ ...scenario.games.data, games: scenario.games.data.games.map(game =>
        game.id === 'fff666fff666' ? { ...game, imageVersion: 'title', web: { sha256: 'w2', builtAt: 2020 } } : game) })
      scenario.gameImage = key => key[3] === 'fff666fff666' ? answered({ ok: true, thumb: titleScreen, cover: false }) : undefined

      // While hermretro updates, Restore (which restores files and sends a build request) and the chat box start nothing.
      snapshots = [{ id: 'snap-1', buildRefs: ['first'], buildCalls: [{ id: 'b1', ref: 'first', timestamp: 1020 }], reason: 'build' }]
      scenario.status = answered({ ...scenario.status.data, plugin: { version: '1.2.3', installed_in: { profile: 'default', linked: false } } })
      localStudioRoute(scenario)
      scenario['plugin-update'] = answered({ target: { route: null, profile: 'default' }, row: { name: 'hermretro', update_available: true, update_target: 'abc' } })
      scenario['update-busy'] = answered([])
      scenario.install = installAnswer({ state: 'idle' })
      scenario.byMethod['plugin.hermretro.install'] = () => scenario.install.data
      scenario.byMethod['session.active_list'] = () => ({ sessions: [] })
      let finish
      scenario.byMethod['plugins.manage'] = params => params.action === 'list' ? { plugins: [scenario['plugin-update'].data.row] } : (params.action === 'update' ? new Promise(resolve => { finish = resolve }) : { ok: true })
      const updating = await mount(page)
      await click('Later', updating.node.querySelector('.cs-upd-scrim'))
      await settle(100)
      await click('Builds', updating.node.querySelector('.cs-b-head')); await settle(30)
      check('an exact stored call enables the earlier build’s Restore before updating', () => {
        const restore = [...updating.node.querySelectorAll('.cs-b-brow')][1]
          ?.querySelector('button:last-child')
        assert.equal(restore?.textContent, 'Restore')
        assert.equal(restore.disabled, false)
      })
      check('the game rests as a Play button without repeating the artwork', () => {
        assert.ok(updating.node.querySelector('.cs-b-bc[data-build="2"] .cs-b-pc-go'))
        assert.ok(!updating.node.querySelector('.cs-b-pc-screen'))
      })
      await key('keydown', 'Escape')
      await click('Update ready', updating.node); await click('Update', updating.node.ownerDocument.querySelector('.cs-upd-dlg')); await settle(40)
      await click('Builds', updating.node.querySelector('.cs-b-head')); await settle(30)
      check('while updating, the Builds menu cannot restore a build', () => {
        const buttons = [...updating.node.querySelectorAll('.cs-b-brow button')].filter(node => node.textContent === 'Restore')
        assert.ok(buttons.length, 'Restore buttons are shown'); assert.ok(buttons.every(node => node.disabled), 'every Restore is disabled')
      })
      check('while updating, the chat box sends nothing', () => {
        assert.equal(updating.node.querySelector('.cs-b-chat textarea')?.disabled, true)
      })
      await key('keydown', 'Escape')
      await settle(10)
      finish({ ok: true, unchanged: true }); await settle(40)
      await updating.close()
    }
  },
  {
    name: 'page-build-history-restore',
    body: async ({ buildScenario, scenario, page, click, settle, mount, check, answered, emit, act }) => {
      const game = 'fff666fff666'
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbdk',
        state: 'changed', rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
      device: { hardwareEnabled: false, skipped: true } })
      const turn = (id, at, title) => [
        { role: 'user', content: title, timestamp: at },
        { role: 'assistant', content: '', timestamp: at + 1,
          tool_calls: [{ id, function: { name: 'chromatic_rom_build', arguments: '{}' } }] },
        { role: 'tool', tool_call_id: id, content: JSON.stringify({ structuredContent: { success: true }, buildRef: id }), timestamp: at + 2 },
        { role: 'assistant', content: 'Built.', timestamp: at + 3 }
      ]
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
        { role: 'user', text: 'make the frog jump', timestamp: 1000 },
        { role: 'tool', name: 'tool_call', tool_call_id: 'first', timestamp: 1002,
          args: { calls: [{ name: 'chromatic_rom_build', arguments: { sourcePath: 'main.c' } }] } },
        { role: 'tool', name: 'tool_call', tool_call_id: 'variant', timestamp: 1002.5,
          args: { calls: [{ name: 'chromatic_rom_build', arguments: { sourcePath: 'src/main.c' } }] } },
        { role: 'assistant', text: 'Done.', timestamp: 1003 },
        ...turn('missing', 2000, 'make it jump higher'),
        ...turn('latest', 3000, 'make it jump even higher'),
        { role: 'user', text: 'build again', timestamp: 3500 },
        { role: 'tool', name: 'tool_call', tool_call_id: 'first', timestamp: 3502,
          args: { calls: [{ name: 'chromatic_rom_build', arguments: { sourcePath: 'src/main.c' } }] } }
      ] })
      scenario.byMethod['plugin.hermretro.builds'] = { ok: true, builds: [
        { id: '46', at: 3_002_500, builds: [], buildRefs: ['latest'], reason: 'build' },
        { id: '45', at: 2_499_000, builds: [], buildRefs: ['new-unrepresented'], reason: 'build' },
        { id: '44', at: 2_001_500, builds: [2_001_500], buildRefs: ['old-unrepresented'], reason: 'build' },
        { id: '43', at: 1_001_500, builds: [1_001_500], reason: 'build' },
        { id: '42', at: 42, builds: [1000], buildRefs: ['first'], buildCalls: [{ id: 'first', ref: 'first', timestamp: 1002 }], reason: 'before-restore' }
      ] }
      const asks = []
      let restoreResult = { ok: false, code: 'BACKUP_FAILED', error: 'The project could not be backed up.' }
      scenario.byMethod['plugin.hermretro.build_restore'] = params => {
        asks.push(params)
        return restoreResult
      }
      const prompts = []
      let rejectSubmit = true
      scenario.byMethod['prompt.submit'] = params => {
        prompts.push(params)
        if (rejectSubmit) throw new Error('Rebuild admission failed')
        return { status: 'queued' }
      }

      const view = await mount(page)
      await settle(100)
      const open = async () => {
        if (!view.node.querySelector('.cs-b-builds')) {
          await click('Builds', view.node.querySelector('.cs-b-head'))
          await settle(25)
        }
        return [...view.node.querySelectorAll('.cs-b-brow')]
      }
      const confirm = async row => {
        if (!row.textContent.includes('Restore #1')) await click('Restore', row)
        await click('Restore #1', row)
        await settle(25)
      }
      const [reused, latest, missing, first, ...saved] = await open()
      check('an exact snapshot works outside the old time window and a missing reference never falls back', () => {
        assert.equal([...latest.querySelectorAll('button')].find(button => button.textContent === 'Restore')?.disabled, false)
        assert.equal([...first.querySelectorAll('button')].find(button => button.textContent === 'Restore')?.disabled, false)
        assert.equal([...missing.querySelectorAll('button')].find(button => button.textContent === 'Restore')?.disabled, true)
        assert.match(missing.textContent, /no restore point/)
        assert.doesNotMatch(latest.textContent, /no restore point/)
        assert.equal([...reused.querySelectorAll('button')].find(button => button.textContent === 'Restore')?.disabled, true)
      })
      check('mixed history lists every unmatched snapshot once and keeps exact matches on numbered rows', () => {
        assert.equal(saved.length, 4)
        assert.deepEqual(saved.map(row => row.querySelector('b').textContent), ['Saved snapshot', 'Saved snapshot', 'Saved snapshot', 'Backup before restore'])
        assert.ok(saved.every(row => !row.querySelector('.cs-b-bn') && !row.textContent.includes('Show')))
      })
      check('compact rows confirm the first single-file game build and leave a later probe with the same ID unknown', () => {
        assert.doesNotMatch(view.node.querySelector('.cs-b-bc[data-build="1"]').textContent, /Outcome unknown/)
        assert.doesNotMatch(first.textContent, /outcome unknown/)
        assert.match(reused.textContent, /outcome unknown/)
        const unknown = view.node.querySelector('.cs-b-bc[data-build="4"]')
        assert.match(unknown.textContent, /#4.*Outcome unknown/)
        assert.ok(unknown.querySelector('.cs-b-pc-go') === null, 'the unconfirmed build has no Open button')
        assert.match(view.node.querySelector('.cs-b-pill').textContent, /Build #4 · outcome unknown/)
      })
      await confirm(first)
      check('preflight failure reports the restore error and sends no rebuild', () => {
        assert.deepEqual(asks, [{ game, id: '42', buildRef: 'first' }])
        assert.deepEqual(prompts, [])
        assert.match(scenario.notices.at(-1).message, /Could not restore build #1.*could not be backed up/)
      })

      const backupAt = 3_100_000
      const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
      const backupDate = dateFormat.format(backupAt)
      restoreResult = { ok: false, code: 'PARTIAL', restored: '42', backup: '50', backupAt, changed: 1, removed: 0,
        problems: ['assets/frog.png: unexpected file'] }
      await confirm((await open())[3])
      check('an incomplete restore reports the backup and first problem and sends no rebuild', () => {
        assert.equal(asks.length, 2)
        assert.deepEqual(prompts, [])
        const message = scenario.notices.at(-1).message
        assert.match(message, /Restore of build #1 was incomplete.*previous files were backed up.*assets\/frog.png/)
        assert.ok(message.includes(backupDate))
        assert.doesNotMatch(message, /snapshot 50/)
      })

      scenario.byMethod['plugin.hermretro.builds'].builds.unshift({
        id: '50', at: 3_050_000, buildRefs: ['kept-current'], reason: 'build', backup: { at: backupAt, from: '42' }
      })
      restoreResult = { ok: true, restored: '42', backup: '51', changed: 1, removed: 0 }
      await confirm((await open())[3])
      check('after a complete restore a rejected rebuild is reported separately', () => {
        assert.equal(asks.length, 3)
        assert.equal(prompts.length, 1)
        assert.match(prompts[0].text, /I restored the game to build #1.*Please build it again/)
        assert.match(scenario.notices.at(-1).message, /Build #1 was restored.*rebuild request could not be confirmed/)
        assert.ok(view.node.querySelector('.cs-b-builds') === null, 'the builds panel is absent')
      })

      rejectSubmit = false
      const notices = scenario.notices.length
      await open()
      await click('Retry rebuild', view.node.querySelector('.cs-b-builds'))
      await settle(25)
      check('retrying rebuild sends the original request without restoring the project twice', () => {
        assert.ok(prompts[0].submission_id)
        assert.deepEqual(prompts[0], prompts[1])
        assert.equal(asks.length, 3)
        assert.equal(prompts.length, 2)
        assert.equal(scenario.notices.length, notices)
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Rebuilt.' } }))
      await settle(25)
      const date = dateFormat.format(1_001_500)
      const legacyRow = (await open()).find(row => row.querySelector('small')?.textContent === date)
      await click('Restore', legacyRow)
      check('the confirmation identifies the selected legacy snapshot by date without sending anything', () => {
        assert.match(legacyRow.textContent, /Saved snapshot.*Restore snapshot.*Cancel/)
        assert.equal(legacyRow.querySelector('small').textContent, date)
        assert.equal(view.node.ownerDocument.activeElement.textContent, 'Cancel')
        assert.equal(legacyRow.querySelector('button').getAttribute('aria-label'), `Restore saved snapshot from ${date}`)
        assert.equal(asks.length, 3)
        assert.equal(prompts.length, 2)
      })
      await click('Cancel', legacyRow)
      check('cancelling returns focus to the selected snapshot', () => {
        assert.ok(view.node.ownerDocument.activeElement === legacyRow.querySelector('button'))
      })
      await click('Restore', legacyRow)
      restoreResult = { ok: true, restored: '43', backup: '52', changed: 2, removed: 1 }
      await click('Restore snapshot', legacyRow)
      await settle(25)
      check('confirming the dated snapshot restores that ID and names the same date in the rebuild', () => {
        assert.deepEqual(asks.at(-1), { game, id: '43' })
        assert.equal(asks.length, 4)
        assert.equal(prompts.length, 3)
        assert.ok(prompts.at(-1).text.includes(`saved snapshot from ${date}`))
        assert.doesNotMatch(prompts.at(-1).text, /build #|snapshot 43/)
        assert.ok(view.node.querySelector('.cs-b-builds') === null, 'the builds panel is closed')
      })
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Rebuilt.' } }))
      const backupRow = (await open()).find(row => row.querySelector('small')?.textContent === backupDate)
      await click('Restore', backupRow)
      check('the backup from the partial restore is selectable by date, even when its files were reused', () => {
        assert.match(backupRow.textContent, /Backup before restore.*Restore backup.*Cancel/)
        assert.equal(backupRow.querySelector('button').getAttribute('aria-label'), `Restore backup from ${backupDate}`)
        assert.equal(asks.length, 4)
      })
      restoreResult = { ok: true, restored: '50', backup: '53', changed: 1, removed: 0 }
      await click('Restore backup', backupRow)
      await settle(25)
      check('confirming a before-restore backup sends its ID and dates the rebuild request', () => {
        assert.deepEqual(asks.at(-1), { game, id: '50' })
        assert.equal(asks.length, 5)
        assert.ok(prompts.at(-1).text.includes(`backup from ${backupDate}`))
        assert.doesNotMatch(prompts.at(-1).text, /snapshot 50/)
        assert.match(prompts.at(-1).text, /Please build it again/)
      })
      await view.close()
    }
  },
  {
    name: 'page-build-restore',
    body: async ({ act, buildScenario, dom, scenario, page, click, key, settle, mount, check, answered }) => {
      buildScenario({ selected: 'fff666fff666' })
      scenario.games = answered({ games: [{ id: 'fff666fff666', title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
      device: { hardwareEnabled: false, skipped: true } })
      const art = '/home/u/games/FrogPost/assets/ui/frame.png'
      const cover = '/home/u/games/FrogPost/cover.png'
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
        { role: 'user', content: 'draw a frame', timestamp: 1000 },
        { role: 'assistant', content: '', timestamp: 1001, tool_calls: [{ id: 'i1', function: { name: 'chromatic_asset_import', arguments: JSON.stringify({ assetPath: 'assets/ui/frame.png', kind: 'ui' }) } }] },
        { role: 'tool', tool_call_id: 'i1', content: JSON.stringify({ ok: true }), timestamp: 1010 },
        { role: 'assistant', content: '', timestamp: 1011, tool_calls: [{ id: 'i2', function: { name: 'chromatic_asset_import', arguments: JSON.stringify({ assetPath: 'assets/ui/../ui/frame.png', kind: 'ui' }) } }] },
        { role: 'tool', tool_call_id: 'i2', content: JSON.stringify({ ok: true }), timestamp: 1012 },
        { role: 'assistant', content: '', timestamp: 1013, tool_calls: [{ id: 'r1', function: { name: 'chromatic_build_report', arguments: '{}' } }] },
        { role: 'tool', tool_call_id: 'r1', content: JSON.stringify({ ok: true, report: { title: 'Frame and cover',
          changes: [{ kind: 'added', text: 'Cover', asset: cover }] } }), timestamp: 1014 },
        { role: 'assistant', content: `Drawn.\nMEDIA:${art}\nMEDIA:${art}`, timestamp: 1020 }] })
      // The file on disk is v2 until Undo puts back v1, the one from before the turn.
      const look = { v1: 'data:image/png;base64,djE=', v2: 'data:image/png;base64,djI=' }
      let onDisk = 'v2'
      let finishReload
      const reload = new Promise(resolve => { finishReload = resolve })
      let reloads = 0
      scenario.byMethod['plugin.hermretro.asset'] = params => {
        if (params.path === cover) {
          return { ok: true, path: cover, name: 'cover.png', kind: 'cover', width: 16, height: 16, versionId: '1', dataUrl: look.v1 }
        }

        const shown = params.at && params.at < 1_010_000 ? 'v1' : onDisk
        const answer = { ok: true, path: art, name: 'frame.png', relative: 'assets/ui/frame.png', kind: 'ui', width: 16, height: 16, bytes: 4,
          earlier: shown !== onDisk, versionId: shown === 'v1' ? '1' : '2', dataUrl: look[shown] }
        if (onDisk === 'v1') {
          reloads += 1

          return reload.then(() => answer)
        }

        return answer
      }
      scenario.byMethod['plugin.hermretro.asset_info'] = params => ({ ok: true, path: params.path, relative: 'assets/ui/frame.png', kind: 'ui',
        versions: [{ id: '1', at: 1_000_000, file: '/kept/1.png', current: onDisk === 'v1' }, { id: '2', at: 1_010_000, file: params.path, current: onDisk === 'v2' }] })
      const restores = []
      scenario.byMethod['plugin.hermretro.asset_restore'] = params => { restores.push(params); onDisk = 'v1'; return { ok: true, path: art, versions: [] } }

      const view = await mount(page)
      await settle(100)
      assert.ok(!view.node.querySelector('.cs-b-wk-assets'))
      assert.ok(view.node.querySelector('.cs-b-ba-side.cover'))
      await click('Activity', view.node)
      await settle(100)
      const stacked = () => [...view.node.querySelectorAll('.cs-b-wk-row .cs-b-stack-i img')].map(node => node.getAttribute('src'))
      check('the turn shows both spellings of the picture it made as the file is now', () => { assert.deepEqual(stacked(), [look.v2, look.v2]) })
      assert.ok(view.node.querySelector('.cs-b-bc .cs-b-ba-side.now[aria-label="Look closer at cover.png"]'))
      const openers = () => [...view.node.querySelectorAll('.cs-b-rchip[aria-label="Look closer at frame.png"]')]
      const [, opener] = openers()
      assert.ok(opener)
      await act(async () => opener.click())
      await settle(50)
      await key('keydown', 'Escape', view.node.querySelector('[role="dialog"]'))
      check('Escape closes the popup and focuses the button that opened it', () => {
        assert.ok(view.node.querySelector('[role="dialog"]') === null)
        assert.ok(dom.window.document.activeElement === opener)
      })
      await click('Undo', view.node.querySelector('.cs-b-bc'))
      check('Undo puts v1 back for this game', () => { assert.deepEqual(restores, [{ path: art, root: '/home/u/games/FrogPost', version: '1' }]) })
      check('the opener stays mounted while Undo reloads its image', () => {
        assert.ok(reloads > 0)
        assert.ok(opener.isConnected)
        assert.ok(openers()[1] === opener)
      })
      await act(async () => finishReload())
      check('the pictures already in the conversation redraw as v1, whichever path they asked for', () => { assert.deepEqual(stacked(), [look.v1, look.v1]) })
      check('the opener keeps focus once the image has reloaded', () => assert.ok(dom.window.document.activeElement === opener))
      await view.close()
    }
  },
  {
    name: 'page-build-missing-snapshot',
    body: async ({ act, answered, buildScenario, check, click, emit, key, mount, page, scenario, settle, typeInto }) => {
      const game = 'fff666fff666'
      const runtime = 'rt-frog'
      const ref = 'a'.repeat(32)
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{
        id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost', kind: 'gbstudio',
        state: 'ready', session: { storedId: 'st-frog' }
      }], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = { session_id: runtime, running: false, messages: [] }
      scenario.byMethod['prompt.submit'] = { status: 'streaming' }
      const requests = []
      let listing = { ok: true, builds: [] }
      scenario.byMethod['plugin.hermretro.builds'] = params => {
        requests.push(params)
        return listing
      }
      const view = await mount(page)
      await settle()
      const header = view.node.querySelector('.cs-b-head')
      const warning = () => header.querySelector('.cs-warn[role="img"]')?.getAttribute('aria-label')
      const frame = (type, payload = {}) => act(async () => emit({ type, session_id: runtime, payload: { ...payload, turn_id: 'build-turn' } }))
      const call = { tool_id: 'rom', name: 'chromatic_rom_build', args: {} }
      await typeInto(view.node.querySelector('textarea[aria-label="Message Hermes"]'), 'Build the pond')
      await click('Send', view.node.querySelector('.cs-b-comp'))
      await frame('message.start')
      await frame('tool.start', call)
      await frame('tool.complete', { ...call, result: { buildRef: ref, structuredContent: { success: true } } })
      assert.deepEqual(requests, [])
      await frame('message.complete', { text: 'Built.' })
      await settle()
      check('a completed ROM with no matching snapshot warns before opening Builds and stays playable', () => {
        assert.deepEqual(requests, [{ game, checkRef: ref }])
        assert.equal(warning(), 'Build #1 · no restore point')
        assert.match(header.querySelector('.cs-b-pill').textContent, /Built · up to date/)
      })
      await click('Builds', header)
      await settle()
      assert.match(view.node.querySelector('.cs-b-brow').textContent, /no restore point/)
      await key('keydown', 'Escape')
      listing = { ok: true, builds: [{ id: '10', buildRefs: [ref], reason: 'build', at: 1000 }] }
      await click('Builds', header)
      await settle()
      check('refreshing the menu clears the warning when the exact reference is available', () => {
        assert.equal(warning(), undefined)
        assert.equal(view.node.querySelectorAll('.cs-b-brow').length, 1)
        assert.doesNotMatch(view.node.querySelector('.cs-b-brow').textContent, /no restore point/)
      })
      await key('keydown', 'Escape')
      listing = { ok: false, error: 'Unavailable' }
      await click('Builds', header)
      await settle()
      check('a failed lookup never claims a snapshot is missing', () => {
        assert.equal(warning(), undefined)
        assert.doesNotMatch(view.node.querySelector('.cs-b-brow').textContent, /no restore point/)
      })
      const panel = view.node.querySelector('.cs-b-builds[role="dialog"]')
      assert.ok(view.node.ownerDocument.activeElement === panel)
      assert.match(panel.querySelector('[role="alert"]').textContent, /Could not load saved builds/)
      listing = { ok: true, builds: [
        { id: '10', buildRefs: [ref], reason: 'build', at: 1000 },
        { id: '11', reason: 'build', at: 2000 },
        { id: '12', reason: 'build', at: 2100 }
      ] }
      await click('Retry', panel)
      await settle()
      check('retry refreshes the open list and distinguishes snapshots saved in the same second', () => {
        assert.deepEqual(requests.at(-1), { game, stored: null })
        assert.ok(!panel.querySelector('[role="alert"]'))
        const [latest, newer, older] = panel.querySelectorAll('.cs-b-brow')
        assert.doesNotMatch(latest.textContent, /no restore point/)
        assert.match(newer.querySelector('small').textContent, / · 1 of 2$/)
        assert.match(older.querySelector('small').textContent, / · 2 of 2$/)
        assert.notEqual(newer.querySelector('button').getAttribute('aria-label'), older.querySelector('button').getAttribute('aria-label'))
      })
      await key('keydown', 'Escape')
      check('Escape returns focus to Builds', () => {
        assert.ok(!view.node.querySelector('.cs-b-builds'))
        assert.equal(view.node.ownerDocument.activeElement.getAttribute('aria-label'), 'Builds 1')
      })
      await click('Builds', header)
      await settle()
      await click('Restore', view.node.querySelectorAll('.cs-b-brow')[1])
      assert.match(view.node.querySelector('.cs-b-builds').textContent, /Restore snapshot/)
      scenario.games = answered({ ...scenario.games.data, games: [{ ...scenario.games.data.games[0], session: null }] })
      await view.rerender()
      await settle()
      check('removing a conversation clears the confirmation and keeps the same saved files available', () => {
        assert.deepEqual(requests.at(-1), { game, stored: null })
        assert.doesNotMatch(view.node.querySelector('.cs-b-builds').textContent, /Restore snapshot|Cancel/)
        const rows = view.node.querySelectorAll('.cs-b-brow')
        assert.equal(rows.length, 3)
        assert.ok([...rows].every(row => row.querySelector('button').disabled === false && !row.querySelector('.cs-b-bn')))
      })
      await view.close()
    }
  },
  {
    name: 'page-build-saved-snapshot',
    body: async ({ buildScenario, scenario, page, click, settle, mount, check, answered }) => {
      const game = 'fff666fff666'
      const savedAt = Date.UTC(2025, 4, 4, 12, 32, 10)
      const snapshot = String(savedAt)
      const backupAt = savedAt + 1000
      const backup = String(backupAt)
      const ref = 'd'.repeat(32)
      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Frog Post', source: true, projectRoot: '/home/u/games/FrogPost',
        kind: 'gbstudio', state: 'changed', rom: null, webExport: false, thumb: null, session: null }] })
      const calls = []
      scenario.byMethod['plugin.hermretro.builds'] = params => {
        calls.push(['builds', params])
        return { ok: true, builds: [
          { id: backup, at: backupAt, reason: 'before-restore', builds: [] },
          { id: snapshot, at: savedAt, reason: 'build', builds: [], buildRefs: [ref, 'e'.repeat(32)] }
        ] }
      }
      scenario.byMethod['plugin.hermretro.build_restore'] = params => {
        calls.push(['restore', params])
        return { ok: true, restored: snapshot, backup: '52', changed: 2, removed: 1 }
      }
      scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
      scenario.byMethod['session.create'] = params => {
        calls.push(['create', params])
        return { session_id: 'rt-frog', stored_session_id: 'st-frog', info: { model: params.model, provider: params.provider }, messages: [] }
      }
      scenario.byMethod['plugin.hermretro.build'] = params => {
        calls.push([params.action, params])
        return { ok: true }
      }
      scenario.byMethod['prompt.submit'] = params => {
        calls.push(['submit', params])
        return { status: 'queued' }
      }

      const view = await mount(page)
      await settle(100)
      await click('Builds', view.node.querySelector('.cs-b-head'))
      await settle(25)
      const [backupRow, row] = view.node.querySelectorAll('.cs-b-brow')
      const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
      const date = dateFormat.format(savedAt)
      check('an unbound game lists a reused modern snapshot once by date without attaching it to a build', () => {
        assert.deepEqual(calls, [['builds', { game, stored: null }]])
        assert.equal(view.node.querySelectorAll('.cs-b-brow').length, 2)
        assert.match(row.textContent, /^Saved snapshot/)
        assert.equal(row.querySelector('small').textContent, date)
        assert.equal(row.querySelector('button').disabled, false)
      })
      check('an unbound game lists its backup by date without exposing its storage ID', () => {
        assert.equal(backupRow.querySelector('small').textContent, dateFormat.format(backupAt))
        assert.equal(backupRow.querySelector('button').disabled, false)
      })

      await click('Restore', row)
      check('selecting the snapshot alone does not change project files or start a chat', () => {
        assert.deepEqual(calls.map(([step]) => step), ['builds'])
      })

      await click('Restore snapshot', row)
      await settle(25)
      check('a successful restore creates and binds a conversation for the rebuild', () => {
        const operations = calls.filter(([step]) => step !== 'builds')
        assert.deepEqual(operations.map(([step]) => step), ['restore', 'prepare', 'create', 'bind', 'submit'])
        assert.deepEqual(operations[0][1], { game, id: snapshot, buildRef: ref })
        assert.deepEqual(operations[3][1], { action: 'bind', game, stored: 'st-frog' })
        assert.equal(operations[4][1].session_id, 'rt-frog')
        assert.ok(operations[4][1].text.includes(`saved snapshot from ${date}`))
        assert.ok(!operations[4][1].text.includes(snapshot))
      })
      await view.close()
    }
  }
])
