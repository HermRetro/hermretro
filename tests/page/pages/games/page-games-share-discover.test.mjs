import assert from 'node:assert/strict'
import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

const listing = { title: 'Drift', description: 'Fly through space.', genre: 'Action' }
const published = { version: '1.0.0', source: true, commit: 'a'.repeat(40), repo: 'ada/drift' }
const submitted = { ok: true, status: 'inReview', number: 42, url: 'https://github.com/HermRetro/discover/pull/42', listing }
const local = {
  ok: true, screenshots: ['AA==', 'Ag==', 'Aw==', 'BA=='], romSha256: 'sha-one',
  checks: [{ name: 'Header', status: 'passed', message: '32 KB' },
    { name: 'Emulator', status: 'warning', message: 'Check playability manually.' }]
}

async function openShare(h, previous = null, { discover = true, build = false, hosting = false, status = previous ? submitted : { ok: true, status: 'none' } } = {}) {
  const { act, answered, buildScenario, click, dom, mount, page, scenario, settle } = h
  const game = libraryGames(1000)[0]
  buildScenario({ selected: game.id })
  scenario.status.data.flags = discover ? ['discover'] : []
  if (hosting) scenario.status.data.flags.push('discover_hosting')
  scenario.storage.page = build ? 'build' : 'games'
  scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const calls = []
  const responses = { discoverCheck: local, discoverStatus: status, discoverSubmit: submitted,
    discoverGallery: { ok: true, commit: published.commit, listing, screenshots: ['AA=='] },
    discoverWithdraw: { ok: true, status: 'withdrawn', number: 42 } }
  scenario.byMethod['plugin.hermretro.game_share_setup'] = () => ({ ok: true, git: true, gh: true, accounts: ['ada'] })
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params)
    if (typeof responses[params.action] === 'function') return responses[params.action](params)
    if (params.action in responses) return responses[params.action]
    if (params.action === 'confirm') {
      return { ok: true, job: { id: params.requestId, state: 'succeeded', game: game.id, kind: 'publish',
        result: { ...published, url: 'https://github.com/ada/drift', account: 'ada', visibility: 'public', submission: responses.submission } } }
    }
    if (params.kind === 'export') return { ok: true, name: 'drift', manifest: [] }
    return {
      ok: true, github: { signedIn: true, login: 'ada' }, repo: { visibility: 'public', name: published.repo, state: 'occupied' },
      licenses: ['MIT'], licence: 'MIT', copyright: 'Ada', version: previous ? '1.1.0' : '1.0.0',
      discoverPreview: params.discover && { cover: 'BA==', screenshots: params.discover.screenshots.map((_, i) => btoa(String(i))) },
      hasGallery: !!previous && previous.gallery !== false, published: responses.publication ?? previous ?? { ...published, version: '0.9.0' }, manifest: [], changes: params.changes, review: params.discover || params.changes ? 'pinned' : null
    }
  }
  const studio = await mount(page)
  await settle()
  const doc = dom.window.document
  await click('Share', doc.querySelector(build ? '.cs-b-head' : '.cs-gcard'))
  await settle()
  const panel = doc.querySelector('.cs-share')
  const press = async label => {
    await click(label, panel)
    await settle()
    if (['Review upload','Preview listing'].includes(label) && find('.cs-share-report') && find('.cs-share-primary')?.textContent === label) {
      await click(label, panel)
      await settle()
    }
  }
  const find = selector => panel.querySelector(selector)
  const toggle = async selector => act(async () => find(selector).click())
  await press(discover ? 'Publish' : 'GitHub')
  await press('I Accept')
  if (!discover) await press('Prepare update')
  async function enable() {
    if (find('[aria-label=Title]')) return press('Back')
    await press('Edit listing')
    if (!previous && find('.cs-share-shots button') && !find('.cs-share-shots [aria-pressed=true]')) await toggle('.cs-share-shots button')
    if (!previous && find('[aria-label="Release notes"]')) await h.typeInto(find('[aria-label="Release notes"]'), 'First listing')
  }
  return {
    setDiscover: async (on, withHosting = hosting) => {
      scenario.status.data.flags = on ? ['discover'] : []
      if (on && withHosting) scenario.status.data.flags.push('discover_hosting')
      await studio.rerender()
    },
    panel, find, press, game, calls, responses, primary: () => find('.cs-share-primary'),
    enable, rights: () => toggle('.cs-share-check input'),
    mirror: () => toggle('.cs-share-form .cs-share-check:last-child input'),
    shot: n => toggle('.cs-share-shots button:nth-child(' + n + ')')
  }
}

