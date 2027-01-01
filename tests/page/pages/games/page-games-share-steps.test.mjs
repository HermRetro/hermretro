import assert from 'node:assert/strict'
import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

const record = { version: '1.0.0', repo: 'ada/comet', source: true, commit: 'a'.repeat(40) }

async function open(h, { published = null, games = libraryGames(1000).slice(0, 2), flags = [] } = {}) {
  const { answered, buildScenario, click, dom, mount, page, scenario, settle } = h
  buildScenario({ selected: games[0].id })
  scenario.status.data.flags = flags
  scenario.storage.page = 'games'
  scenario.games = answered({ ok: true, games: games.map(game => ({ ...game, published: !!published && game === games[0] })), pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const calls = []
  const state = { published, warnings: [], blocking: [], signedIn: true, status: { ok: true, git: true, gh: true, accounts: ['ada'] } }
  const settled = () => {
    const outcome = state.settled ?? null
    state.settled = null
    return outcome
  }
  scenario.byMethod['plugin.hermretro.game_share_setup'] = params => {
    calls.push(params)
    return state.status
  }
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params)
    if (params.action === 'confirm') return { ok: true, job: { id: params.requestId, state: 'running', game: params.id, kind: params.kind, step: 'checking', ...state.outcome } }
    if (params.action === 'unlink') {
      if (state.unlinkError) return { ok: false, error: state.unlinkError }
      Object.assign(state, { published: null, unlink: null, repo: null, blocking: [] })
      return { ok: true }
    }
    if (params.action === 'discoverStatus') return { ok: true, status: 'none' }
    if (params.action === 'discoverCheck') return { ok: true, checks: [{ name: 'Emulator', status: 'passed' }], screenshots: ['AA=='] }
    if (params.kind === 'export') return { ok: true, manifest: [{ path: 'build/game.gbc', size: 1 }], review: 'local', name: 'comet', destination: '/games', format: params.format, warnings: state.warnings, blocking: state.exportBlocking }
    if (!['public', 'private', 'current'].includes(params.visibility)) return { ok: false, code: 'BAD_PARAMS', error: 'Choose a visibility.' }
    const signedIn = state.signedIn
    const blocking = signedIn ? state.blocking : [{ code: 'GH_SIGNED_OUT', message: 'The GitHub CLI is not signed in to github.com.' }]
    const ready = signedIn && !blocking.length && (params.changes?.trim() || params.discover)
    return {
      ok: !blocking.length, blocking, warnings: state.warnings, manifest: [{ path: 'build/game.gbc', size: 1 }], rom: 'build/game.gbc',
      version: state.published ? '1.0.1' : '0.0.1', published: state.published, changes: params.changes, settled: settled(),
      github: signedIn ? { signedIn: true, login: 'ada', id: 2 } : { signedIn: false },
      repo: { name: 'ada/comet', visibility: 'public', ...(state.published ? { state: 'occupied' } : { state: 'missing', description: 'Dodge the comets.' }), ...state.repo },
      ...(state.unlink && { unlink: state.unlink }),
      licenses: ['MIT'], licence: 'MIT', copyright: 'Ada', review: ready ? 'pinned' : null,
      ...(params.discover && { discoverPreview: { cover: 'BA==', screenshots: ['AA=='] } })
    }
  }
  const view = await mount(page)
  await settle()
  const doc = dom.window.document
  const panel = () => doc.querySelector('.cs-share')
  let clicks = 0
  const press = async (label, scope = panel()) => {
    clicks++
    await click(label, scope)
    await settle()
  }
  const share = (title = games[0].title) => press('Share', [...doc.querySelectorAll('.cs-gcard')].find(card => card.textContent.includes(title)))
  const type = async (label, text) => {
    await h.typeInto(panel().querySelector('[aria-label="' + label + '"]'), text)
    await settle()
  }
  const finish = (result, id = calls.at(-1).requestId) => h.act(async () => h.emit({ type: 'plugin.hermretro.job',
    payload: { id, game: games[0].id, kind: 'publish', ...result } }))
  return { calls, state, doc, panel, press, share, type, finish, view, clicks: () => clicks, statusReads: () => calls.filter(call => call.action === 'status').length }
}

