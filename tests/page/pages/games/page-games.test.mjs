import assert from 'node:assert/strict'

import { frogPost } from '../../frog-post-fixture.mjs'
import { gamesStudio, libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-games',
    body: async helpers => {
      const { act, ctx, dom, scenario, text, click, tab, currentTab, settle, button, key, typeInto, check, answered, complete, notLoaded } = helpers
      const { games, studio } = await gamesStudio(helpers)
      await tab('Games')
      // A game's card by its title (games-fixture.mjs: the fixture's orders differ, so never by position).
      const cards = () => [...dom.window.document.querySelectorAll('.cs-gcard')]
      const cardFor = title => cards().find(card => card.textContent.includes(title)) ?? assert.fail(`no card for ${title}`)
      check('Games shows each game as the real cartridge with its title screen, state and meta, plus a blank cartridge last', () => {
        assert.equal(cards().length, 5, 'four games and the blank cartridge')
        const comet = cardFor('Comet Drift'), robo = cardFor('Robo Run')
        assert.equal(comet.querySelector('.cs-cart .slot img').getAttribute('src'), 'data:image/png;base64,AAAA')
        assert.match(comet.textContent, /Ready/); assert.doesNotMatch(comet.textContent, /GB Studio/)
        assert.match(comet.querySelector('.cs-gline').getAttribute('title'), /256 KB/)
        assert.match(comet.querySelector('.cs-split .main').textContent, /^Play$/)
        assert.match(robo.textContent, /Build failed/); assert.match(robo.querySelector('.cs-split .main').textContent, /Fix in chat/)
        assert.match(robo.textContent, /212 tiles/)
        const actions = comet.querySelector('.cs-split')
        assert.deepEqual([...actions.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.textContent), ['Play', 'More for Comet Drift', 'Edit', 'Share'])
        assert.ok(actions.querySelector('.main').nextElementSibling === actions.querySelector('.caret'), 'the arrow adjoins the primary action')
        assert.equal(actions.querySelector('.caret').getAttribute('aria-expanded'), 'false')
        assert.ok(!dom.window.document.querySelector('.cs-dev'), 'no hardware strip above a full shelf')
        assert.match(cardFor('Ace Arena').textContent, /never built/)
        assert.ok(!comet.querySelector('.cs-gline').textContent.includes('Layout'), 'a game in the layout has no tag')
        const layoutTag = [...cardFor('Old Orbit').querySelectorAll('.cs-gst')].find(tag => tag.textContent === 'Layout')
        assert.ok(layoutTag?.classList.contains('warn'), 'a warning shows the Layout tag')
        assert.equal(layoutTag.getAttribute('title'), 'notes.txt is not part of the game layout; it stays local.', 'the tag says what is wrong')
        const sameId = [...cardFor('Old Orbit').querySelectorAll('.cs-gst')].find(tag => tag.textContent === 'Same id')
        assert.equal(sameId?.getAttribute('title'), '/home/u/ChromaticGames/OldOrbitCopy', 'a shared id names the other folder')
        assert.ok(![...comet.querySelectorAll('.cs-gst')].some(tag => tag.textContent === 'Same id'), 'a game with its own id has no tag')
        assert.match(cards().at(-1).textContent, /Blank cartridge/)
      })
      const opensNewGame = async (label, scope, name) => {
        scenario.storage.buildSelected = games[0].id
        scenario.calls.length = 0; scenario.inserted.length = 0
        await click(label, scope)
        check(`${name} opens Build's New Game form without starting a chat`, () => {
          assert.equal(currentTab(), 'Build')
          assert.equal(scenario.storage.buildSelected, 'new')
          const form = dom.window.document.querySelector('.cs-b-new')
          assert.ok(form?.querySelector('textarea[aria-label="Your game idea"]'), 'the new idea box is shown')
          assert.ok(!form.querySelector('[aria-label="How to start"]'))
          assert.equal(form.querySelector('.cs-b-send').getAttribute('aria-label'), 'Start building')
          assert.ok(!scenario.calls.flat().some(value => ['newChat', 'session.create', 'session.load', 'prompt.submit'].includes(value)))
          assert.equal(scenario.inserted.length, 0)
        })
        await tab('Games')
      }
      await opensNewGame('New game', dom.window.document.querySelector('.cs-page-head'), 'The shelf header')
      await opensNewGame('New game', dom.window.document.querySelector('.cs-shelf'), 'The blank cartridge')
      {
        const initialStatus = scenario.status
        const initialGames = scenario.games
        const pending = { storedId: 'stored-from-shelf', name: 'Shelf game', exists: true }
        const idea = 'A frog runs a post office'
        scenario.models = { data: { provider: 'test', model: 'script', providers: [{ slug: 'test', authenticated: true, models: ['script'] }] } }
        scenario.byMethod['session.create'] = info => ({ info, session_id: 'runtime-from-shelf', stored_session_id: pending.storedId })
        scenario.byMethod['plugin.hermretro.build'] = () => {
          scenario.games = answered({ ...initialGames.data, pending: [pending] })
          return { ok: true }
        }
        scenario.byMethod['prompt.submit'] = { ok: true }
        scenario.byMethod['session.resume'] = { running: true, open_requests: [] }
        await click('New game', dom.window.document.querySelector('.cs-shelf'))
        await typeInto(dom.window.document.querySelector('.cs-b-new textarea'), idea)
        await act(async () => { dom.window.document.querySelector('.cs-b-new .cs-b-send').click() })
        await settle()
        check('a game started from the shelf is selected as its pending conversation', () => {
          assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
          assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
        })
        scenario.status = notLoaded
        await studio.rerender()
        check('losing the backend unmounts the current Build conversation, without leaving Build', () => {
          assert.equal(currentTab(), 'Build')
          assert.ok(dom.window.document.querySelector('.cs-b-user') === null, 'the transcript has no user message')
        })
        scenario.status = initialStatus
        await studio.rerender()
        check('the pending conversation returns after reconnect rather than replaying New Game', () => {
          assert.equal(currentTab(), 'Build')
          assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
          assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
        })
        const store = ctx.storage.set
        scenario.storage.buildSelected = games[0].id
        ctx.storage.set = (key, value) => {
          if (key === 'buildSelected') throw new Error('storage is read-only')
          store(key, value)
        }
        try {
          await tab('Build') // Re-selecting the active tab is not a new visit.
          scenario.status = notLoaded
          await studio.rerender()
          scenario.status = initialStatus
          await studio.rerender()
          check('reconnect keeps the current conversation even when storage still names a different game', () => {
            assert.equal(scenario.storage.buildSelected, games[0].id)
            assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
          })
        } finally {
          ctx.storage.set = store
        }
        await act(async () => { helpers.emit({ type: 'message.complete', session_id: 'runtime-from-shelf', payload: { text: 'Done.' } }) })
        scenario.byMethod['session.resume'] = { running: false, open_requests: [] }
        scenario.status = notLoaded
        await studio.rerender()
        scenario.games = initialGames // reconnect shows the cached library from before this game started
        scenario.status = initialStatus
        await studio.rerender()
        check('an idle pending conversation stays open when reconnect first shows a stale library', () => {
          assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
          assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
        })
        scenario.games = answered({ ...initialGames.data, pending: [pending] })
        await studio.rerender()
        check('the fresh library keeps the same pending conversation open', () => {
          assert.equal(dom.window.document.querySelector('.cs-b-user')?.textContent, idea)
          assert.equal(scenario.storage.buildSelected, `pending:${pending.storedId}`)
        })
        scenario.games = initialGames
        for (const method of ['session.create', 'plugin.hermretro.build', 'prompt.submit', 'session.resume']) delete scenario.byMethod[method]
        await tab('Games')
      }
      {
        const store = ctx.storage.set
        let attempted = false
        ctx.storage.set = (key, value) => {
          if (key === 'buildSelected') {
            attempted = true
            throw new Error('storage is read-only')
          }
          store(key, value)
        }
        try {
          scenario.storage.buildSelected = games[0].id
          await click('New game', dom.window.document.querySelector('.cs-shelf'))
          check('the blank cartridge still opens New Game when the previous selection cannot be overwritten', () => {
            assert.ok(attempted, 'the attempt to persist was made')
            assert.equal(scenario.storage.buildSelected, games[0].id)
            assert.equal(currentTab(), 'Build')
            assert.ok(dom.window.document.querySelector('.cs-b-new textarea'))
          })
        } finally {
          ctx.storage.set = store
        }
        await tab('Games')
      }
      scenario.revealed = null
      await click('Open games folder')
      check('the shelf shows the games folder and opens it', () => {
        assert.match(dom.window.document.querySelector('.cs-gfolder').textContent, /\/home\/u\/\.hermes\/hermretro\/games/)
        assert.equal(scenario.revealed, '/home/u/.hermes/hermretro/games')
      })
      const openGameMenu = async card => {
        await act(async () => { card.querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        return card.querySelector('.cs-gmenu')
      }
      const cometCard = () => cardFor('Comet Drift')
      check('the split arrow is closed until pressed', () => { assert.ok(!cometCard().querySelector('.cs-gmenu')) })
      {
        const menu = await openGameMenu(cometCard())
        check('without hardware tools Install can start setup in the menu and the header chip offers to set up the Chromatic', () => {
          const install = [...menu.querySelectorAll('button')].find(node => /Install on Chromatic/.test(node.textContent))
          assert.ok(!install.disabled)
          assert.doesNotMatch(menu.textContent, /Share/)
          assert.equal(cometCard().querySelector('.caret').getAttribute('aria-expanded'), 'true')
          assert.doesNotMatch(menu.textContent, /Open its chat/)
          assert.match(menu.textContent, /Show in folder/)
          assert.match(text(), /Emulator only · Set up my Chromatic/)
        })
        check('a short shelf keeps the menu below the sticky header on either side of the row', () => {
          const shelf = menu.closest('.cs-studio-scroll')
          const header = shelf.querySelector('.cs-top')
          const row = menu.closest('.cs-split')
          shelf.getBoundingClientRect = () => ({ top: 10, bottom: 410 })
          header.getBoundingClientRect = () => ({ bottom: 70 })
          try {
            row.getBoundingClientRect = () => ({ top: 210, bottom: 244 })
            dom.window.dispatchEvent(new dom.window.Event('resize'))
            assert.ok(!menu.classList.contains('above'))
            assert.equal(menu.style.maxHeight, '154px')
            row.getBoundingClientRect = () => ({ top: 300, bottom: 334 })
            shelf.dispatchEvent(new dom.window.Event('scroll'))
            assert.ok(menu.classList.contains('above'))
            assert.equal(menu.style.maxHeight, '218px')
          } finally {
            delete row.getBoundingClientRect
            delete header.getBoundingClientRect
            delete shelf.getBoundingClientRect
          }
        })
        await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape' })) })
        check('Escape closes the game menu and returns focus to the arrow', () => {
          assert.ok(!cometCard().querySelector('.cs-gmenu'))
          assert.ok(dom.window.document.activeElement === cometCard().querySelector('.caret'), 'the arrow has focus')
        })
      }
      {
        // A menu item's effect is checked here, in the host page's scenario: scenario.clipboard and scenario.notices
        // record what it copied and said (.agents/skills/hermretro-dev-page/references/adding.md#a-contribution-to-a-slot).
        const showFolder = async () => {
          const menu = await openGameMenu(cometCard())
          const folder = [...menu.querySelectorAll('button')].find(node => node.textContent === 'Show in folder')
          folder.focus()
          await act(async () => folder.click())
        }
        await showFolder()
        check('Show in folder closes the menu and returns focus to the same card’s arrow', () => {
          assert.equal(scenario.revealed, games.find(game => game.title === 'Comet Drift').projectRoot)
          assert.ok(!cometCard().querySelector('.cs-gmenu'))
          assert.ok(dom.window.document.activeElement === cometCard().querySelector('.caret'), 'the arrow has focus')
        })
        const reveal = ctx.os.revealPath
        const remote = Promise.withResolvers()
        ctx.os.revealPath = () => remote.promise
        scenario.clipboard.length = 0; scenario.notices.length = 0
        await showFolder()
        check('focus returns before the folder request finishes', () => {
          assert.ok(dom.window.document.activeElement === cometCard().querySelector('.caret'), 'the arrow has focus')
        })
        const next = cardFor('Robo Run').querySelector('.caret')
        next.focus()
        await act(async () => remote.resolve(false))
        ctx.os.revealPath = reveal
        check('a late folder result leaves focus on the next card', () => {
          assert.ok(dom.window.document.activeElement === next, 'the next card keeps focus')
        })
        check('Show in folder on a remote Hermes copies the folder path and says so', () => {
          assert.deepEqual(scenario.clipboard, ['/home/u/ChromaticGames/CometDrift'])
          assert.ok(scenario.notices.some(notice => /Its folder path is copied/.test(notice.message)))
        })
      }
      scenario.status = answered({ ...complete, hardware_enabled: true })
      await studio.rerender()
      scenario.calls.length = 0; scenario.inserted.length = 0
      const asked = []
      let discoveryTimeout = null
      scenario.byMethod['plugin.hermretro.device_install'] = params => {
        if (params.action === 'prepare') return { ok: true, hardware_enabled: true, download: null }
        asked.push(params)
        if (params.action === 'devices') {
          discoveryTimeout = scenario.timeoutByMethod['plugin.hermretro.device_install']
          return { ok: true, session: 'session-1', devices: [{ choice: '1', player: 1, location: '1-2.3' }], diagnostics: [{ code: 'CHROMATIC_PLAYER_AMBIGUOUS', message: 'Player 2 is used by more than one Chromatic.' }] }
        }
        if (params.action === 'confirm') {
          return { ok: true, confirm: 'confirm-1', title: 'Comet Drift', version: '0.1.0', device: { player: 1, location: '1-2.3' }, sizeBytes: 262144,
            sha256: 'ab'.repeat(32), lastFlashed: { gameVersion: '0.0.9', romSha256: 'cd'.repeat(32), device: { player: 1 } } }
        }
        if (params.action === 'flash') return { ok: true, record: { requestId: 'hermretro-page-9', phase: 'admitted', game: games[0].id, title: 'Comet Drift' } }
        return { ok: true, session: null, records: {} }
      }
      await click('Install on Chromatic', await openGameMenu(cometCard()))
      await settle()
      const flashDialog = () => dom.window.document.querySelector('[role="dialog"] .cs-flash')
      check('Install on Chromatic asks in its own dialog, with no chat; the one device found is chosen by itself, the scan\'s diagnostics still shown', () => {
        assert.equal(currentTab(), 'Games')
        assert.deepEqual(asked.map(params => params.action), ['devices', 'confirm'])
        assert.equal(asked[0].game, games.find(game => game.title === 'Comet Drift').id)
        assert.ok(!('romPath' in asked[0]), 'the page never names the ROM')
        assert.equal(discoveryTimeout, 120000, 'the scan is given past the default request budget')
        assert.deepEqual(asked[1], { action: 'confirm', session: 'session-1', choice: '1' })
        const shown = flashDialog()?.textContent ?? ''
        for (const fact of ['Comet Drift', '0.1.0', 'Player 1 · 1-2.3', '256 KB', 'ab'.repeat(32), 'Last flashed from this computer: 0.0.9 (Player 1)', 'This erases the game data on the cartridge, saves included.', 'Player 2 is used by more than one Chromatic.']) {
          assert.ok(shown.includes(fact), `the dialog names ${fact}`)
        }
        assert.ok(!scenario.calls.some(call => /openSession|newChat|insert/.test(call[0])), 'no chat and no agent turn')
      })
      await click('Install', flashDialog())
      await settle()
      check('Install sends that one confirmation, and the dialog closes', () => {
        assert.deepEqual(asked.find(params => params.action === 'flash'), { action: 'flash', session: 'session-1', confirm: 'confirm-1' })
        assert.ok(!flashDialog())
      })
      const comet = games.find(game => game.title === 'Comet Drift')
      scenario.deviceInstall = answered({ ok: true, session: null, records: { x: { requestId: 'hermretro-page-9', game: comet.id, title: 'Comet Drift', phase: 'settled', outcome: 'failed', error: 'device.program_failed' } } })
      await studio.rerender()
      await settle()
      check('a flash this page started that it first sees ended is told once, and its card says how it ended', () => {
        assert.equal(scenario.notices.filter(notice => /Install failed: device\.program_failed/.test(notice.message)).length, 1)
        assert.match(cometCard().textContent, /Install failed/)
      })
      await studio.rerender()
      check('and only once', () => { assert.equal(scenario.notices.filter(notice => /Install failed/.test(notice.message)).length, 1) })
      scenario.games = { isError: true, isFetching: false, error: Object.assign(new Error('unknown method'), { code: -32601 }) }
      await studio.rerender()
      check('a backend without the games RPC is reported honestly', () => { assert.match(text(), /cannot list your games yet/) })
      await opensNewGame('New game', dom.window.document, 'The library error action')
      scenario.games = answered({ games: [], device: { hardwareEnabled: true, skipped: false } })
      await studio.rerender()
      await opensNewGame('Create a new game', dom.window.document, 'The empty library action')
      await studio.close()
    }
  },
  {
    name: 'page-games-sections',
    body: async ({ act, answered, buildScenario, check, click, complete, dom, emit, mount, page, scenario, settle, tab }) => {
      const game = (id, title, fields = {}) => ({
        id, title, displayTitle: title, projectRoot: `/home/u/games/${title}`, kind: 'gbstudio', state: 'ready',
        rom: { sha256: `${id}-rom`, size: 131072, builtAt: 1 }, webExport: true, thumb: null, cover: false, chat: null, error: null,
        session: null, card: null, version: '0.1.0', job: null, install: null, section: 'mine', source: true, flash: { ok: true },
        deviceOp: null, ...fields
      })
      const INSTALL = { source: 'https://github.com/someone/game', ref: 'main', commit: 'c'.repeat(40), edited: false, repair: false, previous: null,
        update: { available: false, version: '0.1.0', remoteVersion: null } }
      const MINE = game('aaa111aaa111', 'Mine', { session: { storedId: 'st-mine', thisProfile: true, exists: true } })
      const REMIX = game('bbb222bbb222', 'Remix', { imported: true })
      const ALONE = game('ccc333ccc333', 'Alone', { section: 'downloaded', source: false, install: { ...INSTALL, mode: 'game' } })
      const BOTH = game('ddd444ddd444', 'Both', { section: 'downloaded', install: { ...INSTALL, mode: 'game+source' } })
      const flashing = (fields = {}) => ({ requestId: 'hermretro-page-1', game: ALONE.id, title: 'Alone', phase: 'admitted', outcome: null, stage: 'write', ...fields })
      buildScenario()
      scenario.storage.page = 'games'
      scenario.status = answered({ ...complete, hardware_enabled: true })
      const library = games => answered({ ok: true, games, unavailable: [], pending: [], device: { hardwareEnabled: true, skipped: false } })
      scenario.games = library([MINE, REMIX, ALONE, BOTH])
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      scenario.gameUpdates = answered({ ok: true, checking: false })
      const shelf = await mount(page)
      await settle()
      const doc = dom.window.document
      const section = label => doc.querySelector(`section[aria-label="${label}"]`)
      const titles = label => [...section(label).querySelectorAll('.cs-gcard h3')].map(node => node.textContent)
      const cardOf = title => [...doc.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === title)
      const menu = async title => {
        await act(async () => { cardOf(title).querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        return cardOf(title).querySelector('.cs-gmenu')
      }
      const rows = async title => [...(await menu(title)).querySelectorAll('button')].map(node => node.querySelector('span')?.textContent)
      const closeMenu = async () => { await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) }) }

      check('My games holds the games of the user\'s own, a remix too, then the blank cartridge; Downloaded the downloaded ones', () => {
        assert.equal(section('My games').querySelector('h3').textContent, 'My games')
        assert.deepEqual(titles('My games'), ['Mine', 'Remix', 'Blank cartridge'])
        assert.equal(section('Downloaded').querySelector('h3').textContent, 'Downloaded')
        assert.deepEqual(titles('Downloaded'), ['Alone', 'Both'])
      })

      const remix = await rows('Remix')
      await closeMenu()
      check('a playable remix has Play and Edit without sharing imported source', () => {
        const actions = cardOf('Remix').querySelector('.cs-split')
        assert.equal(actions.querySelector('.main').textContent, 'Play')
        assert.equal(actions.querySelector('.secondary').textContent, 'Edit')
        assert.doesNotMatch(actions.textContent, /Share/)
        assert.ok(!remix.includes('Share') && !remix.includes('Open its chat'))
      })

      const alone = await rows('Alone')
      await closeMenu()
      const both = await rows('Both')
      await closeMenu()
      check('a game without its source has no chat on its card: no Open its chat, no cover art', () => {
        assert.doesNotMatch(cardOf('Alone').querySelector('.cs-split').textContent, /Edit|Share/)
        assert.ok(!alone.includes('Open its chat'), alone.join(', '))
        assert.ok(!alone.includes('Make cover art'))
        assert.ok(alone.includes('Install on Chromatic') && alone.includes('Delete'))
        assert.ok(both.includes('Open its chat') && both.includes('Make cover art'))
      })

      const unbuilt = { state: 'unbuilt', rom: null, webExport: false }
      scenario.games = library([MINE, { ...REMIX, ...unbuilt }, { ...ALONE, ...unbuilt }, BOTH])
      await shelf.rerender()
      const unbuiltMenu = await rows('Remix')
      await closeMenu()
      check('an unbuilt remix offers one Edit action and keeps Build ROM in More', () => {
        const actions = cardOf('Remix').querySelector('.cs-split')
        assert.equal(actions.querySelector('.main').textContent, 'Edit')
        assert.ok(!actions.querySelector('.secondary:not(.caret)'))
        assert.ok(unbuiltMenu.includes('Build ROM') && !unbuiltMenu.includes('Open its chat'))
      })
      check('with no ROM, a game without its source offers no Build in chat', () => {
        const main = cardOf('Alone').querySelector('.cs-split .main')
        assert.equal(main.textContent, 'Play')
        assert.ok(main.disabled)
      })

      await click('Edit', cardOf('Remix'))
      await settle()
      check('Edit opens the unbuilt remix on Build', () => {
        assert.equal(scenario.storage.buildSelected, REMIX.id)
        assert.equal(doc.querySelector('.cs-b-sw h2')?.textContent, REMIX.title)
      })
      await tab('Games')

      const plans = {
        [ALONE.id]: { ok: true, choices: [{ part: 'everything', ok: true }], trash: { ok: true }, chats: [], kept: [], busy: false, revision: 'rev-alone',
          filesRevision: 'alone', source: false, saves: true, previous: false },
        [BOTH.id]: { ok: true, choices: [{ part: 'game', ok: true }, { part: 'source', ok: false, code: 'NO_CHECKED_ROM' }, { part: 'everything', ok: true }],
          trash: { ok: true }, chats: [{ targets: ['own'] }, { targets: [] }], kept: [{ targets: ['shared'] }], busy: false, revision: 'rev-both',
          filesRevision: 'both', source: true, saves: true, previous: true }
      }
      const deletes = []
      scenario.byMethod['plugin.hermretro.game_delete'] = params => {
        if (params.action === 'plan') return plans[params.id]
        deletes.push(params)
        return { ok: true, job: { id: params.requestId, kind: 'delete', game: params.id, title: 'Both', state: 'running', step: 'checking' } }
      }
      const dialog = () => doc.querySelector('[role="dialog"] .cs-delete')
      const dialogButtons = () => [...dialog().querySelectorAll('button')].map(node => [node.textContent, node.disabled])
      const lists = () => [...dialog().querySelectorAll('section')].map(row => [row.querySelector('h4').textContent, ...[...row.querySelectorAll('li')].map(item => item.textContent)])
      await click('Delete', await menu('Both'))
      await settle()
      check('Delete defaults to the ROM and shows only what that choice moves', () => {
        assert.equal(dialog().querySelector('h2').textContent, 'Delete Both?')
        assert.deepEqual(dialogButtons(), [['ROM', false], ['Source', false], ['Everything', false], ['Cancel', false], ['Delete ROM', false]])
        assert.equal(dialog().querySelector('[aria-pressed=true]').textContent, 'ROM')
        assert.deepEqual(lists(), [['Moved to Trash', 'ROM and build files', 'Previous version']])
      })
      await click('Source', dialog())
      check('a blocked choice can be inspected, with a visible reason and no way to confirm it', () => {
        assert.deepEqual(dialogButtons().at(-1), ['Delete source', true])
        assert.equal(dialog().querySelector('[role=status]').textContent, 'Its checked ROM is gone')
        assert.deepEqual(lists(), [
          ['Permanently deleted', 'Build history', 'Image versions', '1 chat'],
          ['Moved to Trash', 'Project files', 'Previous version']
        ])
      })
      await click('Everything', dialog())
      check('only a whole delete removes progress, and changing the selection never starts the job', () => {
        assert.deepEqual(dialogButtons().at(-1), ['Delete everything', false])
        assert.deepEqual(lists(), [
          ['Permanently deleted', 'Saved progress and backups', 'Build history', 'Image versions', '1 chat'],
          ['Moved to Trash', 'Game folder', 'Previous version']
        ])
        assert.equal(deletes.length, 0)
      })
      await click('ROM', dialog())
      await click('Delete ROM', dialog())
      await settle()
      check('a choice starts the delete as a job with the plan\'s revision, and the dialog closes', () => {
        assert.equal(deletes.length, 1)
        assert.deepEqual({ ...deletes[0], requestId: undefined }, { action: 'delete', id: BOTH.id, part: 'game', revision: 'rev-both', requestId: undefined })
        assert.ok(typeof deletes[0].requestId === 'string' && deletes[0].requestId.length > 8, 'its own request id')
        assert.ok(!dialog())
        assert.match(cardOf('Both').textContent, /Deleting…/)
      })
      await click('Delete', await menu('Alone'))
      await settle()
      check('a game with one choice says Delete', () => { assert.deepEqual(dialogButtons(), [['Cancel', false], ['Delete', false]]) })
      check('only the game folder goes to Trash, and no source history is advertised for a standalone ROM', () => {
        assert.deepEqual(lists(), [['Permanently deleted', 'Saved progress and backups'], ['Moved to Trash', 'Game folder']])
      })
      await click('Cancel', dialog())
      plans[ALONE.id] = { ...plans[ALONE.id], trash: { ok: false, code: 'NO_TRASH', error: 'none' } }
      await click('Delete', await menu('Alone'))
      await settle()
      check('with no usable trash every choice is disabled', () => {
        assert.deepEqual(dialogButtons(), [['Cancel', false], ['Delete', true]])
        assert.equal(dialog().querySelector('[role=status]').textContent, 'No trash for this folder')
      })
      await click('Cancel', dialog())
      plans[ALONE.id] = { ...plans[ALONE.id], trash: { ok: true }, busy: true }
      await click('Delete', await menu('Alone'))
      await settle()
      check('a busy game can be checked again from the dialog', () => {
        assert.deepEqual(dialogButtons(), [['Cancel', false], ['Check again', false], ['Delete', true]])
        assert.equal(dialog().querySelector('[role=status]').textContent, 'Game in use')
      })
      plans[ALONE.id] = { ...plans[ALONE.id], busy: false, saves: false, revision: 'new' }
      await click('Check again', dialog())
      await settle()
      check('a fresh review replaces the old list and still needs confirmation', () => {
        assert.deepEqual(lists(), [['Moved to Trash', 'Game folder']])
        assert.deepEqual(dialogButtons(), [['Cancel', false], ['Delete', false]])
        assert.equal(deletes.length, 1)
      })
      await click('Cancel', dialog())
      plans[ALONE.id] = { ...plans[ALONE.id], revision: null }
      await click('Delete', await menu('Alone'))
      await settle()
      check('an incomplete review cannot start a delete', () => {
        assert.ok(!dialog())
        assert.match(scenario.notices.at(-1).message, /Reload HermRetro/)
        assert.equal(deletes.length, 1)
      })
      await act(async () => { emit({ type: 'plugin.hermretro.job', payload: { id: deletes[0].requestId, kind: 'delete', game: BOTH.id, title: 'Both', state: 'failed', error: { ok: false, code: 'CHATS_LEFT', error: '1 of its chats could not be deleted. Delete them from the sidebar.', part: 'source', trashed: ['/p'], deleted: [], left: ['c'] } } }) })
      check('a delete that failed is told once, with its sentence', () => {
        assert.ok(scenario.notices.some(notice => notice.kind === 'error' && /could not be deleted/.test(notice.message)))
      })

      scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: flashing() }, BOTH])
      scenario.deviceInstall = answered({ ok: true, session: { game: ALONE.id, state: 'flashing' }, records: { x: flashing() } })
      await shelf.rerender()
      const deviceQuery = () => scenario.queries.filter(query => query.key === 'deviceInstall').at(-1)
      check('a write shows on its card and keeps the card busy; the page reads its status every second', () => {
        assert.match(cardOf('Alone').textContent, /Installing on Chromatic… \(write\)/)
        assert.ok([...doc.querySelectorAll('[aria-live="polite"]')].some(node => /Alone: Installing on Chromatic/.test(node.textContent)), 'announced')
        assert.ok(cardOf('Alone').querySelector('.cs-split .caret').disabled)
        assert.equal(deviceQuery().enabled, true)
        assert.equal(deviceQuery().refetchInterval({ state: { data: scenario.deviceInstall.data } }), 1000)
      })
      const settled = flashing({ phase: 'settled', outcome: 'succeeded', stage: null })
      scenario.deviceInstall = answered({ ok: true, session: null, records: { x: settled } })
      scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: settled }, BOTH])
      await shelf.rerender()
      await settle()
      check('its end is told once, and its card says so', () => {
        assert.equal(scenario.notices.filter(notice => /Installed on Chromatic: Alone/.test(notice.message)).length, 1)
        assert.doesNotMatch(cardOf('Alone').textContent, /Installing/)
        assert.match(cardOf('Alone').textContent, /Installed on Chromatic/)
      })
      await shelf.rerender()
      check('and only once', () => { assert.equal(scenario.notices.filter(notice => /Installed on Chromatic/.test(notice.message)).length, 1) })

      const unknown = flashing({ phase: 'settled', outcome: 'unknown', stage: null, requestId: 'hermretro-page-2' })
      scenario.deviceInstall = answered({ ok: true, session: null, records: { x: unknown } })
      scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: unknown }, BOTH])
      await shelf.rerender()
      const checks = []
      scenario.byMethod['plugin.hermretro.device_install'] = params => {
        checks.push(params)
        return { ok: true, record: { ...unknown, outcome: 'failed', error: 'device.program_failed' } }
      }
      const unknownRows = await rows('Alone')
      check('an unknown outcome says so and offers Check; every other action stays', () => {
        assert.match(cardOf('Alone').textContent, /Install outcome unknown/)
        assert.ok(unknownRows.includes('Check') && unknownRows.includes('Install on Chromatic') && unknownRows.includes('Delete'))
      })
      await click('Check', cardOf('Alone').querySelector('.cs-gmenu'))
      await settle()
      check('Check asks the backend again and tells what it found', () => {
        assert.deepEqual(checks, [{ action: 'check', game: ALONE.id }])
        assert.ok(scenario.notices.some(notice => /Install failed: device.program_failed/.test(notice.message)))
      })
      await shelf.close()

      // A reload during a write, or a delete: the shelf's records show them again.
      scenario.deviceInstall = undefined
      scenario.games = library([MINE, REMIX, { ...ALONE, deviceOp: flashing() }, { ...BOTH, job: { id: 'job-9', kind: 'delete', game: BOTH.id, title: 'Both', state: 'running', step: 'deleting' } }])
      const again = await mount(page)
      await settle()
      check('after a reload the write and the delete show again, and the write is followed', () => {
        assert.match(cardOf('Alone').textContent, /Installing on Chromatic/)
        assert.match(cardOf('Both').textContent, /Deleting…/)
        assert.equal(deviceQuery().enabled, true)
      })
      await again.close()
    }
  },
  {
    name: 'page-games-build-rom',
    body: async ({ answered, buildScenario, check, click, mount, page, scenario, settle }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const game = frogPost({ kind: 'gbdk', session: null, state: 'unbuilt', rom: null, webExport: false })
      scenario.games = answered({ games: [game], device: { hardwareEnabled: false, skipped: true } })
      const shelf = await mount(page)
      await settle()
      await click('Build', shelf.node.querySelector('.cs-gcard .cs-split'))
      await settle()
      check('Build requests a tested cartridge for Full Custom', () => {
        const prompt = shelf.node.querySelector('textarea[aria-label="Message Hermes"]').value
        assert.match(prompt, /Frog Post.*playtest its ROM/)
        assert.doesNotMatch(prompt, /web player|web export/i)
      })
      await shelf.close()
    }
  },
  {
    name: 'page-games-cover-art',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle }) => {
      buildScenario()
      // The game card on the Games page: cover art, tagline and genres; a game without one offers to make it.
      scenario.games = answered({ games: [
        frogPost({ session: null, card: null, cover: false }),
        { id: 'ccc333ccc333', title: 'Comet', displayTitle: 'Comet Drift', source: true, projectRoot: '/home/u/games/Comet', kind: 'gbstudio', state: 'ready',
          rom: { sha256: 'r1' }, webExport: true, imageVersion: 'comet-cover', cover: true, chat: null, error: null, session: null,
          card: { title: 'Comet Drift', tagline: 'Dodge comets in a tiny ship.', description: 'Fly through three comet belts.', genres: ['Arcade', 'Action'],
            tags: [], controls: {}, complete: true, missing: [], hasCover: true } }], device: { hardwareEnabled: false, skipped: true } })
      scenario.gameImage = key => key[3] === 'ccc333ccc333' ? answered({ ok: true, thumb: 'data:image/png;base64,COVER', cover: true }) : undefined
      scenario.storage.page = 'games'
      const shelf = await mount(page)
      await settle()
      const cards = () => [...shelf.node.querySelectorAll('.cs-gcard')]
      check('a game with a card shows its cover, display title, tagline and genres, and no Make cover art', () => {
        const comet = cards().find(node => /Comet Drift/.test(node.textContent))
        assert.equal(comet.querySelector('.cs-cart img').getAttribute('alt'), 'Comet Drift cover art')
        assert.equal(comet.querySelector('.cs-gtag').textContent, 'Dodge comets in a tiny ship.')
        assert.match(comet.querySelector('.cs-gtag').getAttribute('title'), /Arcade · Action/)
        assert.ok(!comet.querySelector('.nocover'))
      })
      {
        const comet = cards().find(node => /Comet Drift/.test(node.textContent))
        await act(async () => { comet.querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        check('a game with a complete card has no Make cover art in its menu', () => { assert.ok(!/Make cover art/.test(comet.querySelector('.cs-gmenu').textContent)) })
        await act(async () => { dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape' })) })
      }
      const frog = () => cards().find(node => /Frog Post/.test(node.textContent))
      await act(async () => { frog().querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      check('a game without a card offers Make cover art in its menu', () => { assert.ok(/Make cover art/.test(frog().querySelector('.cs-gmenu').textContent)) })
      await click('Make cover art', frog().querySelector('.cs-gmenu'))
      await settle()
      check('Make cover art opens that game on Build with the request in its message box, not sent', () => {
        assert.equal(shelf.node.querySelector('.cs-b-sw h2')?.textContent, 'Frog Post')
        assert.match(shelf.node.querySelector('textarea[aria-label="Message Hermes"]').value, /160x144 pixel-art cover.*chromatic_game_info/)
      })
      await shelf.close()
    }
  },
  {
    name: 'page-games-visible-images',
    body: async ({ act, answered, buildScenario, check, mount, page, scenario, tab }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const targets = new Set()
      let visible
      globalThis.IntersectionObserver = class {
        constructor(callback) { visible = (target, isIntersecting) => callback([{ target, isIntersecting }]) }
        observe(node) { targets.add(node) }
        unobserve(node) { targets.delete(node) }
        disconnect() { targets.clear() }
      }

      const [comet, robo] = libraryGames(1000).map(({ thumb, ...game }) => ({ ...game, imageVersion: 'first' }))
      const shelf = (version = 'first') => answered({ ok: true, games: [{ ...comet, imageVersion: version }, robo] })
      scenario.games = shelf()
      scenario.byMethod['plugin.hermretro.games'] = () => scenario.games.data
      const studio = await mount(page)
      const card = name => [...studio.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === name)
      const artwork = id => scenario.queries.filter(query => query.key === 'gameImage' && query.queryKey[3] === id).at(-1)
      const cometButton = card(comet.title).querySelector('.cs-cart')
      const roboButton = card(robo.title).querySelector('.cs-cart')
      await scenario.fns.games()
      check('the shelf asks for summaries and leaves offscreen artwork disabled', () => {
        assert.deepEqual(scenario.paramsByMethod['plugin.hermretro.games'], { summary: true })
        assert.ok(targets.has(cometButton) && targets.has(roboButton))
        assert.equal(artwork(comet.id).enabled, false)
        assert.equal(artwork(robo.id).enabled, false)
      })

      check('a card says nothing about its picture before it was asked for', () => assert.ok(cometButton.querySelector('.ph small') === null, 'no note yet'))
      await act(async () => visible(cometButton, true))
      check('entering the viewport enables artwork for just that game version', () => {
        assert.equal(artwork(comet.id).enabled, true)
        assert.equal(artwork(comet.id).queryKey[4], 'first')
        assert.equal(artwork(robo.id).enabled, false)
      })

      scenario.gameImage = key => key[3] === comet.id && key[4] === 'first'
        ? answered({ ok: true, thumb: 'data:image/png;base64,COVER', cover: true })
        : undefined
      await studio.rerender()
      check('the visible cover is displayed using the actual image kind', () => {
        assert.equal(cometButton.querySelector('img').alt, 'Comet Drift cover art')
        assert.equal(cometButton.querySelector('img').className, 'late', 'a picture that was waited for fades in')
        assert.ok(roboButton.querySelector('img') === null, 'Robo has no visible image')
      })

      await act(async () => visible(cometButton, false))
      scenario.games = shelf('second')
      await studio.rerender()
      check('an external artwork change invalidates its cache key and waits until the cartridge is visible again', () => {
        assert.equal(artwork(comet.id).queryKey[4], 'second')
        assert.equal(artwork(comet.id).enabled, false)
        assert.ok(cometButton.querySelector('img') === null, 'Comet has no visible image')
      })
      await tab('Emulator')
      check('leaving Games releases its image observers', () => assert.equal(targets.size, 0))
      await studio.close()
    }
  }
])
