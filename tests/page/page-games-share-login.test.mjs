import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { libraryGames } from './games-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, holdTimers, mount, page, scenario, settle }) => {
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
  await settle()
  check('an unavailable account check alone does not request sign-in', () => {
    assert.match(panel.textContent, /GitHub did not say who is signed in/)
    assert.doesNotMatch(panel.textContent, /Check GitHub sign-in/)
  })
  unavailable = false
  await click('Review upload', panel)
  await settle()
  check('only the CLI sign-in command is offered', () => {
    assert.match(panel.textContent, /\/tools\/gh auth login --hostname github.com --web/)
    assert.deepEqual(actions, [])
  })
  await click('Game only', panel)
  await settle()
  unavailable = true
  const reviewsBeforeCompletion = shareActions.length
  signedIn = true
  await click('Check GitHub sign-in', panel)
  await settle()
  check('a completed sign-in does not prompt a second login while GitHub is unavailable', () => {
    assert.equal(shareActions.length, reviewsBeforeCompletion + 1)
    assert.match(panel.textContent, /GitHub did not say who is signed in/)
    assert.doesNotMatch(panel.textContent, /TEST-CODE|Cancel sign-in|Check GitHub sign-in/)
  })
  unavailable = false
  await click('Review upload', panel)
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
  await click('Source', panel)
  await settle()
  refreshGate = Promise.withResolvers()
  signedIn = true
  await click('Check GitHub sign-in', panel)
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
})
