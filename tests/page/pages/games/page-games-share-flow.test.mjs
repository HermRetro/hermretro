import assert from 'node:assert/strict'
import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

async function open(h, busy = false) {
  const { answered, buildScenario, click, dom, mount, page, scenario, settle } = h
  const game = { ...libraryGames(1000)[0], session: { storedId: 'comet', exists: true, thisProfile: true } }
  buildScenario({ selected: busy ? game.id : undefined })
  scenario.status.data.flags = ['discover']
  scenario.storage.page = busy ? 'build' : 'games'
  scenario.games = answered({ ok: true, games: [game], pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const messages = []
  const calls = []
  const report = { ok: false, manifest: [{ path: 'README.md', size: 123 }], version: '1.0.0',
    blocking: [{ code: 'SECRET', path: 'README.md', line: 12, message: 'Secret value is sensitive-example' }],
    warnings: [{ code: 'README_LINK', path: 'README.md', line: 23, message: 'Missing art/race.png' }],
    github: { signedIn: true, id: 2, login: 'ada' }, licenses: ['MIT'], licence: 'MIT',
    repo: { name: 'ada/comet', state: 'missing', visibility: 'public' }, card: game.card }
  scenario.byMethod['session.resume'] = () => ({ session_id: 'runtime-comet', running: busy, messages: [] })
  scenario.byMethod['prompt.submit'] = params => { messages.push(params); return { ok: true } }
  scenario.byMethod['plugin.hermretro.game_share_setup'] = () => ({ ok: true, git: true, gh: true, accounts: ['ada'] })
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params)
    if (params.action === 'changeVisibility') {
      report.repo.visibility = params.visibility
      return { ok: true }
    }
    if (params.action === 'discoverStatus') return { ok: true, status: 'live', live: { title: 'Drift', version: '0.9.0', commit: 'old' } }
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
      await press('Review upload')
      assert.match(panel().textContent, /Upload blocked/)
      await h.act(async () => panel().querySelector('[data-tone=warning] summary').click())
      await press('Fix in Chat')
      await h.until('fix delivered', () => messages.length)
      h.check('one automatic message includes collapsed warnings and redacts sensitive values', () => {
        assert.equal(messages.length, 1)
        assert.equal(messages[0].session_id, 'runtime-comet')
        assert.match(messages[0].text, /SECRET.*README.md.*Line 12/)
        assert.match(messages[0].text, /README_LINK.*Line 23.*art\/race.png/)
        assert.doesNotMatch(messages[0].text, /sensitive-example/)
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
      await h.act(async () => panel().querySelector('.cs-share-skip input').click())
      await press('I Accept')
      await press('Private')
      assert.equal(calls.at(-1).visibility, 'private')
      Object.assign(report, { published: { version: '1.0.0', repo: 'ada/comet', repoId: 7, source: true, commit: 'abc123' },
        repo: { name: 'ada/comet', state: 'occupied', visibility: 'private' }, blocking: [], warnings: [] })
      await press('Publish')
      assert.match(panel().textContent, /Private repository/)
      await press('Go to GitHub')
      await press('Repository settings')
      await press('Change visibility')
      assert.equal(calls.some(item => item.action === 'changeVisibility'), false)
      await press('Make public')
      assert.equal(calls.find(item => item.action === 'changeVisibility').repoId, 7)
      await press('Publish')
      await press('I Accept')
      assert.match(panel().textContent, /Update available/)
      await press('View live listing')
      assert.match(panel().textContent, /Request removal/)
    }
  }
])
