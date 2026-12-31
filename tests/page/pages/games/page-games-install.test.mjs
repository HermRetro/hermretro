import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

async function addFromGitHub(click, shelf) {
  await click('Add game', shelf.node)
  await click('Download from GitHub', shelf.node.ownerDocument.querySelector('.cs-download'))
}

await runScenarios([
  {
    name: 'page-games-install',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, typeInto }) => {
      // Every RPC of the downloaded games goes to the hermretro profile only (callStudioOnly).


      const SOURCE = { canonical: 'https://github.com/someone/space-game', url: 'https://github.com/someone/space-game', ref: 'main', subdir: null }
      const COMMIT = 'a'.repeat(40)
      const READ = {
        ok: true, source: SOURCE, commit: COMMIT, title: 'Space Game', id: 'ab'.repeat(16), version: '0.2.0', author: 'Someone',
        licence: 'MIT', mode: 'game+source', cover: 'data:image/png;base64,COVER', containsCode: true, plugins: ['plugins/fx.c'],
        modes: { game: { ok: true, problems: [], size: 131072 }, 'game+source': { ok: false, problems: [{ code: 'NO_SOURCE', path: 'project', message: "The game's project/ folder is missing." }], size: 140000 } },
        problems: [], warnings: [], alreadyInstalled: [], conflict: null
      }
      const installed = (extra = {}) => ({
        id: 'ddd444ddd444', title: 'Comet Drift', displayTitle: 'Comet Drift', source: true, projectRoot: '/home/u/games/Comet', kind: 'gbstudio', state: 'ready',
        rom: { sha256: 'r1', size: 131072, builtAt: 1 }, webExport: true, thumb: null, cover: false, chat: null, error: null, session: null, card: null,
        version: '0.0.1', job: null,
        install: { source: SOURCE.canonical, ref: 'main', commit: 'c'.repeat(40), mode: 'game', edited: false, repair: false, previous: null,
          update: { available: false, version: '0.0.1', remoteVersion: null }, ...extra }
      })
      const job = (fields = {}) => ({ id: 'job-1', kind: 'update', game: 'ddd444ddd444', title: 'Comet Drift', state: 'running', step: 'fetching', ...fields })
      buildScenario()
      scenario.storage.page = 'games'
      scenario.games = answered({ ok: true, games: [installed()], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      scenario.gameUpdates = answered({ ok: true, checking: false })
      const shelf = await mount(page)
      await settle()
      const doc = dom.window.document
      const section = () => doc.querySelector('section[aria-label="Downloaded"]')
      const modal = () => doc.querySelector('.cs-download')
      const field = () => modal().querySelector('input[aria-label="Game link"]')
      const button = (label, scope = doc) => [...scope.querySelectorAll('button')].find(node => node.textContent === label)
      const comet = () => [...doc.querySelectorAll('.cs-shelf .cs-gcard')].find(node => /Comet Drift/.test(node.textContent))
      const menu = async () => {
        await act(async () => { comet().querySelector('.cs-split .caret').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
        return comet().querySelector('.cs-gmenu')
      }
      const tell = async payload => { await act(async () => { emit({ type: 'plugin.hermretro.job', payload }) }) }
      const sent = method => scenario.paramsByMethod[`plugin.hermretro.${method}`]

      await addFromGitHub(click, shelf)
      const preview = async () => {
        if (!modal()) await addFromGitHub(click, shelf)
        if (!field()) await click('Edit', modal())
        if (!field().value) await typeInto(field(), 'someone/space-game')
        await click('Preview', modal())
      }
      const shelfReads = () => scenario.invalidated.filter(key => key?.[1] === 'games').length
      const readsBeforeCheck = shelfReads()
      await scenario.fns.gameUpdates()
      check('hourly checks use only the anonymous update method', () => {
        assert.equal(shelfReads(), readsBeforeCheck)
        assert.deepEqual(sent('game_check_updates'), {})
        assert.equal(sent('game_updates'), undefined)
      })
      check('Add game opens a dialog and the check starts when the page opens', () => {
        assert.ok(modal().querySelector('h2').textContent === 'Add game')
        assert.ok(section().querySelector('h3') === null)
        assert.equal(field().getAttribute('placeholder'), 'https://github.com/owner/game')
        assert.ok(button('Preview', modal()).disabled, 'nothing to read yet')
        const updates = scenario.queries.find(query => query.key === 'gameUpdates')
        assert.equal(updates.enabled, true)
        assert.equal(updates.staleTime, 15 * 60_000)
        assert.equal(updates.gcTime, updates.staleTime)
        assert.equal(updates.refetchInterval, 3_600_000)
      })

      // Reading: only the reply to the latest press, for the link still in the field, is kept.
      const replies = []
      scenario.byMethod['plugin.hermretro.game_inspect'] = params => new Promise(resolve => replies.push({ params, resolve }))
      await typeInto(field(), 'someone/old-game')
      await preview()
      check('Read says it is reading', () => assert.ok(button('Reading…', modal())?.disabled))
      await typeInto(field(), 'someone/space-game')
      await preview()
      await act(async () => { replies[1].resolve(READ) })
      await act(async () => { replies[0].resolve({ ...READ, title: 'Old Game' }) })
      await settle()
      const review = () => modal()?.querySelector('.cs-share-game') ? modal() : null
      check('the review card shows what the latest Read found, and a late answer to an earlier one is dropped', () => {
        assert.deepEqual(replies[1].params, { previewLink: 'someone/space-game' })
        assert.equal(review().querySelector('h3').textContent, 'Space Game')
        assert.doesNotMatch(review().textContent, /Old Game/)
        assert.equal(review().querySelector('.cs-cart img').getAttribute('src'), 'data:image/png;base64,COVER')
        assert.ok(review().querySelector('.cs-share-modal .cs-share-header .cs-share-heading'))
        assert.match(review().querySelector('.cs-share-title').textContent, /Someone · v0.2.0MIT/)
        assert.equal(review().querySelector('.cs-share-review code').textContent, '128 KB')
        assert.deepEqual([...review().querySelectorAll('.cs-dl-findings li')].map(item => item.textContent), ["The game's project/ folder is missing."])
        assert.ok(!button('Download game', review()).disabled)
        assert.ok(button('Game + Source', review()) === undefined, 'no source choice for a broken project')
        assert.ok(button('Cancel', review()))
      })

      await click('Edit', review())
      await typeInto(field(), 'someone/other-game')
      check('a review gives way when the field holds another link', () => assert.ok(review() === null, 'the review card is closed'))
      await typeInto(field(), 'someone/space-game')
      check('and stays gone when the field holds its link again: it is read again', () => assert.ok(review() === null, 'the review card is closed'))
      await preview()
      await act(async () => { replies.at(-1).resolve(READ) })
      await settle()

      scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'install', game: params.identity, title: params.title }) })
      await click('Download game', review())
      await settle()
      const installJob = sent('game_install')
      check('Install game starts a job for exactly what was read, its request id kept before it was sent', () => {
        assert.deepEqual({ ...installJob, requestId: undefined }, { reviewedSource: SOURCE, commit: COMMIT, mode: 'game', title: 'Space Game', identity: 'ab'.repeat(16), requestId: undefined })
        assert.ok(installJob.requestId && scenario.storage.gameJobs[installJob.requestId])
        assert.equal(scenario.calls.filter(([kind, method]) => kind === 'request' && method === 'plugin.hermretro.game_install').length, 1)
        assert.ok(button('Installing…', review())?.disabled)
        assert.ok(section().querySelector('.cs-gcard') === null, 'no second card while its review card shows it')
        assert.ok(!button('Cancel', review()).disabled)
        assert.match(section().querySelector('[aria-live="polite"]').textContent, /Space Game: Installing…/)
        assert.equal(scenario.queries.filter(query => query.key === 'gameJobs').at(-1).refetchInterval, 2_000, 'read every 2 s while it runs')
      })
      await click('Hide', review())
      check('dismissing the dialog keeps the install in sight', () => {
        assert.ok(review() === null, 'the review card is closed')
        assert.match(section().textContent, /Installing…/)
      })
      const search = shelf.node.querySelector('[aria-label="Search games"]')
      await typeInto(search, 'SPACE')
      check('matching an in-progress download keeps the card, count and empty state consistent', () => {
        assert.ok(section().querySelector('.cs-gcard'))
        assert.equal(shelf.node.querySelector('.cs-library-count').textContent, '1 / 2')
        assert.ok(!shelf.node.textContent.includes('No matching games'))
      })
      await typeInto(search, 'not here')
      check('an unrelated search hides the download card without stopping its progress announcement', () => {
        assert.ok(!section().querySelector('.cs-gcard'))
        assert.ok(shelf.node.textContent.includes('No matching games'))
        assert.match(section().querySelector('[aria-live]').textContent, /Space Game: Installing/)
      })
      await typeInto(search, '')
      await preview()
      await act(async () => { replies.at(-1).resolve(READ) })
      await settle()
      check('read again while it installs, the card shows the install and offers no second one', () => {
        assert.ok(button('Download game', review())?.disabled)
        assert.ok(button('Game + Source', review()) === undefined)
        assert.match(review().textContent, /Installing…/)
        assert.ok(section().querySelector('.cs-gcard') === null, 'one card for it')
      })
      await tell(job({ id: installJob.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'failed', step: null, error: { ok: false, code: 'SOURCE_MOVED', error: 'The game changed since it was read; read it again.' } }))
      await settle()
      check('an install this card did not start never decides it: its failure leaves the card\'s actions free', () => {
        assert.ok(!button('Download game', review()).disabled)
        assert.doesNotMatch(review().textContent, /Installing…/)
        assert.equal(scenario.storage.gameJobs[installJob.requestId], undefined, 'and it is no longer followed')
      })
      scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'install', game: params.identity, title: params.title }) })
      await click('Download game', review())
      await settle()
      const ownJob = sent('game_install')
      await tell(job({ id: ownJob.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'succeeded', step: null, result: { ok: true } }))
      await settle()
      check('its own install finished closes the review card, and it is no longer followed', () => {
        assert.ok(review() === null, 'the review card is closed')
        assert.equal(scenario.storage.gameJobs[ownJob.requestId], undefined)
      })

      // A link to a game already installed: Update or Installed, or the other source's refusal.
      scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({ ...READ, alreadyInstalled: [{ id: 'ddd444ddd444', root: '/home/u/games/Comet', title: 'Comet Drift', sameSource: true, mode: 'game', ref: 'main', commit: 'c'.repeat(40) }] })
      await preview()
      await settle()
      const tags = () => [...review().querySelectorAll('.dl-warn')].map(tag => tag.textContent)
      check('the same source at another commit offers Update, in the holder\'s mode and its size', () => {
        assert.ok(!button('Update', review()).disabled)
        assert.ok(button('Download game', review()) === undefined, 'an update does not offer Install game')
        assert.ok(!tags().includes('Contains code'), 'a game alone takes none of the code')
        assert.match(review().querySelector('.cs-share-title').textContent, /Someone · v0.2.0MIT/)
        assert.equal(review().querySelector('.cs-share-review code').textContent, '128 KB')
      })
      scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId }) })
      await click('Update', review())
      check('Update installs the reviewed commit over the holder, in its mode', () => {
        assert.equal(sent('game_install').holder, 'ddd444ddd444')
        assert.equal(sent('game_install').mode, 'game')
        assert.equal(sent('game_install').commit, COMMIT)
      })
      const reviewed = sent('game_install')
      await tell(job({ id: reviewed.requestId, state: 'needsChoice', step: null, choices: ['keep_mine', 'take_theirs', 'keep_both'], expect: { baseline: { commit: 'c'.repeat(40), mode: 'game' }, source: SOURCE, commit: COMMIT } }))
      await settle()
      const dialog = () => doc.querySelector('[role="dialog"]:not(:has(> .cs-download))')
      check('an edited game asks first: the dialog and its three choices', () => {
        assert.equal(dialog()?.querySelector('h2').textContent, 'You edited this game')
        assert.deepEqual([...dialog().querySelectorAll('button')].map(node => node.textContent), ['Keep mine', 'Take theirs', 'Keep both'])
        assert.ok(review() === null, 'the review card gave way to the choice')
      })
      await click('Take theirs', dialog())
      await settle()
      check('Take theirs sends the reviewed change again with the choice and what it was asked about', () => {
        const again = sent('game_install')
        assert.notEqual(again.requestId, reviewed.requestId)
        assert.equal(again.choice, 'take_theirs')
        assert.deepEqual(again.expect.source, SOURCE)
        assert.equal(again.holder, 'ddd444ddd444')
        assert.ok(dialog() === null, 'the dialog closes')
      })
      await tell(job({ id: sent('game_install').requestId, state: 'succeeded', step: null, result: { ok: true } }))

      // The same game from another source: Overwrite, Rename or Skip; Overwrite asks again with what it changes.
      const holder = { id: 'ddd444ddd444', title: 'Comet Drift', root: '/home/u/games/Comet', filesRevision: 'preview' }
      const changes = { deleted: ['notes.md', 'project/'], replaced: ['game.json'], added: ['LICENSE'] }
      scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({ ...READ, alreadyInstalled: [{ ...holder, sameSource: false }], conflict: { holder, changes: { game: changes, 'game+source': null }, rename: { title: 'Comet Drift (1)', taken: [{ id: 'ddd444ddd444', title: 'Comet Straße' }, { id: 'fff666fff666', title: 'Pixel Pals' }] } } })
      await preview()
      await settle()
      await click('Download game', review())
      await settle()
      const labels = () => [...dialog().querySelectorAll('button')].map(node => node.textContent)
      check('installing the same game from another source asks Overwrite, Rename or Skip', () => {
        assert.equal(dialog()?.querySelector('h2').textContent, 'You already have Comet Drift')
        assert.deepEqual(labels(), ['Overwrite', 'Rename', 'Skip'])
      })
      await click('Skip', dialog())
      await settle()
      check('Skip installs nothing', () => {
        assert.ok(dialog() === null, 'the dialog closes')
        assert.equal(sent('game_install').conflict, undefined)
      })
      scenario.byMethod['plugin.hermretro.game_install'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'install', game: params.identity, title: params.title }) })
      await click('Download game', review())
      await settle()
      await click('Rename', dialog())
      await settle()
      const title = () => dialog().querySelector('input[aria-label="Title"]')
      const rename = () => [...dialog().querySelectorAll('button')].find(node => node.textContent.startsWith('Rename'))
      check('Rename asks the title, starting from the suggested one, with no length that cuts it', () => {
        assert.equal(dialog().querySelector('h2').textContent, 'Rename')
        assert.equal(title().value, 'Comet Drift (1)')
        assert.equal(title().getAttribute('maxlength'), null)
        assert.deepEqual(labels(), ['Rename', 'Cancel'])
        assert.equal(sent('game_install').conflict, undefined)
      })
      const why = () => rename().querySelector('.cs-why')?.textContent
      await typeInto(title(), 'comet STRAẞE ')
      check('a title another library game has is refused, letter case aside as the backend compares it', () => {
        assert.ok(rename().disabled)
        assert.equal(why(), 'Taken')
      })
      await typeInto(title(), 'pixel pals')
      check('a title the Read found is taken, though the shelf has not caught up with it', () => assert.equal(why(), 'Taken'))
      await tell(job({ id: 'delete-0', kind: 'delete', game: 'fff666fff666', title: 'Pixel Pals', state: 'failed', step: null, error: { ok: false, part: 'everything', trashed: ['previous'], deleted: [] } }))
      check('a delete that stopped part way leaves the title taken', () => assert.equal(why(), 'Taken'))
      await tell(job({ id: 'delete-1', kind: 'delete', game: 'fff666fff666', title: 'Pixel Pals', state: 'succeeded', step: null, result: { ok: true, part: 'everything', deleted: [] } }))
      check('a title whose game was deleted since the Read is free', () => assert.ok(!rename().disabled))
      await typeInto(title(), '  ')
      check('an empty title is refused', () => assert.ok(rename().disabled))
      await typeInto(title(), ` ${'A'.repeat(59)}🎮 `)
      check('a title is measured trimmed, in characters', () => assert.ok(!rename().disabled))
      await typeInto(title(), 'A'.repeat(61))
      check('a title longer than a card allows is refused', () => assert.equal(why(), 'Too long'))
      await typeInto(title(), ' Comet Drift Again ')
      const enter = composing => act(async () => { title().dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', isComposing: composing, bubbles: true, cancelable: true })) })
      await enter(true)
      check('Enter while an input method composes installs nothing', () => assert.equal(sent('game_install').conflict, undefined))
      await enter(false)
      await settle()
      check('Enter installs beside the game you have, as the title typed', () => {
        assert.deepEqual(sent('game_install').conflict, { choice: 'rename', holder: 'ddd444ddd444', title: 'Comet Drift Again' })
        assert.equal(sent('game_install').mode, 'game')
        assert.ok(dialog() === null, 'the dialog closes')
      })
      const renamed = sent('game_install')
      await tell(job({ id: renamed.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'succeeded', step: null, result: { ok: true } }))
      await settle()

      await preview()
      await settle()
      const plan = { ok: true, choices: [{ part: 'everything', ok: true }], trash: { ok: true }, chats: [{ ids: ['s1'] }, { ids: ['s2'] }], kept: [], busy: false,
        revision: 'r'.repeat(64), filesRevision: 'changed', source: true, previous: true, saves: true }
      scenario.byMethod['plugin.hermretro.game_delete'] = () => plan
      await click('Download game', review())
      await settle()
      await click('Overwrite', dialog())
      await settle()
      check('an edit after preview requires a fresh comparison before overwrite', () => {
        assert.ok(!dialog())
        assert.equal(sent('game_install').requestId, renamed.requestId)
        assert.match(review().querySelector('[role="alert"]').textContent, /game changed/)
        assert.ok(!button('Download game', review()))
      })
      plan.filesRevision = holder.filesRevision
      plan.busy = true
      await click('Preview again', review())
      await settle()
      await click('Download game', review())
      await settle()
      await click('Overwrite', dialog())
      await settle()
      check('a busy original blocks Overwrite and offers a fresh review', () => {
        assert.deepEqual(labels(), ['Cancel', 'Check again', 'Overwrite'])
        assert.ok(button('Overwrite', dialog()).disabled)
        assert.equal(sent('game_install').requestId, renamed.requestId)
      })
      plan.busy = false
      await click('Check again', dialog())
      await settle()
      const listed = () => [...dialog().querySelectorAll('section')].map(part => [part.querySelector('h4').textContent, [...part.querySelectorAll('li')].map(item => item.textContent)])
      check('Overwrite asks again, with what goes, what is replaced and what is added', () => {
        assert.deepEqual(sent('game_delete'), { action: 'plan', id: 'ddd444ddd444' })
        assert.equal(dialog().querySelector('h2').textContent, 'Overwrite Comet Drift?')
        assert.deepEqual(listed(), [
          ['Permanently deleted', ['Saved progress and backups', 'Build history', 'Image versions', '2 chats']],
          ['Moved to Trash', ['Game folder', 'Previous version']],
          ['Removed files', ['notes.md', 'project/']], ['Replaced files', ['game.json']], ['Added files', ['LICENSE']]
        ])
        assert.deepEqual(labels(), ['Cancel', 'Overwrite'])
      })
      await click('Overwrite', dialog())
      await settle()
      const overwrote = sent('game_install')
      check('confirmed, Overwrite installs with the plan it showed', () => {
        assert.deepEqual(overwrote.conflict, { choice: 'overwrite', holder: 'ddd444ddd444', revision: 'r'.repeat(64) })
        assert.ok(dialog() === null, 'the dialog closes')
      })
      await tell(job({ id: overwrote.requestId, kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'succeeded', step: null,
        result: { ok: true, id: 'eee555eee555', root: '/home/u/games/Comet (1)', playable: true, replaced: { id: 'ddd444ddd444', deleted: ['s1', 's2'] }, warning: '1 of its chats could not be deleted.' } }))
      await settle()
      check('an install that overwrote a game tells what the delete left', () => {
        assert.ok(scenario.notices.some(note => note.kind === 'warning' && note.message === '1 of its chats could not be deleted.'))
        assert.ok(button('Play', modal()))
      })
      await click('Done', modal())

      const withSource = { ...READ, rom: { path: 'build/game.gbc', sizeBytes: 131072 }, modes: { ...READ.modes, 'game+source': { ok: true, problems: [], size: 140000 } } }
      scenario.byMethod['plugin.hermretro.game_inspect'] = () => withSource
      await preview()
      await settle()
      check('Game + Source is first and selected with its code warning and package size', () => {
        const choices = [...review().querySelectorAll('[aria-label=Contents] button')]
        assert.deepEqual(choices.map(button => button.textContent), ['Game + Source', 'Game only'])
        assert.equal(choices[0].getAttribute('aria-pressed'), 'true')
        assert.ok(!button('Download game + source', review()).disabled)
        assert.equal(review().querySelector('.cs-share-review code').textContent,'137 KB')
        assert.equal(review().querySelector('.dl-warn').title,'plugins/fx.c')
      })
      await click('Game only', review())
      check('Game only excludes the source size and code warning', () => {
        assert.equal(button('Game only',review()).getAttribute('aria-pressed'),'true')
        assert.equal(review().querySelector('.cs-share-review code').textContent,'128 KB')
        assert.ok(!review().querySelector('.dl-warn'), 'no code warning for Game only')
      })
      scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({ ...withSource, alreadyInstalled: [{ id: 'ddd444ddd444', sameSource: true, mode: 'game+source', ref: 'main', commit: 'c'.repeat(40) }] })
      await preview()
      await settle()
      check('an Update that takes the source says it contains code, with the size it installs', () => {
        assert.ok(!button('Update', review()).disabled)
        assert.ok(tags().includes('Contains code'))
        assert.equal(review().querySelector('.cs-share-review code').textContent,'137 KB')
      })
      await click('Cancel', review())

      // The shelf: update available, its versions, and the changes in the card's menu.
      scenario.games = answered({ ok: true, games: [installed({ update: { available: true, version: '0.0.1', remoteVersion: '0.0.2' }, previous: { version: '0.0.1', commit: 'b'.repeat(40) } })], unavailable: [], pending: [] })
      await shelf.rerender()
      check('Update available names both versions', () => assert.match(comet().querySelector('.cs-gline').textContent, /Update available: 0\.0\.1 → 0\.0\.2/))
      scenario.games = answered({ ok: true, games: [installed({ update: { available: true, version: '0.0.1', remoteVersion: null } })], unavailable: [], pending: [] })
      await shelf.rerender()
      check('a version the check could not read gives the plain tag', () => {
        assert.match(comet().querySelector('.cs-gline').textContent, /Update available$/)
      })
      scenario.games = answered({ ok: true, games: [installed({ update: { available: true, version: '0.0.1', remoteVersion: '0.0.2' }, previous: { version: '0.0.1', commit: 'b'.repeat(40) } })], unavailable: [], pending: [] })
      await shelf.rerender()
      scenario.byMethod['plugin.hermretro.game_update'] = params => ({ ok: true, job: job({ id: params.requestId }) })
      await click('Update', await menu())
      await settle()
      check('Update in the menu starts the game\'s update, and while it runs nothing on its card can be used', () => {
        assert.deepEqual(Object.keys(sent('game_update')).sort(), ['requestId', 'updateId'])
        assert.match(comet().querySelector('.cs-gline').textContent, /Updating…/)
        assert.ok(comet().querySelector('.cs-split .main').disabled && comet().querySelector('.cs-split .caret').disabled)
        assert.ok(comet().querySelector('.cs-cart').disabled, 'the cartridge does not play')
      })
      await tell(job({ id: sent('game_update').requestId, state: 'succeeded', step: null }))
      const advertised = { commit: 'b'.repeat(40), romSha256: 'e'.repeat(64) }
      const discoverGame = {
        ...installed({ origin: 'discover:123', repair: true, previous: { version: '0.0.1' }, update: { available: true, version: '0.0.1', remoteVersion: '0.0.2', advertised } }),
        displayTitle: 'Comet Drift (2)', card: { description: 'Steer through the stars.' }
      }
      scenario.games = answered({ ok: true, games: [discoverGame], unavailable: [], pending: [] })
      await shelf.rerender()
      const discoverMenu = await menu()
      check('cached Discover updates and repairs stay hidden with the flag off, leaving play and rollback', () => {
        assert.doesNotMatch(comet().querySelector('.cs-gline').textContent, /Update available/)
        assert.doesNotMatch(discoverMenu.textContent, /Update|Reinstall/)
        assert.match(discoverMenu.textContent, /Go back to 0.0.1/)
        assert.equal(comet().querySelector('.cs-cart').disabled, false)
      })
      scenario.status.data.flags = ['discover']
      await shelf.rerender()
      check('the open menu and cached badge follow the effective flag', () => {
        assert.match(comet().querySelector('.cs-gline').textContent, /Update available/)
        assert.match(discoverMenu.textContent, /Update.*Reinstall/)
      })
      check('a Discover card without a tagline shows its listing description', () => {
        assert.equal(comet().querySelector('.cs-gtag').textContent, discoverGame.card.description)
      })
      await click('Update', discoverMenu)
      await settle()
      const reviewUpdate = sent('game_update')
      check('Discover Update sends the commit and ROM seen on the shelf', () => {
        assert.equal(reviewUpdate.updateId, discoverGame.id)
        assert.deepEqual(reviewUpdate.advertised, advertised)
      })
      const saveReview = { ...advertised, baseline: { commit: 'c'.repeat(40), mode: 'game' }, saveWarning: 'compatibility', saveRevision: 'd'.repeat(64) }
      await tell(job({ id: reviewUpdate.requestId, state: 'needsChoice', step: null, expect: saveReview }))
      await settle()
      check('a save warning requires explicit confirmation even without local edits', () => {
        assert.match(dialog().querySelector('h2').textContent, /Comet Drift \(2\).*save may not work/)
        assert.deepEqual([...dialog().querySelectorAll('button')].map(node => node.textContent), ['Cancel', 'Update anyway'])
      })
      scenario.games = answered({ ok: true, games: [installed({ update: { available: true, advertised: { commit: 'f'.repeat(40), romSha256: '1'.repeat(64) } } })], unavailable: [], pending: [] })
      await shelf.rerender()
      await click('Update anyway', dialog())
      await settle()
      const updateJob = sent('game_update')
      assert.equal(updateJob.choice, 'take_theirs')
      assert.deepEqual(updateJob.expect, saveReview)
      assert.deepEqual(updateJob.advertised, advertised)
      scenario.notices.length = 0
      await tell(job({ id: updateJob.requestId, state: 'failed', step: null, error: { ok: false, code: 'RECOVERY_NEEDED', error: 'The update is in place, but the change could not finish. What it left is kept at /games/.hermretro-installs/recovered/Comet-1.' } }))
      await tell(job({ id: updateJob.requestId, state: 'failed', step: null, error: { ok: false, code: 'RECOVERY_NEEDED', error: 'again' } }))
      check('a failed change tells its sentence, with where its copy is, once', () => {
        assert.equal(scenario.notices.length, 1)
        assert.match(scenario.notices[0].message, /kept at \/games\/\.hermretro-installs\/recovered\/Comet-1/)
        assert.ok(!comet().querySelector('.cs-split .main').disabled)
      })
      scenario.games = answered({ ok: true, games: [{ ...installed({ previous: { version: '0.0.1', commit: 'b'.repeat(40) } }), job: job({ id: updateJob.requestId, state: 'failed', step: null }) }], unavailable: [], pending: [] })
      await shelf.rerender()
      scenario.byMethod['plugin.hermretro.game_go_back'] = params => ({ ok: true, job: job({ id: params.requestId, kind: 'go_back' }) })
      await click('Go back to 0.0.1', await menu())
      await settle()
      check('Go back starts the go back and says so on the card, though the shelf still holds the update that ended', () => {
        assert.ok(sent('game_go_back').requestId)
        assert.match(comet().querySelector('.cs-gline').textContent, /Going back…/)
        assert.ok(comet().querySelector('.cs-split .main').disabled && comet().querySelector('.cs-cart').disabled)
      })
      const goBack = sent('game_go_back')
      await tell(job({ id: goBack.requestId, kind: 'go_back', state: 'needsChoice', step: null, expect: { baseline: { commit: 'c'.repeat(40), mode: 'game' }, previous: 'b'.repeat(40), saveWarning: 'restore' } }))
      await settle()
      check('Go back warns before replacing current progress', () => {
        assert.match(dialog().querySelector('h2').textContent, /Comet Drift.*replace your current save/)
        assert.ok(button('Go back', dialog()))
      })
      scenario.games = answered({ ok: true, games: [installed({ commit: 'e'.repeat(40) })], unavailable: [], pending: [] })
      await shelf.rerender()
      await settle()
      check('the dialog closes by itself once the game changed since it asked', () => {
        assert.ok(dialog() === null, 'the dialog closes')
        assert.equal(scenario.storage.gameJobs[goBack.requestId], undefined)
      })

      scenario.games = answered({ ok: true, games: [installed({ previous: { version: null, commit: 'b'.repeat(40) }, repair: true })], unavailable: [], pending: [] })
      await shelf.rerender()
      {
        const items = [...(await menu()).querySelectorAll('button')].map(node => node.textContent)
        check('without a version the row is plain Go back, and a deleted ROM offers Reinstall', () => {
          assert.ok(items.includes('Go back') && items.includes('Reinstall'))
          assert.ok(!items.includes('Update'), 'no update seen')
        })
      }
      scenario.byMethod['plugin.hermretro.game_update'] = params => ({ ok: true, job: job({ id: params.requestId }) })
      await click('Reinstall', comet().querySelector('.cs-gmenu'))
      check('Reinstall asks for the same commit again', () => assert.equal(sent('game_update').repair, true))

      // An answer lost on the way: the job is read for by its id until it is found, or dropped by an answer asked after
      // its start that does not know it.
      await tell(job({ id: sent('game_update').requestId, state: 'succeeded', step: null }))
      scenario.byMethod['plugin.hermretro.game_update'] = () => { throw new Error('the connection dropped') }
      const jobsRead = () => scenario.queries.filter(query => query.key === 'gameJobs').at(-1)
      // game_jobs read through the page's own query, so each answer carries the time the page asked it.
      const askJobs = async jobs => {
        scenario.byMethod['plugin.hermretro.game_jobs'] = () => ({ ok: true, jobs })
        return answered(await scenario.fns.gameJobs())
      }
      const early = await askJobs([])
      await new Promise(resolve => setTimeout(resolve, 5))
      await click('Reinstall', await menu())
      await settle()
      const lost = sent('game_update').requestId
      check('a change whose answer was lost stays followed by its id, and game_jobs is read until it is known', () => {
        assert.ok(scenario.storage.gameJobs[lost])
        assert.equal(jobsRead().refetchInterval, 2_000)
      })
      scenario.gameJobs = early
      await shelf.rerender()
      check('an answer asked before the start was sent does not drop it', () => assert.ok(scenario.storage.gameJobs[lost]))
      scenario.notices.length = 0
      await new Promise(resolve => setTimeout(resolve, 5))
      scenario.gameJobs = await askJobs([job({ id: lost, state: 'failed', step: null, error: { ok: false, code: 'GAME_BUSY', error: 'This game is open in a conversation.' } })])
      await shelf.rerender()
      check('the job is found by its id, and its failure told', () => {
        assert.match(scenario.notices[0]?.message ?? '', /open in a conversation/)
        assert.equal(scenario.storage.gameJobs[lost], undefined)
      })
      await click('Reinstall', await menu())
      await settle()
      const unknown = sent('game_update').requestId
      await new Promise(resolve => setTimeout(resolve, 5))
      scenario.gameJobs = await askJobs([])
      await shelf.rerender()
      check('a job the gateway does not know (it restarted) is dropped', () => {
        assert.equal(scenario.storage.gameJobs[unknown], undefined)
        assert.equal(jobsRead().refetchInterval, false)
      })
    }
  },
  {
    name: 'page-games-install-discover-choices',
    body: async ({ answered, buildScenario, check, click, dom, render, scenario }) => {
      buildScenario()
      const game = 'ddd444ddd444'
      const baseline = { mode: 'game', commit: 'a'.repeat(40) }
      const origin = 'discover:123'
      const update = { method: 'plugin.hermretro.game_update', params: { updateId: game } }
      const install = { method: 'plugin.hermretro.game_install', params: { holder: game, reviewedSource: { url: origin } } }
      const back = { method: 'plugin.hermretro.game_go_back', params: { id: game } }
      const prompt = id => ({ id, kind: 'update', game, state: 'needsChoice', expect: { baseline, saveWarning: 'layout' } })
      const dialog = () => dom.window.document.querySelector('.cs-dl-choice')
      scenario.storage.page = 'games'
      scenario.status.data.flags = ['discover']
      scenario.storage.gameJobs = { update, install, back }
      scenario.games = answered({ ok: true, games: [
        { id: game, section: 'downloaded', title: 'Drift', state: 'ready', install: { ...baseline, origin } }
      ] })
      scenario.gameJobs = answered({ ok: true, jobs: [prompt('update'), prompt('install'), {
        ...prompt('back'), kind: 'go_back', expect: { baseline, previous: 'b'.repeat(40), saveWarning: 'restore' }
      }] })
      const full = scenario.games
      scenario.games = answered({ ok: true, partial: true, games: [{ id: 'abc123abc123', title: 'Early game', state: 'ready' }] })
      await render()
      check('a partial shelf keeps unanswered save decisions for games outside the first page', () => {
        assert.ok(!dialog())
        assert.ok(scenario.storage.gameJobs.update)
      })
      scenario.games = answered({ ...full.data, unavailable: ['abc123abc123'] })
      await render()
      check('an unrelated missing game never blocks a save decision for a known game', () => {
        assert.match(dialog().textContent, /Update anyway/)
      })
      scenario.games = full
      scenario.status.data.flags = []
      await render()
      check('disabling drops both Discover update prompts and keeps the local rollback choice', () => {
        assert.deepEqual(Object.keys(scenario.storage.gameJobs), ['back'])
        assert.match(dialog().textContent, /Go back and replace your current save/)
        assert.doesNotMatch(dialog().textContent, /Update anyway/)
      })
      await click('Cancel', dialog())
      scenario.status.data.flags = ['discover']
      await render()
      check('reenabling cannot replay a stale update confirmation', () => {
        assert.ok(!dialog())
        assert.equal(scenario.paramsByMethod['plugin.hermretro.game_update'], undefined)
        assert.equal(scenario.paramsByMethod['plugin.hermretro.game_install'], undefined)
      })
    }
  },
  {
    name: 'page-games-local-discover-label',
    body: async ({ answered, buildScenario, check, dom, render, scenario }) => {
      buildScenario()
      const game = 'ddd444ddd444'
      const baseline = { mode: 'game', commit: 'a'.repeat(40) }
      scenario.storage.page = 'games'
      scenario.status.data.flags = []
      scenario.storage.gameJobs = { local: { method: 'plugin.hermretro.game_install', params: { holder: game } } }
      scenario.games = answered({ ok: true, games: [
        { id: game, section: 'downloaded', title: 'Drift', state: 'ready', install: { ...baseline, local: true, origin: 'discover:demo.zip' } }
      ] })
      scenario.gameJobs = answered({ ok: true, jobs: [
        { id: 'local', kind: 'update', game, state: 'needsChoice', expect: { baseline, mode: 'game' } }
      ] })
      await render()
      check('a local filename beginning with discover: keeps its import prompt', () => {
        assert.ok(dom.window.document.querySelector('.cs-dl-choice'))
        assert.ok(scenario.storage.gameJobs.local)
      })
    }
  },
  {
    name: 'page-games-install-reload',
    body: async ({ answered, buildScenario, check, mount, page, scenario, settle }) => {
      // A reload of the Games page while a downloaded game's install runs: the page knows the job only by the request id it
      // kept in ctx.storage, finds it with game_jobs, and shows a card for it in Downloaded before the game has a folder.
      buildScenario()
      scenario.storage.page = 'games'
      scenario.storage.gameJobs = { 'install-1': { method: 'plugin.hermretro.game_install', params: { title: 'Space Game' } } }
      scenario.games = answered({ ok: true, games: [], unavailable: [], pending: [], device: { hardwareEnabled: false, skipped: true } })
      const shelf = await mount(page)
      await settle()
      check('the page asks game_jobs when it opens', () => {
        const jobs = scenario.queries.filter(query => query.key === 'gameJobs')
        assert.equal(jobs.at(-1)?.refetchOnMount, 'always', 'it reads the jobs again on every visit')
      })
      scenario.gameJobs = answered({ ok: true, jobs: [{ id: 'install-1', kind: 'install', game: 'ab'.repeat(16), title: 'Space Game', state: 'running', step: 'fetching' }] })
      await shelf.rerender()
      check('the running install shows in Downloaded, in an empty library too, with its title', () => {
        const section = shelf.node.querySelector('section[aria-label="Downloaded"]')
        const card = section.querySelector('.cs-gcard')
        assert.match(card.querySelector('h3').textContent, /Space Game/)
        assert.match(card.querySelector('.cs-gline').textContent, /Installing…/)
        assert.ok([...shelf.node.querySelectorAll('button')].some(node => node.textContent === 'Add game'), 'Add game shows with no games')
      })
      scenario.gameJobs = answered({ ok: true, jobs: [], askedAt: Date.now() })
      await shelf.rerender()
      check('once the gateway knows it no more (it restarted), the job is dropped and its card goes', () => {
        assert.equal(scenario.storage.gameJobs['install-1'], undefined)
        assert.ok(shelf.node.querySelector('section[aria-label="Downloaded"] h3') === null, 'hide the empty heading')
        assert.ok(shelf.node.querySelector('section[aria-label="Downloaded"] .cs-gcard') === null, 'the Downloaded shelf has no game card')
      })
    }
  },
  {
    name: 'page-games-install-studio',
    body: async ({ answered, buildScenario, check, click, complete, dom, mount, page, scenario, settle, typeInto }) => {
      // Downloaded games are installed in the hermretro profile only: with the app on another profile and no route to the
      // studio, Preview asks no profile (callStudioOnly) and says why, while the shelf itself still shows.
      buildScenario()
      const elsewhere = { ...complete, profile: { name: 'default', is_studio: false, studio: { name: 'hermretro', exists: false, installed: false, ours: false } } }
      scenario.status = answered(elsewhere)
      scenario.ambient = elsewhere
      scenario.storage.page = 'games'
      scenario.games = answered({ ok: true, games: [{ id: 'ddd444ddd444', title: 'Comet Drift', source: true, projectRoot: '/g/Comet', kind: 'gbstudio', state: 'ready', rom: null, webExport: false, thumb: null, chat: null, error: null, session: null }], unavailable: [], pending: [] })
      const shelf = await mount(page)
      await settle()
      await addFromGitHub(click, shelf)
      const section = dom.window.document.querySelector('.cs-download')
      scenario.calls.length = 0
      await typeInto(section.querySelector('input[aria-label="Game link"]'), 'someone/space-game')
      await click('Preview', section)
      await settle()
      check('Preview goes to the studio profile only: without one it asks no profile and says why', () => {
        assert.ok(!scenario.calls.some(call => call.includes('plugin.hermretro.game_inspect')), 'no profile was asked')
        assert.match(section.querySelector('[role="alert"]').textContent, /The hermretro profile is not set up/)
        assert.ok(/Comet Drift/.test(shelf.node.querySelector('.cs-shelf').textContent), 'the shelf still shows')
      })
    }
  },
  {
    name: 'page-games-download-choices',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const id = 'abcdabcdabcd'
      const commit = 'a'.repeat(40)
      const origin = 'https://github.com/example/game.git'
      const game = { id, section: 'downloaded', title: 'Flight', state: 'ready', source: false,
        install: { mode: 'game', origin, branch: 'main', commit } }
      scenario.games = answered({ ok: true, games: [game], unavailable: [], pending: [] })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      const shelf = await mount(page)
      await settle()
      const doc = dom.window.document
      const modal = () => doc.querySelector('.cs-download')
      const selected = () => modal().querySelector('[aria-label="Contents"] [aria-pressed=true]').textContent
      const report = { ok: true, files: [], size: 1234 }
      const original = { id, commit, ref: 'main', mode: 'game', sameSource: true }
      const review = {
        ok: true, title: 'Flight', id: 'ab'.repeat(16), source: { url: origin, ref: 'main' }, commit, rom: { path: 'build/game.gbc', sizeBytes: 1234 },
        modes: { game: report, 'game+source': report }
      }
      scenario.byMethod['plugin.hermretro.game_inspect'] = params => params.previewLink === 'example/other'
        ? { ...review, title: 'Other', id: 'de'.repeat(16), alreadyInstalled: [] }
        : { ...review, alreadyInstalled: [original] }
      await act(async () => { doc.querySelector('[aria-label="More for Flight"]').click() })
      await click('Download source', shelf.node)
      await settle()
      check('Download source selects Source for this installed game', () => assert.equal(selected(), 'Game + Source'))
      await click('Edit', modal())
      await typeInto(modal().querySelector('input'), 'example/other')
      await click('Preview', modal())
      await settle()
      check('a different new game defaults to Game + Source', () => assert.equal(selected(), 'Game + Source'))
      await click('Cancel', modal())
      original.repair = true
      const damaged = { ...game, state: 'unbuilt', install: { ...game.install, repair: true } }
      scenario.games = answered({ ok: true, games: [damaged], unavailable: [], pending: [] })
      await shelf.rerender()
      check('a missing download leads with recovery while keeping Play disabled', () => {
        assert.equal(doc.querySelector('.cs-gcard .main').textContent, 'Reinstall')
        assert.ok(doc.querySelector('[data-shelf-id] .cs-cart').disabled)
        assert.match(doc.querySelector('.cs-gcard .cs-gline').textContent, /Missing ROM/)
      })
      await click('Reinstall', shelf.node)
      await settle()
      check('repair opens the matching review without starting an install', () => {
        assert.equal(scenario.paramsByMethod['plugin.hermretro.game_install'], undefined)
      })
      check('a matching preview keeps Game only to restore a missing ROM', () => {
        assert.equal(selected(), 'Game only')
        assert.match(modal().textContent, /Restore ROM/)
      })
      scenario.byMethod['plugin.hermretro.game_install'] = params => ({
        ok: true, job: { id: params.requestId, kind: 'update', game: id, state: 'succeeded', result: { id, playable: true, changed: true } }
      })
      await click('Restore ROM', modal())
      await settle()
      check('a restored ROM can play', () => assert.match(modal().textContent, /Ready to play/))
    }
  },
  {
    name: 'page-games-import',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
      buildScenario()
      scenario.storage.page = 'games'
      scenario.games = answered({ ok: true, games: [], unavailable: [], pending: [] })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      const shelf = await mount(page)
      await settle()
      const doc = dom.window.document
      const modal = () => doc.querySelector('.cs-download')
      const sent = []
      const jobs = []
      const id = 'ab'.repeat(16)
      const commit = 'a'.repeat(40)
      const source = { url: 'import:' + id, ref: 'Space.zip' }
      const draft = {
        ok: true, id, title: 'Space', kind: 'gbdk', project: 'gbdk.json', local: true, commit, source,
        modes: { game: { ok: false, problems: [{ code: 'NO_ROM', message: 'Missing ROM' }] },
          'game+source': { ok: true, files: [{ path: 'src/main.c', size: 1024 }], size: 1024 } }
      }
      const approval = { digest: 'd'.repeat(64), commit, identity: id, origin: 'Space.zip', kind: 'gbdk' }
      scenario.byMethod['plugin.hermretro.game_inspect'] = params => {
        sent.push(params)
        if (params.action === 'accounts') return { ok: true, accounts: ['other', 'player'] }
        if (params.action === 'chunk') return { ok: true }
        if (params.action === 'files') return draft
        if (params.action === 'buildPreview') return { ok: true, approval }
        if (params.account) return { ...draft, local: false, account: 'player', source: { url: 'https://github.com/a/b', ref: 'main' } }
        return { ok: false, code: 'GITHUB_ACCESS', error: 'Check account access.' }
      }
      scenario.byMethod['plugin.hermretro.game_install'] = params => {
        jobs.push(params)
        return { ok: true, job: { id: params.requestId, game: id, kind: params.action ?? 'install', state: 'succeeded', result: { ok: true, id: '123456789abc' } } }
      }
      const modern = scenario.byMethod['plugin.hermretro.game_inspect']
      let legacyReads = 0
      scenario.byMethod['plugin.hermretro.game_inspect'] = params => {
        if (params.link) legacyReads++
        return { ok: false, code: 'BAD_PARAMS', error: "Give the game's link." }
      }
      await addFromGitHub(click, shelf)
      await typeInto(modal().querySelector('input'), 'a/b')
      await click('Preview', modal())
      await settle()
      check('an older gateway cannot read the link and requires a reload', () => {
        assert.equal(legacyReads, 0)
        assert.match(modal().textContent, /Reload HermRetro/)
      })
      await click('Cancel', modal())
      scenario.byMethod['plugin.hermretro.game_inspect'] = modern
      await addFromGitHub(click, shelf)
      await typeInto(modal().querySelector('input'), 'a/b')
      await click('Preview', modal())
      await settle()
      check('a refusal never retries with the account on its own', () => assert.deepEqual(sent, [{ previewLink: 'a/b' }]))
      await click('Use GitHub account', modal())
      await settle()
      check('accounts are listed before contacting the repository again', () => {
        assert.deepEqual(sent, [{ previewLink: 'a/b' }, { action: 'accounts' }])
        assert.match(modal().textContent, /@other/)
      })
      await click('@player', modal())
      await settle()
      check('account access applies to the requested preview', () => {
        assert.deepEqual(sent[2], { previewLink: 'a/b', account: 'player' })
        assert.match(modal().textContent, /@player/)
      })
      await click('Import from computer', modal())
      const input = modal().querySelector('input[accept]')
      const file = new File([Uint8Array.of(1,2,3)], 'Space.zip')
      Object.defineProperty(input,'files',{ value: [file] })
      await act(async () => { input.dispatchEvent(new dom.window.Event('change', { bubbles: true })) })
      await settle()
      check('selected bytes are sent in order without a host path or account', () => {
        assert.deepEqual(sent[3].chunks,[{ path: 'Space.zip', data: 'AQID', offset: 0 }])
        assert.deepEqual(sent[4],{ requestId: sent[3].requestId, sequence: 1, action: 'files', directory: false })
        assert.match(modal().textContent, /Not built/)
        assert.doesNotMatch(modal().textContent, /Missing ROM|Game only/)
      })
      await click('Package files (1)', modal())
      check('file review lists the selected payload', () => assert.match(modal().textContent, /src\/main.c/))
      await click('Import source', modal())
      await settle()
      check('import ends without starting a build', () => {
        assert.equal(jobs.length, 1)
        assert.equal(jobs[0].mode, 'game+source')
        assert.match(modal().textContent, /Source imported/)
        assert.match(modal().textContent, /Open project/)
      })
      await click('Build ROM', modal())
      await settle()
      check('build asks for this project and version', () => {
        assert.equal(jobs.length, 1)
        assert.match(modal().textContent, /Allow build\?/)
        assert.match(modal().textContent, /Space.zip/)
      })
      await click('Allow build', modal())
      await settle()
      check('build sends only the reviewed approval and library id', () => {
        assert.deepEqual(jobs[1], { action: 'build', requestId: jobs[1].requestId, id: '123456789abc', approval })
        assert.ok(modal() === null)
      })

      const drop = new dom.window.Event('drop', { bubbles: true, cancelable: true })
      Object.defineProperty(drop, 'dataTransfer', { value: { types: ['Files'], items: [], files: [file] } })
      await act(async () => { shelf.node.querySelector('.cs-library').dispatchEvent(drop) })
      await settle()
      check('dropping a ZIP on Games opens local review without importing or building', () => {
        assert.ok(drop.defaultPrevented)
        assert.deepEqual(sent.at(-2).chunks, sent[3].chunks)
        assert.match(modal().textContent, /Import source/)
        assert.equal(jobs.length, 2)
      })
    }
  }
])