await runScenarios([
  {
    name: 'page-games-share-discover-paused',
    body: async h => {
      const clock = h.holdTimers(30_000)
      const { window } = h.dom
      Object.defineProperty(window.document, 'visibilityState', { value: 'visible' })
      const { calls, responses, find, press } = await openShare(h, published)
      const pending = Promise.withResolvers()
      responses.discoverStatus = pending.promise
      await clock.fire()
      await press('Edit listing')
      await press('Back')
      const count = calls.length
      await h.act(async () => window.dispatchEvent(new window.Event('focus')))
      assert.equal(calls.length, count)
      await press('Withdraw')
      await press('Keep submission')
      await h.act(async () => window.dispatchEvent(new window.Event('focus')))
      await clock.fire()
      assert.equal(calls.length, count)
      await press('Withdraw')
      await h.act(async () => pending.resolve({ ...submitted, number: 43 }))
      h.check('a late check cannot transfer confirmation to a different submission', () => {
        assert.doesNotMatch(find('.cs-share-status').textContent, /Confirm withdrawal/)
      })
      responses.discoverStatus = { ...submitted, number: 43, status: 'live' }
      await clock.fire()
      assert.match(find('.cs-share-status').textContent, /Live/)
    }
  },
  {
    name: 'page-games-share-discover-verified-rename',
    body: async h => {
      const status = { ok: false, code: 'REPO_RENAMED', error: 'GitHub knows ada/drift as ada/race.' }
      const { panel, responses, enable, rights, press, calls } = await openShare(h, null, { status })
      await enable()
      await rights()
      const repo = { visibility: 'public', state: 'occupied', name: 'ada/race', fullName: 'ada/race',
        id: 77, branch: 'main', old: 'different' }
      responses.review = { ok: true, github: { signedIn: true, login: 'ada' }, repo, review: 'reviewed',
        published: { ...published, repoId: 77, branch: 'main' }, version: '1.0.1', licenses: ['MIT'],
        discoverPreview: { cover: 'BA==', screenshots: ['AA=='] }, manifest: [] }
      await press('Preview listing')
      h.check('a rename cannot clear a status blocker for a different remote commit', () => {
        assert.match(panel.textContent, /Submission blocked/)
        assert.doesNotMatch(panel.textContent, /Upload & submit|Withdraw|Resubmit/)
      })
      await press('Back')
      responses.review = { ...responses.review, repo: { ...repo, old: published.commit } }
      await press('Preview listing')
      h.check('a verified listing update can record the new repository name without reviving stale actions', () => {
        assert.match(panel.textContent, /ada\/race/)
        assert.match(panel.textContent, /Upload & submit/)
        assert.doesNotMatch(panel.textContent, /Withdraw|Resubmit/)
        assert.equal(calls.some(call => call.action === 'confirm'), false)
      })
    }
  },
  {
    name: 'page-games-share-discover-rename',
    body: async h => {
      const clock = h.holdTimers(30_000)
      Object.defineProperty(h.dom.window.document, 'visibilityState', { value: 'visible' })
      const { calls, responses, find, press } = await openShare(h, published)
      responses.discoverStatus = { ok: false, code: 'REPO_RENAMED', error: 'GitHub knows ada/drift as ada/race.' }
      await clock.fire()
      const count = calls.length
      await clock.fire()
      h.check('a confirmed rename retires stale status and withdrawal until a manual refresh', () => {
        assert.match(find('.cs-share-status').textContent, /Status unavailable/)
        assert.match(find('.cs-share-status [role=alert]').textContent, /ada\/race/)
        assert.doesNotMatch(find('.cs-share-status').textContent, /Withdraw|In review/)
        assert.equal(calls.length, count)
      })
      responses.discoverStatus = submitted
      await press('Refresh')
      assert.match(find('.cs-share-status').textContent, /In review/)
    }
  },
  {
    name: 'page-games-share-discover-rename-actions',
    body: async h => {
      const { find, press, responses, enable } = await openShare(h, published)
      const renamed = { ok: false, code: 'REPO_RENAMED', error: 'GitHub knows ada/drift as ada/race.' }
      const cleared = () => {
        assert.match(find('.cs-share-status').textContent, /ada\/race/)
        assert.doesNotMatch(find('.cs-share-status').textContent, /Withdraw|In review/)
      }
      responses.discoverWithdraw = renamed
      await press('Withdraw')
      await press('Confirm withdrawal')
      h.check('withdrawal detects a rename before the next refresh', cleared)
      await press('Refresh')
      assert.match(find('.cs-share-status').textContent, /In review/)
      responses.discoverGallery = renamed
      await enable()
      h.check('gallery verification retires the stale submission while editing', cleared)
    }
  },
  {
    name: 'page-games-share-discover-rename-overlap',
    body: async h => {
      const clock = h.holdTimers(30_000)
      Object.defineProperty(h.dom.window.document, 'visibilityState', { value: 'visible' })
      const { find, press, responses, enable } = await openShare(h, published)
      const renamed = { ok: false, code: 'REPO_RENAMED', error: 'GitHub knows ada/drift as ada/race.' }
      const check = Promise.withResolvers()
      responses.discoverStatus = check.promise
      await clock.fire()
      responses.discoverWithdraw = { ok: false, error: 'Try again' }
      await press('Withdraw')
      await press('Confirm withdrawal')
      await h.act(async () => check.resolve(renamed))
      assert.doesNotMatch(find('.cs-share-status').textContent, /Withdraw|In review/)
      responses.discoverStatus = { ...submitted, status: 'changesRequested' }
      await press('Refresh')
      const late = Promise.withResolvers()
      responses.discoverGallery = late.promise
      await press('Edit listing')
      await enable()
      await h.act(async () => late.resolve(renamed))
      h.check('closing the editor cannot hide a confirmed rename', () => {
        assert.match(find('.cs-share-status').textContent, /ada\/race/)
        assert.doesNotMatch(find('.cs-share-status').textContent, /Withdraw|Changes requested/)
      })
      await press('Refresh')
      const older = Promise.withResolvers()
      responses.discoverGallery = older.promise
      await press('Edit listing')
      await enable()
      await press('Refresh')
      await h.act(async () => older.resolve(renamed))
      assert.match(find('.cs-share-status').textContent, /Changes requested/)
    }
  },
  {
    name: 'page-games-share-discover-rename-withdrawing',
    body: async h => {
      const status = { ...submitted, status: 'changesRequested' }
      const { find, press, responses } = await openShare(h, published, { status })
      const gallery = Promise.withResolvers()
      const withdrawal = Promise.withResolvers()
      responses.discoverGallery = gallery.promise
      responses.discoverWithdraw = withdrawal.promise
      await press('Edit listing')
      await press('Withdraw')
      await press('Confirm withdrawal')
      await h.act(async () => gallery.resolve({ ok: false, code: 'REPO_RENAMED', error: 'Renamed to ada/race.' }))
      assert.equal(find('.cs-share-status button').disabled, true)
      await h.act(async () => withdrawal.resolve({ ok: false, error: 'Timeout' }))
      h.check('a failed withdrawal cannot replace a rename confirmed while it was pending', () => {
        assert.match(find('.cs-share-status').textContent, /ada\/race/)
        assert.doesNotMatch(find('.cs-share-status').textContent, /Withdraw|Timeout|Changes requested/)
        assert.equal(find('.cs-share-status button').disabled, false)
      })
      await press('Refresh')
      assert.match(find('.cs-share-status').textContent, /Changes requested/)
    }
  },
  {
    name: 'page-games-share-discover-auto',
    body: async h => {
      const clock = h.holdTimers(30_000)
      Object.defineProperty(h.dom.window.document, 'visibilityState', { value: 'visible' })
      const { calls, responses, find, press } = await openShare(h, published)
      const status = () => find('.cs-share-status [role=status]').textContent
      responses.discoverStatus = { ...submitted, status: 'publishing' }
      await clock.fire()
      assert.equal(status(), 'Discover · Publishing')
      responses.discoverStatus = { ok: false, error: 'Try again' }
      await clock.fire()
      assert.equal(status(), 'Discover · Publishing')
      await press('Refresh')
      assert.match(find('.cs-share-status').textContent, /Try again/)
      responses.discoverStatus = { ...submitted, status: 'live' }
      await clock.fire()
      const count = calls.length
      await clock.fire()
      h.check('pending submissions follow publication and stop checking once live', () => {
        assert.equal(status(), 'Discover · Live')
        assert.equal(calls.length, count)
        assert.deepEqual(calls.filter(item => item.action.startsWith('discover')).map(item => item.action),
          Array(5).fill('discoverStatus'))
      })
      await press('Refresh')
      assert.equal(calls.length, count + 1)
    }
  },
  {
    name: 'page-games-share-discover-off',
    body: async h => {
      const { check, typeInto } = h
      const { panel, find, calls, press, setDiscover } = await openShare(h, published, { discover: false, build: true })
      check('Build can share a published game with no Discover controls or status read', () => {
        assert.ok(![...panel.querySelectorAll('button')].some(button => button.textContent === 'Publish'))
        assert.doesNotMatch(panel.textContent, /Discover/)
        assert.deepEqual(calls.map(item => item.action), ['review', 'review'])
      })
      await typeInto(find('[aria-label="Release notes"]'), 'New level')
      await press('Review upload')
      await press('Upload v1.1.0')
      check('an ordinary upload and its result never ask for submission status', () => {
        assert.deepEqual(calls.map(item => item.action), ['review', 'review', 'review', 'confirm'])
        assert.ok(!calls.some(item => 'discover' in item || 'submit' in item))
        assert.equal(panel.querySelectorAll('.cs-share-stages li').length, 2)
        assert.doesNotMatch(panel.textContent, /Repository created/)
        assert.match(panel.textContent, /Uploaded.*Open on GitHub/)
        assert.doesNotMatch(panel.textContent, /Discover|Continue to Publish/)
      })
      await setDiscover(true)
      assert.match(panel.textContent, /Continue to Publish/)
      await setDiscover(false)
      check('the public upload link stays when the Publish shortcut is hidden', () => {
        assert.match(panel.textContent, /Open on GitHub/)
        assert.doesNotMatch(panel.textContent, /Continue to Publish/)
      })
    }
  },
  {
    name: 'page-games-share-discover-hosting-preview',
    body: async h => {
      const { panel, find, press, responses, setDiscover, enable, rights, mirror } = await openShare(h, published, { hosting: true })
      await enable()
      await mirror()
      await rights()
      await h.typeInto(find('[aria-label="Release notes"]'), 'New level')
      // A separate publish advanced the commit, so the draft resets when the review arrives.
      responses.publication = { ...published, commit: 'b'.repeat(40) }
      await press('Preview listing')
      assert.match(panel.textContent, /Temporary Discover hosting enabled/)
      await setDiscover(true, false)
      h.check('hosting off retires the reviewed grant even after a publication reset the draft', () => {
        assert.doesNotMatch(panel.textContent, /temporarily store|Temporary Discover hosting enabled|Upload & submit/)
        assert.ok(find('[aria-label=Title]'))
      })
    }
  },
  {
    name: 'page-games-share-discover-toggle',
    body: async h => {
      const { act, check, typeInto } = h
      const { panel, find, calls, press, responses, setDiscover, enable, rights, mirror, primary } = await openShare(h, published, { hosting: true })
      const status = Promise.withResolvers()
      responses.discoverStatus = status.promise
      await press('Refresh')
      await enable()
      assert.equal(find('.cs-share-form .cs-share-check:last-child input').checked, false)
      await mirror()
      await typeInto(find('[aria-label=Title]'), 'My draft')
      await rights()
      await typeInto(find('[aria-label="Release notes"]'), 'New level')
      await press('Preview listing')
      check('confirmation waits for the outstanding submission status', () => {
        assert.match(panel.textContent, /Checking game/)
        assert.doesNotMatch(panel.textContent, /Upload & submit/)
      })
      await act(async () => status.resolve(submitted))
      await press('Preview listing')
      assert.match(panel.textContent, /Upload & submit/)
      assert.equal(calls.at(-1).discover.mirror, true)
      assert.match(panel.textContent, /Temporary Discover hosting enabled/)
      await setDiscover(true, false)
      check('disabling hosting retires its review and preserves the listing', () => {
        assert.doesNotMatch(panel.textContent, /temporarily store|Temporary Discover hosting enabled|Upload & submit/)
        assert.equal(find('[aria-label=Title]').value, 'My draft')
      })
      await press('Preview listing')
      assert.equal('mirror' in calls.at(-1).discover, false)
      await press('Back')
      const late = Promise.withResolvers()
      responses.discoverStatus = late.promise
      await press('Refresh')
      await press('Preview listing')
      await setDiscover(false)
      check('disabling Discover retires the listing review without losing the ordinary changelog', () => {
        assert.doesNotMatch(panel.textContent, /Discover|Publish/)
        assert.doesNotMatch(panel.textContent, /My draft|Upload & submit/)
      })
      responses.discoverStatus = submitted
      await setDiscover(true)
      await press('Publish')
      await act(async () => late.resolve({ ...submitted, status: 'withdrawn' }))
      check('reopening asks for current status and requires a new opt-in', () => {
        assert.match(panel.textContent, /In review/)
        assert.equal(!!find('[aria-label=Title]'), false)
        assert.equal(calls.at(-1).action, 'discoverStatus')
      })
      await enable()
      assert.equal(find('[aria-label=Title]').value, listing.title)
      assert.equal(find('.cs-share-form .cs-share-check input').checked, false)
      await rights()
      assert.equal(find('.cs-share-form .cs-share-check:last-child input').checked, false)
      const review = Promise.withResolvers()
      responses.review = review.promise
      await press('Preview listing')
      await setDiscover(false)
      await act(async () => review.resolve({ ok: true, review: 'stale' }))
      check('late listing review cannot become either kind of publish confirmation', () => {
        assert.doesNotMatch(panel.textContent, /Discover|Publish/)
        assert.doesNotMatch(panel.textContent, /Upload & submit/)
        assert.ok(!calls.some(item => item.action === 'confirm'))
      })
      delete responses.review
      await press('GitHub')
      await press('I Accept')
      await press('Prepare update')
      assert.equal(find('[aria-label="Release notes"]').value, 'New level')
      await press('Review upload')
      assert.equal('discover' in calls.at(-1), false)
      assert.match(primary().textContent, /Upload v1.1.0/)
    }
  },
  ...['refused', 'failed'].map(outcome => ({
    name: 'page-games-share-discover-' + outcome,
    body: async h => {
      const { panel, calls, responses, enable, rights, press, setDiscover, game } = await openShare(h)
      await enable()
      await rights()
      await press('Preview listing')
      const started = Promise.withResolvers()
      responses.confirm = started.promise
      await press('Upload & submit')
      const job = { id: calls.at(-1).requestId, game: game.id, kind: 'publish' }
      await setDiscover(false)
      const error = 'Upload ' + outcome
      if (outcome === 'refused') {
        await h.act(async () => started.resolve({ ok: false, error }))
      } else {
        await h.act(async () => started.resolve({ ok: true, job: { ...job, state: 'running', step: 'publishing' } }))
        await h.act(async () => h.emit({ type: 'plugin.hermretro.job', payload: { ...job, state: 'failed', error: { error } } }))
      }
      h.check('a ' + outcome + ' upload stays visible after disabling Discover', () => {
        assert.equal(panel.querySelector('[role=alert]').textContent, error)
        assert.match(panel.textContent, /Cancel/)
        assert.doesNotMatch(panel.textContent, /Upload & submit|Discover/)
      })
      await press('Export')
      assert.match(panel.textContent, /Review export/)
      assert.equal(calls.filter(item => item.action === 'confirm').length, 1)
    }
  })),
  {
    name: 'page-games-share-discover-job',
    body: async h => {
      const { act, check, emit } = h
      const { panel, calls, responses, enable, rights, press, setDiscover, game } = await openShare(h)
      await enable()
      await rights()
      await press('Preview listing')
      const started = Promise.withResolvers()
      responses.confirm = started.promise
      await press('Upload & submit')
      const job = { id: calls.at(-1).requestId, game: game.id, kind: 'publish' }
      await setDiscover(false)
      assert.match(panel.textContent, /Connecting…/)
      await act(async () => started.resolve({ ok: true, job: { ...job, state: 'running', step: 'publishing' } }))
      assert.match(panel.textContent, /Uploading….*Submit listing/)
      await act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...job, state: 'running', step: 'submitting' } }))
      assert.match(panel.textContent, /Uploaded.*Submitting…/)
      assert.ok(!panel.querySelector('.cs-share-file'))
      const result = { ...published, url: 'https://github.com/ada/drift', account: 'ada', submission: submitted }
      await act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...job, state: 'succeeded', result } }))
      check('a confirmed publication is still tracked while Discover is off', () => {
        assert.match(panel.textContent, /Uploaded.*Open on GitHub/)
        assert.doesNotMatch(panel.textContent, /Discover|Withdraw/)
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(calls.filter(item => item.action === 'confirm').length, 1)
      })
      await setDiscover(true)
      await press('Withdraw')
      assert.match(panel.textContent, /Withdraw submission #42/)
      await setDiscover(false)
      assert.doesNotMatch(panel.textContent, /Discover|Withdraw/)
      await setDiscover(true)
      check('restoring the result does not restore the withdrawal confirmation', () => {
        assert.match(panel.textContent, /In review.*Withdraw/)
        assert.doesNotMatch(panel.textContent, /Confirm withdrawal/)
        assert.equal(calls.at(-1).action, 'confirm')
      })
      await press('Withdraw')
      await press('Confirm withdrawal')
      await setDiscover(false)
      await setDiscover(true)
      check('a completed withdrawal stays closed across a toggle', () => {
        assert.match(panel.textContent, /Withdrawn/)
        assert.doesNotMatch(panel.textContent, /In review|Confirm withdrawal/)
        assert.equal(calls.at(-1).action, 'discoverWithdraw')
      })
    }
  },
  {
    name: 'page-games-share-discover-disabled-check',
    body: async h => {
      const { act, check } = h
      const { panel, find, calls, responses, enable, setDiscover } = await openShare(h)
      const gate = Promise.withResolvers()
      responses.discoverCheck = gate.promise
      await enable()
      await setDiscover(false)
      await act(async () => gate.resolve(local))
      await setDiscover(true)
      check('disabling during a check clears the opt-in without repeating the read', () => {
        assert.equal(!!find('[aria-label=Title]'), false)
        assert.doesNotMatch(panel.textContent, /Screenshots ·/)
        assert.equal(calls.filter(item => item.action === 'discoverCheck').length, 1)
      })
    }
  },
  {
    name: 'page-games-share-discover',
    body: async h => {
      const { act, check, dom, typeInto } = h
      const { panel, find, press, game, calls, responses, primary, enable, rights, shot, setDiscover } = await openShare(h)
      const gate = Promise.withResolvers()
      responses.discoverCheck = gate.promise
      check('opening Publish does not submit a new listing', () => {
        assert.deepEqual(calls.map(item => item.action), ['review', 'review', 'discoverStatus'])
        assert.equal(!!find('[aria-label=Title]'), false)
      })
      await enable()
      check('listing is editable while the checks run', () => {
        assert.deepEqual(calls.at(-1), { action: 'discoverCheck', game: game.id })
        assert.equal(find('.cs-share-fields input').value, game.title)
        assert.equal(find('textarea').value, game.card.description)
        assert.equal(find('.cs-share-fields select').value, 'Arcade')
        assert.equal(primary().disabled, true)
      })
      await typeInto(find('.cs-share-fields input'), 'Comet X')
      await act(async () => gate.resolve({ ...local, checks: [...local.checks,
        { status: 'failed', name: 'Current build', message: 'Rebuild the game.' }] }))
      await rights()
      check('a failure opens the remedies and blocks preview', () => {
        assert.match(find('.cs-share-checks details[open]').textContent, /1 failed.*Rebuild the game/)
        assert.equal(primary().disabled, true)
      })
      responses.discoverCheck = local
      await press('Recheck')
      await shot(1)
      check('warnings alone allow preview and preserve the draft', () => {
        assert.equal(find('.cs-share-fields input').value, 'Comet X')
        assert.match(find('.cs-share-checks summary').textContent, /1 warning/)
        assert.equal(primary().disabled, false)
      })
      assert.doesNotMatch(panel.textContent, /temporarily store/)
      assert.equal(panel.querySelectorAll('.cs-share-form .cs-share-check').length, 1)
      await shot(1)
      check('one screenshot is required', () => assert.equal(primary().disabled, true))
      await shot(3)
      await shot(1)
      await shot(2)
      check('shots are numbered by selection order and capped at three', () => {
        assert.equal(find('.cs-share-shots button').textContent, '2')
        assert.equal(find('.cs-share-shots button:nth-child(4)').disabled, true)
      })
      await shot(2)
      const file = find('input[type=file]')
      async function upload(bytes) {
        Object.defineProperty(file, 'files', { configurable: true, value: [new File([bytes], 'game.png')] })
        await act(async () => file.dispatchEvent(new dom.window.Event('change', { bubbles: true })))
      }
      await upload([1, 2])
      check('invalid custom screenshots keep the selection', () => {
        assert.match(panel.textContent, /Choose a 160×144 PNG/)
        assert.match(panel.textContent, /Screenshots · 2\/3/)
      })
      const png = Buffer.from('89504e470d0a1a0a0000000d49484452000000a000000090', 'hex')
      dom.window.HTMLImageElement.prototype.decode = async () => {}
      await upload(png)
      await press('Preview listing')
      check('review pins exactly the ordered PNGs, account and rights before submission', () => {
        assert.deepEqual(calls.at(-1).discover, {
          title: 'Comet X', description: game.card.description, genre: 'Arcade',
          rights: true, screenshots: ['Aw==', 'AA==', png.toString('base64')]
        })
        assert.equal(calls.at(-1).account, 'ada')
        assert.equal(calls.at(-1).action, 'review')
        assert.match(find('.cs-share-preview').textContent, /Comet X.*Arcade.*1.0.0/)
        assert.deepEqual([...panel.querySelectorAll('.cs-share-preview img')].map(img => img.src),
          ['BA==', 'MA==', 'MQ==', 'Mg=='].map(encoded => 'data:image/png;base64,' + encoded))
        assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
      })
      await press('Back')
      await rights()
      check('back preserves the listing and unchecking rights prevents reuse of the review', () => {
        assert.match(panel.textContent, /Screenshots · 3\/3/)
        assert.equal(primary().disabled, true)
      })
      await rights()
      await press('Preview listing')
      responses.submission = { ok: false, error: 'Fork pending.' }
      await press('Upload & submit')
      check('confirmation sends the reviewed intent and shows submission failure separately', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(calls.at(-1).review, 'pinned')
        assert.equal(calls.at(-1).submit, true)
        assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
        assert.match(panel.textContent, /Uploaded.*Fork pending/)
      })
      responses.discoverSubmit = submitted
      await press('Retry submission')
      await setDiscover(false)
      await setDiscover(true)
      assert.doesNotMatch(panel.textContent, /Fork pending|Retry submission/)
      check('retry reuses the published release without another upload', () => {
        assert.equal(calls.filter(item => item.action === 'confirm').length, 1)
        assert.deepEqual(calls.at(-1), { action: 'discoverSubmit', game: game.id, account: 'ada', rights: true, commit: published.commit })
        assert.match(panel.textContent, /In review.*#42/)
      })
    }
  },
  {
    name: 'page-discover-replaced-release',
    body: async h => {
      const { check, typeInto } = h
      const status = { ok: true, number: 42, status: 'changesRequested', feedback: 'Fix the title.' }
      const { find, calls, press, responses, primary, rights, shot } = await openShare(h, { ...published, gallery: false }, { status })
      await press('Edit listing')
      await typeInto(find('textarea'), 'An update')
      await typeInto(find('[aria-label="Release notes"]'), 'New description')
      await rights()
      check('a change request after an ordinary release requires an explicit selection', () => {
        assert.ok(!calls.some(call => call.action === 'discoverGallery'))
        assert.ok(!find('.cs-share-shots [aria-pressed=true]'), 'no screenshot is preselected')
        assert.equal(primary().disabled, true)
      })
      responses.discoverStatus = { ok: true, status: 'none' }
      await press('Refresh')
      check('a merged submission without a current gallery also requires a selection', () => {
        assert.ok(!find('.cs-share-shots [aria-pressed=true]'), 'no screenshot is preselected')
        assert.equal(primary().disabled, true)
      })
      await shot(3)
      await press('Preview listing')
      assert.deepEqual(calls.at(-1).discover.screenshots, ['Aw=='])
    }
  },
  {
    name: 'page-discover-draft-scope',
    body: async h => {
      const { check, typeInto } = h
      const { find, enable, press, responses, rights, shot } = await openShare(h, published)
      await enable()
      await typeInto(find('textarea'), 'My own edit')
      await shot(3)
      await rights()
      await press('Export')
      await press('Publish')
      await enable()
      check('a round trip through Export keeps edits and clears consent', () => {
        assert.equal(find('textarea').value, 'My own edit')
        assert.equal(find('.cs-share-shots button:nth-child(3)').getAttribute('aria-pressed'), 'true')
        assert.equal(find('.cs-share-check input').checked, false)
        assert.equal(find('.cs-share-shots').querySelectorAll('img').length, 4)
      })
      await press('Export')
      responses.review = { ok: true, github: { signedIn: true, login: 'ada' }, repo: { name: published.repo, visibility: 'public' },
        licenses: ['MIT'], published: { ...published, commit: 'b'.repeat(40) }, version: '1.2.0' }
      await press('Publish')
      await enable()
      check('a newer publication discards the old draft', () => {
        assert.notEqual(find('textarea').value, 'My own edit')
        assert.equal(find('.cs-share-shots button:nth-child(3)').getAttribute('aria-pressed'), 'false')
      })
    }
  },
  {
    name: 'page-discover-edit-request',
    body: async h => {
      const { act, check, typeInto } = h
      const { find, panel, calls, press, responses, primary, rights, shot } = await openShare(h, published)
      const gallery = Promise.withResolvers()
      responses.discoverGallery = gallery.promise
      responses.discoverStatus = { ...submitted, status: 'changesRequested', feedback: 'Update the blurb.' }
      await press('Refresh')
      assert.doesNotMatch(panel.textContent, /Resubmit/)
      assert.ok(!calls.some(item => item.action === 'discoverGallery'))
      await press('Edit listing')
      const read = calls.find(item => item.action === 'discoverGallery')
      assert.equal(read.account, 'ada')
      assert.equal(read.commit, published.commit)
      await typeInto(find('textarea'), 'Edited during restore')
      await typeInto(find('[aria-label="Release notes"]'), 'Description')
      await rights()
      check('editing a change request waits for the original selection without submitting', () => {
        assert.equal(primary().disabled, true)
        assert.equal(find('.cs-share-shots'), null)
        assert.ok(!calls.some(item => item.action === 'discoverSubmit'))
      })
      const screenshots = ['BQ==', 'Bg==', 'Bw==']
      await act(async () => gallery.resolve({ ok: true, commit: published.commit, listing, screenshots }))
      assert.equal(find('textarea').value, 'Edited during restore')
      await press('Preview listing')
      check('description edits preserve the three published PNGs in order', () => {
        assert.deepEqual(calls.at(-1).discover.screenshots, screenshots)
        assert.equal(calls.at(-1).discover.description, 'Edited during restore')
      })
      await press('Back')
      await shot(2)
      await shot(2)
      await press('Recheck')
      await press('Preview listing')
      assert.deepEqual(calls.at(-1).discover.screenshots, ['BQ==', 'Bw==', 'Bg=='])
    }
  },
  {
    name: 'page-discover-gallery-failure',
    body: async h => {
      const { act, check, typeInto } = h
      const { find, calls, press, responses, primary, enable, rights, shot, setDiscover } = await openShare(h, published)
      responses.discoverGallery = { ok: false, error: 'Missing' }
      await enable()
      await typeInto(find('[aria-label="Release notes"]'), 'Description')
      await rights()
      check('missing images cannot silently default to the first capture', () => {
        assert.equal(primary().disabled, true)
        assert.ok(!find('.cs-share-shots [aria-pressed=true]'), 'no screenshot is preselected')
      })
      responses.discoverGallery = { ok: true, commit: 'b'.repeat(40), screenshots: ['Bg=='] }
      await press('Retry screenshots')
      assert.equal(primary().disabled, true)
      await shot(2)
      await press('Preview listing')
      assert.deepEqual(calls.at(-1).discover.screenshots, ['Ag=='])
      await press('Back')
      await setDiscover(false)
      await setDiscover(true)
      await press('Publish')
      const stale = Promise.withResolvers()
      responses.discoverGallery = stale.promise
      await enable()
      await enable()
      responses.discoverGallery = { ok: false, error: 'Missing' }
      await enable()
      responses.discoverGallery = { ok: true, commit: published.commit, screenshots: ['Bg=='] }
      await press('Retry screenshots')
      await act(async () => stale.resolve({ ok: true, commit: published.commit, screenshots: ['CA=='] }))
      assert.equal(find('.cs-share-shots [aria-pressed=true] img').src, 'data:image/png;base64,Bg==')
      assert.equal(primary().disabled, true)
    }
  },
  {
    name: 'page-discover-result-edit',
    body: async h => {
      const { check } = h
      const { find, calls, press, responses, enable, rights } = await openShare(h)
      await enable()
      await rights()
      await press('Preview listing')
      responses.submission = { ...submitted, status: 'changesRequested' }
      await press('Upload & submit')
      responses.review = { ok: true, github: { signedIn: true, login: 'ada' }, repo: { name: published.repo, visibility: 'public' },
        licenses: ['MIT'], published, hasGallery: true, version: '1.1.0' }
      responses.discoverGallery = { ok: true, commit: published.commit, listing, screenshots: ['Bw=='] }
      await press('Edit listing')
      check('editing from a finished job reloads the publisher and asks for fresh rights', () => {
        assert.equal(calls.filter(item => item.action === 'confirm').length, 1)
        assert.equal(calls.filter(item => item.action === 'review').at(-1).account, 'ada')
        assert.equal(!!find('[aria-label=Title]'), true)
        assert.equal(find('.cs-share-check input').checked, false)
        assert.equal(find('.cs-share-shots [aria-pressed=true] img').src, 'data:image/png;base64,Bw==')
      })
      delete responses.review
      await press('Export')
      assert.match(find('[aria-label=Format] [aria-pressed=true]').textContent, /ZIP/)
    }
  },
  {
    name: 'page-games-share-discover-update',
    body: async h => {
      const { act, check, dom, typeInto } = h
      const { panel, find, press, game, calls, responses, primary, enable, rights } = await openShare(h, published)
      check('reopening a release checks its status without resubmitting', () => {
        assert.deepEqual(calls.at(-1), { action: 'discoverStatus', game: game.id, account: 'ada', includeLive: true })
        assert.match(panel.textContent, /In review/)
      })
      responses.discoverStatus = { ...submitted, status: 'awaitingApproval' }
      await press('Refresh')
      check('checks waiting for approval are pending and can be withdrawn', () => {
        assert.match(panel.textContent, /Awaiting check approval.*Withdraw/)
        assert.doesNotMatch(panel.textContent, /Resubmit/)
      })
      await press('Withdraw')
      assert.match(panel.textContent, /Withdraw submission #42/)
      await press('Keep submission')
      responses.discoverStatus = { ok: true, status: 'none', listing, commit: published.commit }
      await press('Refresh')
      check('an interrupted submission can use the published listing directly', () => {
        assert.match(panel.textContent, /Not submitted.*Submit v1.0.0/)
      })
      responses.discoverStatus = { ...submitted, status: 'changesRequested', feedback: 'Please check level two.' }
      await press('Refresh')
      await press('Withdraw')
      check('feedback is shown before a withdrawal needs confirmation', () => {
        assert.match(panel.textContent, /Changes requested.*Please check level two.*Withdraw submission #42/)
        assert.equal(calls.at(-1).action, 'discoverStatus')
      })
      await press('Confirm withdrawal')
      check('withdrawal uses the reviewed submission number', () => {
        assert.deepEqual(calls.at(-1), { action: 'discoverWithdraw', game: game.id, account: 'ada', number: 42 })
        assert.match(panel.textContent, /Withdrawn/)
      })
      await press('Resubmit v1.0.0')
      check('resubmission requires fresh rights', () => {
        assert.equal(find('.cs-share-status .cs-share-bar:last-child button:last-child').disabled, true)
      })
      await rights()
      await press('Confirm submission')
      check('resubmission needs no release bump or push', () => {
        assert.equal(calls.at(-1).action, 'discoverSubmit')
        assert.equal(calls.at(-1).commit, published.commit)
        assert.equal(calls.some(item => item.action === 'confirm'), false)
      })
      await enable()
      await rights()
      check('an updated listing uses the submitted metadata and requires a changelog', () => {
        assert.equal(find('.cs-share-fields input').value, listing.title)
        assert.equal(find('textarea').value, listing.description)
        assert.equal(primary().disabled, true)
      })
      const bump = find('[aria-label="Version bump"]')
      await act(async () => {
        bump.value = 'minor'
        bump.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
      })
      await typeInto(find('[aria-label="Release notes"]'), 'New level')
      await press('Preview listing')
      check('the selected bump and changelog are part of the same upload review', () => {
        assert.equal(calls.at(-1).bump, 'minor')
        assert.equal(calls.at(-1).changes, 'New level')
        assert.match(find('.cs-share-preview').textContent, /v1.1.0/)
      })
      responses.confirm = { ok: false, error: 'Review expired.' }
      await press('Upload & submit')
      check('failed publication leaves the listing editable and never submits', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(find('.cs-share-fields input').value, listing.title)
        assert.match(panel.textContent, /Review expired/)
      })
      await press('GitHub')
      await press('I Accept')
      await press('Prepare update')
      await press('Review upload')
      check('opting back out removes the listing from the next review', () => {
        assert.equal(calls.at(-1).action, 'review')
        assert.equal('discover' in calls.at(-1), false)
        assert.match(panel.textContent, /Upload v1.1.0/)
      })
    }
  },
  {
    name: 'page-games-share-discover-navigation',
    body: async h => {
      const { act, answered, check, emit, scenario, tab } = h
      const { responses, game, calls, enable, rights, press, panel } = await openShare(h)
      await enable()
      await rights()
      await press('Preview listing')
      responses.confirm = ({ requestId }) => ({
        ok: true, job: { id: requestId, kind: 'publish', game: game.id, state: 'running', step: 'publishing' }
      })
      await press('Upload & submit')
      const confirm = calls.at(-1)
      scenario.discoverList = answered({ games: [] })
      await tab('Discover')
      check('the confirmed job owns submission after leaving Games', () => {
        assert.equal(panel.isConnected, false)
        assert.equal(confirm.action, 'confirm')
        assert.equal(confirm.submit, true)
        assert.equal(confirm.review, 'pinned')
      })
      await act(async () => emit({ type: 'plugin.hermretro.job', payload: {
        id: confirm.requestId, kind: 'publish', game: game.id, state: 'succeeded',
        result: { ...published, account: 'ada', submission: submitted, url: 'https://github.com/ada/drift' }
      } }))
      await tab('Games')
      check('returning to Games does not repeat the submission', () => {
        assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
        assert.equal(calls.filter(item => item.action === 'confirm').length, 1)
      })
    }
  },
  {
    name: 'page-games-share-discover-jobs',
    body: async h => {
      const { act, check, emit } = h
      const { responses, game, calls, enable, rights, press, panel, find } = await openShare(h)
      const stale = Promise.withResolvers()
      responses.discoverCheck = stale.promise
      await enable()
      await enable()
      responses.discoverCheck = { ok: false, error: 'Build the game first.' }
      await enable()
      await act(async () => stale.resolve(local))
      check('an earlier check cannot replace a more recent failure', () => {
        assert.match(panel.textContent, /Build the game first/)
        assert.equal(panel.querySelectorAll('.cs-share-shots img').length, 0)
      })
      responses.discoverCheck = local
      await press('Recheck')
      await h.act(async () => find('.cs-share-shots button').click())
      await rights()
      await press('Preview listing')
      responses.confirm = ({ requestId }) => ({
        ok: true, job: { id: requestId, kind: 'publish', game: game.id, state: 'running', step: 'publishing' }
      })
      await press('Upload & submit')
      const id = calls.at(-1).requestId
      const finish = async (id, result) => act(async () => emit({
        type: 'plugin.hermretro.job', payload: { id, kind: 'publish', game: game.id, ...result }
      }))
      await finish(id, { state: 'failed', error: { error: 'Publication failed.' } })
      check('a failed background upload keeps edits without submitting', () => {
        assert.match(panel.textContent, /Publication failed/)
        assert.equal(!!find('[aria-label=Title]'), true)
        assert.equal(calls.at(-1).action, 'confirm')
      })
      await press('Preview listing')
      await press('Upload & submit')
      const request = calls.at(-1).requestId
      const success = { state: 'succeeded', result: { ...published, url: 'https://github.com/ada/drift',
        account: 'ada', submission: submitted } }
      await finish(request, success)
      await finish(request, success)
      check('repeated job notifications display the outcome without resubmitting', () => {
        assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
        assert.match(panel.textContent, /In review/)
      })
      for (const [status, label] of [['checking', 'Checking'], ['failed', 'Checks failed'], ['unavailable', 'Checks unavailable'], ['rejected', 'Rejected'],
        ['publishing', 'Publishing'], ['notLive', 'Not live'], ['live', 'Live']]) {
        responses.discoverStatus = { ...submitted, status }
        await press('Refresh')
        if (status === 'failed') check('failed verification offers a fix on the upload result', () => {
          assert.match(panel.textContent, /Fix in Chat/)
          assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
        })
        if (status === 'unavailable') check('outages allow retry or withdrawal', () => {
          assert.match(panel.textContent, /Retry checks/)
          assert.match(panel.textContent, /Withdraw/)
        })
        check('shows ' + label, () => assert.equal(find('.cs-share-status [role=status]').textContent, 'Discover · ' + label))
      }
    }
  }
])
