import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'

import { findModules } from '../../tools/bundle/node-modules.mjs'
import { registerAliases } from './aliases.mjs'

registerAliases()

// --- build-model-catalog ---
await (async () => {
  const modules = findModules(['@tanstack/query-core'])
  assert.ok(modules, 'Run npm ci --prefix tools/npm --ignore-scripts to install the page test dependencies')
  const { QueryClient, QueryObserver } = createRequire(import.meta.url)(path.join(modules, '@tanstack/query-core'))
  const { catalogRead, keepCatalogs } = await import('#areas/models/catalog.js')

  const KEY = ['hermretro', 'models', 'profile']
  const codex = (models, more = {}) => ({ slug: 'openai-codex', name: 'ChatGPT or Codex Subscription', authenticated: true, total_models: models.length, models, ...more })
  const claude = { slug: 'claude-sub', name: 'Claude Subscription', authenticated: true, total_models: 1, models: ['claude-opus-5-5'] }
  const FULL = ['gpt-6.2-sol', 'gpt-6.2-astra', 'gpt-6.1-sol']
  const SHORT = ['gpt-6.1-sol']
  const full = { providers: [codex(FULL)] }
  const short = { providers: [codex(SHORT)] }

  function catalog(context, answers, stored = {}, current = () => true) {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    const gateway = { id: 'gateway' }
    const options = queryKey => ({ ...catalogRead(client, queryKey, () => gateway.id, async () => {
      const answer = answers.shift()

      if (answer instanceof Error) {
        throw answer
      }

      return typeof answer === 'function' ? answer() : answer
    }, () => current(queryKey)), staleTime: 0 })
    const read = async (queryKey = KEY) => options(queryKey).select(await client.fetchQuery(options(queryKey)))
    const later = () => context.mock.timers.tick(5_000)

    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 })
    keepCatalogs({ storage: { get: (key, fallback) => stored[key] ?? fallback, set: (key, value) => { stored[key] = value } } })

    return {
      client,
      gateway,
      stored,
      read,
      later,
      settled: async () => {
        await read()
        later()
        await read()
      },
      again: (queryKey = KEY) => options(queryKey).refetchInterval(client.getQueryCache().find({ queryKey })),
      observe: () => new QueryObserver(client, options(KEY)).subscribe(() => {}),
      shown: () => options(KEY).select(client.getQueryData(KEY)),
      failed: () => client.fetchQuery(options(KEY)).then(() => false, () => true)
    }
  }

  test('an answer asks for a second one in five seconds, and the second for none', async context => {
    const { read, later, again } = catalog(context, [short, full])

    assert.deepEqual((await read()).providers[0].models, SHORT)
    assert.equal(again(), 5_000)
    later()
    assert.deepEqual((await read()).providers[0].models, FULL)
    assert.equal(again(), false)
  })

  test('a provider keeps the models its last answer listed until the second answer', async context => {
    const caps = { 'gpt-6.2-sol': { fast: true }, 'gpt-6.1-sol': { fast: false } }
    const first = { providers: [codex(FULL, { capabilities: caps })] }
    const next = { model: 'gpt-6.1-sol', providers: [codex([...SHORT, 'gpt-7-new'], { capabilities: { 'gpt-7-new': { fast: true } } }), claude] }
    const { read, later, settled, again } = catalog(context, [first, first, next, next])

    await settled()
    const held = await read()

    assert.equal(held.model, 'gpt-6.1-sol')
    assert.deepEqual(held.providers[0].models, [...FULL, 'gpt-7-new'])
    assert.equal(held.providers[0].total_models, 4)
    assert.equal(held.providers[0].partial, false)
    assert.deepEqual(held.providers[0].capabilities, { ...caps, 'gpt-7-new': { fast: true } })
    assert.deepEqual(held.providers[1], claude)
    assert.equal(again(), 5_000)
    later()
    assert.deepEqual(await read(), next)
    assert.equal(again(), false)
  })

  test('a read asked before the five seconds are over is not the second answer', async context => {
    const { read, later, settled, again } = catalog(context, [full, full, short, short, short])

    await settled()
    await read()
    assert.deepEqual((await read()).providers[0].models, FULL)
    assert.equal(again(), 5_000)
    later()
    assert.deepEqual((await read()).providers[0].models, SHORT)
    assert.equal(again(), false)
  })

  test('the five seconds start when the first answer arrives', async context => {
    const { read, later, settled, again } = catalog(context, [full, full, () => { later(); return short }, short, short])

    await settled()
    await read()
    assert.deepEqual((await read()).providers[0].models, FULL)
    assert.equal(again(), 5_000)
    later()
    assert.deepEqual((await read()).providers[0].models, SHORT)
  })

  test('a second answer that leaves out models the first listed is asked once more', async context => {
    for (const [third, models] of [[full, FULL], [short, SHORT]]) {
      const { read, later, again } = catalog(context, [full, short, third])

      await read()
      later()
      assert.deepEqual((await read()).providers[0].models, FULL)
      assert.equal(again(), 5_000)
      later()
      assert.deepEqual((await read()).providers[0].models, models)
      assert.equal(again(), false)
      context.mock.timers.reset()
    }
  })

  test('a provider that lists only some of its models keeps them too, and is still read as partial', async context => {
    const { read, settled } = catalog(context, [full, full, { providers: [codex(['gpt-6.2-sol', 'gpt-6.1-sol'], { total_models: 3 })] }])

    await settled()
    const held = (await read()).providers[0]

    assert.deepEqual(held.models, FULL)
    assert.equal(held.total_models, 3)
    assert.equal(held.partial, true)
  })

  test('a first read under another key keeps the models the gateway last settled on', async context => {
    const other = ['hermretro', 'models', 'rt-1']
    const { read, later, settled, again } = catalog(context, [full, full, short, short])

    await settled()
    assert.deepEqual((await read(other)).providers[0].models, FULL)
    assert.equal(again(other), 5_000)
    later()
    assert.deepEqual((await read(other)).providers[0].models, SHORT)
  })

  test('a read that another one overtook settles nothing', async context => {
    const other = ['hermretro', 'models', 'rt-1']
    const slow = Promise.withResolvers()
    const { client, read, later } = catalog(context, [short, () => slow.promise, full, short])

    await read()
    later()
    const overtaken = read().catch(() => null)
    await client.refetchQueries({ queryKey: KEY })
    slow.resolve(short)
    await overtaken
    await new Promise(done => setImmediate(done))
    assert.deepEqual((await read(other)).providers[0].models, FULL)
  })

  test('nor while the read that overtook it is still out', async context => {
    const other = ['hermretro', 'models', 'rt-1']
    const slow = Promise.withResolvers()
    const overtaking = Promise.withResolvers()
    const { client, read, later, settled } = catalog(context, [full, full, short, () => slow.promise, () => overtaking.promise, short])

    await settled()
    await read()
    later()
    const overtaken = read()
    const refetched = client.refetchQueries({ queryKey: KEY })
    slow.resolve(short)
    await new Promise(done => setImmediate(done))
    assert.deepEqual((await read(other)).providers[0].models, FULL)
    overtaking.resolve(full)
    await Promise.all([overtaken, refetched])
  })

  test('a read still out when its picker goes away is kept when it answers', async context => {
    const slow = Promise.withResolvers()
    const { client, observe, shown, later } = catalog(context, [short, () => slow.promise])
    const leave = observe()

    await new Promise(done => setImmediate(done))
    later()
    const asked = client.refetchQueries({ queryKey: KEY })
    leave()
    slow.resolve(full)
    await asked
    assert.deepEqual(shown().providers[0].models, FULL)
  })

  test('the first read after the page starts keeps the models its gateway was saved with', async context => {
    const caps = { 'gpt-6.2-sol': { fast: true } }
    const { read, later, again } = catalog(context, [short, full], { modelCatalogs: [['gateway', [{ slug: 'openai-codex', models: FULL, capabilities: caps }]]] })
    const [row] = (await read()).providers

    assert.deepEqual(row.models, FULL)
    assert.deepEqual(row.capabilities, caps)
    assert.equal(row.name, 'ChatGPT or Codex Subscription')
    assert.equal(again(), 5_000)
    later()
    assert.deepEqual((await read()).providers[0].models, FULL)
  })

  test('a settled answer is saved as each provider\'s models and what they can do, nothing else', async context => {
    const caps = { 'gpt-6.1-sol': { fast: true } }
    const answer = { model: 'gpt-6.1-sol', providers: [codex(SHORT, { capabilities: caps, usage: { windows: [] } }), claude] }
    const { stored, read, settled } = catalog(context, [answer, answer, answer])

    await read()
    assert.equal(stored.modelCatalogs, undefined)
    await settled()
    assert.deepEqual(stored.modelCatalogs, [['gateway', [
      { slug: 'openai-codex', models: SHORT, capabilities: caps },
      { slug: 'claude-sub', models: ['claude-opus-5-5'], capabilities: undefined }
    ]]])
  })

  test('a settled answer that lists only some of a provider\'s models adds to what was saved, a whole one replaces it', async context => {
    const some = { providers: [codex([...SHORT, 'gpt-7-new'], { total_models: 4 })] }
    const { stored, settled } = catalog(context, [full, full, some, some, short, short])
    const saved = () => stored.modelCatalogs[0][1][0].models

    await settled()
    await settled()
    assert.deepEqual(saved(), [...FULL, 'gpt-7-new'])
    await settled()
    assert.deepEqual(saved(), SHORT)
  })

  test('the last four gateways are saved, in the order they settled', async context => {
    const { gateway, stored, settled } = catalog(context, Array(12).fill(full))

    for (const id of ['1', '2', '3', '4', '1', '5']) {
      gateway.id = id
      await settled()
    }

    assert.deepEqual(stored.modelCatalogs.map(([id, [row]]) => [id, row.models]), ['3', '4', '1', '5'].map(id => [id, FULL]))
  })

  test('a settled answer that could not be saved is kept while the page lives', async context => {
    const other = ['hermretro', 'models', 'rt-1']
    const { read, settled } = catalog(context, [full, full, short], Object.freeze({}))

    await settled()
    assert.deepEqual((await read(other)).providers[0].models, FULL)
  })

  const untrusted = [
    ['not a list', { gateway: [{ slug: 'openai-codex', models: FULL }] }],
    ['not a list of gateways', ['gateway', null]],
    ['not a list of providers', [['gateway', 'gone']]],
    ['a list of anything else', [['gateway', [null, 4, { slug: 'openai-codex', models: 'all' }]]]]
  ]

  for (const [what, value] of untrusted) {
    test(`what was saved is not trusted: ${what}`, async context => {
      const { read } = catalog(context, [short], { modelCatalogs: value })

      assert.deepEqual(await read(), short)
    })
  }

  test('an answer from another gateway keeps nothing and starts over', async context => {
    const { gateway, read, later, settled, again } = catalog(context, [full, full, short, short])

    await settled()
    gateway.id += '-other'
    assert.deepEqual((await read()).providers[0].models, SHORT)
    assert.equal(again(), 5_000)
    later()
    await read()
    assert.equal(again(), false)
  })

  test('a provider the answer no longer lists keeps nothing', async context => {
    const { read, settled } = catalog(context, [{ providers: [codex(FULL), claude] }, { providers: [codex(FULL), claude] }, { providers: [claude] }])

    await settled()
    assert.deepEqual((await read()).providers, [claude])
  })

  test('an answer without providers is passed on as it came', async context => {
    const { read, settled } = catalog(context, [full, full, { ok: false }])

    await settled()
    assert.deepEqual(await read(), { ok: false })
  })

  test('a read that failed is not asked again', async context => {
    const { read, again, failed } = catalog(context, [full, new Error('gateway closed')])

    await read()
    assert.equal(await failed(), true)
    assert.equal(again(), false)
  })

  test('a retired follow-up cannot replace the newer visit’s saved or in-memory models', async context => {
    const previous = [...KEY, 1]
    const next = [...KEY, 2]
    let active = previous
    const delayed = Promise.withResolvers()
    const { read, stored, later } = catalog(context, [full, delayed.promise, short, short, short], {}, key => key === active)
    await read(previous)
    later()
    const late = read(previous)
    active = next
    await read(next)
    later()
    await read(next)
    assert.deepEqual(stored.modelCatalogs[0][1][0].models, SHORT)
    delayed.resolve(full)
    await late
    assert.deepEqual(stored.modelCatalogs[0][1][0].models, SHORT)
    assert.deepEqual((await read(['hermretro', 'models', 'rt-1'])).providers[0].models, SHORT)
  })
})()

