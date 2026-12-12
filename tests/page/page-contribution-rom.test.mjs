import assert from 'node:assert/strict'
import { runScenario } from './harness.mjs'

await runScenario(async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
  buildScenario()
  scenario.storage.page = 'games'
  const ready = { id:'abcdabcdabcd', section:'downloaded', title:'Light', source:true, state:'ready', rom:{ sha256:'1' }, install:{ mode:'game+source' } }
  const remix = { ...ready, title:'Remix', id:'123412341234', section:'mine', install:null, imported:true, state:'failed' }
  const source = { ...ready, title:'Source', id:'567856785678', state:'unbuilt', rom:null }
  scenario.games = answered({ ok:true, games:[ready,remix,source], unavailable:[], pending:[] })
  scenario.gameJobs = answered({ ok:true, jobs:[] })
  const shelf = await mount(page)
  await settle()
  for (const game of [ready, remix, source]) {
    const more = dom.window.document.querySelector('[aria-label="More for ' + game.title + '"]')
    await act(async () => more.click())
    await settle()
    check('Build ROM matches the playable state of ' + game.title, () => {
      assert.equal(shelf.node.textContent.includes('Build ROM'), game === source)
    })
    await act(async () => more.click())
  }
  await shelf.close()
})
