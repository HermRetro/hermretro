import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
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
  check('Download source selects Source for this installed game', () => assert.equal(selected(), 'Source'))
  await click('Edit', modal())
  await typeInto(modal().querySelector('input'), 'example/other')
  await click('Preview', modal())
  await settle()
  check('changing games restores Game only', () => assert.equal(selected(), 'Game only'))
  await click('Cancel', modal())
  original.repair = true
  await click('Download', shelf.node)
  await typeInto(modal().querySelector('input'), 'example/game')
  await click('Preview', modal())
  await settle()
  check('a matching preview can restore a missing ROM', () => assert.match(modal().textContent, /Restore ROM/))
  scenario.byMethod['plugin.hermretro.game_install'] = params => ({
    ok: true, job: { id: params.requestId, kind: 'update', game: id, state: 'succeeded', result: { id, playable: true, changed: true } }
  })
  await click('Restore ROM', modal())
  await settle()
  check('a restored ROM can play', () => assert.match(modal().textContent, /Ready to play/))
})
