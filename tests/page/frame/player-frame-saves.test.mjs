import assert from 'node:assert/strict'
import { resolveObjectURL } from 'node:buffer'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createContext, runInContext } from 'node:vm'
import { registerAliases } from '../aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const { installStorage } = await import('#frame/sandbox.js')
const { batterySave } = await import('#frame/saves.js')

const settled = () => new Promise(resolve => setTimeout(resolve, 0))
const button = label => [...document.querySelectorAll('button')].find(node => !node.hidden && node.textContent === label)
const status = () => document.querySelector('[role=alert]')?.textContent

/** A frame whose shim tag carries `data`; the player server answers each write when told, with `statuses` in turn
 *  (200 and the next revision by default, 'offline' for a request that never reaches it). `held`: what holds the game. */
function frame(data, statuses = [], onHold = () => {}) {
  const dom = new JSDOM('<div class="codex-game-view"><button data-action="restart">Restart</button></div>')
  const posted = []
  const waiting = []
  const receipts = []

  globalThis.window = globalThis
  globalThis.document = dom.window.document
  globalThis.addEventListener = dom.window.addEventListener.bind(dom.window)
  globalThis.fetch = (url, init) => {
    const [target, receipt] = url.split('&write=')
    receipts.push(receipt)
    posted.push({ url: target, body: Array.from(init.body), keepalive: init.keepalive })
    const status = statuses.shift() ?? 200
    const revision = `r${posted.length}`

    return new Promise((resolve, reject) => waiting.push(() => (status === 'offline'
      ? reject(new TypeError('Failed to fetch'))
      : resolve({ ok: status === 200, status, json: async () => ({ ok: true, revision }) }))))
  }
  const held = new Set()
  const saves = batterySave(data, (reason, on) => {
    if (on) {
      held.add(reason)
      onHold(reason)
    } else held.delete(reason)
  })

  installStorage(new URLSearchParams(), 'hermes-midnight', 'color-key', saves)

  const answer = async () => {
    waiting.shift()()
    await settled()
  }

  return { answer, dom, held, posted, receipts, saves }
}

// Run the bundled player's own startup and save code with a substitute cartridge.
async function cartridge(storage, json = JSON) {
  const source = readFileSync(new URL('../../../player/web/js/script.js', import.meta.url), 'utf8')
  let loaded
  const context = createContext({
    localStorage: storage, JSON: json, Uint8Array, document,
    DEFAULT_PALETTE_IDX: 0, sgbEnabled: false,
    emulator: { isPaused: true, setBuiltinPalette() {}, getExtRam: () => loaded },
    Emulator: { start(_module, _rom, bytes) { loaded = bytes } },
    webConfig: null, webConfigPromise: { rom: 'game.gb' },
    binjgbPromise: {}, fetch: async () => ({ arrayBuffer: async () => new ArrayBuffer(0) })
  })
  await runInContext(source.slice(source.indexOf('class VM {'), source.indexOf('function makeWasmBuffer')), context)
  return { ram: loaded, write: () => runInContext('vm.updateExtRam()', context) }
}

test('the bundled player reads and writes raw RAM in Studio and JSON in a standalone export', async () => {
  const { answer, posted } = frame({ save: btoa('\x01\xff'), saveRevision: 'r0' })
  const direct = await cartridge(localStorage, {}) // No JSON methods available to the player.
  assert.deepEqual([...direct.ram], [1, 255])
  direct.write()
  assert.deepEqual(posted, [])
  direct.ram[0] = 7
  direct.write()
  direct.ram[0] = 8
  assert.deepEqual(posted[0].body, [7, 255])
  assert.equal(localStorage.getItem('extram'), '[7,255]')
  await answer()
  const offline = new Map([['extram', '[2,254]']])
  const portable = await cartridge({ getItem: key => offline.get(key), setItem: (key, value) => offline.set(key, value) })
  assert.deepEqual([...portable.ram], [2, 254])
  portable.ram[1] = 99
  portable.write()
  assert.equal(offline.get('extram'), '[2,99]')
  assert.equal(posted.length, 1)
})

