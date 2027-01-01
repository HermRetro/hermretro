import assert from 'node:assert/strict'

import { gamesStudio } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([{
  name: 'page-portable-player',
  body: async helpers => {
    const { act, answered, check, click, dom, scenario } = helpers
    const { games, now2, studio } = await gamesStudio(helpers)
    const web = { sha256: 'level', buildId: 'game-player', builtAt: now2 }
    const game = { ...games[0], kind: 'arcade', rom: null, webExport: true, web }
    scenario.games = answered({ games: [game], device: { hardwareEnabled: true, skipped: false } })
    scenario.player = answered({
      url: 'http://127.0.0.1:4567/tok/aaa111aaa111/portable-game-player/index.html',
      title: game.title, player: { id: 'example.arcade-player' }, buildId: web.buildId
    })
    await studio.rerender()
    await click('Play')
    const frame = studio.node.querySelector('.cs-rp-stage iframe')
    const bar = studio.node.querySelector('.cs-rp-bar')
    const messages = []
    globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
    frame.contentWindow.postMessage = data => messages.push(data)
    await act(async () => {
      dom.window.dispatchEvent(new dom.window.MessageEvent('message', {
        source: frame.contentWindow, data: { cs: 'state', paused: false, muted: true }
      }))
    })
    check('an installed player runs with only its own controls and no download permission', () => {
      assert.equal(frame.getAttribute('data-sandbox'), 'allow-scripts')
      assert.match(frame.title, /example.arcade-player/)
      assert.doesNotMatch(bar.textContent, /Captures|Chromatic|Install/)
    })
    await act(async () => {
      bar.querySelector('[aria-label="Pause"]').click()
      bar.querySelector('[aria-label="Restart the game"]').click()
    })
    check('the studio forwards player controls to the isolated frame', () => {
      assert.deepEqual(messages.filter(m => m.type === 'press').map(m => m.action), ['play', 'restart'])
    })
  }
}])
