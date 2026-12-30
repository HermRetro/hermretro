// The captures strip, and the GIF its button makes of a video, through the built page.
import assert from 'node:assert/strict'

import { gamesStudio } from '../../../games-fixture.mjs'
import { runScenarios } from '../../../harness.mjs'
import { readGif } from './gif-fixture.mjs'

const FOLDER = '/games/comet/captures/'
const capture = name => ({ path: FOLDER + name, url: `http://127.0.0.1:4567/tok/${name}`, kind: 'video' })

/** Videos of `duration` seconds, whose picture at a second is `paint(second, pixels)`, four times the game's size. */
function installVideos(window, { duration, paint }) {
  const videos = { opened: [], refuse: false, duration }
  const { prototype } = window.HTMLVideoElement
  const later = (video, event) => queueMicrotask(() => {
    if (videos.stall !== event) (videos.refuse === event ? video.onerror : video[`on${event}`])?.()
  })
  Object.defineProperties(prototype, {
    duration: { get: () => videos.duration },
    src: { configurable: true, set(url) { videos.opened.push([url, this.crossOrigin]); later(this, 'loadeddata') } },
    currentTime: {
      configurable: true,
      get() { return this.second ?? 0 },
      set(second) {
        if (videos.end && second > videos.end) {
          videos.duration = videos.end
          second = videos.end
        }
        this.second = second
        queueMicrotask(() => { this.shown = second })
        later(this, 'seeked')
      }
    }
  })
  globalThis.OffscreenCanvas = class {
    constructor(width, height) { Object.assign(this, { width, height }) }
    getContext() {
      let second
      return {
        drawImage: (video, ...box) => { assert.deepEqual(box, [0, 0, this.width, this.height]); second = video.shown },
        getImageData: () => {
          const data = new Uint8ClampedArray(4 * this.width * this.height).fill(255)
          paint(second, new Uint32Array(data.buffer), this.width)
          return { data, width: this.width }
        }
      }
    }
  }
  return videos
}

async function strip(helpers, list, video, binding = { instance: 'current-copy', epoch: 'before-reset' }) {
  const { act, answered, click, dom, scenario, settle, until } = helpers
  const videos = installVideos(dom.window, video)
  const { studio } = await gamesStudio(helpers)
  const [busy, saved] = [[], []]
  scenario.byMethod['plugin.hermretro.capture_image'] = params => {
    saved.push(params)
    return { ok: true, path: FOLDER + 'new.gif' }
  }
  scenario.captures = answered({ ok: true, ...binding, captures: list.map(capture) })
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
  await click('Play')
  await click('Captures')
  const figure = name => [...studio.node.querySelectorAll('.cs-rp-caps figure')].find(node => node.textContent.includes(name))
  const makeGif = async name => {
    scenario.notices.length = 0
    const before = saved.length
    const button = figure(name).querySelector('button')
    await act(async () => button.click())
    busy.push(button.disabled)
    await until('it was told', () => scenario.notices.length, 2_000)
    await settle()
    return saved[before]?.gif && readGif(Buffer.from(saved[before].gif, 'base64'))
  }
  return { busy, figure, makeGif, saved, studio, videos }
}

/** One of 32 colours, the next one four times a second, as a GIF has it: 0xrrggbb. */
function tint(second) {
  const step = Math.floor(4 * second) % 32
  return [step, 31 - step, 5 * step % 32].reduce((rgb, channel) => (rgb << 8) | (channel << 3) | (channel >> 2), 0)
}
/** The same for a canvas: 0xaabbggrr. */
const ink = second => 0xff000000 | ((tint(second) & 255) << 16) | (tint(second) & 0xff00) | (tint(second) >> 16)
// Compressing changes the edges of a game pixel, not its middle.
function painted(second, pixels, width) {
  const edge = ink(second + 1)
  pixels.fill(ink(second))
  for (let at = 0; at < pixels.length; at += 4) pixels[at] = pixels[at + 3] = edge
  for (let row = 0; row < pixels.length; row += 4 * width) pixels.fill(edge, row, row + width).fill(edge, row + 3 * width, row + 4 * width)
}