test('a byte snapshot and receipt survive reuse of the source, retry and a newer write', async () => {
  const { answer, posted, receipts, saves } = frame({ save: '', saveRevision: 'r0' }, ['offline'])
  assert.equal(localStorage.getExtRam().length, 0)
  const bytes = Uint8Array.of(1, 2)
  localStorage.setExtRam(bytes)
  bytes.fill(3)
  localStorage.getExtRam().fill(4)
  localStorage.setExtRam(bytes)
  bytes.fill(5)
  const kept = saves.flush()
  await answer()
  assert.equal(receipts[1], receipts[0])
  assert.deepEqual(posted[1].body, [1, 2])
  await answer()
  assert.deepEqual(posted[2].body, [3, 3])
  localStorage.setItem('extram', '[3,3]')
  await answer()
  assert.equal(await kept, true)
  assert.equal(posted.length, 3)
  assert.deepEqual([...localStorage.getExtRam()], [3, 3])
})

test('only different RAM needs a second departing write, even across both storage formats', async () => {
  for (const changed of [false, true]) {
    const { answer, dom, posted, receipts } = frame({ save: '', saveRevision: 'r0' })
    localStorage.setItem('extram', '[1,2]')
    localStorage.setExtRam(Uint8Array.of(1, changed ? 3 : 2))
    dom.window.dispatchEvent(new dom.window.Event('pagehide'))
    assert.equal(posted.length, changed ? 2 : 1)
    if (changed) {
      assert.equal(receipts[1].split('&after=')[1], receipts[0])
      assert.deepEqual(posted[1].body, [1, 3])
      await answer()
    }
    await answer()
    assert.equal(posted.length, changed ? 2 : 1)
  }
})

test('invalid RAM never replaces the saved copy and the full 128 KiB can still be uploaded', async () => {
  const { answer, posted } = frame({ save: btoa('\x02'), saveRevision: 'r0' })
  for (const value of ['null', 'bad', '{}', '[256]', '[-1]', '[1.2]', '["3"]', '[null]', '[true]']) {
    assert.throws(() => localStorage.setItem('extram', value))
  }
  const size = 128 * 1024
  assert.throws(() => localStorage.setItem('extram', JSON.stringify(new Array(size + 1).fill(0))))
  assert.throws(() => localStorage.setExtRam(new Uint8Array(size + 1)))
  assert.throws(() => localStorage.setExtRam(new Uint16Array(2)))
  assert.deepEqual([...localStorage.getExtRam()], [2])
  assert.equal(posted.length, 0)
  localStorage.setExtRam(new Uint8Array(size).fill(255))
  assert.equal(posted[0].body.length, size)
  assert.equal(posted[0].keepalive, false)
  await answer()
  localStorage.setItem('extram', localStorage.getItem('extram'))
  assert.equal(posted.length, 1)
})

test('a library game\'s player starts on its battery save and keeps its writes one at a time, each on the revision it replaces', async () => {
  const { answer, posted } = frame({ save: btoa('\x01\x02\xff'), saveRevision: 'r0' })

  assert.equal(localStorage.getItem('extram'), '[1,2,255]')
  assert.equal(localStorage.getItem('color-key'), 'hermes-midnight')
  localStorage.setItem('extram', '[4,5,6]')
  localStorage.setItem('extram', '[7]')
  localStorage.setItem('extram', '[8]')
  assert.deepEqual(posted, [{ url: './codex-save?revision=r0', body: [4, 5, 6], keepalive: true }])
  await answer()
  assert.deepEqual(posted.at(-1), { url: './codex-save?revision=r1', body: [8], keepalive: true })
  await answer()
  localStorage.setItem('extram', '[8]')
  localStorage.setItem('color-key', 'other')
  localStorage.setItem('extram', '[]')
  assert.equal(posted.length, 2, 'the bytes the server holds, another key and an empty RAM are not sent')
  assert.equal(localStorage.getItem('extram'), '[]')
})

test('a conflict stops writes, blocks Restart and close, and exports the latest RAM without clearing the failure', async t => {
  const { answer, dom, held, posted, saves } = frame({ save: '', saveRevision: 'r0' }, [409])
  document.title = 'Comet Drift!'
  const downloaded = []
  t.mock.method(dom.window.HTMLAnchorElement.prototype, 'click', function () {
    downloaded.push({ name: this.download, blob: resolveObjectURL(this.href) })
  })
  let restarted = false
  button('Restart').addEventListener('click', () => { restarted = true })

  localStorage.setItem('extram', '[1]')
  await answer()
  assert.equal(status(), 'Save conflict')
  assert.ok(!button('Retry save'))
  localStorage.setItem('extram', '[2]')
  button('Restart').click()
  await settled()
  await settled()
  assert.equal(restarted, false)
  assert.equal(held.size, 0)
  runtime(dom, () => [4, 255, 9])
  assert.deepEqual(downloaded, [])
  button('Download save').click()
  assert.equal(downloaded[0].name, 'Comet Drift.sav')
  assert.deepEqual([...new Uint8Array(await downloaded[0].blob.arrayBuffer())], [4, 255, 9])
  assert.equal(await saves.flush(), false)
  assert.equal(status(), 'Save conflict')
  assert.deepEqual(posted.map(({ body }) => body), [[1]])
})