// --- build-player ---
await (async () => {
  const { checklist, withReport, withTick } = await import('../../page/pages/build/player/checks.js')
  const { playerSize } = await import('../../page/shared/player/scale.js')
  const { cleanImage, cleanMarks, cleanNote } = await import('../../page/shared/player/frame-values.js')
  const { DEVICE_SCREEN_SHARE } = await import('../../page/shared/player/protocol.js')
  const { targetLabel, targetRect } = await import('../../page/shared/player/targets.js')

  test('Fit picks the largest whole step for the bare screen and for the handheld', () => {
    assert.deepEqual(playerSize('screen', 'fit', { width: 856, height: 942 }), { width: 800, height: 720, step: 5, fits: ['fit', 2, 3, 4] })
    const device = playerSize('device', 'fit', { width: 856, height: 942 })

    assert.deepEqual([device.step, device.fits], [2, ['fit', 2]])
    assert.ok(Math.abs(device.width * DEVICE_SCREEN_SHARE - 320) < 1e-9, 'the handheld\'s screen is exactly 2 \u00d7 160')
  })

  test('a fixed scale that does not fit falls back to the largest that does, and never goes below 1', () => {
    assert.equal(playerSize('screen', 4, { width: 500, height: 600 }).step, 3)
    assert.equal(playerSize('screen', 2, { width: 900, height: 900 }).step, 2)
    assert.equal(playerSize('screen', 'fit', { width: 100, height: 100 }).step, 1)
  })

  const r2 = { tested: ['Fly up to the canaries', 'Hover'], untested: ['Fly into a blue jay'] }

  test('checks come from the report, untested first, deduplicated', () => {
    const items = checklist({ ...r2, tested: [...r2.tested, 'hover '] }, 2)

    assert.deepEqual(items.map(item => [item.text, item.state]), [['Fly into a blue jay', 'untested'], ['Fly up to the canaries', 'todo'], ['Hover', 'todo']])
  })

  test('ticks and reports are kept per build; a reported check comes back as fixed on the next build', () => {
    let saved = withTick({}, 2, 'fly up to the canaries', true)

    saved = withReport(saved, 2, 'fly into a blue jay', 'Fly into a blue jay')
    assert.deepEqual(checklist(r2, 2, saved).map(item => item.state), ['reported', 'done', 'todo'])

    const r3 = { tested: ['Bounce off'], untested: [] }

    assert.deepEqual(checklist(r3, 3, saved)[0], { key: 'fly into a blue jay', text: 'Fly into a blue jay', state: 'fixed', from: 2 })

    saved = withTick(saved, 3, 'fly into a blue jay', true)
    assert.equal(checklist(r3, 3, saved)[0].state, 'done', 'ticked on this build: still shown, done')
    assert.ok(!checklist(r3, 4, saved).some(item => item.key === 'fly into a blue jay'), 'settled on a later build')
  })

  test('a reported check stays reported until ticked; one ticked after its report is settled', () => {
    const one = { tested: [], untested: ['Fly into a blue jay'] }
    let saved = withReport({}, 2, 'fly into a blue jay', 'Fly into a blue jay')

    assert.deepEqual(checklist(one, 2, saved).map(item => item.state), ['reported'])
    saved = withTick(saved, 2, 'fly into a blue jay', true)
    assert.deepEqual(checklist({ tested: [], untested: [] }, 3, saved), [], 'it worked after all: it does not come back')
  })

  test('a test-plan check is one item by its ID: failed first, its result on a later build replaces it', () => {
    const b1 = { tested: ['Hover'], untested: [], checks: [{ id: 'T1', text: 'Gate stays shut', result: 'failed' }, { id: 'AUD1', text: 'Chime', result: 'needs review' }, { id: 'T2', text: 'Ending', result: 'not run' }] }

    assert.deepEqual(checklist(b1, 1).map(item => [item.key, item.text, item.state]), [
      ['#t1', 'T1 \u00B7 Gate stays shut', 'failed'],
      ['#aud1', 'AUD1 \u00B7 Chime', 'review'],
      ['#t2', 'T2 \u00B7 Ending', 'untested'],
      ['hover', 'Hover', 'todo']
    ])

    const saved = withReport({}, 1, '#t1', 'T1 \u00B7 Gate stays shut')
    const b2 = { tested: [], untested: [], checks: [{ id: 't1', text: 'Gate stays shut with 2 seeds', result: 'passed' }] }

    assert.deepEqual(checklist(b2, 2, saved), [{ key: '#t1', text: 'T1 \u00B7 Gate stays shut', state: 'fixed', from: 1 }])
    assert.deepEqual(checklist(b2, 2).map(item => item.state), ['todo'])
  })

  test('what the frame posts is checked before the page uses it', () => {
    const png = 'data:image/png;base64,iVBORw0KGgo='

    assert.equal(cleanImage(png), png)
    assert.equal(cleanImage('https://example.com/x.png'), '')
    assert.equal(cleanImage({}), '')
    const [mark] = cleanMarks([{ n: 'x', id: 'a', name: { bad: 1 }, role: 'game-sprite', colors: ['#112233', 'url(x)'], original: ['#000000', '#ffffff'], image: 'javascript:1', metadata: { Hardware: 7, Tile: { x: 1 } } }, { id: 7 }])

    assert.deepEqual(mark, { n: 1, id: 'a', name: '', role: 'game-sprite', metadata: { Hardware: 7, Tile: '' }, colors: ['#112233'], original: ['#112233'], image: '' })
    assert.equal(cleanMarks(Array.from({ length: 50 }, (_, index) => ({ id: String(index) }))).length, 20)
    assert.deepEqual(cleanNote({ target: null, note: 3, image: png }), { target: { name: '', role: '', metadata: {} }, note: '', image: png })
  })

  test('the engine names targets in plain words, and its metadata gives the box', () => {
    assert.equal(targetLabel('Inferred sprite group; 4 parts', 'game-sprite'), 'Sprite \u00b7 4 parts')
    assert.equal(targetLabel('Sprite 12; tile 3A', 'game-sprite'), 'Sprite part')
    assert.equal(targetLabel('Background tile 3A', 'game-background'), 'Background tile')
    assert.deepEqual(targetRect({ Hardware: '84,36 16x16px; Inferred group' }), { x: 84, y: 36, w: 16, h: 16 })
    assert.equal(targetRect({}), null)
  })
})()
