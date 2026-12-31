import assert from 'node:assert/strict'
import test from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { registerAliases } from '../../aliases.mjs'

registerAliases()
const { JSDOM } = await import('jsdom')
const { act } = await import('react')
const { jsx } = await import('react/jsx-runtime')
const { createRoot } = await import('react-dom/client')
const { AssetGame, forgetAsset, subscribeAsset, useAsset } = await import('#pages/build/assets/cache.js')
const { RPC_ASSET } = await import('#core/rpc.js')
const { scenario } = await import('../../sdk-stub.mjs')

scenario.appProfile = 'hermretro'

const image = (path, dataUrl = 'data:image/png;base64,YQ==') => ({ ok: true, path, dataUrl })
const get = (path, root) => {
  const { promise, resolve } = Promise.withResolvers()
  const stop = subscribeAsset(path, null, root, resolve)
  return promise.finally(stop)
}

function renderAssets() {
  const dom = new JSDOM('<!doctype html><main></main>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  const container = document.querySelector('main')
  const app = createRoot(container)
  const Probe = ({ path }) => {
    const { state, asset } = useAsset(path)
    return jsx('span', { children: asset?.path ?? state })
  }
  const render = groups => act(() => {
    app.render(groups.map(([root, ids]) => jsx(AssetGame.Provider, {
      value: root, children: ids.map(id => jsx(Probe, { path: id }, id))
    }, root)))
  })
  return {
    render, contents: () => [...container.children].map(el => el.textContent),
    close: async () => { await act(() => app.unmount()); dom.window.close() }
  }
}

test('a game switch drops abandoned queued paths and keeps requests with a mounted consumer', async () => {
  const calls = [], pending = []
  scenario.byMethod[RPC_ASSET] = ({ path, root }) => {
    const { promise, resolve } = Promise.withResolvers()
    calls.push([root, path])
    pending.push(() => resolve(image(root + '/' + path)))
    return promise
  }
  const view = renderAssets()

  try {
    const kept = ['shared', ['shared.png']]
    await view.render([['old', ['a.png', 'b.png', 'c.png', 'd.png', 'unmounted.png']], kept])
    assert.deepEqual(calls, ['a.png', 'b.png', 'c.png', 'd.png'].map(path => ['old', path]))
    await view.render([kept, ['new', ['a.png']]])
    await act(() => { pending[0](); pending[1]() })
    assert.deepEqual(calls.slice(4), [['shared', 'shared.png'], ['new', 'a.png']])
    await act(() => pending.slice(2).forEach(finish => finish()))
    assert.deepEqual(view.contents(), ['shared/shared.png', 'new/a.png'])
    await view.render([['old', ['a.png']]])
    assert.deepEqual(view.contents(), ['old/a.png'])
    assert.equal(calls.filter(([root, path]) => root === 'old' && path === 'a.png').length, 1)
  } finally {
    await view.close()
  }
})

test('a late reply without a view is evicted before artwork a view used', async () => {
  const calls = []
  const late = Promise.withResolvers()
  const large = 'data:image/png;base64,' + 'A'.repeat(6 * 1024 * 1024)
  scenario.byMethod[RPC_ASSET] = ({ path }) => {
    calls.push(path)
    return path === 'late.png' ? late.promise : image(path, large)
  }

  const stop = subscribeAsset('late.png', null, 'previous-game', () => {})
  await setImmediate()
  stop()
  try {
    await get('first.png', 'current-game')
    late.resolve(image('late.png', large))
    await setImmediate()
    await get('second.png', 'current-game')
    await get('first.png', 'current-game')
    assert.deepEqual(calls, ['late.png', 'first.png', 'second.png'])
  } finally {
    forgetAsset('late.png', 'first.png', 'second.png')
  }
})

test('large images evict by bytes while mounted images stay loaded and reuse one request', async () => {
  const calls = []
  const large = 'data:image/png;base64,' + 'A'.repeat(7 * 1024 * 1024)
  scenario.byMethod[RPC_ASSET] = ({ path }) => {
    calls.push(path)
    return image('/resolved/' + path, large)
  }
  const view = renderAssets()

  try {
    await view.render([['large', ['held.png']]])
    await get('one.png', 'large')
    await get('two.png', 'large')
    assert.deepEqual(view.contents(), ['/resolved/held.png'])
    await view.render([['large', ['held.png']], ['other', []]])
    await get('held.png', 'large')
    assert.deepEqual(calls, ['held.png', 'one.png', 'two.png'], 'eviction preserves mounted consumers and deduplication')
    await view.render([])
    await get('two.png', 'large')
    assert.equal(calls.length, 3, 'the most recently loaded large image is still cached')
    await get('held.png', 'large')
    assert.equal(calls.length, 4, 'once unmounted, an evicted image is fetched again')
  } finally {
    await view.close()
  }
})

test('small results are limited by count and cache hits keep recently accessed files', async () => {
  const reads = []
  scenario.byMethod[RPC_ASSET] = ({ path }) => { reads.push(path); return image(path) }

  await Promise.all(Array.from({ length: 200 }, (_, i) => get(`small-${i}`, 'small')))
  await get('small-0', 'small')
  await get('small-200', 'small')
  await get('small-0', 'small')
  assert.equal(reads.filter(path => path === 'small-0').length, 1)
  await get('small-1', 'small')
  assert.equal(reads.filter(path => path === 'small-1').length, 2)
})

test('restoring a file refreshes its mounted views and ignores the superseded reply', async () => {
  const reply = []
  scenario.byMethod[RPC_ASSET] = () => {
    const { promise, resolve } = Promise.withResolvers()
    reply.push(resolve)
    return promise
  }
  const view = renderAssets()

  try {
    await view.render([['restore', ['sprite.png']]])
    await act(() => forgetAsset('sprite.png'))
    assert.equal(reply.length, 2)
    await act(() => reply[1](image('/resolved/current')))
    assert.deepEqual(view.contents(), ['/resolved/current'])
    await act(() => reply[0](image('/resolved/obsolete')))
    assert.deepEqual(view.contents(), ['/resolved/current'])
    await act(() => forgetAsset('/resolved/current'))
    assert.equal(reply.length, 3, 'the resolved name invalidates the requested name too')
    await act(() => reply[2](image('/resolved/restored')))
    assert.deepEqual(view.contents(), ['/resolved/restored'])
  } finally {
    await view.close()
    await setImmediate()
  }
})

test('opening a queued preview promotes its one request without exceeding four at once', async () => {
  const requests = []
  const gates = []
  scenario.byMethod[RPC_ASSET] = ({ path }) => {
    requests.push(path)
    const gate = Promise.withResolvers()
    gates.push(() => gate.resolve(image(path)))
    return gate.promise
  }
  const stop = Array.from({ length: 9 }, (_, i) => subscribeAsset(String(i), null, 'priority', () => {}))
  await setImmediate()
  const discard = subscribeAsset('7', null, 'priority', () => {}, true)
  discard()
  stop.push(subscribeAsset('8', null, 'priority', () => {}, true))
  await setImmediate()
  assert.deepEqual(requests, ['0', '1', '2', '3'])
  gates[0]()
  await setImmediate()
  assert.deepEqual(requests, ['0', '1', '2', '3', '8'])
  stop.forEach(cancel => cancel())
  gates.forEach(finish => finish())
  await setImmediate()
  assert.equal(requests.length, 5)
})

test('large pixel buffers count against the reusable budget even for tiny compressed files', async () => {
  const reads = []
  scenario.byMethod[RPC_ASSET] = ({ path }) => {
    reads.push(path)
    return { ...image(path), width: 2048, height: 2048, kind: path }
  }
  for (const path of ['sprite', 'sprite', 'background', 'background']) await get(path, 'pixels')
  assert.deepEqual(reads, ['sprite', 'sprite', 'background'])
})

test('a shared image decode reports errors, retires listeners and never shows the previous selection', async () => {
  const { canvasScale, sizeCanvas, useImage, watchImage } = await import('#pages/build/assets/images.js')
  const view = renderAssets()
  const root = createRoot(document.createElement('div'))
  const create = document.createElement.bind(document)
  const images = []
  document.createElement = tag => {
    const node = create(tag)
    if (tag === 'img') images.push(node)
    return node
  }
  const draws = []
  const Probe = ({ owner }) => {
    const decoded = useImage(owner)
    draws.push(decoded === false ? 'failed' : decoded?.src ?? 'waiting')
    return null
  }
  const render = owner => act(() => root.render(jsx(Probe, { owner })))
  try {
    const first = image('a')
    await render(first)
    const cancel = watchImage(first, () => assert.fail('retired listener'))
    cancel()
    assert.equal(images.length, 1)
    await act(() => images[0].onload())
    assert.equal(draws.at(-1), first.dataUrl)
    await render(image('b'))
    assert.equal(draws.at(-1), 'waiting')
    await render(image('c'))
    await act(() => images[1].onload())
    assert.equal(draws.at(-1), 'waiting')
    await act(() => images[2].onerror())
    assert.equal(draws.at(-1), 'failed')
    await render(first)
    assert.equal(draws.at(-1), first.dataUrl)
    assert.equal(images.length, 3)
    assert.equal(canvasScale(160, 144, 8), 8)
    assert.equal(canvasScale(4096, 4096, 16), 0.5)
    assert.equal(canvasScale(8192, 1, 16), 0.5)
    const canvas = {}
    sizeCanvas(canvas, 160, 144, canvasScale(160, 144, 16))
    assert.ok(canvas.width * canvas.height <= 4194304)
    Object.freeze(canvas)
    sizeCanvas(canvas, 160, 144, canvasScale(160, 144, 16))
  } finally {
    await act(() => root.unmount())
    await view.close()
  }
})

test('catalog subscribers share one walk and an old game cannot populate or continue the new list', async () => {
  const { useAssetCatalog } = await import('#pages/build/assets/catalog.js')
  const { RPC_ASSETS } = await import('#core/rpc.js')
  const calls = [], replies = []
  scenario.byMethod[RPC_ASSETS] = params => {
    calls.push(params)
    const pending = Promise.withResolvers()
    replies.push(pending)
    return pending.promise
  }
  const view = renderAssets()
  const container = document.createElement('div')
  const root = createRoot(container)
  const Probe = ({ game }) => {
    const catalog = useAssetCatalog(game)
    return jsx('div', { children: catalog.loading ? 'loading' : catalog.items.map(a => a.path).join() + (catalog.partial ? '+' : '') })
  }
  const render = (id, projectRoot) => act(() => root.render([1, 2].map(n => jsx(Probe, { game: { id, projectRoot } }, n))))
  try {
    await render('one', 'A')
    assert.equal(calls.length, 1)
    await act(() => replies[0].resolve({ ok: true, assets: [{ path: 'old' }] }))
    assert.equal(container.textContent, 'oldold')
    await render('one', 'B')
    assert.equal(container.textContent, 'loadingloading')
    await render('two', 'B')
    await act(() => replies[1].resolve({ ok: true, assets: [{ path: 'late' }], next: 'ignored', truncated: true }))
    assert.deepEqual(calls.map(call => call.game), ['one', 'one', 'two'])
    assert.equal(container.textContent, 'loadingloading')
    await act(() => replies[2].resolve({ ok: true, assets: [{ path: 'legacy' }], truncated: true }))
    assert.equal(container.textContent, 'legacy+legacy+')
    assert.equal(calls.length, 3)
  } finally {
    await act(() => root.unmount())
    await view.close()
  }
})

test('a large sprite recolors bounded regions, including a tile crossing a block edge', async () => {
  const { paintSheet, drawSpriteFrame } = await import('#pages/build/assets/sprite.js')
  const view = renderAssets()
  try {
    const regions = []
    window.HTMLCanvasElement.prototype.getContext = function () {
      return {
        canvas: this,
        drawImage: (_image, x, y) => regions.push([this.width, this.height, x, y]),
        getImageData: () => ({ data: new Uint8ClampedArray([0x65, 255, 0, 255]) }),
        putImageData: ({ data }) => { this.alpha = data[3] }
      }
    }
    const image = { naturalWidth: 8192, naturalHeight: 8192 }
    const sheet = paintSheet(image, null)
    const draws = []
    const context = { save() {}, restore() {}, translate() {}, scale() {}, drawImage: (...args) => draws.push(args) }
    const draw = sliceX => drawSpriteFrame(context, sheet, [{ sliceX, sliceY: 510 }], { width: 16, height: 16, left: 0, top: 0, scale: 1 })
    draw(511)
    draw(511)
    assert.deepEqual(regions, [[264, 272, -256, -256]])
    assert.equal(draws[0][0].alpha, 0)
    assert.deepEqual(draws[0].slice(1), [255, 254, 8, 16, 0, 0, 8, 16])
    for (let x = 2; x <= 9; x++) draw(x * 256)
    draw(511)
    assert.equal(regions.length, 10, 'old blocks are evicted')
    paintSheet(image, ['#ffffff'])
    paintSheet(image, ['#000000'])
    assert.notEqual(paintSheet(image, null), sheet, 'old palettes are evicted')
  } finally {
    await view.close()
  }
})

test('a replacement game or another studio cannot reuse the previous preview at the same path', async () => {
  const calls = []
  scenario.byMethod[RPC_ASSET] = () => image(String(calls.push(1)))
  const read = identity => new Promise(resolve => {
    const cancel = subscribeAsset('same.png', 1, 'same root', answer => {
      queueMicrotask(() => cancel())
      resolve(answer.asset.path)
    }, false, identity)
  })
  assert.equal(await read('old'), '1')
  assert.equal(await read('old'), '1')
  assert.equal(await read('new'), '2')
  scenario.connectionId = 'other-studio'
  assert.equal(await read('new'), '3')
})

test('Fit respects both stage gutters and zooming out never enlarges a fitted image', async () => {
  const { fitScale, zoomOut, zoomIn } = await import('#pages/build/viewer/stage.js')
  const box = { width: 640, height: 460 }
  const fit = fitScale(box, 2048, 1024)
  assert.equal(2048 * fit + 120, box.width)
  assert.ok(zoomOut(fit) < fit)
  assert.ok(zoomIn(fit) > fit && zoomIn(fit) < 1)
  const sheet = fitScale(box, 32768, 16)
  assert.ok(sheet > 0 && sheet * 32768 + 120 <= box.width)
  assert.ok(zoomOut(sheet) <= sheet)
  assert.equal(fitScale(box, 160, 144), 2)
  assert.equal(fitScale({ width: 400, height: 400 }, 320, 144), 280 / 320)
})

test('a Guided sample stops after the optional cover and sprite, and resumes for a full picker', async () => {
  const { useAssetCatalog, useSpriteSample } = await import('#pages/build/assets/catalog.js')
  const { RPC_ASSETS } = await import('#core/rpc.js')
  const calls = []
  const rows = Array.from({ length: 10000 }, (_, i) => ({ path: String(i), kind: i ? 'sprite' : 'cover' }))
  scenario.byMethod[RPC_ASSETS] = params => {
    calls.push(params)
    const start = Number(params.after ?? 0)
    const end = start + (params.limit ?? 400)
    return { ok: true, root: 'game', assets: rows.slice(start, end), next: String(end), truncated: end < rows.length }
  }
  const view = renderAssets()
  const container = document.createElement('div')
  const root = createRoot(container)
  const game = { id: 'sample' }
  const Sample = ({ count }) => jsx('span', { children: useSpriteSample(game, count).map(row => row.path).join() })
  const Full = () => jsx('b', { children: useAssetCatalog(game).items.length })
  const render = (cast, full) => act(() => root.render([
    jsx(Sample, { count: 1 }, 'meter'),
    cast && jsx(Sample, { count: 4 }, 'cast'),
    full && jsx(Full, {}, 'picker')
  ]))
  try {
    await render(false, false)
    assert.deepEqual(calls, [{ game: 'sample', limit: 2 }])
    assert.equal(container.textContent, '1')
    await render(true, false)
    assert.equal(container.lastChild.textContent, '1,2,3,4')
    assert.deepEqual(calls[1], { game: 'sample', limit: 3, after: '2' })
    await render(true, true)
    assert.deepEqual(calls[2], { game: 'sample', after: '5' })
    assert.equal(container.lastChild.textContent, '10000')
    assert.equal(calls.length, 27)
    await render(false, false)
    assert.equal(container.textContent, '1')
  } finally {
    await act(() => root.unmount())
    await view.close()
  }
})
