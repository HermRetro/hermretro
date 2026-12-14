import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { parseGlyphs, pixelFont, traceGlyph } from '../../../tools/bundle/pixel-font.mjs'
import { registerAliases } from '../aliases.mjs'

registerAliases()

// --- format ---
await (async () => {
  const { formatBytes } = await import('#core/format.js')

  test('formatBytes() picks GB or MB by default, with one decimal below 100 MB and above 1000 MB', () => {
    assert.equal(formatBytes(18_100_000), '18.1 MB')
    assert.equal(formatBytes(551_000_000), '551 MB')
    assert.equal(formatBytes(2_300_000_000), '2.3 GB')
    assert.equal(formatBytes(708_000_000, { approx: true }), '≈ 708 MB')
  })

  test('formatBytes() answers nothing for what is not a size', () => {
    assert.equal(formatBytes(-1), '')
    assert.equal(formatBytes(undefined), '')
    assert.equal(formatBytes(Number.NaN), '')
  })

  test("formatBytes() unit 'MB' is whole megabytes with separators, 'KB' whole KiB and at least 1", () => {
    assert.equal(formatBytes(2_400_000_000, { unit: 'MB' }), `${(2400).toLocaleString()} MB`)
    assert.equal(formatBytes(undefined, { unit: 'MB' }), '0 MB', 'the removed size may be missing')
    assert.equal(formatBytes(262_144, { unit: 'KB' }), '256 KB')
    assert.equal(formatBytes(10, { unit: 'KB' }), '1 KB')
  })
})()

// --- links ---
await (async () => {
  const { scenario } = await import('../sdk-stub.mjs')
  const { revealOrCopy } = await import('#shared/ui/links.js')

  const MESSAGE = 'The file is on the computer running Hermes. Its path is copied.'
  const COPIED = `info: ${MESSAGE}`

  async function notices(os) {
    scenario.notices.length = 0
    await revealOrCopy({ os }, '/games/frog', MESSAGE)
    return scenario.notices.map(({ kind, message }) => `${kind}: ${message}`)
  }

  test('revealOrCopy() shows the path, else copies it and says so, else shows the path in a notice', async () => {
    const copied = []
    const writeClipboard = async text => { copied.push(text); return true }

    assert.deepEqual(await notices({ revealPath: async () => true, writeClipboard }), [])
    assert.deepEqual(await notices({ revealPath: async () => false, writeClipboard }), [COPIED])
    assert.deepEqual(await notices({ revealPath: async () => { throw new Error('remote') }, writeClipboard }), [COPIED])
    assert.deepEqual(await notices({ writeClipboard }), [COPIED])
    assert.deepEqual(copied, ['/games/frog', '/games/frog', '/games/frog'])
    assert.deepEqual(await notices({ revealPath: async () => false, writeClipboard: async () => false }), ['info: /games/frog'])
    assert.deepEqual(await notices({}), ['info: /games/frog'])
  })
})()

// --- storage ---
await (async () => {
  const { remember, stored } = await import('#shared/storage.js')

  const broken = { storage: { get: () => { throw new Error('denied') }, set: () => { throw new Error('denied') } } }

  test('stored() reads a kept value, and the fallback when the storage throws or is missing', () => {
    const kept = { page: 'games' }
    const ctx = { storage: { get: (key, fallback) => kept[key] ?? fallback } }

    assert.equal(stored(ctx, 'page', 'build'), 'games')
    assert.equal(stored(ctx, 'tab:games'), null)
    assert.equal(stored(broken, 'page', 'build'), 'build')
    assert.deepEqual(stored(undefined, 'setup', {}), {})
  })

  test('remember() says whether the value was kept', () => {
    const kept = {}

    assert.equal(remember({ storage: { set: (key, value) => { kept[key] = value } } }, 'page', 'games'), true)
    assert.deepEqual(kept, { page: 'games' })
    assert.equal(remember(broken, 'page', 'games'), false)
    assert.equal(remember(null, 'page', 'games'), false)
  })
})()