test('discard requires confirmation, reloads the frame and never uploads discarded RAM on pagehide', async t => {
  const { dom, answer, held, posted } = frame({ save: '', saveRevision: 'r0' }, [503])
  let reloads = 0
  globalThis.location = { reload: () => { reloads++ } }
  t.after(() => { delete globalThis.location })
  localStorage.setItem('extram', '[5]')
  await answer()
  button('Discard…').click()
  assert.ok(document.activeElement === button('Cancel'))
  assert.equal(held.size, 1, 'the RAM under review cannot change')
  const escape = new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
  button('Cancel').dispatchEvent(escape)
  assert.ok(escape.defaultPrevented)
  assert.ok(document.activeElement === button('Discard…'))
  assert.equal(held.size, 0)
  button('Discard…').click()
  button('Cancel').click()
  assert.equal(reloads, 0)
  assert.equal(status(), 'Progress unsaved')
  button('Discard…').click()
  button('Discard & reload').click()
  assert.equal(reloads, 1)
  runtime(dom, () => [6])
  dom.window.dispatchEvent(new dom.window.Event('pagehide'))
  localStorage.setItem('extram', '[7]')
  assert.equal(posted.length, 1)
})

test('the automatic RAM write caused by pausing for discard cannot start a retry or allow a handoff', async () => {
  const { posted, saves, answer } = frame({ save: '', saveRevision: 'r0' }, [503], reason => {
    if (reason === 'confirm-discard') localStorage.setItem('extram', '[8]')
  })
  localStorage.setItem('extram', '[5]')
  await answer()
  button('Discard…').click()
  assert.equal(await saves.flush(), false)
  assert.equal(button('Discard & reload').disabled, false)
  assert.equal(posted.length, 1)
  button('Cancel').click()
  button('Retry save').click()
  await answer()
  assert.deepEqual(posted.at(-1).body, [8])
  await answer()
  assert.equal(status(), undefined)
})

test('a pause that throws on discard still offers both choices and can be canceled', async () => {
  const { dom, saves, answer, posted } = frame({ save: '', saveRevision: 'r0' }, [503], reason => {
    if (reason === 'confirm-discard') throw new Error('pause read failed')
  })
  localStorage.setItem('extram', '[1]')
  await answer()
  runtime(dom, () => [2])
  button('Discard…').click()
  assert.ok(button('Discard & reload'))
  button('Cancel').click()
  const retry = saves.flush()
  await answer()
  assert.deepEqual(posted.at(-1).body, [2])
  await answer()
  assert.equal(await retry, true)
})

test('a pause that fails while reading RAM blocks the handoff and allows retry', async () => {
  let attempts = 0
  const { dom, saves, answer, posted } = frame({ save: '', saveRevision: 'r0' }, [], () => {
    if (!attempts++) throw new Error('pause read failed')
  })
  runtime(dom, () => [9])
  assert.equal(await saves.flush(), false)
  saves.resume()
  assert.equal(status(), 'Progress unsaved')
  button('Retry save').click()
  assert.deepEqual(posted[0].body, [9])
  await answer()
  assert.equal(status(), undefined)
})

test('a save past what a closing frame sends still goes, and a frame of no library game keeps none', async () => {
  const kept = frame({ save: '', saveRevision: 'r0' })
  const large = new Array(128 * 1024).fill(7)

  assert.equal(localStorage.getItem('extram'), null)
  localStorage.setItem('extram', JSON.stringify(large))
  assert.deepEqual(kept.posted.map(({ body, keepalive }) => [body.length, keepalive]), [[large.length, false]])
  await kept.answer()

  const memory = frame({})

  assert.equal(memory.saves, null)
  localStorage.setItem('extram', '[1,2,3]')
  assert.equal(localStorage.getItem('extram'), '[1,2,3]')
  assert.deepEqual(memory.posted, [])
})

test('restoring a library frame releases only the pagehide hold', async () => {
  const { dom, held, saves } = frame({ save: '', saveRevision: 'r0' })
  const navigate = () => dom.window.dispatchEvent(new dom.window.Event('pagehide'))
  const back = () => dom.window.dispatchEvent(new dom.window.PageTransitionEvent('pageshow', { persisted: true }))
  navigate()
  assert.equal(held.size, 1)
  back()
  assert.equal(held.size, 0)
  await saves.flush()
  navigate()
  back()
  assert.equal(held.size, 1)
  saves.resume()
  assert.equal(held.size, 0)
})

