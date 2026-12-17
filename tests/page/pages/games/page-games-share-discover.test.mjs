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

async function openShare(h, previous = null) {
  const { act, answered, buildScenario, click, dom, mount, page, scenario, settle } = h
  buildScenario()
  scenario.storage.page = 'games'
  const game = libraryGames(1000)[0]
  scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const calls = []
  const responses = { discoverCheck: local, discoverStatus: submitted, discoverSubmit: submitted,
    discoverWithdraw: { ok: true, status: 'withdrawn', number: 42 } }
  scenario.byMethod['plugin.hermretro.game_share_setup'] = () => ({ ok: true, git: true, gh: true, accounts: ['ada'] })
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params)
    if (typeof responses[params.action] === 'function') return responses[params.action](params)
    if (params.action in responses) return responses[params.action]
    if (params.action === 'confirm') {
      return { ok: true, job: { id: params.requestId, state: 'succeeded', game: game.id, kind: 'publish',
        result: { ...published, url: 'https://github.com/ada/drift', account: 'ada', submission: responses.submission } } }
    }
    if (params.kind === 'export') return { ok: true, name: 'drift', manifest: [] }
    return {
      ok: true, github: { signedIn: true, login: 'ada' }, repo: { name: published.repo, state: previous ? 'occupied' : 'missing' },
      licenses: ['MIT'], licence: 'MIT', copyright: 'Ada', version: previous ? '1.1.0' : '1.0.0',
      published: previous, manifest: [], changes: params.changes, review: params.discover || params.changes ? 'pinned' : null
    }
  }
  await mount(page)
  await settle()
  const doc = dom.window.document
  await act(async () => doc.querySelector('.cs-gcard .caret').click())
  await click('Share', doc.querySelector('.cs-gmenu'))
  await settle()
  const panel = doc.querySelector('.cs-share')
  const press = async label => {
    await click(label, panel)
    await settle()
  }
  const find = selector => panel.querySelector(selector)
  const toggle = async selector => act(async () => find(selector).click())
  await press('GitHub')
  return {
    panel, find, press, game, calls, responses, primary: () => find('.cs-share-primary'),
    enable: () => toggle('.cs-share-opt input'), rights: () => toggle('.cs-share-check:not(.cs-share-opt) input'),
    shot: n => toggle('.cs-share-shots button:nth-child(' + n + ')')
  }
}

await runScenarios([
  {
    name: 'page-games-share-discover',
    body: async h => {
      const { act, check, dom, typeInto } = h
      const { panel, find, press, game, calls, responses, primary, enable, rights, shot } = await openShare(h)
      const gate = Promise.withResolvers()
      responses.discoverCheck = gate.promise
      check('opening GitHub does not opt a new game in', () => {
        assert.deepEqual(calls.map(item => item.action), ['review', 'review'])
        assert.equal(find('.cs-share-opt input').checked, false)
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
      check('warnings alone allow preview and preserve the draft', () => {
        assert.equal(find('.cs-share-fields input').value, 'Comet X')
        assert.match(find('.cs-share-checks summary').textContent, /1 warning/)
        assert.equal(primary().disabled, false)
      })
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
        assert.equal(find('.cs-share-preview img').src, 'data:image/png;base64,Aw==')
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
      await press('Publish & submit')
      check('confirmation sends the reviewed intent and shows submission failure separately', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(calls.at(-1).review, 'pinned')
        assert.equal(calls.at(-1).submit, true)
        assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
        assert.match(panel.textContent, /Published.*Fork pending/)
      })
      responses.discoverSubmit = submitted
      await press('Retry submission')
      check('retry reuses the published release without another upload', () => {
        assert.equal(calls.filter(item => item.action === 'confirm').length, 1)
        assert.deepEqual(calls.at(-1), { action: 'discoverSubmit', game: game.id, account: 'ada', rights: true, commit: published.commit })
        assert.match(panel.textContent, /In review.*#42/)
      })
    }
  },
  {
    name: 'page-games-share-discover-update',
    body: async h => {
      const { act, check, dom, typeInto } = h
      const { panel, find, press, game, calls, responses, primary, enable, rights } = await openShare(h, published)
      check('reopening a release checks its status without resubmitting', () => {
        assert.deepEqual(calls.at(-1), { action: 'discoverStatus', game: game.id, account: 'ada' })
        assert.match(panel.textContent, /In review/)
      })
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
      await typeInto(find('[aria-label=Changelog]'), 'New level')
      await press('Preview listing')
      check('the selected bump and changelog are part of the same upload review', () => {
        assert.equal(calls.at(-1).bump, 'minor')
        assert.equal(calls.at(-1).changes, 'New level')
        assert.match(find('.cs-share-preview').textContent, /v1.1.0/)
      })
      responses.confirm = { ok: false, error: 'Review expired.' }
      await press('Publish & submit')
      check('failed publication leaves the listing editable and never submits', () => {
        assert.equal(calls.at(-1).action, 'confirm')
        assert.equal(find('.cs-share-fields input').value, listing.title)
        assert.match(panel.textContent, /Review expired/)
      })
      await enable()
      await press('Review upload')
      check('opting back out removes the listing from the next review', () => {
        assert.equal(calls.at(-1).action, 'review')
        assert.equal('discover' in calls.at(-1), false)
        assert.match(panel.textContent, /Publish update/)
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
      await press('Publish & submit')
      const confirm = calls.at(-1)
      scenario.discoverList = answered([])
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
      await rights()
      await press('Preview listing')
      responses.confirm = ({ requestId }) => ({
        ok: true, job: { id: requestId, kind: 'publish', game: game.id, state: 'running', step: 'publishing' }
      })
      await press('Publish & submit')
      const id = calls.at(-1).requestId
      const finish = async (id, result) => act(async () => emit({
        type: 'plugin.hermretro.job', payload: { id, kind: 'publish', game: game.id, ...result }
      }))
      await finish(id, { state: 'failed', error: { error: 'Publication failed.' } })
      check('a failed background upload keeps edits without submitting', () => {
        assert.match(panel.textContent, /Publication failed/)
        assert.equal(find('.cs-share-opt input').checked, true)
        assert.equal(calls.at(-1).action, 'confirm')
      })
      await press('Preview listing')
      await press('Publish & submit')
      const request = calls.at(-1).requestId
      const success = { state: 'succeeded', result: { ...published, url: 'https://github.com/ada/drift',
        account: 'ada', submission: submitted } }
      await finish(request, success)
      await finish(request, success)
      check('repeated job notifications display the outcome without resubmitting', () => {
        assert.equal(calls.some(item => item.action === 'discoverSubmit'), false)
        assert.match(panel.textContent, /In review/)
      })
      for (const [status, label] of [['checking', 'Checking'], ['failed', 'Checks failed'], ['rejected', 'Rejected'],
        ['publishing', 'Publishing'], ['live', 'Live']]) {
        responses.discoverStatus = { ...submitted, status }
        await press('Refresh')
        check('shows ' + label, () => assert.equal(find('.cs-share-status [role=status]').textContent, 'Discover · ' + label))
      }
    }
  }
])
