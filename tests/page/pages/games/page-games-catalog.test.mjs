import assert from 'node:assert/strict'

import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-games-catalog',
    body: async ({ act, answered, buildScenario, check, click, mount, page, scenario }) => {
      buildScenario()
      scenario.storage.page = 'games'
      scenario.connectionId = 'original-gateway'
      scenario.byMethod['plugin.hermretro.status'] = scenario.status.data
      const [comet, , , orbit] = libraryGames(1000)
      const unchecked = { ...orbit, state: 'unchecked', webExport: false, rom: null }
      let catalog = answered({ ok: true, games: [comet, unchecked], unavailable: [], pending: [] })
      scenario.games = key => key.at(-1) === 'catalog' ? catalog : undefined
      const studio = await mount(page)
      const connected = answered(await scenario.fns.status())
      scenario.status = connected
      await studio.rerender()
      const card = [...studio.node.querySelectorAll('article.cs-gcard')]
        .find(node => node.querySelector('h3')?.textContent === orbit.title)

      check('the Games catalog offers Play for an unchecked card without claiming its build is ready', () => {
        assert.equal(card.querySelector('.main').disabled, false)
        assert.doesNotMatch(card.querySelector('.cs-gline').textContent, /Ready|never built/i)
        const reads = scenario.queries.filter(query => query.key === 'games' && query.enabled)
        assert.ok(reads.length > 0 && reads.every(query => query.queryKey.at(-1) === 'catalog'))
      })
      const method = 'plugin.hermretro.games'
      scenario.byMethod[method] = () => catalog.data
      const active = scenario.queries.findLast(query => query.key === 'games' && query.enabled)
      await scenario.queryFns.get(JSON.stringify(active.queryKey))()
      check('the Games query asks the gateway for the catalog', () => {
        assert.deepEqual(scenario.paramsByMethod[method], { summary: true, catalog: true, initial: true })
      })
      await click('Play', card)
      const playerKey = () => scenario.queries.findLast(query => query.key === 'player').queryKey
      const opening = playerKey()
      check('the unchecked card opens the right game through the ordinary player and status requests', () => {
        assert.equal(scenario.storage.emulatorGame, orbit.id)
        assert.equal(scenario.queries.findLast(query => query.key === 'player').enabled, true)
        assert.equal(scenario.queries.findLast(query => query.key === 'gameBuildStatus').queryKey[3], orbit.id)
      })
      catalog = answered({ ...catalog.data, games: [{ ...comet, title: 'Comet Drift 2' }, unchecked] })
      await studio.rerender()
      check('a catalog refresh of another card preserves the selected Play request', () => {
        assert.deepEqual(playerKey(), opening)
      })
      scenario.player = { isError: true, error: new Error('Player unavailable') }
      await studio.rerender()
      await click('Refresh')
      check('retrying Play still has the catalog selection while build status is pending', () => {
        assert.equal(playerKey()[2], orbit.id)
        assert.notDeepEqual(playerKey(), opening)
      })

      for (const [state, unavailable] of [
        ['pending', { isPending: true }],
        ['failed', { isError: true, error: new Error('Status timed out') }]
      ]) {
        scenario.status = unavailable
        await studio.rerender()
        scenario.status = connected
        await studio.rerender()
        check(`Play resumes on the same gateway after a ${state} status read`, () => {
          assert.equal(playerKey()[2], orbit.id)
          assert.equal(scenario.queries.findLast(query => query.key === 'player').enabled, true)
        })
      }

      await act(async () => { scenario.connectionId = 'different-gateway' })
      await studio.rerender()
      scenario.status = answered(await scenario.fns.status())
      await studio.rerender()
      check('a gateway change clears the catalog selection seed', () => {
        assert.equal(playerKey()[2], null)
      })
      await act(async () => { scenario.connectionId = 'original-gateway' })
      await studio.rerender()
      scenario.status = answered(await scenario.fns.status())
      await studio.rerender()
      check('returning to the original catalog does not revive the old Play request', () => {
        const restored = scenario.queries.findLast(query => query.key === 'games' && query.queryKey.at(-1) === 'catalog')
        assert.deepEqual(restored.queryKey, active.queryKey)
        assert.equal(scenario.storage.emulatorGame, orbit.id)
        assert.equal(playerKey()[2], null)
      })
      await studio.close()
    }
  },
  {
    name: 'page-games-catalog-removal', liveQueries: ['games'],
    body: async ({ act, answered, buildScenario, check, complete, emit, mount, page, scenario, settle }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const route = { profile: 'hermretro', targetProfile: 'hermretro', connectionId: 'catalog-gateway' }
      scenario.connectionId = route.connectionId
      scenario.routes = [route]
      scenario.status = { isPending: true }
      const status = 'plugin.hermretro.status'
      const games = 'plugin.hermretro.games'
      scenario.byMethod[status] = { ...complete, profile: { ...complete.profile, name: 'default', is_studio: false } }
      scenario.byMethod[games] = () => assert.fail('The catalog must use the confirmed Studio route')
      const [game] = libraryGames(1000)
      const first = Promise.withResolvers()
      const second = Promise.withResolvers()
      const requests = []
      scenario.requestProfileHook = (target, method, params) => {
        if (method === status) return complete
        if (method !== games) return null
        requests.push([target.connectionId, params])
        return requests.length === 1 ? first.promise : second.promise
      }

      const studio = await mount(page)
      scenario.status = answered(await scenario.fns.status())
      await studio.rerender()
      await settle()
      const catalogRequest = [route.connectionId, { summary: true, catalog: true, initial: true }]
      assert.deepEqual(requests, [catalogRequest])
      await act(async () => emit({
        type: 'plugin.hermretro.job',
        payload: { id: 'remove-pending-catalog', kind: 'delete', game: game.id, state: 'succeeded', result: { part: 'everything' } }
      }))
      await settle()
      await act(async () => first.resolve({ ok: true, games: [game] }))
      await settle()
      check('a deletion replaces the pending catalog request and discards its late response', () => {
        assert.equal(studio.node.querySelector('.cs-gcard h3')?.textContent, undefined)
        assert.deepEqual(requests, [catalogRequest, catalogRequest])
      })
      await act(async () => second.resolve({ ok: true, games: [] }))
      await settle()
      check('the replacement catalog shows the confirmed empty shelf', () => {
        assert.match(studio.node.textContent, /No games yet/)
      })
      await studio.close()
    }
  },
  {
    name: 'page-games-first-cards', liveQueries: ['games'],
    body: async ({ act, buildScenario, check, click, mount, page, scenario, settle, tab }) => {
      buildScenario()
      scenario.storage.page = 'games'
      scenario.byMethod['plugin.hermretro.status'] = scenario.status.data
      const [first, second] = libraryGames(1000)
      const recovery = '/games/.hermretro-installs/recovered/Orbit-20261229T190055Z'
      const all = Promise.withResolvers()
      const reads = []
      scenario.byMethod['plugin.hermretro.games'] = params => {
        reads.push(params)
        return params.initial ? { ok: true, games: [first], partial: true, recoveryFolders: [recovery] } : all.promise
      }
      const studio = await mount(page)
      await settle()
      const titles = () => [...studio.node.querySelectorAll('.cs-gcard h3')].map(node => node.textContent)
      check('shows first cards before the full shelf arrives without publishing a final count', () => {
        assert.deepEqual(reads, [{ summary: true, catalog: true, initial: true }, { summary: true, catalog: true }])
        assert.ok(titles().includes(first.title))
        assert.equal(studio.node.querySelector('.cs-library-count').getAttribute('aria-busy'), 'true')
      })
      await click('Open recovery folder')
      check('an interrupted update is recoverable while the rest of the catalog loads', () => {
        assert.equal(scenario.revealed, recovery)
        assert.equal(studio.node.querySelectorAll('.cs-gfolder[role="alert"]').length, 1)
      })
      await click('Play', studio.node.querySelector('article.cs-gcard'))
      check('a game on the first shelf can launch before the rest of the library responds', () => {
        const player = scenario.queries.findLast(query => query.key === 'player')
        assert.equal(player.enabled, true)
        assert.equal(player.queryKey[2], first.id)
      })
      await tab('Games')
      await act(async () => all.resolve({ ok: true, games: [first, second], unavailable: [], recoveryFolders: [] }))
      await settle()
      check('the full shelf replaces the preview and supplies the count', () => {
        assert.ok(titles().includes(second.title))
        assert.equal(studio.node.querySelector('.cs-gfolder[role="alert"]'), null)
        assert.equal(studio.node.querySelector('.cs-library-count').textContent, '2')
      })
      await studio.close()
    }
  },
  ...['cards', 'recovery only'].map(view => ({
    name: 'page-games-failed-catalog ' + view, liveQueries: ['games'],
    body: async ({ act, buildScenario, check, click, mount, page, scenario, settle }) => {
      buildScenario()
      scenario.storage.page = 'games'
      scenario.byMethod['plugin.hermretro.status'] = scenario.status.data
      const [first, second] = libraryGames(1000)
      const games = view === 'cards' ? [first] : []
      const recovery = '/games/.hermretro-installs/recovered/Orbit-20261229T190055Z'
      const retry = Promise.withResolvers()
      const reads = []
      scenario.byMethod['plugin.hermretro.games'] = params => {
        reads.push(params)
        if (params.initial) return { ok: true, games, partial: true, recoveryFolders: [recovery] }
        if (reads.length === 2) return { ok: false, error: 'Catalog unavailable' }
        return retry.promise
      }
      const studio = await mount(page)
      await settle()
      const folder = () => studio.node.querySelector('.cs-gfolder[role="alert"]')
      const firstCard = () => studio.node.querySelector('[data-shelf-id="' + first.id + '"]')
      check('a failed complete read keeps the local preview without publishing a partial catalog', () => {
        assert.match(studio.node.textContent, /Catalog unavailable/)
        assert.doesNotMatch(studio.node.textContent, /No games yet/)
        assert.equal(Boolean(firstCard()), games.length > 0)
        assert.ok(folder())
        const cached = scenario.queryClient.getQueriesData({ queryKey: ['hermretro', 'games'] })
        assert.ok(cached.length && cached.every(([, data]) => data === undefined))
      })
      await click('Open recovery folder')
      assert.equal(scenario.revealed, recovery)
      await click('Retry')
      await settle()
      check('Retry keeps the recovery action available and requests only the complete shelf', () => {
        assert.ok(folder())
        assert.equal(Boolean(firstCard()), games.length > 0)
        assert.deepEqual(reads.map(params => Boolean(params.initial)), [true, false, false])
      })
      await act(async () => retry.resolve({ ok: true, games: [second], recoveryFolders: [] }))
      await settle()
      check('a successful retry replaces the preview and clears resolved recovery folders', () => {
        assert.equal(firstCard(), null)
        assert.equal(folder(), null)
        assert.equal(studio.node.querySelector('.cs-library-count').textContent, '1')
        assert.doesNotMatch(studio.node.textContent, /Catalog unavailable/)
      })
      await studio.close()
    }
  })),
  {
    name: 'page-games-removed',
    body: async ({ act, answered, buildScenario, check, complete, emit, mount, page, scenario, settle, tab }) => {
      // A delete that ends while Build is on screen, not the Games page.
      // Build shows the game's own chat, open.
      const open = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, projectRoot: '/g/Comet', kind: 'gbstudio', state: 'ready', rom: null,
        webExport: false, thumb: null, chat: null, error: null, session: { storedId: 'st-comet', thisProfile: true, exists: true } }
      buildScenario({ selected: open.id })
      scenario.games = answered({ ok: true, games: [open], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })
      let shown = await mount(page)
      await settle()
      const resumed = () => scenario.calls.filter(call => call[0] === 'request' && call[1] === 'session.resume').length
      check('Build opens the game\'s chat', () => { assert.equal(resumed(), 1) })
      const reread = () => scenario.invalidated.filter(key => Array.isArray(key) && ['games', 'gameBuildStatus'].includes(key[1])).map(key => key[1])
      const job = (id, fields) => ({ type: 'plugin.hermretro.job', payload: { id, kind: 'delete', game: 'aaa111aaa111', title: 'Comet Drift', ...fields } })

      scenario.invalidated.length = 0
      await act(async () => { emit(job('job-1', { state: 'running', step: 'deleting' })) })
      await act(async () => { emit(job('job-1', { state: 'succeeded', result: { part: 'everything', trashed: ['/g/Comet'], deleted: ['st-comet'], kept: [] } })) })
      check('a delete that finished while Build is shown reads the library and the build status again', () => {
        assert.ok(reread().includes('games') && reread().includes('gameBuildStatus'), reread().join(', '))
      })
      await shown.rerender()
      await settle()
      check('and Build, whose library still names the deleted chat, does not open it again', () => { assert.equal(resumed(), 1) })

      scenario.invalidated.length = 0
      await act(async () => { emit(job('job-2', { state: 'running', step: 'deleting' })) })
      await act(async () => {
        emit(job('job-2', { state: 'failed', error: { ok: false, code: 'TRASH_FAILED', error: 'It could not be moved.', part: 'everything', trashed: ['/g/.hermretro-installs/previous/x'] } }))
      })
      check('so does one that failed after moving something', () => { assert.ok(reread().includes('games'), reread().join(', ')) })

      // Its install on Chromatic settled while Games was shown, then the game was deleted and installed again into the
      // same folder: the same library id, and no flash record on the shelf.
      const settled = { requestId: 'hermretro-page-1', game: 'aaa111aaa111', title: 'Comet Drift', phase: 'settled', outcome: 'succeeded', stage: null }
      const comet = { id: 'aaa111aaa111', title: 'Comet Drift', displayTitle: 'Comet Drift', projectRoot: '/g/Comet', kind: 'gbstudio', state: 'ready',
        rom: { sha256: 'c-rom', size: 131072, builtAt: 1 }, webExport: true, thumb: null, cover: false, chat: null, error: null, session: null, card: null,
        version: '0.1.0', job: null, install: { mode: 'game' }, section: 'downloaded', source: false, flash: { ok: true }, deviceOp: null }
      const shelf = deviceOp => answered({ ok: true, games: [{ ...comet, deviceOp }], unavailable: [], pending: [], device: { hardwareEnabled: true, skipped: false } })
      scenario.status = answered({ ...complete, hardware_enabled: true })
      scenario.games = shelf(settled)
      let cachedUnder = null // the status read is cached under the key it was read with, as the query client keeps it
      scenario.deviceInstall = key => {
        cachedUnder ??= JSON.stringify(key)
        return JSON.stringify(key) === cachedUnder ? answered({ ok: true, session: null, records: { x: settled } }) : undefined
      }
      await tab('Games')
      await settle()
      const card = () => [...shown.node.querySelectorAll('.cs-gcard')].find(node => node.querySelector('h3')?.textContent === 'Comet Drift')?.textContent ?? ''
      check('its card says it was installed on Chromatic', () => { assert.match(card(), /Installed on Chromatic/) })
      await shown.close() // the user went to a Hermes chat: the Studio is not mounted when the delete ends
      await act(async () => { emit(job('job-3', { state: 'succeeded', result: { part: 'everything', trashed: ['/g/Comet'], deleted: [], kept: [] } })) })
      scenario.games = shelf(null)
      shown = await mount(page)
      await settle()
      check('installed again after a delete that ended with the Studio closed, its card is there with none of the deleted copy\'s install', () => {
        assert.equal(card() !== '', true)
        assert.equal(/Installed on Chromatic|Install outcome|Check/.test(card()), false, card())
      })
      await shown.close()
    }
  },
  {
    name: 'page-games-unavailable',
    body: async ({ answered, buildScenario, check, click, ctx, hides, mount, page, scenario, shows, tab }) => {
      const id = 'aaa111aaa111'
      const game = { id, state: 'ready', title: 'Comet Drift', source: true }
      const failure = 'Could not read the game library.'
      const method = 'plugin.hermretro.games'
      buildScenario({ selected: id })
      scenario.storage.emulatorGame = id
      scenario.byMethod[method] = { ok: false, games: [], error: failure }
      const studio = await mount(page)
      const result = await scenario.fns.games().catch(error => ({ error, isError: true }))
      scenario.games = result.isError ? result : answered(result)
      await studio.rerender()
      check('the Build page reports a failed library read and keeps the remembered game', () => {
        shows(failure)
        assert.equal(scenario.storage.buildSelected, id)
      })

      await tab('Games')
      check('a failed library read uses the shelf error instead of its empty state', () => {
        shows(failure)
        hides('No games yet')
      })
      await tab('Emulator')
      check('the Emulator reports a library failure while waiting for a remembered game', () => {
        shows(failure)
        assert.equal(scenario.storage.emulatorGame, id)
      })

      const loaded = { ok: true, games: [game], unavailable: [], pending: [] }
      scenario.byMethod[method] = loaded
      scenario.games = answered(await scenario.fns.games())
      await tab('Build')
      check('the remembered game opens once the library is readable', () => {
        shows('Comet Drift')
        hides(failure)
        assert.equal(scenario.storage.buildSelected, id)
      })

      scenario.games = { ...result, data: loaded }
      await studio.rerender()
      check('a failed refresh leaves the cached Build game open', () => {
        shows('Comet Drift')
        shows(failure)
        assert.equal(scenario.storage.buildSelected, id)
      })

      const partial = { ok: true, games: [], unavailable: [id], pending: [] }
      scenario.games = answered(partial)
      await studio.rerender()
      check('an unavailable game on a successful shelf keeps its Build selection and shows an error', () => {
        shows('Could not read the selected game.')
        hides('Reading your games')
        assert.equal(scenario.storage.buildSelected, id)
      })

      scenario.games = answered(loaded)
      await studio.rerender()
      check('the selected game reopens when the shelf recovers', () => {
        shows('Comet Drift')
        hides('Could not read the selected game.')
        assert.equal(scenario.storage.buildSelected, id)
      })

      scenario.games = { ...result, data: loaded }
      await tab('Games')
      check('a failed refresh leaves the cached shelf visible with the error', () => {
        shows('Comet Drift')
        shows(failure)
      })

      const partialFailure = 'Some games could not be read.'
      scenario.games = answered({ ...loaded, unavailable: ['bbb222bbb222'] })
      await studio.rerender()
      check('a partial shelf read keeps the available cards and shows the read error', () => {
        shows('Comet Drift')
        shows(partialFailure)
        assert.equal(studio.node.querySelector('[role="alert"]')?.textContent, partialFailure)
      })
      scenario.games = answered(partial)
      await studio.rerender()
      check('a shelf of unreadable games shows the read error instead of the empty state', () => {
        shows(partialFailure)
        hides('No games yet')
      })

      const recoveryFolders = ['/games/.hermretro-installs/recovered/Comet-1', '/games/.hermretro-installs/recovered/Orbit-20261229T190055Z-2']
      scenario.games = answered({ ...partial, recoveryFolders })
      await studio.rerender()
      const folders = () => studio.node.querySelectorAll('.cs-gfolder[role="alert"]')
      check('each interrupted change stays visible even on an unreadable shelf', () => {
        assert.equal(folders().length, 2)
        shows('Game recovery needed')
        shows('Comet-1')
        const time = new Date('2026-12-29T19:00:55Z').toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
        shows(`Orbit · ${time} (2)`)
        assert.equal(folders()[1].querySelector('[title]').title, recoveryFolders[1])
      })
      await click('Open recovery folder', folders()[1])
      check('the folder action targets the chosen recovery', () => {
        assert.equal(scenario.revealed, recoveryFolders[1])
      })
      scenario.games = answered({ ...loaded, recoveryFolders: [recoveryFolders[0]] })
      await studio.rerender()
      const reveal = ctx.os.revealPath
      ctx.os.revealPath = async () => false
      await click('Open recovery folder')
      ctx.os.revealPath = reveal
      check('a remote shelf copies the full recovery path and still shows playable games', () => {
        assert.equal(scenario.clipboard.at(-1), recoveryFolders[0])
        shows('Comet Drift')
        hides('Orbit · ')
      })
      scenario.games = answered({ ...loaded, games: [], recoveryFolders })
      await studio.rerender()
      check('an interrupted game alone does not look like a fresh library', () => {
        assert.equal(folders().length, 2)
        hides('No games yet')
      })

      scenario.games = answered({ ok: true, games: [], unavailable: [], pending: [] })
      await studio.rerender()
      check('a successful empty library shows the empty state', () => {
        shows('No games yet')
        hides('Game recovery needed')
        assert.equal(Boolean(studio.node.querySelector('.cs-empty')), true, 'in the layout that sets the instructions beside the artwork')
        hides(partialFailure)
      })
      await tab('Build')
      check('a successful read confirming removal can reset the selection', () => {
        assert.equal(scenario.storage.buildSelected, 'new')
      })
      await studio.close()
    }
  }
])
