import assert from 'node:assert/strict'
import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

async function open(h, busy = false) {
  const { answered, buildScenario, click, dom, mount, page, scenario, settle } = h
  const game = { ...libraryGames(1000)[0], displayTitle: 'Comet password2=hidden-title', session: { storedId: 'comet', exists: true, thisProfile: true } }
  buildScenario({ selected: busy ? game.id : undefined })
  scenario.status.data.flags = ['discover']
  scenario.storage.page = busy ? 'build' : 'games'
  scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const messages = []
  const calls = []
  const report = { ok: false, manifest: [{ path: 'README.md', size: 123 }], version: '1.0.0',
    blocking: [{ code: 'SECRET', path: 'README.md', line: 12, message: 'Secret value is sensitive-example' }],
    warnings: [{ code: 'README_LINK', path: 'README.md', line: 23, message: 'Missing home/secret-owner/private.png' }],
    github: { signedIn: true, id: 2, login: 'ada' }, licenses: ['MIT'], licence: 'MIT',
    repo: { name: 'ada/comet', state: 'missing', visibility: 'public' }, card: game.card }
  scenario.byMethod['session.resume'] = () => ({ session_id: 'runtime-comet', running: busy, messages: [] })
  scenario.byMethod['prompt.submit'] = params => { messages.push(params); return { ok: true } }
  scenario.byMethod['plugin.hermretro.game_share_setup'] = () => ({ ok: true, git: true, gh: true, accounts: ['ada'] })
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params)
    if (params.repo === 'ada/bad repo') return { code: 'INVALID_ARGUMENTS', error: 'Invalid repository name' }
    if (params.action === 'discoverCheck') return report.local || { ok: true, checks: [], screenshots: [] }
    if (params.action === 'changeVisibility') {
      report.repo.visibility = params.visibility
      return { ok: true }
    }
    if (params.action === 'discoverStatus') return report.submission || { ok: true, status: 'live', live: { title: 'Drift', version: '0.9.0', commit: 'old' } }
    return { ...report }
  }
  await mount(page)
  await settle()
  const doc = dom.window.document
  const panel = () => doc.querySelector('.cs-share')
  const press = async (label, scope = panel()) => { await click(label, scope); await settle() }
  await press('Share', doc.querySelector(busy ? '.cs-b-head' : '.cs-gcard'))
  return { messages, calls, report, doc, panel, press }
}