await runScenarios([
  {
    name: 'large capture gallery',
    body: async helpers => {
      const { act, check, click, dom, scenario, settle } = helpers
      const { figure, studio } = await strip(helpers, Array.from({ length: 85 }, (_, i) => 'clip-' + i + '.mp4'), { duration: 6, paint: painted })
      const gallery = () => dom.window.document.querySelector('.cs-rp-caps')
      const frame = dom.window.document.querySelector('.cs-rp-stage iframe').contentWindow
      const commands = []
      frame.postMessage = command => commands.push(command.type)
      const saved = source => act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source, data: { cs: 'captured' } })))
      const scans = () => scenario.invalidated.filter(key => key?.[1] === 'captures').length
      const before = scans()
      await saved(dom.window)
      assert.equal(scans(), before)
      const initial = scenario.captures
      scenario.captures = { ...initial, isFetching: true }
      await studio.rerender()
      await saved(frame)
      await saved(frame)
      assert.equal(scans(), before, 'writes during a listing do not race it')
      scenario.captures = initial
      await studio.rerender()
      check('one batch mounts and a write from the current frame refreshes it without polling', () => {
        assert.equal(gallery().querySelectorAll('video').length, 8)
        assert.ok(!figure('clip-8.mp4'))
        assert.ok(!scenario.queries.filter(query => query.key === 'captures').some(query => query.refetchInterval))
        assert.equal(scans(), before + 1)
      })
      const play = async name => act(async () => figure(name).querySelector('video').dispatchEvent(new dom.window.Event('play')))
      await play('clip-0.mp4')
      await act(async () => gallery().querySelector('button[aria-label="Older captures"]').click())
      await settle()
      check('playing a clip holds the game and paging away releases it', () => {
        assert.deepEqual(commands.filter(type => ['hold', 'release'].includes(type)), ['hold', 'release'])
        assert.ok(!figure('clip-0.mp4') && figure('clip-8.mp4'))
        assert.equal(gallery().querySelectorAll('video').length, 8)
      })
      const doc = dom.window.document
      Object.defineProperty(doc, 'hidden', { value: false, configurable: true })
      const clip = figure('clip-8.mp4').querySelector('video')
      clip.pause = () => clip.dispatchEvent(new dom.window.Event('pause'))
      const full = element => act(async () => {
        doc.fullscreenElement = element
        doc.dispatchEvent(new dom.window.Event('fullscreenchange'))
      })
      await play('clip-8.mp4')
      await full(clip)
      assert.equal(commands.at(-1), 'hold', 'fullscreen recording keeps playing')
      await full(null)
      await full(doc.querySelector('.cs-rp-stage'))
      check('fullscreen gameplay stops the hidden recording and releases the game', () => {
        assert.equal(commands.at(-1), 'release')
      })
      await full(null)
      delete doc.fullscreenElement
      delete doc.hidden
      await play('clip-8.mp4')
      await click('Captures')
      await saved(frame)
      check('closing the strip releases playback and stops refreshes', () => {
        assert.ok(!gallery())
        assert.equal(commands.at(-1), 'release')
        assert.equal(scans(), before + 1)
      })
    }
  },
  ...[{}, { instance: 'current-copy' }, { epoch: '' }].map(binding => ({
    name: `a gateway listing with ${Object.keys(binding)[0] ?? 'no export fields'}`,
    body: async helpers => {
      const names = ['clip.mp4', 'old.webm']
      const { figure } = await strip(helpers, names, { duration: 6, paint: painted }, binding)
      helpers.check('videos still play without offering a GIF the gateway cannot save', () => {
        for (const name of names) {
          assert.ok(figure(name).querySelector('video[controls]'))
          assert.equal(figure(name).querySelectorAll('button').length, 0)
        }
      })
    }
  })),
  {
    name: 'the strip and its GIFs',
    body: async helpers => {
      const { check, scenario } = helpers
      const { busy, figure, makeGif, saved, videos } = await strip(helpers, ['clip.mp4', 'old.webm', 'shot.png', 'made.gif'], {
        duration: 60, paint: painted
      })
      check('MP4 and WebM videos can become GIFs, screenshots and GIFs are shown', () => {
        assert.deepEqual(['clip.mp4', 'old.webm', 'shot.png', 'made.gif'].map(name =>
          [figure(name).firstChild.tagName, figure(name).querySelector('button')?.textContent]), [['VIDEO', 'GIF'], ['VIDEO', 'GIF'], ['IMG', undefined], ['IMG', undefined]])
      })
      figure('clip.mp4').querySelector('video').currentTime = 10
      const gif = await makeGif('clip.mp4')
      check('GIF takes the six seconds from where the video stands, 30 pictures a second, three times the size', () => {
        assert.deepEqual([gif.width, gif.height, gif.pictures.length], [480, 432, 180])
        assert.equal(gif.pictures.reduce((sum, { delay }) => sum + delay, 0), 600)
        for (const [at, second] of [[0, 10], [30, 11], [179, 15.96]]) assert.ok(gif.pictures[at].pixels.every(pixel => pixel === tint(second)), `picture ${at}`)
      })
      check('it reads the video on its own and lets go of it, so the one shown stays where it is', () => {
        assert.deepEqual(videos.opened, [['http://127.0.0.1:4567/tok/clip.mp4', 'anonymous'], ['', 'anonymous']])
        assert.equal(figure('clip.mp4').querySelector('video').currentTime, 10)
      })
      check('the button waits until it is made', () => {
        assert.deepEqual([busy, figure('clip.mp4').querySelector('button').disabled], [[true], false])
      })
      check('it is saved among the captures of the game', () => {
        assert.deepEqual(saved.map(({ id, instance, epoch }) => [id, instance, epoch]), [['aaa111aaa111', 'current-copy', 'before-reset']])
        const [{ kind, message, action }] = scenario.notices
        assert.deepEqual([kind, message, action.label], ['success', 'GIF saved', 'Show in folder'])
        assert.ok(scenario.invalidated.some(key => key?.[1] === 'captures'))
      })
      figure('clip.mp4').querySelector('video').currentTime = 58
      const last = await makeGif('clip.mp4')
      check('near its end, its last six', () => assert.equal(last.pictures[0].pixels[0], tint(54)))

      for (const event of ['loadeddata', 'seeked']) {
        videos.refuse = event
        await makeGif('clip.mp4')
        check(`a failure at ${event} releases the decoder and the button`, () => {
          assert.deepEqual(scenario.notices.map(({ kind, message }) => [kind, message]), [['error', 'The video could not be read.']])
          assert.equal(figure('clip.mp4').querySelector('button').disabled, false)
          assert.deepEqual(videos.opened.at(-1), ['', 'anonymous'])
          assert.equal(saved.length, 2)
        })
      }
      videos.refuse = false
      scenario.byMethod['plugin.hermretro.capture_image'] = { ok: false, error: 'Unknown game.' }
      await makeGif('clip.mp4')
      check('one that cannot be saved says why', () => assert.deepEqual(scenario.notices.map(({ kind, message }) => [kind, message]), [['error', 'Unknown game.']]))
    }
  },
  {
    name: 'a WebM recording without a duration in the header',
    body: async helpers => {
      const { figure, makeGif, saved, videos } = await strip(helpers, ['recording.webm'], { duration: Infinity, paint: painted }, { instance: 'current-copy', epoch: '' })
      videos.end = 8
      const player = figure('recording.webm').querySelector('video')
      player.currentTime = 7
      const gif = await makeGif('recording.webm')
      helpers.check('an empty epoch before the first reset is valid', () => assert.equal(saved[0].epoch, ''))
      helpers.check('the decoder finds the end and keeps the last six seconds without moving the player', () => {
        assert.equal(gif.pictures.length, 180)
        assert.equal(gif.pictures[0].pixels[0], tint(2))
        assert.equal(gif.pictures.at(-1).pixels[0], tint(7.96))
        assert.equal(player.currentTime, 7)
        assert.equal(videos.opened.at(-1)[0], '')
      })
    }
  },
  {
    name: 'a video of two seconds',
    body: async helpers => {
      const { makeGif, videos } = await strip(helpers, ['clip.mp4'], { duration: 2, paint: painted })
      const { pictures } = await makeGif('clip.mp4')
      helpers.check('all of it', () => {
        assert.equal(pictures.length, 60)
        assert.deepEqual([0, 59].map(at => pictures[at].pixels[0]), [tint(0), tint(1.96)])
      })
      videos.duration = 0.07
      const last = await makeGif('clip.mp4')
      helpers.check('a partial final frame keeps its time without a one-tick flash', () => {
        assert.deepEqual(last.pictures.map(({ delay }) => delay), [3, 4])
      })
    }
  },
  {
    name: 'an unreadable duration or a stalled seek',
    body: async helpers => {
      const { act, check, holdTimers, scenario, settle } = helpers
      const { makeGif, figure, saved, videos } = await strip(helpers, ['clip.mp4'], { duration: 0, paint: painted })
      for (const duration of [0, NaN, Infinity]) {
        videos.duration = duration
        await makeGif('clip.mp4')
        check(`no export for a duration of ${duration}`, () => {
          assert.equal(saved.length, 0)
          assert.equal(scenario.notices.at(-1).kind, 'error')
          assert.deepEqual(videos.opened.at(-1), ['', 'anonymous'])
        })
      }
      videos.duration = 2
      videos.stall = 'seeked'
      scenario.notices.length = 0
      const clock = holdTimers(10_000)
      const button = figure('clip.mp4').querySelector('button')
      await act(async () => button.click())
      await settle()
      assert.ok(button.disabled)
      await clock.fire()
      check('a seek that never completes releases the video and allows a retry', () => {
        assert.equal(saved.length, 0)
        assert.equal(scenario.notices.at(-1).kind, 'error')
        assert.equal(button.disabled, false)
        assert.deepEqual(videos.opened.at(-1), ['', 'anonymous'])
      })
    }
  },
  {
    name: 'a video of nothing but noise',
    body: async helpers => {
      let last = 1
      const noise = () => {
        last = (Math.imul(last, 1103515245) + 12345) & 0x7fffffff
        return 0xff000000 | (last >> 7)
      }
      const { makeGif, saved } = await strip(helpers, ['clip.mp4'], {
        duration: 6,
        paint: (_, pixels, width) => pixels.forEach((__, at) => {
          pixels[at] = at % 4 ? pixels[at - 1] : Math.floor(at / width) % 4 ? pixels[at - width] : noise()
        })
      })
      const gif = await makeGif('clip.mp4')
      helpers.check('even six seconds of noise fit the cover limit and keep their full duration', () => {
        assert.ok(Buffer.from(saved[0].gif, 'base64').length <= 3_000_000)
        assert.deepEqual([gif.width, gif.height, gif.pictures.length], [160, 144, 90])
        assert.equal(gif.pictures.reduce((sum, { delay }) => sum + delay, 0), 600)
        assert.deepEqual(gif.pictures.slice(0, 3).map(({ delay }) => delay), [6, 7, 7])
      })
    }
  }
])
