import assert from 'node:assert/strict'

import { runScenario } from './harness.mjs'

await runScenario(async ({ act, buildScenario, check, click, mount, page, scenario, settle, tab }) => {
  buildScenario({ selected: 'aaa111aaa111' })
  scenario.storage.page = 'games'
  const game = { id: 'aaa111aaa111', title: 'Comet Drift', source: true, projectRoot: '/home/u/games/aaa111aaa111', kind: 'gbstudio',
    state: 'ready', rom: null, webExport: false, thumb: null, chat: null, error: null }
  const reads = []
  const buildRead = Promise.withResolvers()
  scenario.byMethod['plugin.hermretro.games'] = params => {
    reads.push(params)
    return params.catalog ? { ok: true, games: [{ ...game, section: 'mine' }] } : buildRead.promise
  }
  const presentations = Promise.withResolvers()
  scenario.byMethod['plugin.hermretro.presentations'] = () => presentations.promise
  scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: [] })

  const view = await mount(page)
  await settle()
  assert.match(view.node.textContent, /Comet Drift/, 'the Games page read its catalog')
  await tab('Build')
  await settle()
  check('Build shows the game from the Games page\'s list before either of its own reads answers', () => {
    assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet Drift')
    assert.ok(!view.node.querySelector('.cs-watch'), 'no loader')
    assert.ok(reads.some(params => !params.catalog), 'Build still reads its own list')
  })
  await act(async () => {
    buildRead.resolve({ ok: true, games: [game] })
    presentations.resolve({ ok: true, now: 1, presentations: [] })
  })
  await settle()
  check('its own answers change nothing on screen', () => {
    assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Comet Drift')
    assert.ok(!view.node.querySelector('.cs-watch'))
  })
  check('the loader is styled, and appears only after a moment', () => {
    const css = view.node.ownerDocument.querySelector('style')?.textContent ?? [...view.node.querySelectorAll('style')].map(node => node.textContent).join('')
    assert.match(css, /\.cs-lem path\{fill:none\}/)
    assert.match(css, /\.cs-watch\{[^}]*animation:cs-watch-in [^}]* \.3s backwards;/)
  })
  const next = { ...game, id: 'bbb222bbb222', title: 'Hello Color', kind: 'gbdk', section: 'downloaded',
    projectRoot: '/home/u/games/bbb222bbb222', install: { mode: 'game+source' } }
  const refreshed = Promise.withResolvers()
  const installed = { ok: true, games: [game, next] }
  scenario.byMethod['plugin.hermretro.games'] = params => params.catalog ? installed : refreshed.promise
  await tab('Games')
  await act(async () => scenario.queryClient.invalidateQueries({ predicate: q => q.queryKey[1] === 'games' }))
  await settle()
  await act(async () => view.node.querySelector('[aria-label="More for Hello Color"]').click())
  await click('Open its chat', view.node)
  await settle()
  await act(async () => refreshed.resolve(installed))
  await settle()
  check('the cached pre-download Build list cannot discard the newly opened chat', () => {
    assert.equal(view.node.querySelector('.cs-b-sw h2')?.textContent, 'Hello Color')
    assert.equal(scenario.storage.buildSelected, next.id)
  })
  await view.close()
}, { liveQueries: ['games'] })
