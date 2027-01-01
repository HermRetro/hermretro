import assert from 'node:assert/strict'

import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-games-share-unchecked',
    body: async ({ answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const game = { ...libraryGames(Math.round(Date.now()/1000))[0], state: 'unchecked' }
      scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      const reviews = []
      scenario.byMethod['plugin.hermretro.game_share'] = ({ mode, format }) => {
        reviews.push([mode, format])
        const blocking = mode === 'game' ? [{ code: 'ROM_OLD', message: 'Build again.' }] : []
        const warnings = mode === 'source' ? [{ code: 'ROM_OMITTED', message: 'ROM omitted.' }] : []
        return { ok: !blocking.length, review: blocking.length ? null : 'pinned', blocking, rom: null, manifest: [], warnings, name: 'comet' }
      }
      const studio = await mount(page)
      await settle()
      const doc = dom.window.document
      const search = doc.querySelector('[aria-label="Search games"]')
      await typeInto(search, 'Comet Drift')
      await click('Share', doc.querySelector('.cs-gcard'))
      await settle()
      const panel = doc.querySelector('.cs-share')
      assert.equal(panel.querySelector('.cs-share-header .cs-share-heading').textContent, 'Share game')
      check('a stale ROM falls back to a source folder', () => {
        assert.deepEqual(reviews, [['source', 'zip'], ['source', 'folder']])
        assert.equal(panel.querySelector('[aria-label=Contents] [aria-pressed=true]').textContent, 'Source only')
        assert.match(panel.textContent, /Export folder/)
      })
      await typeInto(panel.querySelector('[aria-label="File name"]'), 'comet-copy')
      await settle()
      check('renaming a source-only draft invalidates review without promising a ROM', () => {
        assert.equal(panel.querySelector('[aria-label=Contents] [aria-pressed=true]').textContent, 'Source only')
        assert.match(panel.textContent, /Review export/)
        assert.equal(reviews.length, 2)
      })
      const before = scenario.games
      scenario.games = answered({ games: [{ ...game, title: 'New Name', displayTitle: 'New Name', card: null }] })
      await studio.rerender()
      check('a refreshed title leaving filtered results keeps the share draft and review', () => {
        assert.ok(!doc.querySelector('[data-shelf-id]'))
        assert.ok(panel.isConnected)
        assert.equal(panel.querySelector('[aria-label="File name"]').value, 'comet-copy')
        assert.equal(reviews.length, 2)
      })
      scenario.games = before
      await studio.rerender()
      await click('Game only', panel)
      await settle()
      check('an explicit choice stays selected and shows the build problem', () => {
        assert.equal(reviews.length, 3)
        assert.match(panel.textContent, /Build again/)
        assert.equal(panel.querySelector('[aria-label=Contents] button').textContent, 'Source only')
      })
      await click('Cancel', panel)
      scenario.byMethod['plugin.hermretro.game_share'] = ({ mode }) => ({
        ok: mode === 'game', blocking: mode === 'source' ? [{ code: 'NO_SOURCE', message: 'Missing project.' }] : [],
        rom: 'build/game.gbc', manifest: [{ path: 'build/game.gbc', size: 32768 }]
      })
      await click('Share', doc.querySelector('.cs-gcard'))
      await settle()
      const reopened = doc.querySelector('.cs-share')
      check('a missing project defaults to Game only', () => {
        assert.equal(reopened.querySelector('[aria-label=Contents] [aria-pressed=true]').textContent, 'Game only')
      })
      await click('Game + Source', reopened)
      await settle()
      check('explicit source selection reports a missing project', () => {
        assert.match(reopened.textContent, /Missing project/)
      })
      await click('Game only', reopened)
      await settle()
      scenario.byMethod['plugin.hermretro.game_share'] = () => ({
        ok: false, rom: null, manifest: [], blocking: [{ code: 'FILE_TOO_LARGE', message: 'Artwork too large.' }]
      })
      await click('Game + Source', reopened)
      await settle()
      check('a snapshot failure cannot change the last verified ROM status', () => {
        assert.match(reopened.textContent, /Artwork too large/)
        assert.equal(reopened.querySelector('[aria-label=Contents] [aria-pressed=true]').textContent, 'Game + Source')
      })
    }
  },
  {
    name: 'page-games-share',
    body: async ({ act, answered, buildScenario, check, click, ctx, dom, emit, holdTimers, mount, page, scenario, settle, tab, typeInto }) => {
      const game = libraryGames(Math.round(Date.now()/1000))[0]
      buildScenario({ selected: game.id })
      scenario.storage.page = 'games'
      scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      const calls = []
      const rom = 'build/game.gbc'
      const manifest = [{ path: rom, size: 32768 }, ...Array.from({ length: 98 }, (_, i) => ({ path: 'src/level' + (i + 1) + '.c', size: 100 }))]
      const warnings = Array.from({ length: 8 }, (_, i) => ({ code: 'NOT_TEXT', message: 'Binary asset ' + i }))
      let job
      let published = null
      let status = {ok:true, git:true, gh:true, accounts:['ada']}
      scenario.byMethod['plugin.hermretro.game_share_setup'] = params => {
        calls.push(params.action)
        return status
      }
      scenario.byMethod['plugin.hermretro.game_share'] = params => {
        calls.push(params.action)
        if (params.action === 'confirm') {
          assert.equal(params.review,'pinned')
          assert.equal('submit' in params, false)
          published = {version:'0.0.1', source:true, commit:'0123456789abcdef'}
          assert.ok(!('progress' in params) && !('create' in params))
          job = { id: params.requestId, state: 'running', game: game.id, kind: 'publish', step: 'checking' }
          return { ok: true, job }
        }
        const upload = params.kind === 'publish'
        const signedOut = upload && !params.account
        const blocking = signedOut ? [{code:'GH_SIGNED_OUT', message:'Choose a signed-in GitHub account.'}] : []
        if (signedOut && !published) blocking.push({code:'BAD_CARD', message:'Check the game title.'})
        const gameOnly = params.mode === 'game'
        const removingSource = upload && published?.source && gameOnly
        return {
          ok:!blocking.length, blocking, version:published ? '0.0.2' : '0.0.1', published, rom,
          manifest:gameOnly ? [{path:rom, size:32768}] : manifest,
          review:!signedOut && (!upload || params.changes) ? 'pinned' : null, name:'comet', destination:'/Downloads',
          warnings:removingSource ? [{code:'PUBLIC_HISTORY',message:'Earlier source remains public in Git history.'}] : warnings,
          removed:removingSource ? manifest.slice(1).map(file => file.path) : [],
          github:signedOut ? {signedIn:false} : {signedIn:true,login:'ada'}, repo:{name:'ada/comet',state:published ? 'occupied' : 'missing',visibility:'public'},
          licenses:['MIT'], licence:'MIT', copyright:'Ada'
        }
      }
      await mount(page)
      await settle()
      const doc = dom.window.document
      const panel = () => doc.querySelector('.cs-share')
      await click('Share', doc.querySelector('.cs-gcard'))
      await settle()
      check('a playable game opens with Game + Source first in a ZIP and makes no GitHub call', () => {
        assert.deepEqual(calls, ['review'])
        const choices = [...panel().querySelectorAll('[aria-label=Contents] button')]
        assert.deepEqual(choices.map(button => button.textContent), ['Game + Source', 'Game only'])
        assert.equal(choices[0].getAttribute('aria-pressed'), 'true')
        assert.match(panel().textContent, /Export ZIP/)
      })
      calls.length = 0
      await click('Folder', panel())
      await settle()
      check('source folders are still available offline',()=>{
        assert.deepEqual(calls,['review'])
        assert.equal(panel().querySelector('h2').textContent, 'Share game')
        assert.match(panel().textContent, /This computer/)
        assert.match(panel().textContent, /99 files/)
        assert.match(panel().textContent, /8 warnings/)
        assert.doesNotMatch(panel().textContent, /Binary asset|level98/)
        assert.equal(panel().querySelector('[aria-label=Contents] [aria-pressed=true]').textContent,'Game + Source')
        assert.match(panel().textContent,/build\/game.gbc/)
        assert.match(panel().textContent,/Export folder/)
        assert.doesNotMatch(panel().textContent,/Manual|Automatic/)
      })
      await click('Review files (99)', panel())
      assert.match(panel().textContent, /src\/level39\.c/)
      assert.doesNotMatch(panel().textContent, /src\/level40\.c/)
      await click('Show more files', panel())
      await click('Show more files', panel())
      check('the file list opens without expanding the warnings', () => {
        assert.match(panel().textContent, /src\/level98\.c/)
        assert.doesNotMatch(panel().textContent, /Binary asset/)
      })
      await click('8 warnings', panel())
      check('warnings replace the file list without starting an export', () => {
        assert.match(panel().textContent, /Binary asset 7/)
        assert.doesNotMatch(panel().textContent, /level98/)
        assert.deepEqual(calls, ['review'])
      })
      await click('Back', panel())
      await click('ZIP',panel())
      await settle()
      check('ZIP is explicit',()=>assert.match(panel().textContent,/Export ZIP/))
      status = {...status,gh:false}
      await click('GitHub',panel())
      await click('I Accept',panel())
      await settle()
      check('only missing tools are offered and nothing installs automatically',()=>{
        assert.match(panel().textContent,/Install GitHub CLI for HermRetro/)
        assert.doesNotMatch(panel().textContent, /This computer|Binary asset|8 warnings/)
        assert.doesNotMatch(panel().textContent,/Install Git with/)
        assert.deepEqual(calls.slice(-2), ['status', 'review'])
      })
      status = {...status,gh:true}
      await click('Check again',panel())
      await settle()
      await click('Review files (99)', panel())
      assert.match(panel().textContent, /src\/level39\.c/)
      assert.doesNotMatch(panel().textContent, /src\/level40\.c/)
      await click('Show more files', panel())
      await click('Show more files', panel())
      check('a signed-out user can inspect files before selecting an account', () => {
        assert.match(panel().textContent, /src\/level98\.c/)
        assert.match(panel().textContent, /Sign in/)
        assert.equal(calls.at(-1), 'review')
      })
      check('the sign-in screen has one button that checks again', () => {
        const buttons = [...panel().querySelectorAll('button')].map(node => node.textContent)
        assert.equal(buttons.filter(text => /Check/.test(text)).length, 1)
        assert.ok(buttons.includes('Check again'))
      })
      check('sign-in keeps game errors visible and leaves the account prompt to setup', () => {
        assert.deepEqual([...panel().querySelectorAll('[role=alert]')].map(node => node.textContent), ['Check the game title.'])
        assert.doesNotMatch(panel().textContent, /Choose a signed-in GitHub account|Review upload/)
      })
      await click('8 warnings', panel())
      check('ordinary warnings can be read before sign-in', () => {
        assert.match(panel().textContent, /Binary asset 7/)
        assert.match(panel().textContent, /Check the game title/)
        assert.equal(calls.at(-1), 'review')
      })
      await click('Back', panel())
      status = {...status, gh:false}
      await click('Check again', panel())
      await settle()
      check('a missing tool hides the review that ran beside its status', () => {
        assert.match(panel().textContent, /Install GitHub CLI for HermRetro/)
        assert.doesNotMatch(panel().textContent, /Check the game title|8 warnings|Review files/)
        assert.deepEqual(calls.slice(-2), ['status', 'review'])
      })
      status = {...status, gh:true}
      await click('Check again', panel())
      await settle()
      async function chooseAccount() {
        const selector = panel().querySelector('select[aria-label=Account]')
        await act(async () => {
          selector.value = 'ada'
          selector.dispatchEvent(new dom.window.Event('change', {bubbles:true}))
        })
        await settle()
      }
      check('a failed default leaves the other signed-in account available',()=>{
        assert.equal(panel().querySelector('select[aria-label=Account]').options[1].value,'ada')
      })
      const statusReads = calls.filter(action => action === 'status').length
      await chooseAccount()
      check('a fresh review clears resolved game errors', () => {
        assert.doesNotMatch(panel().textContent, /Check the game title/)
      })
      await click('Private', panel())
      await settle()
      await click('Public', panel())
      await settle()
      check('form changes review again without reading the setup status', () => {
        assert.equal(calls.filter(action => action === 'status').length, statusReads)
        assert.equal(calls.at(-1), 'review')
      })
      check('the empty changelog is marked as required before upload review', () => {
        const input = panel().querySelector('[aria-label="Release notes"]')
        assert.equal(input.required, true)
        assert.equal(input.closest('.cs-share-row').querySelector('span').textContent, 'Release notes *')
        assert.equal(panel().querySelector('.cs-share-primary').disabled, true)
      })
      await typeInto(panel().querySelector('[aria-label="Release notes"]'),'First release')
      await click('Review upload',panel())
      await settle()
      assert.match(panel().textContent, /Ready with warnings/)
      await click('Review upload', panel())
      check('a ready account skips sign-in and requires confirmation for a new public repository',()=>{
        assert.doesNotMatch(panel().textContent, /Release notes \*/)
        assert.match(panel().textContent,/Create & upload/)
        assert.match(panel().textContent,/ContentsGame \+ Source/)
        assert.match(panel().textContent,/Public repository/)
        assert.doesNotMatch(panel().textContent, /Earlier source|Removed from this version/)
        assert.match(panel().textContent,/@ada/)
        assert.equal(calls.includes('confirm'),false)
      })
      await click('Create & upload',panel())
      await settle()
      const advance = changes => act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...job, ...changes } }))
      const progress = () => panel().querySelector('.cs-share-stages')
      check('file checks identify the game and destination before any files move', () => {
        assert.match(panel().querySelector('h3').textContent, /Comet.*GitHub/i)
        assert.equal(progress().querySelector('[aria-current]').textContent, 'Checking files…')
        assert.match(panel().textContent, /Cancel/)
        assert.ok(!panel().querySelector('.cs-share-file'))
      })
      await advance({ step: 'creating' })
      check('creating a repository ends cancellation and stays distinct from upload', () => {
        assert.match(progress().textContent, /Files checked.*Creating repository….*Upload game/)
        assert.doesNotMatch(panel().textContent, /Cancel/)
        assert.ok(!panel().querySelector('.cs-share-file'))
      })
      scenario.gameJobs = answered({ ok: true, jobs: [{ ...job, step: 'creating' }] })
      await tab('Build')
      await click('Share', doc.querySelector('.cs-b-head'))
      await settle()
      await advance({ step: 'publishing' })
      check('the upload starts when the repository is ready', () => {
        assert.match(progress().textContent, /Repository created.*Uploading…/)
        assert.ok(panel().querySelector('.cs-share-file'))
      })
      await advance({ state: 'succeeded', result: { url: 'https://github.com/ada/comet', repo: 'ada/comet', visibility: 'public', version: '0.0.1' } })
      check('the confirmation consumes the review and shows a link',()=>{
        assert.equal(progress().querySelectorAll('[data-phase=complete]').length, 3)
        assert.ok(!panel().querySelector('.cs-share-file'))
        assert.equal(calls.at(-1),'confirm')
        assert.match(panel().textContent,/Open on GitHub/)
        assert.doesNotMatch(panel().textContent, /Continue to Publish/)
      })
      const clipboard = ctx.os.writeClipboard
      ctx.os.writeClipboard = async () => false
      await click('Copy link', panel())
      assert.equal(panel().querySelector('.cs-share-actions [role=alert]').textContent, 'https://github.com/ada/comet')
      ctx.os.writeClipboard = clipboard
      const clock = holdTimers()
      await click('Copy link', panel())
      assert.equal(scenario.clipboard.at(-1), 'https://github.com/ada/comet')
      assert.ok(!panel().querySelector('.cs-share-actions [role=alert]'))
      const label = () => panel().querySelector('.cs-share-copy').textContent
      assert.equal(label(), 'Copied')
      await clock.fire(2000)
      assert.equal(label(), 'Copy link')
      await click('Copy link', panel())
      await click('Done', panel())
      assert.ok(!clock.delays().includes(2000), 'closing the result cancels its feedback timer')
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      await tab('Games')
      await click('Share', doc.querySelector('.cs-gcard'))
      await settle()
      await click('GitHub', panel())
      await settle()
      await click('Game only', panel())
      await settle()
      assert.doesNotMatch(panel().querySelector('details[open]').textContent, /src\/level98\.c/)
      await click('Show more files', panel().querySelector('details[open]'))
      assert.equal(doc.activeElement.textContent, 'src/level41.c')
      await click('Show more files', panel().querySelector('details[open]'))
      check('before sign-in the public history notice precedes the expanded list of removed files', () => {
        const text = panel().textContent
        assert.match(text, /Sign in/)
        assert.match(text, /Earlier source remains public in Git history\..*Removed from this version/)
        assert.match(panel().querySelector('details[open]').textContent, /src\/level98\.c/)
        assert.doesNotMatch(text, /Upload v0.0.2|Review upload/)
      })
      await chooseAccount()
      await click('Prepare update', panel())
      await typeInto(panel().querySelector('[aria-label="Release notes"]'), 'Share the ROM')
      await click('Review upload', panel())
      await settle()
      await click('Show more files', panel().querySelector('details[open]'))
      assert.equal(doc.activeElement.textContent, 'src/level41.c')
      await click('Show more files', panel().querySelector('details[open]'))
      check('a Game only update shows removed source and public history before publishing', () => {
        assert.doesNotMatch(panel().textContent, /Ready with warnings/)
        assert.match(panel().textContent, /Upload v0.0.2/)
        assert.match(panel().textContent, /Earlier source remains public in Git history/)
        assert.match(panel().querySelector('details[open]').textContent, /src\/level98\.c/)
        assert.equal(calls.filter(action => action === 'confirm').length, 1)
      })
    }
  },
  {
    name: 'page-games-share-export',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, mount, page, scenario, settle, tab }) => {
      const game = libraryGames(1000)[0]
      buildScenario({ selected: game.id })
      scenario.storage.page = 'games'
      scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      let job
      const cancelled = Promise.withResolvers()
      scenario.byMethod['plugin.hermretro.game_share'] = params => {
        if (params.action === 'review') return { ok: true, manifest: [], review: 'local', format: params.format }
        if (params.action === 'cancel') return cancelled.promise
        job = { id: params.requestId, state: 'running', kind: 'export', game: game.id, step: 'checking' }
        return { ok: true, job }
      }
      await mount(page)
      await settle()
      const doc = dom.window.document
      await click('Share', doc.querySelector('.cs-gcard'))
      await settle()
      await click('Export ZIP', doc.querySelector('.cs-share'))
      await settle()
      scenario.gameJobs = answered({ ok: true, jobs: [job] })
      await tab('Build')
      await click('Share', doc.querySelector('.cs-b-head'))
      const panel = doc.querySelector('.cs-share')
      await settle()
      const progress = data => act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...job, ...data } }))
      await progress({ step: 'packing', percent: 47 })
      await progress({ step: 'packing', percent: 2 })
      await progress({ step: 'checking' })
      check('late polls never move packing backwards', () => {
        assert.equal(panel.querySelector('progress').value, 47)
        assert.match(panel.textContent, /47%/)
      })
      await click('Cancel', panel)
      assert.match(panel.textContent, /Cancelling/)
      await progress({ step: 'saving' })
      check('a reopened export keeps its format and two local stages', () => {
        assert.match(panel.textContent, /ZIP.*Files checked.*Saving…/)
        assert.doesNotMatch(panel.textContent, /GitHub|repository|Cancel/)
      })
      const result = { path: '/Downloads/comet.zip', version: '1.0.0', format: 'zip' }
      await act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...job, state: 'succeeded', result } }))
      await act(async () => cancelled.resolve({ ok: false, error: 'Too late to cancel.' }))
      check('the finished export keeps its path and local actions', () => {
        assert.match(panel.textContent, /Exported.*comet.zip.*Show in folder.*Done/)
        assert.doesNotMatch(panel.textContent, /GitHub|Copy link|Too late to cancel/)
      })
    }
  },
  {
    name: 'page-games-share-login',
    body: async ({ act, answered, buildScenario, check, click, dom, holdTimers, mount, page, scenario, settle }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const game = libraryGames(Math.round(Date.now() / 1000))[0]
      scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
      scenario.gameJobs = answered({ ok: true, jobs: [] })

      holdTimers()
      const actions = []
      const shareActions = []
      let signedIn = false
      let refreshGate
      let unavailable = true
      scenario.byMethod['plugin.hermretro.game_share_setup'] = ({ action }) => {
        if (action === 'status') return { ok: true, git: true, gh: true, accounts: [], loginCommand: "/tools/gh auth login --hostname github.com --web" }
        actions.push(action)
        throw new Error('Unexpected login action')
      }
      scenario.byMethod['plugin.hermretro.game_share'] = async ({ action, kind, mode }) => {
        shareActions.push(action)
        const manifest = [{ path: 'build/game.gbc', size: 32768 }]
        if (mode === 'source') manifest.push({ path: 'src/main.c', size: 123 })
        if (kind === 'export') return { ok: true, manifest }
        if (unavailable) return {
          ok: false, manifest, github: { signedIn: false },
          blocking: [{ code: 'GITHUB_UNAVAILABLE', message: 'GitHub did not say who is signed in.', status: 503 }]
        }
        if (!signedIn) return {
          ok: false, manifest, github: { signedIn: false },
          blocking: [
            { code: 'GH_SIGNED_OUT', message: 'The GitHub CLI is not signed in to github.com.' },
            { code: 'MISSING_README', message: 'The game has no README of its own.' }
          ]
        }
        if (refreshGate) await refreshGate.promise
        return { ok: true, manifest, github: { signedIn: true, login: 'ada' }, repo: { name: 'ada/comet' }, licenses: ['MIT'] }
      }

      await mount(page)
      await settle()
      const doc = dom.window.document
      await click('Share', doc.querySelector('.cs-gcard'))
      await settle()
      const panel = doc.querySelector('.cs-share')
      await click('GitHub', panel)
      await click('I Accept', panel)
      await settle()
      check('an unavailable account check alone does not request sign-in', () => {
        assert.equal(panel.querySelector('[aria-label=Contents] button').getAttribute('aria-pressed'), 'true')
        assert.match(panel.textContent, /GitHub did not say who is signed in/)
        assert.doesNotMatch(panel.textContent, /gh auth login|Sign in/)
      })
      unavailable = false
      await click('Check again', panel)
      await settle()
      check('sign-in is offered without the terminal command and nothing starts by itself', () => {
        assert.match(panel.textContent, /Sign in/)
        assert.doesNotMatch(panel.textContent, /gh auth login/)
        assert.deepEqual(actions, [])
      })
      await click('Game only', panel)
      await settle()
      unavailable = true
      const reviewsBeforeCompletion = shareActions.length
      signedIn = true
      await click('Check again', panel)
      await settle()
      check('a completed sign-in does not prompt a second login while GitHub is unavailable', () => {
        assert.equal(shareActions.length, reviewsBeforeCompletion + 1)
        assert.match(panel.textContent, /GitHub did not say who is signed in/)
        assert.doesNotMatch(panel.textContent, /TEST-CODE|Cancel sign-in|gh auth login|Sign in/)
      })
      unavailable = false
      await click('Check again', panel)
      await settle()
      check('recovery reviews the selected contents without starting an upload', () => {
        assert.match(panel.textContent, /@ada/)
        assert.doesNotMatch(panel.textContent, /GitHub did not say who is signed in/)
        assert.match(panel.textContent, /Review files \(1\)/)
        assert.match(panel.textContent, /Review upload/)
        assert.doesNotMatch(panel.textContent, /TEST-CODE|Cancel sign-in/)
        assert.deepEqual(actions, [])
        assert.deepEqual([...new Set(shareActions)], ['review'])
      })

      signedIn = false
      await click('Export', panel)
      await settle()
      await click('GitHub', panel)
      await settle()
      await click('Game + Source', panel)
      await settle()
      refreshGate = Promise.withResolvers()
      signedIn = true
      await click('Check again', panel)
      await settle()
      check('the sign-in refresh clears only the old account problem while the review is pending', () => {
        assert.doesNotMatch(panel.textContent, /not signed in|TEST-CODE|Cancel sign-in/)
        assert.match(panel.textContent, /The game has no README/)
        assert.match(panel.textContent, /Review files \(2\)/)
      })
      await act(async () => refreshGate.resolve())
      await settle()
      check('successful sign-in automatically refreshes the selected Source files without uploading', () => {
        assert.match(panel.textContent, /@ada/)
        assert.match(panel.textContent, /Review files \(2\)/)
        assert.match(panel.textContent, /Review upload/)
        assert.doesNotMatch(panel.textContent, /TEST-CODE|Cancel sign-in|not signed in|no README/)
        assert.deepEqual(actions, [])
        assert.deepEqual([...new Set(shareActions)], ['review'])
      })
    }
  }
])