// --- time ---
await (async () => {
  const { ago, clock, spanWords } = await import('#shared/ui/time.js')

  test('clock() is minutes:seconds, never negative, minutes past an hour kept', () => {
    assert.equal(clock(0), '0:00')
    assert.equal(clock(-5000), '0:00')
    assert.equal(clock(65_999), '1:05', 'a part second is dropped')
    assert.equal(clock(62 * 60_000 + 5000), '62:05')
  })

  test('spanWords() says seconds, then minutes and padded seconds, then hours and minutes', () => {
    assert.equal(spanWords(0), '0s')
    assert.equal(spanWords(59_400), '59s')
    assert.equal(spanWords(59_600), '1m 00s', 'rounded to the nearest second')
    assert.equal(spanWords(125_000), '2m 05s')
    assert.equal(spanWords(65 * 60_000), '1h 5m', 'minutes are not padded after hours')
    assert.equal(spanWords(60 * 60_000), '1h 0m')
  })

  test('ago() takes the moment in seconds and now in milliseconds', () => {
    const now = 1_800_000_000_000

    assert.equal(ago(now / 1000 - 2, now), 'just now')
    assert.equal(ago(now / 1000 - 30, now), '30s ago')
    assert.equal(ago(now / 1000 - 180, now), '3 min ago')
    assert.equal(ago(now / 1000 - 7200, now), '2 h ago')
    assert.equal(ago(now / 1000 + 60, now), 'just now', 'a moment ahead of the clock is not in the future')
  })
})()

// --- watch-size ---
await (async () => {
  const { watchSize } = await import('#shared/ui/watch-size.js')

  test('watchSize() watches every target with one observer until stopped', t => {
    const watches = []

    t.after(() => delete globalThis.ResizeObserver)
    globalThis.ResizeObserver = class {
      constructor(callback) {
        watches.push({ callback, targets: [], stopped: false })
      }
      observe(target) {
        watches.at(-1).targets.push(target)
      }
      disconnect() {
        watches.at(-1).stopped = true
      }
    }

    const onResize = () => {}
    const stop = watchSize(onResize, 'panel', 'page')

    assert.equal(watches.length, 1)
    assert.equal(watches[0].callback, onResize)
    assert.deepEqual(watches[0].targets, ['panel', 'page'])
    stop()
    assert.equal(watches[0].stopped, true)
  })

  test('watchSize() does nothing where there is no ResizeObserver', () => {
    assert.equal(watchSize(() => {}, 'panel'), undefined)
  })
})()

