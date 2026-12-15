import assert from 'node:assert/strict'
import path from 'node:path'
import { test } from 'node:test'

import { eslintTools } from '../../../tools/bundle/eslint-run.mjs'
import { domAssertions } from '../../../tools/bundle/lint-dom-assertions.mjs'
import { registerAliases } from '../aliases.mjs'
import { assertHides, assertShows, modulesFrom, restoreGlobals, snapshotGlobals } from '../harness.mjs'

registerAliases()

// --- harness-text ---
await (async () => {
  const page = 'x'.repeat(50_000) + ' Node.js 26.13.0 (from Hermes) ' + 'y'.repeat(50_000)

  test('a failure shows about 300 characters around the closest match, not the whole page', () => {
    const failure = (fn) => { try { fn() } catch (error) { return error.message } assert.fail('it passed') }
    for (const message of [
      failure(() => assertShows(page, /from Python/, 'the source')),
      failure(() => assertShows(page, 'Nothing like it')),
      failure(() => assertHides(page, 'from Hermes'))
    ]) {
      assert.ok(message.length < 500, `${message.length} chars`)
    }
    assert.match(failure(() => assertShows(page, /from Python/, 'the source')), /^the source: .*closest: "from " at 50018[^]*\(from Hermes\)/)
    // The closest match is the longest leading part of the string, or of the RegExp's text, that the page has.
    for (const expected of ['Node.js 26.13.0 (from Python)', /Node\.js 26\.13\.0 \(from Python\)/]) {
      assert.ok(failure(() => assertShows(page, expected)).includes('closest: "Node.js 26.13.0 (from " at 50001'), String(expected))
    }
    assert.ok(failure(() => assertShows(page, 'Nothing like it')).includes('nothing close; the start of the page'))
  })

  test('a relative node_modules argument is made absolute (the temp folder links to it); none means look it up', () => {
    assert.equal(modulesFrom(['node', 'page-a.test.mjs', 'tools/npm/node_modules']), path.resolve('tools/npm/node_modules'))
    assert.equal(modulesFrom(['node', 'page-a.test.mjs', '/abs/node_modules']), '/abs/node_modules')
    assert.equal(modulesFrom(['node', 'page-a.test.mjs']), null)
  })

  test('snapshotGlobals and restoreGlobals isolate added globals, replaced timers, and Date.now between scenarios', () => {
    const saved = snapshotGlobals()
    const origSetTimeout = globalThis.setTimeout
    const origDateNow = Date.now
    globalThis.__hermretroTestLeak = 42
    globalThis.setTimeout = () => 0
    Date.now = () => 123
    restoreGlobals(saved)
    assert.equal('__hermretroTestLeak' in globalThis, false)
    assert.equal(globalThis.setTimeout, origSetTimeout)
    assert.equal(Date.now, origDateNow)
  })
})()

// --- dom-assertions ---
await (async () => {
  const { eslint } = eslintTools([]) ?? {}

  test('the DOM rule catches object diffs and lets small assertions through', { skip: !eslint }, () => {
    const linter = new eslint.Linter()
    const rules = {
      plugins: { hermretro: { rules: { 'dom-assertions': domAssertions } } },
      rules: { 'hermretro/dom-assertions': 'error' }
    }

    const findings = linter.verify([
      "import assert, { strictEqual as same } from 'node:assert/strict'",
      "const frame = () => document.querySelector('iframe')",
      'const loaded = frame()',
      'assert.equal(frame(), loaded)',
      'assert.notEqual(loaded, expected)',
      "same(document.querySelector('iframe'), null)",
      "assert.deepEqual(Array.from(document.querySelectorAll('iframe')), expected)",
      "assert.equal(frame()?.contentWindow, expected)",
      "assert.ok(frame() === loaded, 'the iframe survives')",
      "assert.equal(frame()?.src, 'about:blank')",
      "assert.equal(document.querySelectorAll('iframe').length, 1)",
      "assert.deepEqual(Array.from(document.querySelectorAll('iframe'), frame => frame.src), expected)",
      "assert.deepEqual({ source: 'about:blank' }, expected)",
      "function other(assert) { assert.equal(frame(), loaded) }",
      "const button = () => [...document.querySelectorAll('button')].find(node => node.textContent === 'Open')",
      'assert.equal(button(), undefined)',
      "assert.equal(Array.from(document.querySelectorAll('button')).at(-1), expected)",
      "assert.equal(['a', 'b'].find(value => value === 'a'), 'a')"
    ].join('\n'), rules)

    assert.deepEqual(findings.map(({ ruleId, line }) => [ruleId, line]),
      [4, 5, 6, 7, 8, 16, 17].map(line => ['hermretro/dom-assertions', line]))
  })
})()

// --- sdk-stub ---
await (async () => {
  // the stand-in imports react, found through the aliases' package lookup

  const { scenario, useQueryClient } = await import('../sdk-stub.mjs')

  test('setQueryData and getQueryData share one cache, keyed by the whole query key', () => {
    const client = useQueryClient()

    assert.equal(client.getQueryData(['hermretro', 'games']), undefined)
    assert.deepEqual(client.setQueryData(['hermretro', 'games'], { games: [] }), { games: [] })
    assert.deepEqual(useQueryClient().getQueryData(['hermretro', 'games']), { games: [] }, 'another client sees it')
    client.setQueryData(['hermretro', 'games'], old => ({ games: [...old.games, 'a'] }))
    assert.deepEqual(client.getQueryData(['hermretro', 'games']), { games: ['a'] }, 'an updater gets the old value')
    assert.equal(client.getQueryData(['hermretro']), undefined, 'a shorter key is another entry')
    assert.equal(scenario.queryData.size, 1, 'a test can read the cache as scenario.queryData')
  })
})()
