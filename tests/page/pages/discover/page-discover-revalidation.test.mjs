import assert from 'node:assert/strict'
import { runScenarios } from '../../harness.mjs'

const liveQueries = ['discoverList', 'discoverDetail']
const card = { id: '123', title: 'Flight', genre: 'Arcade', repository: 'pilot/flight', cover: { sha256: 'a'.repeat(64) } }
const game = {
  ...card, description: 'Find the moon', commit: 'b'.repeat(40), version: '1.0.0',
  rom: { sha256: 'c'.repeat(64) }, screenshots: []
}
const cards = { ok: true, cards: true, games: [card], revision: 'a'.repeat(64) }
const full = { ok: true, games: [game], revision: 'b'.repeat(64) }

async function open({ answered, buildScenario, render, scenario, tab, until, dom }, handler) {
  buildScenario()
  scenario.status.data.flags = ['discover']
  scenario.games = answered({ ok: true, games: [] })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.byMethod['plugin.hermretro.game_install'] = handler
  await render()
  await tab('Discover')
  await until('browsing', () => dom.window.document.querySelector('.cs-dis-cover'))
}

async function searchAfterError(env) {
  const { check, dom, holdTimers, settle, typeInto, until } = env
  const clock = holdTimers(30_000)
  const doc = dom.window.document
  const search = text => typeInto(doc.querySelector('.cs-dis input'), text)
  let reads = 0
  let available = false
  await open(env, params => {
    assert.equal(params.action, 'discoverList')
    if (++reads === 1) return cards
    if (!available) return { ok: false, error: 'Unavailable' }
    assert.equal(params.cards, false)
    assert.equal(params.since, undefined)
    return full
  })
  await clock.fire()
  assert.equal(reads, 2)
  await search('moon')
  await settle()
  check('search tries once after a failed poll and never claims a partial list is empty', () => {
    assert.equal(reads, 3)
    assert.match(doc.querySelector('.cs-dis [role=alert]').textContent, /Unavailable/)
    assert.doesNotMatch(doc.querySelector('.cs-dis').textContent, /No matching games/)
  })
  await search('moo')
  await settle()
  assert.equal(reads, 3)
  await search('')
  available = true
  await search('moon')
  await until('description matches after recovery', () => doc.querySelector('.cs-dis-cover'))
  assert.equal(reads, 4)
}

async function refreshDuringPreview(env, outcome, cached = false) {
  const { act, check, click, dom, holdTimers, settle, until } = env
  const doc = dom.window.document
  const clock = holdTimers(30_000)
  const preview = Promise.withResolvers()
  const detail = Promise.withResolvers()
  const installs = []
  let catalogue = cards
  let listing = { ok: true, game }
  await open(env, params => {
    switch (params.action) {
      case 'discoverList': return catalogue
      case 'discoverDetail': return listing
      case 'discoverPreview': return preview.promise
      default:
        installs.push(params)
        return { ok: true, job: { id: params.requestId, kind: 'install', state: 'running' } }
    }
  })
  await click('Flight')
  await until('detail ready', () => doc.querySelector('.cs-dis-game'))
  const failed = outcome === 'DISCOVER_UNAVAILABLE' || outcome === 'NOT_LISTED'
  if (!failed) await click('Add to Games')
  const verifying = () => /Verifying/.test(doc.querySelector('.cs-dis').textContent)
  if (!failed) assert.ok(verifying())
  listing = detail.promise
  if (cached) {
    // Studio refresh invalidates both queries. A failed list keeps the same
    // card revision, so a detail error can coexist with the old listing.
    catalogue = { ok: false, error: 'Catalogue unavailable' }
    await act(async () => { void env.scenario.queryClient.invalidateQueries() })
  } else {
    catalogue = { ...cards, revision: 'd'.repeat(64) }
    await clock.fire()
  }
  if (failed) await click('Add to Games')
  assert.ok(verifying(), 'keep the pending preview while the listing reloads')
  const updated = outcome === 'changed' ? { ...game, commit: 'f'.repeat(40), version: '2.0.0' } : game
  await act(async () => detail.resolve(failed ? { ok: false, code: outcome, error: outcome } : { ok: true, game: updated }))
  await settle()
  if (cached) {
    const state = key => env.scenario.queryClient.getQueryState(env.scenario.queries.find(q => q.key === key).queryKey)
    assert.equal(state('discoverList').status, 'error')
    assert.equal(state('discoverDetail').error.code, outcome)
    assert.equal(state('discoverDetail').data.commit, game.commit)
  }
  if (outcome === 'DISCOVER_UNAVAILABLE') {
    assert.ok(verifying(), 'a transient detail error must not discard verification')
  } else if (outcome === 'NOT_LISTED') {
    assert.ok(!doc.querySelector('.cs-dis-game'), 'a delisted game cannot remain installable')
    assert.match(doc.querySelector('.cs-dis [role=alert]').textContent, /NOT_LISTED/)
  } else if (outcome === 'changed') {
    assert.match(doc.querySelector('.cs-dis-game').textContent, /2\.0\.0/)
  } else {
    catalogue = full
    await clock.fire()
    assert.ok(verifying(), 'switching to complete listings keeps the same preview')
    catalogue = { ...cards, revision: 'e'.repeat(64) }
    await clock.fire()
    assert.ok(verifying(), 'switching back to cards keeps the same preview')
  }
  await act(async () => preview.resolve({
    ok: true, source: { url: 'discover:123' }, commit: game.commit, rom: game.rom, id: 'ab'.repeat(16),
    title: game.title, modes: { game: { ok: true } }, alreadyInstalled: []
  }))
  await settle()
  const retired = outcome === 'changed' || outcome === 'NOT_LISTED'
  check('install after ' + (cached ? 'studio' : 'detail') + ' refresh (' + outcome + ')', () => {
    assert.deepEqual(installs.map(p => p.commit), retired ? [] : [game.commit])
  })
  if (outcome === 'DISCOVER_UNAVAILABLE') {
    listing = { ok: true, game: { ...game, description: 'Recovered' } }
    catalogue = { ok: true, unchanged: true, revision: cached ? cards.revision : catalogue.revision }
    await clock.fire()
    await until('an unchanged poll retries the unavailable listing', () => doc.querySelector('.cs-dis-game')?.textContent.includes('Recovered'))
    assert.equal(installs.length, 1)
  }
}

await runScenarios([
  ...['same', 'changed', 'DISCOVER_UNAVAILABLE', 'NOT_LISTED'].map(outcome => ({
    name: 'detail-' + outcome, liveQueries, body: env => refreshDuringPreview(env, outcome)
  })),
  ...['DISCOVER_UNAVAILABLE', 'NOT_LISTED'].map(outcome => ({
    name: 'studio-' + outcome, liveQueries, body: env => refreshDuringPreview(env, outcome, true)
  })),
  { name: 'search-after-error', liveQueries, body: searchAfterError }
])