// --- gateway-rpc ---
await (async () => {
  // A stub `hermes` on PATH stands in for Hermes.

  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

  test('gateway_rpc.mjs reports a missing gateway as JSON and exits 1', () => {
    const bin = mkdtempSync(path.join(os.tmpdir(), 'gateway-rpc-'))
    try {
      const stub = path.join(bin, 'hermes')
      writeFileSync(stub, '#!/bin/sh\necho "Error: no gateway runs for $2" >&2\nexit 1\n')
      chmodSync(stub, 0o755)
      const run = spawnSync(process.execPath, [path.join(root, 'tools/debug/gateway_rpc.mjs'), 'nobody', 'plugin.hermretro.status'], {
        encoding: 'utf8', env: { ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}` }
      })
      assert.equal(run.status, 1, run.stderr)
      assert.deepEqual(JSON.parse(run.stdout), { profile: 'nobody', error: 'no gateway: Error: no gateway runs for nobody' })
      assert.equal(run.stderr, '', 'no Node stack')
    } finally {
      rmSync(bin, { recursive: true, force: true })
    }
  })
})()

// --- pixel-font ---
await (async () => {
  const GLYPHS = readFileSync(new URL('../../../page/shared/styles/hermretro-pixel.glyphs', import.meta.url), 'utf8')
  const { BASE_CSS } = await import('#shared/styles/base.css.js')
  const { DISPLAY } = await import('#shared/styles/tokens.js')

  const u16 = (bytes, at) => (bytes[at] << 8) | bytes[at + 1]
  const u32 = (bytes, at) => ((u16(bytes, at) << 16) | u16(bytes, at + 2)) >>> 0
  const tables = bytes =>
    Object.fromEntries(
      Array.from({ length: u16(bytes, 4) }, (_, i) => 12 + i * 16).map(at => [
        String.fromCharCode(...bytes.slice(at, at + 4)),
        { checksum: u32(bytes, at + 4), offset: u32(bytes, at + 8), length: u32(bytes, at + 12) }
      ])
    )
  const sum = bytes => {
    let total = 0
    for (let i = 0; i < bytes.length; i += 4) total = (total + u32(Uint8Array.from([...bytes.slice(i, i + 4), 0, 0, 0]), 0)) >>> 0
    return total
  }

  test('the glyph file draws every letter and digit, each nine rows of one width', () => {
    const glyphs = parseGlyphs(GLYPHS)
    const chars = glyphs.map(([char]) => char)

    assert.equal(new Set(chars).size, chars.length, 'each character once')
    for (const char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?!.,:-') assert.ok(chars.includes(char), `${char} is drawn`)
    for (const [, rows] of glyphs) assert.equal(rows.length, 9)
  })

  test('parseGlyphs() refuses rows of different widths and stray lines', () => {
    assert.throws(() => parseGlyphs('= A\nXX\nX.\n= B\nXX\nX\n'), /B needs 2 rows of one width/)
    assert.throws(() => parseGlyphs('= A\nXO\n'), /unexpected line/)
  })

  test('traceGlyph() outlines a block clockwise and a hole the other way', () => {
    assert.deepEqual(traceGlyph(['XX', 'XX']), [[[0, 0], [0, 2], [2, 2], [2, 0]]])

    const [outer, hole] = traceGlyph(['XXX', 'X.X', 'XXX'])
    const area = points => points.reduce((total, [x, y], i) => total + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) / 2
    assert.equal(area(outer), -9, 'clockwise, ink on the right')
    assert.equal(area(hole), 1, 'the hole turns the other way')
  })

  test('pixelFont() writes a TrueType font whose tables and checksums agree', () => {
    const font = pixelFont(GLYPHS)
    const found = tables(font)

    assert.deepEqual(Object.keys(found), ['OS/2', 'cmap', 'glyf', 'head', 'hhea', 'hmtx', 'loca', 'maxp', 'name', 'post'])
    for (const [tag, { checksum, offset, length }] of Object.entries(found)) {
      if (tag !== 'head') assert.equal(sum(font.slice(offset, offset + length)), checksum, `${tag} checksum`)
    }
    assert.equal(sum(font), 0xb1b0afba, 'the whole font sums to the magic number')
    assert.deepEqual(pixelFont(GLYPHS), font, 'the same file makes the same bytes')
  })

  test('the headings use the pixel font, declared with the font itself', () => {
    assert.match(DISPLAY, /^'Hermretro Pixel', /)
    assert.match(BASE_CSS, /@font-face \{[^}]*font-family: 'Hermretro Pixel';[^}]*src: url\(data:font\/ttf;base64,[A-Za-z0-9+/=]+\)/)
  })
})()

// --- sprite-frame ---
await (async () => {
  // Drawing a sprite frame as GB Studio places its tiles (page/pages/build/assets/sprite.js): x = 0 is the left of
  // the canvas's middle 16 pixels, so a 32-pixel metasprite's first column (x = -8) lands at the canvas's left edge,
  // mirrored or not.
  const { drawSpriteFrame, spriteOriginX } = await import('#pages/build/assets/sprite.js')

  /** The canvas left of each tile drawSpriteFrame draws (at scale 1, before its own mirroring). */
  function tileLefts(tiles, options) {
    const lefts = []
    const context = {
      drawImage() {},
      restore() {},
      save() {},
      scale() {},
      translate(x) {
        lefts.push(x)
      }
    }

    drawSpriteFrame(context, {}, tiles, { height: 32, left: 0, scale: 1, top: 0, ...options })

    return lefts
  }

  const WIDE = [-8, 0, 8, 16].map(x => ({ sliceX: x + 8, sliceY: 0, x, y: 0 }))

  test('spriteOriginX() is GB Studio\'s canvas origin', () => {
    assert.equal(spriteOriginX(8), 0)
    assert.equal(spriteOriginX(16), 0)
    assert.equal(spriteOriginX(32), 8)
    assert.equal(spriteOriginX(64), 24)
  })

  test('a 32-pixel frame fills its canvas from the left edge', () => {
    assert.deepEqual(tileLefts(WIDE, { width: 32 }), [0, 8, 16, 24])
  })

  test('a mirrored 32-pixel frame flips about the canvas, staying inside it', () => {
    // Mirrored tiles are drawn from their right edge (translate + 8, then scale -1).
    assert.deepEqual(tileLefts(WIDE, { flip: true, width: 32 }), [32, 24, 16, 8])
  })

  test('a 16-pixel frame is drawn as before', () => {
    assert.deepEqual(tileLefts([{ x: 0, y: 0 }, { x: 8, y: 0 }], { width: 16 }), [0, 8])
  })
})()