await runScenarios([
  {
    name: 'share-rejected-after-close',
    body: async h => {
      const { share, panel, doc, press } = await open(h)
      const rpc = 'plugin.hermretro.game_share'
      const original = h.scenario.byMethod[rpc]
      for (const reopen of [true, false]) {
        const start = Promise.withResolvers()
        h.scenario.byMethod[rpc] = params => params.action === 'confirm' ? start.promise : original(params)
        await share()
        await press('Export ZIP')
        await h.tab('Build')
        assert.ok(!panel())
        if (reopen) await press('Share', doc.querySelector('.cs-b-head'))
        await h.act(async () => start.resolve({ ok: false, code: 'REVIEW_REQUIRED', error: 'Review expired.' }))
        await h.settle()
        h.check(reopen ? 'the reopened dialog owns a late refusal' : 'a closed dialog reports a late refusal once', () => {
          assert.deepEqual(h.scenario.storage.gameJobs, {})
          assert.deepEqual(h.scenario.notices.map(item => item.message), reopen ? [] : ['Review expired.'])
          if (reopen) assert.match(panel().textContent, /Review expired/)
        })
        await h.tab('Games')
      }
    }
  },
  {
    name: 'share-keyboard-and-connection',
    body: async h => {
      const { share, panel, doc, calls } = await open(h)
      await share()
      const key = (key, altKey = false) => h.act(async () => doc.activeElement.dispatchEvent(
        new h.dom.window.KeyboardEvent('keydown', { key, altKey, bubbles: true })))
      await key('ArrowRight', true)
      assert.equal(doc.activeElement.textContent, 'Export')
      await key('End')
      assert.equal(doc.activeElement.textContent, 'GitHub')
      await key('Home')
      await key('ArrowDown')
      h.check('keyboard navigation moves focus without changing destination or reading GitHub', () => {
        assert.equal(doc.activeElement.textContent, 'GitHub')
        assert.equal(calls.length, 1)
        assert.equal(calls[0].kind, 'export')
      })
      await h.act(async () => { h.scenario.connectionId = 'other' })
      await h.settle()
      h.check('a different studio cannot reuse the open review', () => assert.ok(!panel()))
    }
  },
  {
    name: 'share-replaced-cartridge',
    body: async h => {
      const games = [{ ...libraryGames(1000)[0], gameIdentity: 'original' }]
      const { panel, share, press, type, calls, view } = await open(h, { games })
      await share()
      await type('File name', 'draft-for-first')
      await press('Review export')
      const refresh = async gameIdentity => {
        const { games: shelf } = h.scenario
        const [original] = shelf.data.games
        h.scenario.games = h.answered({ ...shelf.data, games: [{ ...original, gameIdentity, updatedAt: 123 }] })
        await view.rerender()
        await h.settle()
      }
      await refresh('original')
      h.check('a shelf refresh keeps the existing export review', () => {
        assert.match(panel().textContent, /Export ZIP/)
        assert.equal(calls.filter(call => call.action === 'review').length, 2)
      })
      await refresh('replacement')
      h.check('a replacement with the same id and path cannot inherit the review', () => {
        assert.ok(!panel())
        assert.ok(calls.every(call => call.action !== 'confirm'))
      })
      await share()
      assert.equal(panel().querySelector('[aria-label="File name"]').value, 'comet')
    }
  },
  {
    name: 'share-reopen-directly-on-build',
    body: async h => {
      const [game] = libraryGames(1000)
      h.buildScenario({ selected: game.id })
      const request = { method: 'plugin.hermretro.game_share', params: { id: game.id, kind: 'export' }, progress: { format: 'zip' } }
      h.scenario.storage.gameJobs = { pending: request }
      h.scenario.games = h.answered({ ok: true, games: [game], unavailable: [], pending: [] })
      const job = { id: 'pending', game: game.id, state: 'running', kind: 'export', step: 'packing', percent: 34 }
      h.scenario.gameJobs = h.answered({ ok: true, jobs: [job] })
      const calls = []
      h.scenario.byMethod['plugin.hermretro.game_share'] = params => { calls.push(params); return { ok: true } }
      await h.mount(h.page)
      await h.settle()
      const doc = h.dom.window.document
      await h.click('Share', doc.querySelector('.cs-b-head'))
      await h.settle()
      const panel = doc.querySelector('.cs-share')
      h.check('Build restores the saved ZIP transfer on the first Share render', () => {
        assert.match(panel.querySelector('h3').textContent, /ZIP/)
        assert.equal(panel.querySelector('progress').value, 34)
      })
      await h.click('Cancel', panel)
      assert.deepEqual(calls, [{ action: 'cancel', id: game.id, requestId: 'pending' }])
    }
  },
  {
    name: 'share-switch-studio',
    body: async h => {
      const { share, press, calls } = await open(h)
      const readers = () => h.intervals.filter(item => item.ms === 2000)
      await share()
      await press('Export ZIP')
      const { id: game, requestId: id } = calls.at(-1)
      await h.tab('Build')
      const first = readers().at(-1)
      assert.ok(first)
      const connection = h.scenario.connectionId
      const switchTo = async target => {
        await h.act(async () => { h.scenario.connectionId = target })
        await h.settle()
      }
      const reads = []
      h.scenario.byMethod['plugin.hermretro.game_jobs'] = params => {
        reads.push(params)
        return { ok: true, jobs: [{ id, game, kind: 'export', state: 'succeeded', result: { path: '/games/comet.zip' } }] }
      }
      await switchTo('another')
      await h.act(async () => first.fn())
      h.scenario.gameJobs = h.answered({ ok: true, jobs: [], askedAt: Date.now() + 1000 })
      await h.tab('Games')
      h.check('neither the background timer nor a different shelf can lose the transfer', () => {
        assert.deepEqual(reads, [])
        assert.ok(h.scenario.storage.gameJobs[id])
        assert.deepEqual(h.scenario.notices, [])
      })
      await h.tab('Build')
      await switchTo(connection)
      await h.act(async () => readers().at(-1).fn())
      h.check('returning to the original studio recovers the transfer exactly once', () => {
        assert.deepEqual(reads, [{ ids: [id] }])
        assert.deepEqual(h.scenario.notices.map(n => n.message), ['Exported comet.zip'])
        assert.deepEqual(h.scenario.storage.gameJobs, {})
      })
    }
  },
  {
    name: 'share-missed-event',
    body: async h => {
      const { share, press, calls, finish } = await open(h)
      const readers = () => h.intervals.filter(item => item.ms === 2000)
      const idle = readers().length
      await share()
      await press('Export ZIP')
      const { id: game, requestId: id } = calls.at(-1)
      assert.equal(readers().length, idle)
      await h.tab('Build')
      const reads = []
      const terminal = { kind: 'export', state: 'succeeded', result: { path: '/games/comet.zip' } }
      const response = Promise.withResolvers()
      h.scenario.byMethod['plugin.hermretro.game_jobs'] = params => { reads.push(params); return response.promise }
      const timer = readers().at(-1)
      assert.ok(timer)
      await h.act(async () => {
        const pending = timer.fn()
        await timer.fn()
        response.resolve({ ok: true, jobs: [{ id, game, ...terminal }] })
        await pending
      })
      await finish(terminal, id)
      h.check('a missed event is recovered once and the background reader stops', () => {
        assert.deepEqual(reads, [{ ids: [id] }])
        assert.deepEqual(h.scenario.notices.map(n => n.message), ['Exported comet.zip'])
        assert.deepEqual(h.scenario.storage.gameJobs, {})
        assert.ok(!readers().includes(timer))
      })
    }
  },
  {
    name: 'share-confirm-lost-account',
    body: async h => {
      const { share, press, type, panel, finish, state, statusReads } = await open(h, { published: record })
      await share()
      await press('Prepare update')
      await type('Release notes', 'Faster laps')
      await press('Review upload')
      await press('Upload v1.0.1')
      state.status.accounts = ['other']
      await finish({ state: 'failed', error: { code: 'NOT_READY', error: 'Activate your account.', problems: [{ code: 'GH_INACTIVE' }] } })
      await h.settle()
      h.check('a changed CLI state refreshes the account picker without forcing sign-in', () => {
        assert.equal(statusReads(), 2)
        assert.match(panel().textContent, /other.*Activate your account.*Check again/)
        assert.doesNotMatch(panel().textContent, /Sign in|Upload v/)
      })
      await press('Check again')
      assert.equal(panel().querySelector('[aria-label="Release notes"]').value, 'Faster laps')
    }
  },
  {
    name: 'share-repeat-start-and-retry',
    body: async h => {
      const { calls, panel, share, type, press, finish } = await open(h)
      await share()
      await type('File name', 'space-flight')
      await press('Review export')
      const confirm = panel().querySelector('button.cs-share-primary')
      await h.act(async () => { confirm.click(); confirm.click() })
      await h.settle()
      const submits = () => calls.filter(item => item.action === 'confirm')
      assert.equal(submits().length, 1)
      await finish({ kind: 'export', state: 'failed', error: { code: 'IO_ERROR', error: 'Disk full.' } }, submits()[0].requestId)
      await h.settle()
      h.check('two rapid clicks start once and retry requires a fresh review with the same name', () => {
        assert.match(panel().textContent, /Disk full/)
        assert.match(panel().textContent, /Review export/)
        assert.doesNotMatch(panel().textContent, /Export ZIP/)
        assert.equal(panel().querySelector('input[aria-label="File name"]').value, 'space-flight')
      })
      await press('Review export')
      assert.equal(calls.at(-1).name, 'space-flight')
      assert.equal(submits().length, 1)
    }
  },
  {
    name: 'share-update-in-four-clicks',
    body: async h => {
      const { calls, panel, press, share, type, clicks } = await open(h, { published: record })
      await share()
      h.check('a published game opens on GitHub at its repository, with no introduction', () => {
        assert.equal(panel().querySelector('[aria-label=Destination] [aria-pressed=true]').textContent, 'GitHub')
        assert.equal(h.dom.window.document.activeElement.textContent, 'GitHub')
        assert.doesNotMatch(panel().textContent, /Before you upload|I Accept/)
        assert.match(panel().textContent, /Prepare update/)
      })
      await press('Prepare update')
      await type('Release notes', 'Faster laps')
      await press('Review upload')
      h.check('a clean review goes straight to the confirm screen', () => {
        assert.doesNotMatch(panel().textContent, /All checks passed|Passed \(/)
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload v1\.0\.1/)
      })
      await press('Upload v1.0.1')
      h.check('the update was confirmed with the reviewed key after four clicks', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(calls.at(-1).review, 'pinned')
        assert.equal(clicks(), 4)
      })
    }
  },
  {
    name: 'share-clean-checks-on-request',
    body: async h => {
      const { panel, press, share, type } = await open(h, { published: record })
      await share()
      await press('Prepare update')
      h.check('the form has no checks to show before a review', () => assert.doesNotMatch(panel().textContent, /Checks/))
      await type('Release notes', 'Faster laps')
      await press('Review upload')
      await press('Checks')
      h.check('the confirm screen opens a clean report', () => assert.match(panel().textContent, /All checks passed/))
      await press('Review upload')
      h.check('its button returns to the same confirmation', () => {
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload v1\.0\.1/)
      })
    }
  },
  {
    name: 'share-export-after-github',
    body: async h => {
      const { calls, panel, press, share, state } = await open(h, { published: { ...record, source: false } })
      state.warnings = [{ code: 'ROM_OMITTED', message: 'No ROM' }]
      const status = Promise.withResolvers()
      state.status = status.promise
      await share()
      await press('Export')
      h.check('the first export keeps its own defaults, whatever GitHub was last given', () => {
        const { mode, format } = calls.at(-1)
        assert.deepEqual({ mode, format }, { mode: 'source', format: 'folder' })
      })
      await h.act(async () => status.reject(new Error('timed out')))
      h.check('a GitHub setup read that fails late says nothing on Export', () => assert.ok(!panel().querySelector('[role=alert]')))
      state.status = { ok: false, error: 'GitHub setup unavailable.' }
      await press('GitHub')
      h.check('it is said on GitHub', () => assert.match(panel().querySelector('[role=alert]').textContent, /GitHub setup unavailable/))
    }
  },
  {
    name: 'share-export-keeps-github-edits',
    body: async h => {
      const { panel, press, share, type, state } = await open(h, { published: record })
      await share()
      await press('Prepare update')
      await type('Copyright holder', 'Grace')
      state.exportBlocking = [{ code: 'NO_SOURCE', message: 'No project' }]
      await press('Export')
      await press('GitHub')
      await press('Prepare update')
      h.check('an export that finds no project leaves the GitHub form as it was', () => {
        assert.equal(panel().querySelector('[aria-label="Copyright holder"]').value, 'Grace')
      })
    }
  },
  {
    name: 'share-first-upload-in-five-clicks',
    body: async h => {
      const { calls, panel, press, share, type, clicks, finish, state } = await open(h)
      await share()
      h.check('a game never published opens on Export', () => {
        assert.equal(panel().querySelector('[aria-label=Destination] [aria-pressed=true]').textContent, 'Export')
      })
      await press('GitHub')
      h.check('the introduction has no opt-out checkbox', () => {
        assert.match(panel().textContent, /Before you upload/)
        assert.ok(!panel().querySelector('input[type=checkbox]'), 'no checkbox')
        assert.doesNotMatch(panel().textContent, /Don.t show this again/)
      })
      await press('I Accept')
      await type('Release notes', 'First release')
      await press('Review upload')
      h.check('the new repository is confirmed with its description', () => {
        assert.match(panel().textContent, /DescriptionDodge the comets\./)
      })
      await press('Create & upload')
      h.check('a clean first upload is confirmed after five clicks', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(clicks(), 5)
      })
      await finish({ state: 'succeeded', result: { url: 'https://github.com/ada/comet', repo: 'ada/comet', visibility: 'public', version: '0.0.1' } })
      await press('Done')
      state.published = null
      const before = clicks()
      await share('Robo Run')
      await press('GitHub')
      h.check('I Accept is remembered for the next game', () => {
        assert.doesNotMatch(panel().textContent, /Before you upload/)
      })
      await type('Release notes', 'First release')
      await press('Review upload')
      await press('Create & upload')
      h.check('a later game uploads in four clicks', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(clicks() - before, 4)
      })
    }
  },
  {
    name: 'share-findings-keep-the-checks-screen',
    body: async h => {
      const { panel, press, share, type, state } = await open(h, { published: record })
      state.warnings = [{ code: 'PUBLIC_HISTORY', message: 'Earlier source remains public.' }]
      await share()
      await press('Prepare update')
      await type('Release notes', 'Fix')
      await press('Review upload')
      h.check('the public history warning alone is shown on the confirm screen', () => {
        assert.match(panel().textContent, /Earlier source remains public/)
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload v1\.0\.1/)
      })
      await press('Back')
      state.warnings.push({ code: 'README_LINK', message: 'Broken link' })
      await press('Review upload')
      h.check('another warning shows the checks screen first', () => {
        assert.match(panel().textContent, /Ready with warnings/)
        assert.equal(panel().querySelector('.cs-share-primary').textContent, 'Review upload')
      })
      await press('Review upload')
      h.check('its button then goes to the confirm screen, which links back to the checks', () => {
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload v1\.0\.1/)
        assert.match(panel().textContent, /2 warnings/)
      })
      await press('2 warnings')
      assert.match(panel().textContent, /Ready with warnings/)
      state.warnings = []
      await press('Recheck')
      h.check('a clean recheck goes to the confirm screen', () => {
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload v1\.0\.1/)
      })
    }
  },
  {
    name: 'share-replaced-on-github',
    body: async h => {
      const { panel, press, share, type, state } = await open(h, { published: record })
      state.repo = { replaced: ['README.md', 'src/main.c'], old: 'b'.repeat(40), visibility: 'private' }
      const listed = () => [...panel().querySelectorAll('details')].find(item => /Replaces edits on GitHub/.test(item.textContent))
      await share()
      await press('Repository settings')
      h.check('a repository with unreviewed commits is not offered to be made public', () => {
        assert.match(panel().textContent, /The remote branch changed/)
        assert.doesNotMatch(panel().textContent, /Change visibility/)
      })
      await press('Done')
      await press('Prepare update')
      h.check('the form lists the files the upload replaces', () => {
        assert.equal(listed().querySelector('summary').textContent, 'Replaces edits on GitHub (2)')
      })
      await type('Release notes', 'Fix')
      await press('Review upload')
      h.check('the confirm screen lists them open', () => {
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload v1\.0\.1/)
        assert.ok(listed().open)
        assert.deepEqual([...listed().querySelectorAll('div')].map(item => item.textContent), ['README.md', 'src/main.c'])
      })
    }
  },
  {
    name: 'share-unlink',
    body: async h => {
      const { calls, panel, press, share, state, type, finish } = await open(h, { published: record })
      const lose = revision => Object.assign(state, {
        unlink: { repo: 'ada/comet', repoId: 7, revision }, repo: { state: 'missing', visibility: null },
        blocking: [{ code: 'NO_CHANGES', message: 'Nothing changed.' }, { code: 'REPO_GONE', message: 'GitHub no longer shows ada/comet to ada.' }]
      })
      await share()
      await press('Prepare update')
      await type('Release notes', 'Faster laps')
      await press('Back')
      await press('Export')
      lose('r1')
      await press('GitHub')
      h.check('a lost repository shows why and one way on', () => {
        assert.equal(panel().querySelector('[role=alert]').textContent, 'GitHub no longer shows ada/comet to ada.')
        assert.equal(panel().querySelector('.cs-share-primary').textContent, 'Unlink repository')
        assert.doesNotMatch(panel().textContent, /Prepare update/)
      })
      const first = panel().querySelector('.cs-share-primary')
      await press('Unlink repository')
      h.check('the confirmation names the repository and nothing was sent', () => {
        assert.match(panel().querySelector('.cs-share-note').textContent, /ada\/comet/)
        assert.ok(panel().querySelector('.cs-share-primary') !== first, 'a second Enter does not confirm')
        assert.equal(calls.some(call => call.action === 'unlink'), false)
      })
      await press('Back')
      await press('Unlink repository')
      state.unlinkError = 'GitHub did not say whether ada/comet exists.'
      await press('Unlink')
      h.check('a refusal is shown and the game stays linked', () => {
        assert.match(panel().textContent, /GitHub did not say/)
      })
      state.unlinkError = null
      state.unlink = { repo: 'ada/comet', repoId: 7, revision: 'r2' }
      await press('Check again')
      h.check('checking again offers what is true now', () => {
        assert.doesNotMatch(panel().textContent, /GitHub did not say|Choose a visibility/)
      })
      await press('Unlink repository')
      await press('Unlink')
      h.check('the reviewed records are unlinked for the reviewed account', () => {
        const sent = calls.findLast(call => call.action === 'unlink')
        assert.deepEqual([sent.repo, sent.repoId, sent.revision, sent.account, sent.accountId], ['ada/comet', 7, 'r2', 'ada', 2])
      })
      h.check('the form is a first upload', () => {
        assert.ok(panel().querySelector('[aria-label=Repository]'), 'a repository name to choose')
        assert.ok(panel().querySelector('[aria-label=Visibility]'))
        assert.doesNotMatch(panel().textContent, /Version bump|Unlink/)
      })
      h.check('it keeps the notes written for the update', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, 'Faster laps')
      })
      await press('Review upload')
      await press('Create & upload')
      state.published = { ...record, version: '0.0.1' }
      await finish({ state: 'succeeded', result: { url: 'https://github.com/ada/comet', repo: 'ada/comet', visibility: 'public', version: '0.0.1' } })
      await press('Done')
      lose('r3')
      await share()
      await press('Unlink repository')
      await press('Unlink')
      h.check('notes that went out are not offered after another unlink', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, '')
      })
    }
  },
  {
    name: 'share-unlink-interrupted-upload',
    body: async h => {
      const { panel, press, share, state, scenario = h.scenario } = await open(h)
      scenario.byMethod['plugin.hermretro.game_share'] = (answer => params => params.kind === 'publish' && params.action === 'review' && state.unlink
        ? { ok: false, github: { signedIn: true, login: 'ada', id: 2 }, blocking: [{ code: 'REPO_GONE', message: 'Gone.' }], warnings: [],
          published: null, settled: null, unlink: state.unlink }
        : answer(params))(scenario.byMethod['plugin.hermretro.game_share'])
      state.unlink = { repo: 'ada/comet', repoId: 7, revision: 'r1' }
      await share()
      await press('GitHub')
      await press('I Accept')
      await press('Unlink repository')
      await press('Unlink')
      h.check('an interrupted first upload is freed with no published version', () => {
        assert.ok(panel().querySelector('[aria-label=Repository]'))
      })
    }
  },
  {
    name: 'share-publish-clean-review',
    body: async h => {
      const { calls, panel, press, share, type } = await open(h, { published: record, flags: ['discover'] })
      await share()
      const before = calls.length
      await press('Publish')
      h.check('the Publish introduction of a published game shows before any GitHub call', () => {
        assert.match(panel().textContent, /Before you publish/)
        assert.equal(calls.length, before)
      })
      await press('I Accept')
      await press('Create listing')
      await h.act(async () => panel().querySelector('.cs-share-shots button').click())
      await h.act(async () => panel().querySelector('.cs-share-check input').click())
      await type('Release notes', 'Listed')
      await press('Preview listing')
      h.check('passing local checks and status go straight to the submission confirm', () => {
        assert.doesNotMatch(panel().textContent, /All checks passed|Ready with warnings/)
        assert.match(panel().querySelector('.cs-share-primary').textContent, /Upload & submit/)
      })
    }
  },
  {
    name: 'share-export-clean-review',
    body: async h => {
      const { panel, press, share, type, state } = await open(h)
      await share()
      await type('File name', 'comet-copy')
      await press('Review export')
      h.check('a clean export review goes straight to the confirm screen', () => {
        assert.doesNotMatch(panel().textContent, /All checks passed/)
        assert.equal(panel().querySelector('.cs-share-primary').textContent, 'Export ZIP')
      })
      await press('Back')
      state.warnings = [{ code: 'ROM_OMITTED', message: 'No ROM' }]
      await type('File name', 'comet-other')
      await press('Review export')
      assert.match(panel().textContent, /Ready with warnings/)
    }
  },
  {
    name: 'share-release-notes-kept',
    body: async h => {
      const { panel, press, share, type, state, finish } = await open(h, { flags: ['discover'] })
      await share()
      await press('GitHub')
      await press('I Accept')
      await type('Release notes', 'First release')
      await press('Cancel')
      await share()
      await press('GitHub')
      h.check('closing the dialog keeps the release notes', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, 'First release')
      })
      await press('Review upload')
      await press('Create & upload')
      state.published = { ...record, version: '0.0.1' }
      await finish({ state: 'succeeded', result: { url: 'https://github.com/ada/comet', repo: 'ada/comet', visibility: 'public', version: '0.0.1', account: 'ada', commit: record.commit } })
      await press('Continue to Publish')
      await press('I Accept')
      h.check('Continue to Publish keeps the release notes', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, 'First release')
      })
      await press('GitHub')
      await press('Prepare update')
      h.check('the next update does not start with the notes of the version that just went out', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, '')
      })
      await h.tab('Build')
      state.published = { ...record, commit: 'b'.repeat(40) }
      await h.tab('Games')
      await h.settle()
      await share()
      await press('Publish')
      await press('Create listing')
      h.check('notes written for a version that went out are not offered for the next', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, '')
      })
    }
  },
  {
    name: 'share-release-notes-after-reopening',
    body: async h => {
      const { calls, doc, panel, press, share, type, state, finish } = await open(h, { published: record, flags: ['discover'] })
      await share()
      await press('Prepare update')
      await type('Release notes', 'Faster laps')
      await press('Review upload')
      await press('Upload v1.0.1')
      const id = calls.at(-1).requestId
      h.scenario.gameJobs = h.answered({ ok: true, jobs: [{ id, state: 'running', game: calls.at(-1).id, kind: 'publish', step: 'publishing' }] })
      await h.tab('Build')
      await press('Share', doc)
      const commit = 'b'.repeat(40)
      state.published = { ...record, version: '1.0.1', commit }
      await finish({ state: 'succeeded', result: { url: 'https://github.com/ada/comet', repo: 'ada/comet', visibility: 'public', version: '1.0.1', account: 'ada', commit } }, id)
      await press('Continue to Publish')
      await press('I Accept')
      h.check('Continue to Publish keeps the notes of an upload whose dialog was reopened', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, 'Faster laps')
      })
    }
  },
  {
    name: 'share-release-notes-of-another-game',
    body: async h => {
      const [first, second] = libraryGames(1000)
      const games = [{ ...first, gameIdentity: 'first' }, second]
      const { panel, press, share, type } = await open(h, { games })
      await share()
      await press('GitHub')
      await press('I Accept')
      await type('Release notes', 'Notes of the deleted game')
      await h.tab('Build')
      h.scenario.games = h.answered({ ok: true, games: [{ ...first, gameIdentity: 'second', published: false }, { ...second, published: false }], pending: [], device: { hardwareEnabled: false } })
      await h.act(async () => h.emit({ type: 'plugin.hermretro.updates', payload: {} }))
      await h.tab('Games')
      await h.settle()
      await share()
      await press('GitHub')
      h.check('a new game in a deleted game\'s folder starts without its notes', () => {
        assert.equal(panel().querySelector('[aria-label="Release notes"]').value, '')
      })
    }
  },
  {
    name: 'share-settled-notice',
    body: async h => {
      const { press, share, type, finish, scenario = h.scenario } = await open(h, { published: record })
      for (const [result, message] of [['dropped', 'Upload interrupted: ada/comet v1.0.0'], ['finished', 'Uploaded ada/comet v1.0.0']]) {
        await share()
        await press('Prepare update')
        await type('Release notes', 'Fix')
        await press('Review upload')
        await press('Upload v1.0.1')
        await h.tab('Build')
        await finish({ state: 'succeeded', result: { ok: false, settled: { result, repo: 'ada/comet', version: '1.0.0', url: 'https://github.com/ada/comet' } } })
        h.check('an earlier push that was ' + result + ' is announced and its job forgotten', () => {
          assert.equal(scenario.notices.at(-1).message, message)
          assert.deepEqual(Object.values(scenario.storage).filter(value => value && typeof value === 'object' && Object.values(value).some(item => item?.method)), [])
        })
        await h.tab('Games')
        await h.settle()
      }
    }
  },
  {
    name: 'share-settled-by-the-first-review',
    body: async h => {
      const { calls, panel, press, share, state, scenario = h.scenario } = await open(h, { published: { ...record, source: false } })
      const dropped = { result: 'dropped', repo: 'ada/comet', version: '1.0.1', url: 'https://github.com/ada/comet' }
      state.settled = dropped
      await share()
      h.check('the outcome of an interrupted upload shows for a game last released as Game only', () => {
        assert.match(panel().textContent, /Upload interrupted.*ada\/comet · v1\.0\.1/)
      })
      await press('Done')
      const answer = scenario.byMethod['plugin.hermretro.game_share']
      const first = Promise.withResolvers()
      scenario.byMethod['plugin.hermretro.game_share'] = params => first.promise.then(() => answer(params))
      state.settled = dropped
      await share()
      await press('Cancel')
      await h.act(async () => first.resolve())
      await h.settle()
      h.check('a dialog closed before that answer came announces it', () => {
        assert.deepEqual(scenario.notices.map(notice => notice.message), ['Upload interrupted: ada/comet v1.0.1'])
      })
      scenario.byMethod['plugin.hermretro.game_share'] = answer
      await share()
      h.check('it is told once, and the next review follows the last release', () => {
        assert.match(panel().textContent, /Prepare update/)
        assert.equal(calls.at(-1).mode, 'game')
      })
    }
  },
  {
    name: 'share-setup-status-once',
    body: async h => {
      const { calls, panel, press, share, state, statusReads } = await open(h, { published: record })
      const status = Promise.withResolvers()
      state.status = status.promise
      state.signedIn = false
      await share()
      h.check('the status is read beside the first review, not before it', () => {
        assert.deepEqual(calls.map(call => call.action), ['status', 'review'])
      })
      h.check('a signed-out answer waits for the status that explains it', () => {
        assert.match(panel().textContent, /Checking GitHub/)
        assert.doesNotMatch(panel().textContent, /not signed in|Sign in/)
      })
      await h.act(async () => status.resolve({ ok: true, git: true, gh: true, accounts: [] }))
      assert.match(panel().textContent, /Sign in/)
      state.status = { ok: true, git: true, gh: true, accounts: ['ada'] }
      state.signedIn = true
      await press('Check again')
      assert.equal(statusReads(), 2)
      await press('Prepare update')
      await press('Export')
      await press('GitHub')
      h.check('changing tabs and screens reads no status again', () => assert.equal(statusReads(), 2))
      state.signedIn = false
      await press('Prepare update')
      const field = panel().querySelector('[aria-label="Version bump"]')
      await h.act(async () => {
        field.value = 'minor'
        field.dispatchEvent(new h.dom.window.Event('change', { bubbles: true }))
      })
      await h.settle()
      h.check('a signed-out answer reads the status again', () => assert.equal(statusReads(), 3))
    }
  },
  {
    name: 'share-outcome-at-once',
    body: async h => {
      const { panel, press, share, type, state, scenario = h.scenario } = await open(h, { published: record })
      await share()
      await press('Prepare update')
      await type('Release notes', 'Fix')
      await press('Review upload')
      state.outcome = { state: 'failed', error: { error: 'Push refused.' } }
      await press('Upload v1.0.1')
      h.check('a failure that arrives with the start is shown in the dialog alone', () => {
        assert.match(panel().textContent, /Push refused/)
        assert.deepEqual(scenario.notices, [])
      })
      await press('Export')
      state.outcome = { state: 'succeeded', result: { path: '/games/comet.zip' } }
      await press('Export ZIP')
      h.check('an export that ends at once is shown in the dialog alone', () => {
        assert.match(panel().textContent, /Done/)
        assert.deepEqual(scenario.notices, [])
      })
    }
  },
  {
    name: 'share-outcome-notices',
    body: async h => {
      const { panel, press, share, type, finish, scenario = h.scenario } = await open(h, { published: record })
      await share()
      await press('Prepare update')
      await type('Release notes', 'Fix')
      await press('Review upload')
      await press('Upload v1.0.1')
      await finish({ state: 'failed', error: { error: 'Push refused.' } })
      h.check('a failure shown in its open dialog is not also a toast', () => {
        assert.match(panel().textContent, /Push refused/)
        assert.deepEqual(scenario.notices, [])
      })
      await press('Review upload')
      await press('Upload v1.0.1')
      await h.tab('Build')
      await finish({ state: 'succeeded', result: { url: 'https://github.com/ada/comet', repo: 'ada/comet', visibility: 'public', version: '1.0.1' } })
      h.check('an upload that finishes with the dialog closed is announced once, with a link', () => {
        assert.equal(scenario.notices.length, 1)
        assert.equal(scenario.notices[0].message, 'Uploaded ada/comet v1.0.1')
        assert.equal(scenario.notices[0].action.label, 'Open on GitHub')
      })
      await h.tab('Games')
      await h.settle()
      await share()
      await press('Prepare update')
      await press('Review upload')
      await press('Upload v1.0.1')
      await h.tab('Build')
      await finish({ state: 'failed', error: { error: 'Push refused.' } })
      h.check('a failure with no dialog open still notifies', () => {
        assert.deepEqual(scenario.notices.at(-1), { kind: 'error', message: 'Upload failed: Push refused.' })
      })
    }
  }
])