await runScenarios([
  {
    name: 'share-fix-in-game-chat',
    body: async h => {
      const { messages, calls, report, doc, panel, press } = await open(h)
      await press('GitHub')
      assert.equal(calls.length, 1)
      await press('I Accept')
      assert.match(panel().textContent, /1 error · 1 warning/)
      await h.typeInto(panel().querySelector('[aria-label="Repository"]'), 'comet-race')
      await press('Export')
      await press('GitHub')
      assert.equal(calls.at(-1).repo, 'ada/comet-race')
      await h.typeInto(panel().querySelector('[aria-label="Release notes"]'), 'New lap')
      report.warnings.push({ code: 'LINK', path: 'home/private-user/test', message: 'Missing xoxb-example-value and id="hidden value"' })
      report.warnings.push({ code: 'FILE', path: 'Backup: password = sample-file', message: 'Notice: password = sample-message' })
      await press('Review upload')
      assert.match(panel().textContent, /Upload blocked/)
      await h.act(async () => panel().querySelector('[data-tone=warning] summary').click())
      await press('Fix in Chat')
      await h.until('fix delivered', () => messages.length)
      h.check('one automatic message includes collapsed warnings and redacts sensitive values', () => {
        assert.equal(messages.length, 1)
        assert.equal(messages[0].session_id, 'runtime-comet')
        assert.match(messages[0].text, /SECRET.*README.md.*Line 12/)
        assert.match(messages[0].text, /README_LINK.*Line 23.*README link/)
        assert.match(messages[0].text, /Skip the publish check: Share checks again/)
        assert.match(messages[0].text, /Do not reveal secrets, upload, publish/)
        assert.doesNotMatch(messages[0].text, /rerun/)
        assert.doesNotMatch(messages[0].text, /sensitive-example|secret-owner|private-user|example-value|hidden value|hidden-title|password2|sample-file|sample-message/)
      })
      Object.assign(report, { ok: true, review: 'ready', warnings: [], blocking: [] })
      await press('Return to checks', doc.querySelector('.cs-b-head'))
      assert.match(panel().textContent, /All checks passed/)
      assert.doesNotMatch(panel().textContent, /Fix in Chat/)
      await press('Back')
      assert.equal(panel().querySelector('[aria-label="Release notes"]').value, 'New lap')
      assert.equal(calls.some(item => item.action === 'confirm'), false)
    }
  },
  {
    name: 'share-invalid-draft',
    body: async h => {
      const { panel, press, calls } = await open(h)
      await press('GitHub')
      await press('I Accept')
      const field = label => panel().querySelector('[aria-label="' + label + '"]')
      await h.typeInto(field('Release notes'), 'A lap')
      await h.typeInto(field('Repository'), 'bad repo')
      await press('Export')
      await press('GitHub')
      h.check('an invalid repository stays editable after a tab change', () => {
        assert.match(panel().textContent, /Invalid repository name/)
        assert.equal(field('Repository').value, 'bad repo')
        assert.equal(field('Release notes').value, 'A lap')
      })
      await h.typeInto(field('Repository'), 'ok')
      await press('Review upload')
      assert.equal(calls.at(-1).repo, 'ada/ok')
    }
  },
  {
    name: 'share-older-gateway',
    body: async h => {
      const { report, panel, press, calls } = await open(h)
      Object.assign(report, { published: { version: '1.0.0', repo: 'ada/comet', source: true, commit: 'abc' },
        repo: { name: 'ada/comet', state: 'occupied' }, blocking: [], warnings: [], version: '1.0.1' })
      await press('GitHub')
      await press('I Accept')
      await press('Prepare update')
      await h.typeInto(panel().querySelector('[aria-label="Release notes"]'), 'A lap')
      report.review = 'old'
      await press('Review upload')
      h.check('an older server cannot show a local badge or confirm an upload without visibility', () => {
        assert.match(panel().textContent, /Visibility unknown.*Update the studio/)
        assert.doesNotMatch(panel().textContent, /This computer|Upload v1\.0\.1/)
        assert.equal(calls.some(call => call.action === 'confirm'), false)
      })
    }
  },
  {
    name: 'share-preserve-zip',
    body: async h => {
      const { report, panel, calls, press, doc, messages } = await open(h)
      await press('ZIP')
      await h.typeInto(panel().querySelector('input[aria-label="Destination"]'), '/games')
      await h.typeInto(panel().querySelector('[aria-label="File name"]'), 'comet-src')
      report.warnings = [{ code: 'ROM_OMITTED', message: 'No ROM' }]
      report.blocking = [{ code: 'EXISTS', path: 'Backup: password = sample-name', message: 'That name is taken.' }]
      await press('Review export')
      await press('Fix in Chat')
      await h.until('fix delivered', () => messages.length)
      assert.match(messages[0].text, /EXISTS/)
      assert.doesNotMatch(messages[0].text, /Backup|sample-name/)
      await press('Return to checks', doc.querySelector('.cs-b-head'))
      await press('Back')
      h.check('a restored ZIP export keeps its destination and name while the ROM is missing', () => {
        assert.equal(calls.at(-1).format, 'zip')
        assert.match(panel().textContent, /\/games\/comet-src\.zip/)
      })
    }
  },
  {
    name: 'share-publish-recheck',
    body: async h => {
      const { report, panel, calls, messages, press, doc } = await open(h)
      Object.assign(report, { published: { version: '1.0.0', repo: 'ada/comet', source: true, commit: 'abc' },
        repo: { name: 'ada/comet', state: 'occupied', visibility: 'public' }, warnings: [],
        blocking: [{ code: 'NO_README', message: 'Missing README' }],
        submission: { ok: true, status: 'failed', feedback: 'Cover image failed verification.' } })
      await press('Publish')
      await press('I Accept')
      await press('Edit listing')
      await press('1 error · 1 warning')
      assert.match(panel().textContent, /Missing README/)
      report.blocking = [{ code: 'NO_CHANGES', message: 'Nothing changed' }]
      await press('Recheck')
      h.check('rechecking refreshes the package and listing and drops preliminary no-change blockers', () => {
        assert.equal(calls.filter(item => item.action === 'discoverCheck').length, 2)
        assert.equal(calls.filter(item => item.action === 'review' && item.kind === 'publish').length, 2)
        assert.doesNotMatch(panel().textContent, /Missing README|Nothing changed/)
        assert.match(panel().textContent, /Cover image failed verification/)
      })
      await press('Fix in Chat')
      await h.until('fix delivered', () => messages.length)
      h.check('Discover feedback alone is actionable from the editor', () => {
        assert.match(messages[0].text, /Cover image failed verification/)
        assert.doesNotMatch(messages[0].text, /NO_README|NO_CHANGES/)
        assert.equal(calls.some(call => ['discoverSubmit','confirm'].includes(call.action)), false)
      })
      report.submission = { ok: true, status: 'none' }
      await press('Return to checks', doc.querySelector('.cs-b-head'))
      assert.match(panel().textContent, /Listing check incomplete/)
      await press('Recheck')
      h.check('unchecked listing fields cannot pass after a return from chat', () => {
        assert.match(panel().textContent, /Listing check incomplete/)
        assert.doesNotMatch(panel().textContent, /All checks passed|Ready with warnings/)
      })
      await press('Back')
      assert.equal(panel().querySelector('.cs-share-check input').checked, false)
    }
  },
  {
    name: 'share-publish-pending',
    body: async h => {
      const { report, panel, press } = await open(h)
      Object.assign(report, { published: { version: '1.0.0', repo: 'ada/comet', source: true, commit: 'abc' },
        repo: { name: 'ada/comet', state: 'occupied', visibility: 'public' }, blocking: [] })
      await press('Publish')
      await press('I Accept')
      await press('Edit listing')
      await press('1 warning')
      const emulator = Promise.withResolvers()
      const remote = Promise.withResolvers()
      report.local = emulator.promise
      report.submission = remote.promise
      await press('Recheck')
      const checking = () => {
        assert.match(panel().textContent, /Checking game/)
        assert.doesNotMatch(panel().textContent, /Fix in Chat|Ready with warnings|All checks passed/)
      }
      h.check('a package warning waits for the emulator and submission status', checking)
      await h.act(async () => emulator.resolve({ ok: true, checks: [{ name: 'Emulator', status: 'failed', message: 'Blank screen' }] }))
      checking()
      await h.act(async () => remote.resolve({ ok: false, error: 'Discover offline' }))
      h.check('a failed status read and a late emulator error join the package report', () => {
        assert.match(panel().textContent, /2 errors · 1 warning/)
        assert.match(panel().textContent, /Blank screen/)
        assert.match(panel().textContent, /Discover offline/)
        assert.match(panel().textContent, /Fix in Chat/)
      })
    }
  },
  {
    name: 'share-queued-fix',
    body: async h => {
      const { messages, doc, press } = await open(h, true)
      const composer = doc.querySelector('.cs-b-comp textarea')
      await h.typeInto(composer, 'keep this draft')
      await press('Fix in Chat')
      h.check('a busy Build session queues the fix without consuming the composer', () => {
        assert.equal(messages.length, 0)
        assert.match(doc.querySelector('.cs-b-user.queued').textContent, /README_LINK/)
        assert.equal(composer.value, 'keep this draft')
      })
    }
  },
  {
    name: 'share-visibility',
    body: async h => {
      const { report, panel, press, calls } = await open(h)
      await press('Publish')
      assert.match(panel().textContent, /Upload to GitHub first/)
      await press('Upload to GitHub')
      await press('I Accept')
      await press('Private')
      assert.equal(calls.at(-1).visibility, 'private')
      Object.assign(report, { published: { version: '1.0.0', repo: 'ada/comet', repoId: 7, source: true, commit: 'abc123' },
        repo: { name: 'ada/comet', fullName: 'ada/drift-renamed', state: 'occupied', visibility: 'private' }, blocking: [], warnings: [] })
      await press('Publish')
      assert.match(panel().textContent, /Private repository/)
      await press('Go to GitHub')
      assert.equal(panel().querySelector('.cs-share-hero code').textContent, 'ada/drift-renamed')
      await press('Repository settings')
      await press('Change visibility')
      assert.equal(calls.some(item => item.action === 'changeVisibility'), false)
      assert.equal(panel().querySelector('.cs-share-note code').textContent, 'ada/drift-renamed')
      await press('Make public')
      const sent = calls.find(item => item.action === 'changeVisibility')
      assert.deepEqual([sent.repoId, sent.repo], [7, 'ada/drift-renamed'])
      await press('Publish')
      await press('I Accept')
      assert.match(panel().textContent, /Update available/)
      await press('View live listing')
      assert.match(panel().textContent, /Request removal/)
    }
  }
])
