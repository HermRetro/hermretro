import assert from 'node:assert/strict'
import { runScenario } from '../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, ctx, dom, heading, render, scenario, tab, typeInto }) => {
  buildScenario()
  const doc = dom.window.document
  const game = {
    id: '123', title: 'Sky Rush', repository: 'pilot/sky', version: '1.0.0', description: 'Fly to the moon.',
    genre: 'Arcade', commit: 'a'.repeat(40), rom: { path: 'build/game.gbc', sha256: 'b'.repeat(64) },
    cover: { path: 'cover.png', sha256: 'c'.repeat(64) },
    screenshots: [{ path: 'discover/01.png', sha256: 'd'.repeat(64) }], changelog: 'A new level.'
  }
  const second = { ...game, id: '456', title: 'Block Tower', repository: 'dev/blocks', genre: 'Puzzle', commit: 'e'.repeat(40) }
  const games = [game, second]
  const source = { url: 'discover:123', canonical: 'discover:123', ref: 'approved', subdir: null }
  const preview = {
    ok: true, id: 'ab'.repeat(16), title: game.title, commit: game.commit, source, rom: game.rom,
    modes: { game: { ok: true } }, alreadyInstalled: []
  }
  const calls = []
  let stale = true
  scenario.games = answered({ ok: true, games: [] })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.discoverList = answered({ games: games })
  scenario.discoverAsset = answered('data:image/png;base64,IMAGE')
  scenario.byMethod['plugin.hermretro.game_install'] = params => {
    calls.push(params)
    if (params.action === 'discoverList') return { ok: true, games }
    if (params.action === 'discoverAsset') return { ok: true, base64: 'IMAGE' }
    if (params.action === 'discoverPreview') return stale ? { ...preview, commit: second.commit } : preview
    return { ok: true, job: { id: params.requestId, game: params.identity, kind: 'install', state: 'succeeded', result: { id: 'abc123abc123' } } }
  }
  scenario.storage.page = 'discover'
  scenario.status.data.flag_discover = true
  await render()
  check('a remembered page and a saved switch alone cannot open Discover', () => {
    assert.ok(doc.querySelector('[data-page="build"] .cs-b-head'))
    assert.doesNotMatch(doc.querySelector('nav').textContent, /Discover/)
    assert.ok(!scenario.queries.some(query => ['discoverList', 'discoverAsset'].includes(query.key)))
  })
  scenario.status.data.flags = ['discover']
  scenario.status.isFetching = true
  await render()
  check('cached flags while refetching cannot open the catalogue', () => {
    assert.doesNotMatch(doc.querySelector('nav').textContent, /Discover/)
    assert.ok(!scenario.queries.some(query => query.key === 'discoverList'))
  })
  scenario.status.isFetching = false
  await render()
  await tab('Discover')
  const titles = () => [...doc.querySelectorAll('.cs-dis-cover strong')].map(node => node.textContent)
  const select = async (name, value) => {
    const field = doc.querySelector('select[aria-label="' + name + '"]')
    field.value = value
    await act(async () => field.dispatchEvent(new dom.window.Event('change', { bubbles: true })))
  }
  check('Discover lists static covers in title order without cartridges or players', () => {
    assert.equal(heading(), 'Discover')
    assert.deepEqual(titles(), ['Block Tower', 'Sky Rush'])
    assert.equal(doc.querySelectorAll('.cs-dis-cover img').length, 2)
    assert.ok(!doc.querySelector('.cs-dis :is(.cs-cart,video,iframe)'), 'covers only')
  })
  assert.deepEqual(await scenario.fns.discoverList(), { ok: true, games })
  assert.equal(await scenario.fns.discoverAsset(), 'data:image/png;base64,IMAGE')
  await select('Sort by', 'reverse')
  assert.deepEqual(titles(), ['Sky Rush', 'Block Tower'])
  await select('Genre', 'Puzzle')
  assert.deepEqual(titles(), ['Block Tower'])
  await select('Genre', '')
  const search = text => typeInto(doc.querySelector('.cs-dis input'), text)
  const many = Array.from({ length: 998 }, (_, i) => ({
    ...game, id: String(i + 1000), title: 'Race ' + String(i).padStart(3, '0'), repository: 'racer' + i + '/race'
  }))
  scenario.discoverList = answered({ games: [...games, ...many] })
  await render()
  check('the first batch of a thousand games mounts just twenty covers', () => {
    assert.equal(titles().length, 20)
    assert.equal(doc.querySelectorAll('.cs-dis-cover img').length, 20)
  })
  await click('Show more')
  assert.equal(titles().length, 40)
  const button = () => doc.querySelectorAll('.cs-dis-cover')[20]
  assert.ok(doc.activeElement === button(), 'focus stays with the first additional result')
  const name = titles()[20]
  await click(name)
  await click('Discover', doc.querySelector('.cs-dis'))
  check('returning from details keeps the expanded list and focus', () => {
    assert.equal(titles().length, 40)
    assert.ok(doc.activeElement === button(), 'focus stays with the first additional result')
  })
  await select('Sort by', 'reverse')
  assert.equal(titles().length, 20)
  const last = titles().at(-1)
  await click(last)
  scenario.discoverList = answered({ games: [...games, ...many, { ...game, id: '9900', title: 'Zebra' }] })
  await render()
  await click('Discover', doc.querySelector('.cs-dis'))
  check('a new game above the batch boundary keeps the previous cover reachable', () => {
    assert.equal(titles().length, 40)
    assert.ok(doc.activeElement === button())
    assert.equal(titles()[20], last)
  })
  scenario.discoverList = answered({ games: [...games, ...many] })
  await render()
  await select('Genre', 'Arcade')
  assert.equal(titles().length, 20)
  await click('Show more')
  await search('race')
  assert.equal(titles().length, 20)
  await search('  @RACER997 ')
  check('handles find creators outside the mounted batch', () => {
    assert.deepEqual(titles(), ['Race 997'])
    assert.doesNotMatch(doc.querySelector('.cs-dis').textContent, /Show more/)
  })
  await search('@Pilot')
  assert.deepEqual(titles(), ['Sky Rush'])
  await search('Pilot')
  assert.deepEqual(titles(), ['Sky Rush'])
  await click('Sky Rush')
  check('detail includes a cartridge, the creator and screenshots', () => {
    assert.equal(heading(), 'Sky Rush')
    assert.equal(doc.querySelector('.cs-dis-author').textContent, '@pilot')
    assert.ok(doc.querySelector('.cs-dis-game .cs-cart img'))
    assert.equal(doc.querySelector('.cs-dis-shots img').alt, 'Sky Rush screenshot 1')
  })
  check('the private beta offers installation without the disabled web player', () => {
    assert.doesNotMatch(doc.querySelector('.cs-dis-game').textContent, /Play/)
    assert.match(doc.querySelector('.cs-dis-game').textContent, /Add to Games/)
  })
  await click('Add to Games')
  assert.match(doc.querySelector('.cs-dis [role=alert]').textContent, /changed/)
  assert.equal(calls.at(-1).action, 'discoverPreview')
  stale = false
  await click('Add to Games')
  check('only the reviewed game is installed, through a tracked Games job', () => {
    assert.deepEqual(calls.at(-2), { action: 'discoverPreview', id: game.id, sha256: game.rom.sha256 })
    const install = calls.at(-1)
    assert.ok(install.requestId)
    assert.deepEqual(install.reviewedSource, source)
    assert.equal(install.mode, 'game')
    assert.equal(install.commit, game.commit)
    assert.equal(install.identity, preview.id)
    assert.match(doc.querySelector('.cs-dis').textContent, /View in Games/)
  })
  await click('Discover', doc.querySelector('.cs-dis'))
  assert.deepEqual(titles(), ['Sky Rush'])
  assert.ok(doc.activeElement === doc.querySelector('.cs-dis-cover'), 'focus returns to the game')
  const installed = { id: 'abc123abc123', install: { origin: source.url, mode: 'game', commit: game.commit, version: game.version } }
  scenario.games = answered({ ok: true, games: [installed] })
  await render()
  await click('Sky Rush')
  check('a game already in Games does not offer a second install', () => {
    assert.match(doc.querySelector('.cs-dis').textContent, /View in Games/)
  })
  scenario.games = answered({ ok: true, games: [{ ...installed, install: { ...installed.install, repair: true } }] })
  await render()
  assert.match(doc.querySelector('.cs-dis').textContent, /Restore ROM/)

  const pending = Promise.withResolvers()
  scenario.byMethod['plugin.hermretro.game_install'] = params => {
    calls.push(params)
    return pending.promise
  }
  await click('Restore ROM')
  scenario.status.data.flags = []
  await render()
  await act(async () => pending.resolve(preview))
  check('turning Discover off on a detail falls back to Build and retires the pending preview', () => {
    assert.ok(doc.querySelector('[data-page="build"] .cs-b-head'))
    assert.doesNotMatch(doc.querySelector('nav').textContent, /Discover/)
    assert.equal(calls.at(-1).action, 'discoverPreview')
  })
})