/** The player's RAM as `vm` (the engine bootstrap's handoff) writes it, marked changed. */
function runtime(dom, ram) {
  const vm = { extRamUpdated: true, updateExtRam: () => localStorage.setItem('extram', JSON.stringify(ram())) }

  dom.window.dispatchEvent(new dom.window.CustomEvent('hermretro-player-runtime', { detail: { vm } }))

  return vm
}

test('a flush holds the game, then sends the RAM the player has not written yet, and says it is kept; the game stays held until resumed', async () => {
  const { answer, dom, held, posted, saves } = frame({ save: '', saveRevision: 'r0' })
  const takenHeld = []
  const vm = runtime(dom, () => {
    takenHeld.push(held.size)

    return [9, 9]
  })
  let kept = null

  void saves.flush().then(value => { kept = value })
  assert.deepEqual([takenHeld, posted.map(({ body }) => body), vm.extRamUpdated], [[1], [[9, 9]], false], 'the RAM is taken once the game is held')
  await settled()
  assert.equal(kept, null)
  await answer()
  assert.equal(kept, true)
  assert.equal(held.size, 1, 'held through the handoff')
  saves.resume()
  assert.equal(held.size, 0)
})

test('a save that failed or never reached the server is not kept, and the next flush sends it again', async () => {
  const { answer, dom, posted, saves } = frame({ save: '', saveRevision: 'r0' }, [500, 'offline'])

  runtime(dom, () => [3])
  const failed = saves.flush()
  await answer()
  assert.equal(await failed, false)
  const offline = saves.flush()
  await answer()
  assert.equal(await offline, false)
  const retried = saves.flush()
  await answer()
  assert.equal(await retried, true)
  assert.deepEqual(posted.map(({ url, body }) => [url, body]), [['./codex-save?revision=r0', [3]], ['./codex-save?revision=r0', [3]], ['./codex-save?revision=r0', [3]]])
})

test('Restart waits, the game held, until the RAM it reloads from is kept; leaving flushes too', async () => {
  const { answer, dom, held, posted, saves, receipts } = frame({ save: '', saveRevision: 'r0' }, [200, 500])
  let ram = [5]
  const vm = runtime(dom, () => ram)
  const restart = dom.window.document.querySelector('[data-action="restart"]')
  const restarted = []

  // The engine's Restart takes the RAM once more and reloads at once.
  restart.addEventListener('click', () => {
    restarted.push(held.size)
    vm.updateExtRam()
  })
  restart.click()
  restart.click()
  assert.deepEqual(restarted, [], 'Restart waits for the save it would lose')
  assert.deepEqual(posted.map(({ body }) => body), [[5]])
  await answer()
  assert.deepEqual(restarted, [1], 'it goes ahead with the game still held')
  assert.equal(posted.length, 1, 'its last take of the RAM is the one kept')
  await settled()
  assert.equal(held.size, 0, 'a page that did not reload plays on')

  ram = [6]
  vm.extRamUpdated = true
  restart.click()
  await answer()
  await settled()
  assert.deepEqual([restarted, held.size], [[1], 0], 'a failed save keeps the game running')

  ram = [7]
  vm.extRamUpdated = true
  dom.window.dispatchEvent(new dom.window.Event('pagehide'))
  assert.deepEqual(posted.at(-1), { url: './codex-save?revision=r1', body: [7], keepalive: true }, 'closing cannot wait for a replay')
  assert.equal(receipts[2].split('&after=')[1], receipts[1])
  await answer()
})

test('pagehide sends newer RAM immediately while the last upload is in flight', async () => {
  const { answer, dom, posted, receipts } = frame({ save: '', saveRevision: 'r0' })
  localStorage.setItem('extram', '[1]')
  runtime(dom, () => [2])
  dom.window.dispatchEvent(new dom.window.Event('pagehide'))
  assert.deepEqual(posted.map(item => item.body), [[1], [2]])
  assert.equal(receipts[1].split('&after=')[1], receipts[0])
  await answer()
  await answer()
  assert.equal(posted.length, 2, 'the first request cannot enqueue a third upload')
})

