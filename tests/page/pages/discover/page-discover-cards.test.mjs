import assert from 'node:assert/strict'
import { runScenario } from '../../harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, click, dom, render, scenario, settle, tab, typeInto, until }) => {
  buildScenario()
  scenario.status.data.flags = ['discover']
  scenario.games = answered({ ok: true, games: [] })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const doc = dom.window.document
  let reveal
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback }
    observe(target) {
      const show = () => this.callback([{ target, isIntersecting: true }])
      if (target.dataset.game === '20') reveal = show
      else show()
    }
    unobserve() {}
    disconnect() {}
  }
  const cards = Array.from({ length: 21 }, (_, i) => ({
    id: String(i + 1), title: 'Race ' + String(i).padStart(2, '0'), genre: 'Racing',
    repository: 'pilot/race-' + i, cover: { sha256: String(i).padStart(64, '0') }
  }))
  const games = cards.map(card => ({
    ...card, description: card.id === '21' ? 'Under the moon' : 'Daytime',
    commit: 'f'.repeat(40), version: '1.0.0', screenshots: [], rom: { sha256: 'd'.repeat(64) }
  }))
  const revision = 'a'.repeat(64)
  const calls = []
  const descriptions = Promise.withResolvers()
  const reads = action => calls.filter(params => params.action === action)
  scenario.byMethod['plugin.hermretro.game_install'] = params => {
    calls.push(params)
    switch (params.action) {
      case 'discoverList':
        if (params.since === revision) return { ok: true, revision, unchanged: true }
        return params.cards ? { ok: true, revision, games: cards, cards: true, batchCovers: true } : descriptions.promise
      case 'discoverCovers':
        return { ok: true, images: params.files.map(file => file.id === '2' ? null : 'COVER') }
      case 'discoverAsset':
        return { ok: true, base64: 'SINGLE' }
      case 'discoverDetail':
        return params.id === '2' ? { ok: false, error: 'Delisted' } : { ok: true, game: games.find(g => g.id === params.id) }
      default: throw Error(params.action)
    }
  }
  await render()
  await tab('Discover')
  const images = () => doc.querySelectorAll('.cs-dis-cover img').length
  await until('visible covers', () => images() === 19)
  assert.ok(doc.querySelector('.cs-dis-cover[data-game="20"]'))
  assert.ok(!reads('discoverCovers').flatMap(p => p.files).some(file => file.id === '20'))
  await act(async () => reveal())
  await until('revealed cover', () => images() === 20)
  assert.deepEqual(reads('discoverCovers').at(-1).files.map(file => file.id), ['20'])
  check('only visible misses are batched and only a failed slot retries', () => {
    assert.equal(reads('discoverList')[0].cards, true)
    assert.deepEqual(reads('discoverCovers').map(p => p.files.length), [8, 8, 3, 1])
    assert.deepEqual(reads('discoverAsset').map(p => p.id), ['2'])
    assert.equal(reads('discoverDetail').length, 0)
  })
  await click('Race 00')
  await until('opened one listing', () => doc.querySelector('.cs-dis-game'))
  assert.deepEqual(reads('discoverDetail').map(p => p.id), ['1'])
  assert.match(doc.querySelector('.cs-dis-game').textContent, /Daytime/)
  await click('Discover', doc.querySelector('.cs-dis'))
  await click('Race 01')
  await until('removed since listing', () => doc.querySelector('.cs-dis [role=alert]'))
  assert.ok(!doc.querySelector('.cs-dis-game'))
  await click('Discover', doc.querySelector('.cs-dis'))
  await click('Refresh')
  await settle()
  assert.equal(reads('discoverList').at(-1).since, revision)
  assert.equal(reads('discoverCovers').length, 4)
  assert.equal(reads('discoverAsset').length, 1)
  const search = text => typeInto(doc.querySelector('.cs-dis input'), text)
  const first = doc.querySelector('.cs-dis-cover')
  await search('Race 00')
  await until('request descriptions', () => reads('discoverList').length === 3)
  assert.ok(doc.querySelector('.cs-dis-cover') === first, 'a title match stays mounted during the upgrade')
  await search('moon')
  assert.doesNotMatch(doc.querySelector('.cs-dis').textContent, /No matching games/)
  await act(async () => descriptions.resolve({ ok: true, revision, games }))
  await until('description outside the first 20', () => doc.querySelector('.cs-dis-cover strong')?.textContent === 'Race 20')
  await search('moonlight')
  await search('moon')
  await settle()
  check('search loads descriptions once even if the revision is unchanged', () => {
    assert.equal(reads('discoverList').length, 3)
    const request = reads('discoverList').at(-1)
    assert.equal(request.cards, false)
    assert.equal(request.since, undefined)
    assert.equal(reads('discoverCovers').at(-1).files[0].id, '21')
    assert.equal(images(), 1)
  })
  const field = doc.querySelector('.cs-dis input')
  const escape = composing => act(async () => {
    field.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, isComposing: composing }))
  })
  await escape(true)
  assert.equal(field.value, 'moon')
  await escape(false)
  assert.equal(field.value, '')
  await search('moonlight')
  await click('Clear filters')
  assert.equal(field.value, '')
  assert.ok(doc.activeElement === field)
  await search('moon')
  await click('Race 20')
  assert.match(doc.querySelector('.cs-dis-game').textContent, /Under the moon/)
  assert.equal(reads('discoverDetail').length, 2, 'reuse the full search result')
}, { liveQueries: ['discoverList', 'discoverDetail', 'discoverAsset'] })
