import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'
import { frogJumpMessages, frogPost, resumeConversation } from './frog-post-fixture.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle }) => {
  const game = frogPost({ rom: { sha256: 'w1' }, session: { storedId: 'st-old' }, install: { mode: 'game+source' } })
  buildScenario({ selected: game.id })
  scenario.games = answered({ ok: true, games: [game], device: { hardwareEnabled: false, skipped: true } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.byMethod['session.resume'] = resumeConversation(frogJumpMessages)
  const open = { number: 42, repo: 'author/light', base: 'main', title: 'Slow the beam', state: 'open',
    files: [{ change: 'modified', path: 'src/light.c', added: 2, removed: 1 }], commits: 1, tested: true }
  const merged = { ...open, number: 41, title: 'Light the pier', state: 'merged', mergedAt: '2026-01-02T00:00:00Z' }
  const closed = { ...open, number: 40, title: 'Too fast', state: 'closed', error: 'Could not refresh this closed PR.' }
  const events = [{ kind: 'opened', id: 'one', number: 42 }, { kind: 'comment', id: 'two', number: 42, text: '@author · Try eight seconds' }]
  let draft = { key: 'pinned', summary: { kind: 'pr', title: 'Add lightning', destination: { repo: open.repo, base: 'main', login: 'player', fork: 'player/light' }, files: open.files } }
  let pending = null
  const writes = []
  scenario.byMethod['plugin.hermretro.game_contributions'] = params => {
    assert.equal(params.id, game.id)
    if (params.action === 'confirm') {
      writes.push(params.review)
      if (draft.summary.destination.number) pending = draft.summary.title
      draft = null
      return { ok: true, job: { kind: 'contribution', id: params.requestId, game: game.id, state: 'succeeded', result: pending ? { pending: true } : { number: 43 } } }
    }
    return { ok: true, events, pulls: [open, merged, closed], draft, pending, awaitingConfirmation: Boolean(pending), files: params.local ? ['src/unsent.c'] : null }
  }
  const read = scenario.byMethod['plugin.hermretro.game_contributions']
  scenario.contributions = () => answered(read({ id: game.id }))
  scenario.contributionFiles = answered({ ...read({ id: game.id, local: true }), error: 'Watch interrupted' })
  const chat = await mount(page)
  await settle(80)
  check('review and current feedback appear inline with no automatic submission', () => {
    assert.match(chat.node.textContent, /Slow the beam/)
    assert.match(chat.node.textContent, /Try eight seconds/)
    assert.match(chat.node.textContent, /Create fork player\/light/)
    assert.doesNotMatch(chat.node.textContent, /Light the pier|Too fast/)
    assert.deepEqual(writes, [])
  })
  await click('Open pull request', chat.node)
  await settle()
  assert.deepEqual(writes, ['pinned'])
  draft = { key: 'follow-up', summary: { kind: 'pr', title: 'Adjust the beam', destination: { repo: open.repo, base: 'main', number: 42 }, files: open.files } }
  await chat.rerender()
  await click('Update #42', chat.node)
  await settle()
  await chat.rerender()
  check('a verified push awaiting the PR read is pending without a failure alert or toast', () => {
    assert.match(chat.node.textContent, /Awaiting GitHub confirmation · Adjust the beam/)
    assert.doesNotMatch(chat.node.textContent, /Submission interrupted/)
    assert.ok(!chat.node.querySelector('.cs-pr [role="alert"]'), 'no inline error')
    assert.ok(!scenario.notices.some(n => n.kind === 'error'))
  })
  pending = null
  open.commits = 2
  events.push({ kind: 'updated', id: 'three', number: 42 })
  await chat.rerender()
  await settle()
  check('the next status replaces pending with the updated card without a retry', () => {
    assert.doesNotMatch(chat.node.textContent, /Awaiting GitHub confirmation|Submission interrupted/)
    assert.match(chat.node.textContent, /2 commits/)
    assert.deepEqual(writes, ['pinned', 'follow-up'])
  })
  await act(async () => chat.node.querySelector('[aria-label="Contributions"]').click())
  await settle()
  const modal = dom.window.document.querySelector('.cs-share')
  check('open, local work, collapsed merge history and closed PRs stay separate', () => {
    assert.match(modal.textContent, /Watching/)
    assert.match(modal.textContent, /Could not refresh this closed PR/)
    assert.doesNotMatch(modal.textContent, /Reconnecting/)
    assert.match(modal.textContent, /src\/unsent.c/)
    assert.doesNotMatch(modal.textContent, /Watch interrupted/)
    const history = [...modal.querySelectorAll('details')].find(d => d.querySelector('summary').textContent === 'History (1)')
    assert.ok(history && !history.open)
    assert.match(history.textContent, /Light the pier/)
    assert.doesNotMatch(history.textContent, /Too fast|Slow the beam/)
    assert.match(modal.textContent, /Closed \(1\)/)
  })
  await chat.close()
  scenario.contributions = answered({ ok: true, events, pulls: [merged, closed] })
  scenario.contributionFiles = answered({ ok: true, files: null, comparisonCode: 'GITHUB_ACCESS', comparisonError: 'Original source unavailable.' })
  const comparisons = []
  scenario.byMethod['plugin.hermretro.game_inspect'] = params => {
    assert.equal(params.action, 'accounts')
    comparisons.push('choose')
    return { ok: true, accounts: ['reader', 'designer'] }
  }
  scenario.byMethod['plugin.hermretro.game_contributions'] = params => {
    if (!params.account) return read(params)
    assert.equal(params.local, true)
    assert.equal(params.id, game.id)
    comparisons.push(params.account)
    return { ok: true, error: 'Watch interrupted', files: ['art/title.png'] }
  }
  const reopened = await mount(page)
  await settle(80)
  check('no merged or closed contribution stays pinned after reconnect', () => {
    assert.doesNotMatch(reopened.node.textContent, /Slow the beam|Try eight seconds|Light the pier|Too fast/)
  })
  await act(async () => reopened.node.querySelector('[aria-label="Contributions"]').click())
  await settle()
  const history = dom.window.document.querySelector('.cs-share')
  check('can refresh a closed PR and distinguish an unavailable comparison from an empty one', () => {
    assert.match(history.textContent, /Refresh/)
    assert.match(history.textContent, /Original source unavailable/)
    assert.doesNotMatch(history.textContent, /Watching/)
  })
  assert.deepEqual(comparisons, [])
  await click('Use GitHub account', history)
  await settle()
  assert.deepEqual(comparisons, ['choose'])
  await click('@designer', history)
  await settle()
  check('the selected GitHub account is used only for an explicit comparison', () => {
    assert.deepEqual(comparisons, ['choose', 'designer'])
    assert.match(history.textContent, /art\/title.png/)
    assert.doesNotMatch(history.textContent, /Original source unavailable/)
  })
  await reopened.close()

  scenario.contributions = answered({ ok: true, setup: true, events: [], pulls: [] })
  const actions = []
  let accounts = []
  scenario.contributionSetup = { ...answered({ ok: true, gh: true, accounts }), refetch: async () => {
    actions.push('status')
    return answered({ ok: true, gh: true, accounts })
  } }
  scenario.byMethod['plugin.hermretro.game_contributions'] = ({ action }) => {
    if (action) actions.push(action)
    return { ok: true }
  }
  const connecting = await mount(page)
  await settle()
  await click('Check GitHub sign-in', connecting.node)
  await settle()
  check('a signed-out check keeps setup open', () => {
    assert.deepEqual(actions, ['status'])
    assert.match(connecting.node.textContent, /gh auth login/)
  })
  accounts = ['player']
  await click('Check GitHub sign-in', connecting.node)
  await settle()
  check('an active CLI account completes setup', () => assert.deepEqual(actions, ['status', 'status', 'connected']))
  await connecting.close()
})