test('an unacknowledged write keeps its receipt and bytes until replayed, then sends only the newest RAM', async () => {
  const { answer, posted, receipts, saves } = frame({ save: '', saveRevision: 'r0' }, ['offline'])
  localStorage.setItem('extram', '[1]')
  await answer()
  assert.equal(status(), 'Progress unsaved')
  localStorage.setItem('extram', '[2]')
  localStorage.setItem('extram', '[3]')
  const kept = saves.flush()
  assert.deepEqual(posted[1], posted[0])
  assert.match(receipts[0], /^[0-9a-f]{32}$/)
  assert.equal(receipts[0], receipts[1])
  await answer()
  assert.equal(status(), 'Progress unsaved', 'the newest RAM is still waiting')
  assert.notEqual(receipts[1], receipts[2])
  assert.deepEqual(posted[2], { url: './codex-save?revision=r2', body: [3], keepalive: true })
  await answer()
  assert.equal(await kept, true)
  assert.equal(status(), undefined)
})

test('the previous upload cannot clear a failed read of newer RAM, even if the VM cleared its dirty flag', async () => {
  const { answer, dom, posted, saves } = frame({ save: '', saveRevision: 'r0' })
  localStorage.setItem('extram', '[1]')
  let reads = 0
  const vm = runtime(dom, () => {
    if (++reads === 1) {
      vm.extRamUpdated = false
      throw new Error('RAM unavailable')
    }
    return [2]
  })
  assert.equal(await saves.flush(), false)
  saves.resume()
  assert.equal(button('Discard…').disabled, true)
  await answer()
  assert.equal(status(), 'Progress unsaved')
  button('Retry save').click()
  assert.deepEqual(posted[1], { url: './codex-save?revision=r1', body: [2], keepalive: true })
  await answer()
  assert.equal(status(), undefined)
})

test('an identical write retries after a transient failure', async () => {
  const { answer, posted } = frame({ save: '', saveRevision: 'r0' }, [500])
  localStorage.setItem('extram', '[4]')
  await answer()
  localStorage.setItem('extram', '[4]')
  assert.deepEqual(posted.map(post => post.body), [[4], [4]])
  await answer()
})

test('a flush joins the queued retry and a conflict cancels it', async () => {
  for (const status of [500, 409]) {
    const { answer, posted, saves } = frame({ save: '', saveRevision: 'r0' }, [status])
    localStorage.setItem('extram', '[4]')
    localStorage.setItem('extram', '[4]')
    await answer()
    assert.equal(posted.length, status === 409 ? 1 : 2)
    const kept = saves.flush()
    if (status !== 409) {
      let finished = false
      void kept.then(() => { finished = true })
      await settled()
      assert.equal(finished, false)
      await answer()
    }
    assert.equal(await kept, status !== 409)
  }
})

test('a stalled save times out, a retry recovers, and a late reply cannot change the new revision', async t => {
  const { held, saves } = frame({ save: '', saveRevision: 'r0' })
  let timeout
  const clock = t.mock.method(globalThis, 'setTimeout', callback => { timeout = callback })
  const requests = []
  globalThis.fetch = (url, { signal }) => new Promise(resolve => requests.push({
    url, signal, answer: revision => resolve({ ok: true, json: () => ({ revision }) })
  }))
  localStorage.setItem('extram', '[3]')
  const pending = saves.flush()
  clock.mock.restore()
  timeout()
  assert.equal(await pending, false)
  saves.resume()
  assert.equal(requests[0].signal.aborted, true)
  assert.equal(status(), 'Progress unsaved')
  button('Retry save').click()
  assert.equal(button('Retry save').disabled, true)
  assert.equal(requests[1].url, requests[0].url)
  requests[1].answer('new')
  await settled()
  assert.equal(status(), undefined)
  assert.equal(held.size, 0)
  requests[0].answer('old')
  await settled()
  localStorage.setItem('extram', '[4]')
  assert.match(requests[2].url, /^\.\/codex-save\?revision=new&write=[0-9a-f]{32}$/)
  requests[2].answer('current')
  await settled()
})

test('an attached Restart holds the saved RAM until reload or an explicit cancellation', async () => {
  const { dom, held, answer } = frame({ save: '', saveRevision: 'r0' })
  runtime(dom, () => [8])
  const restart = dom.window.document.querySelector('[data-action="restart"]')
  restart.addEventListener('click', () => { restart.dataset.restarting = 'true' })
  restart.click()
  await answer()
  await settled()
  assert.equal(held.size, 1, 'the worker has not acknowledged restart yet')
  delete restart.dataset.restarting
  dom.window.document.dispatchEvent(new dom.window.Event('hermretro-restart-complete'))
  assert.equal(held.size, 0, 'the cancelled restart releases the hold')
})
