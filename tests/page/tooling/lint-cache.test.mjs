import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import { cachedLint } from '../../../tools/check/lint-cache.mjs'

function fixture(t, target = 'page') {
  const root = realpathSync(mkdtempSync(path.join(tmpdir(), 'lint-test-')))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  function write(file, text = '') {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, file), text)
  }
  for (const name of ['eslint', 'globals', 'eslint-plugin-react-hooks', 'prettier']) {
    write('tools/npm/node_modules/' + name + '/package.json', '{}')
    write('tools/npm/node_modules/' + name + '/index.js')
  }
  for (const file of [
    'tools/npm/package.json', 'tools/npm/package-lock.json', 'tools/npm/node_modules/.package-lock.json',
    'tools/check/lint-cache.mjs', 'tools/check/lint-runner.mjs', 'tools/bundle/eslint-run.mjs',
    'tools/bundle/lint-page.mjs', 'tools/bundle/lint-rules.mjs', 'tools/bundle/lint-dom-assertions.mjs',
    'tools/bundle/node-modules.mjs', 'tools/engine/lint.mjs', 'tools/engine/prettier.json',
    'page/app/index.js', 'page/index.jsx', 'tests/page/a.mjs', 'tests/engine/a.mjs',
    'engine/src/a.js', 'engine/scripts/a.mjs'
  ]) write(file, '{}')

  let runs = 0
  const check = (env = {}, result = {}) => cachedLint(root, target, async () => {
    runs++
    if (typeof result === 'function') result()
    return { errors: [], warnings: [], files: 4, allowed: [], ...result }
  }, env)
  return { root, write, check, runs: () => runs }
}

test('a clean page hit requires the entire input tree, lint rules, tools and environment to match', async t => {
  const { root, write, check, runs } = fixture(t)
  assert.deepEqual(await check(), await check())
  assert.equal(runs(), 1)
  for (const file of [
    'page/app/index.js', 'page/index.jsx', 'page/.new.js', 'tests/page/b.mjs', 'tests/engine/a.mjs',
    'tools/bundle/lint-rules.mjs', 'tools/npm/package-lock.json', 'tools/npm/node_modules/.package-lock.json',
    'tools/npm/node_modules/globals/package.json'
  ]) {
    const before = runs()
    write(file, '{"version":"2"}')
    await check()
    assert.equal(runs(), before + 1, file)
    await check()
    assert.equal(runs(), before + 1, file)
  }
  const before = runs()
  rmSync(path.join(root, 'page/.new.js'))
  await check()
  await check({ NODE_ENV: 'production' })
  assert.equal(runs(), before + 2)
})

test('bypass CI, external loaders and tools, links and unreadable caches', async t => {
  const { root, write, check, runs } = fixture(t)
  await check()
  for (const name of ['CI', 'GITHUB_ACTIONS', 'NODE_OPTIONS', 'NODE_PATH', 'ESLINT_FLAGS', 'HERMES_DESKTOP_DIR', 'HERMES_DESKTOP_NODE_MODULES']) {
    const before = runs()
    await check({ [name]: 'other' })
    assert.equal(runs(), before + 1, name)
  }
  const before = runs()
  write('.dev/lint-page.json', '{')
  await check()
  symlinkSync('index.jsx', path.join(root, 'page/link.js'))
  await check()
  await check()
  assert.equal(runs(), before + 3)
})

test('a failed, warned, missing, suppressed or concurrently edited page never seeds a hit', async t => {
  const { write, check, runs } = fixture(t)
  const reports = [{ errors: ['error'] }, { warnings: ['warning'] }, { missing: {} }, { allowed: ['no-var'] }]
  for (const result of reports) await check({}, result)
  await check({}, () => write('page/index.jsx', 'edited while fixing'))
  // A stale record would use the pre-edit fingerprint. Restore those bytes before checking again.
  write('page/index.jsx', '{}')
  await check()
  assert.equal(runs(), reports.length + 2)
  await check()
  assert.equal(runs(), reports.length + 2)
})

test('engine formatting depends on Prettier, both source trees and the format settings', async t => {
  const { root, write, check, runs } = fixture(t, 'engine')
  const result = await check({}, { allowed: ['an exception'] })
  assert.deepEqual(await check(), result)
  assert.equal(runs(), 1)
  for (const file of ['engine/src/a.js', 'engine/scripts/a.mjs', 'tools/engine/prettier.json', 'tools/npm/node_modules/prettier/index.js']) {
    const before = runs()
    write(file, 'changed')
    await check()
    assert.equal(runs(), before + 1, file)
  }
  assert.equal(JSON.parse(readFileSync(path.join(root, '.dev/lint-engine.json'))).files, 4)
})
