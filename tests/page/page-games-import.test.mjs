import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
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
  await click('Download', shelf.node)
  await typeInto(modal().querySelector('input'), 'a/b')
  await click('Preview', modal())
  await settle()
  check('an older gateway cannot read the link and requires a reload', () => {
    assert.equal(legacyReads, 0)
    assert.match(modal().textContent, /Reload HermRetro/)
  })
  await click('Cancel', modal())
  scenario.byMethod['plugin.hermretro.game_inspect'] = modern
  await click('Download', shelf.node)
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
  await click('Import', modal())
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
})
