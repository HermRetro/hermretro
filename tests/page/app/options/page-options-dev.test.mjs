import assert from 'node:assert/strict'

import { runScenarios } from '../../harness.mjs'

await runScenarios([{
  name: 'page-options-dev',
  body: async ({ act, dom, buildScenario, render, click, check }) => {
    buildScenario({ selected: 'new' })
    await render()
    const { window } = dom
    const doc = window.document
    const tabs = () => [...doc.querySelectorAll('.cs-opt-tabs button')].map(button => button.textContent)
    const open = () => act(async () => doc.querySelector('.cs-opt-gear').click())
    const key = name => act(async () => {
      doc.activeElement.dispatchEvent(new window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
    })
    const row = label => [...doc.querySelectorAll('.cs-opt-row')].find(node => node.querySelector('b').textContent === label)
    const visits = []
    const saves = []
    const options = {
      branch: 'feat/test',
      fields: {
        engine: { type: 'choice', label: 'Engine', options: { mod: 'ModRetro', v2: 'HermRetro V2' } },
        future: { type: 'toggle', label: 'Future' }
      },
      selection: { engine: 'mod', future: false },
      save: selection => new Promise(resolve => saves.push({ selection, resolve }))
    }
    window.addEventListener('hermretro:dev-settings', event => visits.push(event.detail))
    await open()
    await key('Escape')
    await open()
    await act(async () => visits[0].provide(options))
    assert.deepEqual(tabs(), ['Build', 'Player', 'Chromatic', 'Studio'])
    await act(async () => visits[1].provide(options))
    assert.deepEqual(tabs(), ['Build', 'Player', 'Chromatic', 'Studio', 'Dev'])

    await click('Studio', doc.querySelector('.cs-opt-tabs'))
    await key('ArrowUp')
    await key('ArrowUp')
    await key('ArrowRight')
    check('Dev follows Studio in keyboard navigation and shows the branch catalog in order', () => {
      assert.equal(doc.querySelector('.cs-opt-tabs [aria-selected=true]').textContent, 'Dev')
      assert.equal(doc.querySelector('.cs-opt-heading').textContent, 'feat/test')
      assert.deepEqual([...doc.querySelectorAll('.cs-opt-row b')].map(node => node.textContent), ['Engine', 'Future', 'Save'])
    })
    await key('ArrowDown')
    await key('ArrowRight')
    await act(async () => row('Future').querySelector('button').click())
    await click('Player', doc.querySelector('.cs-opt-tabs'))
    await click('Dev', doc.querySelector('.cs-opt-tabs'))
    assert.match(row('Engine').textContent, /HermRetro V2/)
    assert.match(row('Future').textContent, /On/)
    assert.equal(saves.length, 0)
    await act(async () => row('Save').click())
    await key('Enter')
    assert.equal(saves.length, 1)
    assert.deepEqual(saves[0].selection, { engine: 'v2', future: true })
    assert.ok(!row('Engine').querySelector('button'), 'locked during save')
    await act(async () => saves[0].resolve(false))
    assert.match(row('Engine').textContent, /HermRetro V2/)
    await key('Enter')
    await act(async () => saves[1].resolve(true))
    assert.ok(!doc.querySelector('.cs-opt-box'), 'save closes Settings')

    await open()
    await act(async () => visits[2].provide(options))
    await click('Dev', doc.querySelector('.cs-opt-tabs'))
    await act(async () => row('Future').querySelector('button').click())
    await key('Escape')
    assert.equal(saves.length, 2, 'Escape never writes the draft')
    await open()
    await act(async () => visits[3].provide(options))
    await click('Dev', doc.querySelector('.cs-opt-tabs'))
    assert.match(row('Future').textContent, /Off/)
    await act(async () => row('Save').click())
    await key('Escape')
    await open()
    await act(async () => saves[2].resolve(true))
    assert.deepEqual(tabs(), ['Build', 'Player', 'Chromatic', 'Studio'], 'a late save cannot close the new menu')
  }
}])
