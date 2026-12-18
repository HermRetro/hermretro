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

async function refreshDuringPreview(env, changed) {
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
  await click('Add to Games')
  const verifying = () => /Verifying/.test(doc.querySelector('.cs-dis').textContent)
  assert.ok(verifying())
  catalogue = { ...cards, revision: 'd'.repeat(64) }
  listing = detail.promise
  await clock.fire()
  assert.ok(verifying(), 'keep the pending preview while the listing reloads')
  await act(async () => detail.resolve({ ok: true, game: changed ? { ...game, commit: 'f'.repeat(40), version: '2.0.0' } : game }))
  await settle()
  if (changed) {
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
  check(changed ? 'a changed release retires verification' : 'unrelated refreshes preserve one install', () => {
    assert.deepEqual(installs.map(p => p.commit), changed ? [] : [game.commit])
  })
}

await runScenarios([
  { name: 'same-release', liveQueries, body: env => refreshDuringPreview(env, false) },
  { name: 'changed-release', liveQueries, body: env => refreshDuringPreview(env, true) },
  { name: 'search-after-error', liveQueries, body: searchAfterError }
])
