// The Chromatic in the emulator's place, from its button to the clips it leaves, through the built page.
import assert from 'node:assert/strict'

import { gamesStudio } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'
import { installBrowser } from './browser-fixture.mjs'
import { replay } from './replay-fixture.mjs'
import { cameraPicture, gamePicture, PIXELS, shown } from './camera-fixture.mjs'

const BLACK = cameraPicture(new Uint32Array(PIXELS))
const LIT = cameraPicture(gamePicture(), { mixed: 1, pair: true })
const SAVED = '/games/comet/captures/clip.mp4'

/** The emulator page with Comet Drift playing, on a computer with these Chromatics. */
async function playing(helpers, options) {
  const { act, answered, click, dom, scenario, settle, until } = helpers
  const browser = installBrowser(options)
  const document = dom.window.document
  const asked = []
  const answers = {
    prepare: () => ({ ok: true, hardware_enabled: true, instance: 'comet-1' }),
    begin: () => ({ ok: true, clip: `c${asked.filter(({ action }) => action === 'begin').length}` }),
    append: () => ({ ok: true }), finish: () => ({ ok: true, path: SAVED })
  }
  const { studio } = await gamesStudio(helpers)
  scenario.byMethod['plugin.hermretro.device_recording'] = params => {
    asked.push(params)
    return answers[params.action](params)
  }
  scenario.player = answered({ url: 'http://127.0.0.1:4567/tok/aaa111aaa111/index.html', romSha256: 'sha-one', title: 'Comet Drift' })
  await click('Play')
  const toFrame = []
  document.querySelector('.cs-rp-stage iframe').contentWindow.postMessage = message => toFrame.push(message)
  const named = name => [...document.querySelectorAll('button')].find(node => node.getAttribute('aria-label') === name || node.textContent.trim() === name)
  const press = async name => {
    const node = named(name)
    assert.ok(node && !node.disabled, `${name} can be pressed`)
    await act(async () => node.click())
    await settle()
  }
  const dialog = () => document.querySelector('[role="dialog"]')?.textContent ?? null
  const view = () => document.querySelector('.cs-chroma')
  const connect = async () => {
    await press('Chromatic')
    await press('Connect')
    await until('the Chromatic is shown', view)
  }
  const told = () => scenario.notices.map(({ kind, message, action }) => [kind, message, action?.label].filter(Boolean))
  let installs = 0
  const installed = async (game, title, surface = studio) => {
    const requestId = `i${installs += 1}`
    for (const step of [{ phase: 'admitted', outcome: null }, { phase: 'settled', outcome: 'succeeded' }]) {
      scenario.deviceInstall = answered({ ok: true, session: null, records: { [game]: { requestId, game, title, ...step } } })
      await surface.rerender()
      await settle()
    }
  }
  const record = async () => {
    await act(async () => scenario.notices.findLast(({ action }) => action).action.onClick())
    await settle()
  }
  return { answers, asked, browser, connect, dialog, document, installed, named, press, record, studio, toFrame, told, view }
}

/** What Hermes lays out, as wide as a test says: a tab it does not display has no width. Before the tab is there. */
function layout({ act, dom, settle }) {
  const watchers = new Set()
  dom.window.ResizeObserver = globalThis.ResizeObserver = class {
    constructor(report) { this.report = report }
    observe() { watchers.add(this) }
    disconnect() { watchers.delete(this) }
  }
  return async width => {
    await act(async () => watchers.forEach(({ report }) => report([{ contentRect: { width, height: width } }])))
    await settle()
  }
}

/** The page's look at its Chromatic every ten seconds, as often as a test says, on a clock of its own. Before `playing`. */
function lookingAfter({ act, settle }) {
  const looks = []
  const { setInterval: every, clearInterval: end } = globalThis
  const { now } = Date
  let passed = 0
  globalThis.setInterval = (work, ms) => ms === 10_000 ? looks.push(work) : every(work, ms)
  globalThis.clearInterval = id => looks[id - 1] ? looks[id - 1] = 'ended' : end(id)
  Date.now = () => now() + passed
  return {
    looks,
    async later(ms) {
      passed += ms
      await act(async () => looks.at(-1)())
      await settle()
    },
    stop() {
      Object.assign(Date, { now })
      Object.assign(globalThis, { setInterval: every, clearInterval: end })
    }
  }
}

const isPicture = (png, colours) => {
  const pixels = new Uint32Array(Uint8Array.from(Buffer.from(png.split(',')[1], 'base64')).buffer)
  assert.equal(pixels.length, PIXELS)
  assert.ok(pixels.every((pixel, at) => pixel === shown(colours[at])))
}
const held = toFrame => toFrame.filter(({ type }) => type === 'hold' || type === 'release').at(-1)?.type
const pieces = asked => asked.filter(({ action }) => action === 'append').map(({ clip, data }) => [clip, Buffer.from(data, 'base64').toString()])

await runScenarios([
  {
    name: 'connecting',
    body: async helpers => {
      const { check, scenario } = helpers
      const { answers, browser, dialog, named, press, studio, toFrame, view } = await playing(helpers)
      answers.prepare = () => ({ ok: true, instance: 'comet-1', hardware_enabled: scenario.paramsByMethod['plugin.hermretro.plugin_setting']?.value ?? false })
      scenario.byMethod['plugin.hermretro.plugin_setting'] = { ok: true }
      await press('Chromatic')
      check('with hardware tools off, the dialog offers to turn them on and looks for nothing', () => {
        assert.match(dialog(), /Connect Chromatic/)
        assert.ok(named('Enable hardware tools') && !named('Connect'))
      })
      await press('Enable hardware tools')
      check('then it names the Chromatic it found, and still opened nothing', () => {
        assert.equal(scenario.paramsByMethod['plugin.hermretro.plugin_setting'].key, 'hardware_enabled')
        assert.match(dialog(), /Player 1/)
        assert.deepEqual([browser.cameras.length, browser.microphones.length], [0, 0])
      })
      await press('Connect')
      check('Connect opens exactly that camera and microphone, as they are', () => {
        const [{ constraints: camera }] = browser.cameras
        assert.deepEqual([camera.deviceId, camera.width, camera.height, camera.resizeMode], [{ exact: 'camera-1' }, { exact: 320 }, { exact: 288 }, { exact: 'none' }])
        const [{ constraints: sound }] = browser.microphones
        assert.deepEqual(sound, { deviceId: { exact: 'sound-1' }, channelCount: 2, autoGainControl: false, echoCancellation: false, noiseSuppression: false })
      })
      check('it is shown in the place of the emulator, which is held', () => {
        assert.equal(dialog(), null)
        assert.deepEqual(view().querySelector('video').srcObject.getTracks().map(({ kind }) => kind), ['video', 'audio'])
        assert.equal(held(toFrame), 'hold')
      })
      await press('Sound')
      check('it is silent until its sound is asked for', () => assert.equal(view().querySelector('video').muted, false))
      scenario.status = { ...scenario.status, isError: true, error: new Error('timed out') }
      await studio.rerender()
      assert.ok(named('Captures').disabled)
      await press('Chromatic')
      check('pressed again, the button lets go of it, also while the backend is away', () => {
        assert.equal(view(), null)
        assert.ok([...browser.cameras, ...browser.microphones].every(({ readyState }) => readyState === 'ended'))
      })
      check('and the emulator goes on, but nothing new is connected until it is back', () => {
        assert.equal(held(toFrame), 'release')
        assert.ok(named('Chromatic').disabled)
      })
    }
  },
  {
    name: 'a connection that can no longer start',
    body: async helpers => {
      const { check } = helpers
      const { answers, browser, dialog, named, press, view } = await playing(helpers)
      const { prepare } = answers
      await press('Chromatic')
      answers.prepare = () => ({ ok: true, hardware_enabled: false })
      await press('Connect')
      check('turning off hardware tools with the dialog open prevents opening the camera', () => {
        assert.equal(browser.cameras.length, 0)
        assert.ok(named('Enable hardware tools'))
      })
      await press('Cancel')
      answers.prepare = prepare
      browser.refuse.worker = true
      await press('Chromatic')
      await press('Connect')
      check('when the worker cannot start, the camera is released and the dialog can be retried', () => {
        assert.equal(browser.cameras[0].readyState, 'ended')
        assert.ok(dialog() && named('Try again') && !view())
      })
      await press('Cancel')
    }
  },
  {
    name: 'repeated player number',
    body: async helpers => {
      const { check, until } = helpers
      const { browser, named, press, view } = await playing(helpers, { players: [1, 1, 2] })
      await press('Chromatic')
      check('duplicate players have distinct names, a unique player keeps its name', () => {
        assert.ok(named('Player 1 (1)') && named('Player 1 (2)') && named('Player 2'))
      })
      await press('Player 1 (2)')
      await until('the second player opens', view)
      check('the second button opens that camera', () => assert.equal(browser.cameras[0].constraints.deviceId.exact, 'camera-1-1'))
    }
  },
  {
    name: 'a different game at the same path',
    body: async helpers => {
      const { act, check, emit, settle, until } = helpers
      const { answers, browser, connect, dialog, press, view } = await playing(helpers)
      let job = 0
      const replace = async (id = 'aaa111aaa111') => {
        const payload = { id: `install-${++job}`, kind: 'install', state: 'succeeded', result: { replaced: { id } } }
        await act(async () => emit({ type: 'plugin.hermretro.job', payload }))
        await settle()
      }
      await connect()
      await replace('other')
      check('another replacement leaves this connection alone', () => assert.ok(view()))
      await replace()
      check('an overwrite ends the feed and the old buffer', () => {
        assert.equal(view(), null)
        assert.equal(browser.cameras[0].readyState, 'ended')
        assert.equal(browser.recorders[0].state, 'inactive')
      })
      const release = browser.hold()
      await press('Chromatic')
      await press('Connect')
      await replace()
      await act(async () => release())
      await until('the pending camera is released', () => browser.cameras[1]?.readyState === 'ended')
      check('a late camera cannot open on the replacement', () => assert.ok(!view() && !dialog()))
      await press('Chromatic')
      answers.prepare = () => ({ ok: true, hardware_enabled: true, instance: 'comet-2' })
      await press('Connect')
      check('a missed overwrite still blocks the old dialog', () => {
        assert.equal(browser.cameras.length, 2)
        assert.ok(!view() && !dialog())
      })
    }
  },
  {
    name: 'recording',
    body: async helpers => {
      const { act, check, scenario, settle, until } = helpers
      const { answers, asked, browser, connect, named, press, told, view } = await playing(helpers)
      await connect()
      const [remembering] = browser.recorders
      remembering.give('before')
      await press('Record')
      const recorder = browser.recorders.at(-1)
      check('Record starts a clip of what is shown', () => {
        assert.deepEqual(asked.at(-1), { action: 'begin', id: 'aaa111aaa111', instance: 'comet-1', last30: false, mac: false })
        assert.deepEqual(recorder.tracks, view().querySelector('video').srcObject.getTracks())
        assert.equal(remembering.state, 'inactive', 'nothing else is recorded meanwhile')
        assert.ok(named('Last 30 s').disabled)
      })
      recorder.give('one')
      recorder.give('two')
      recorder.last = 'three'
      await press('Stop')
      await until('the clip is saved', () => told().length)
      check('Stop saves every second of it among the captures', () => {
        assert.deepEqual(pieces(asked), [['c1', 'one'], ['c1', 'two'], ['c1', 'three']])
        assert.deepEqual(asked.at(-1), { action: 'finish', id: 'aaa111aaa111', clip: 'c1' })
        assert.deepEqual(told(), [['success', 'Video saved', 'Show in folder']])
        assert.ok(named('Record'))
      })
      await scenario.notices[0].action.onClick()
      check('its notice leads to the file', () => assert.equal(scenario.revealed, SAVED))
      browser.recorders.at(-1).last = replay('the last seconds')
      await press('Last 30 s')
      await until('the last seconds are saved', () => told().length === 2)
      check('what was shown since is kept as a clip of its own, and remembering goes on', () => {
        assert.equal(asked.findLast(({ action }) => action === 'begin').last30, true)
        assert.deepEqual(pieces(asked).at(-1), ['c2', replay('the last seconds').toString()])
        assert.equal(browser.recorders.at(-1).state, 'recording')
      })
      const kept = Promise.withResolvers()
      const { begin } = answers
      answers.begin = () => kept.promise
      browser.recorders.at(-1).last = replay('before Record')
      await press('Last 30 s')
      answers.begin = begin
      await press('Record')
      await act(async () => kept.resolve({ ok: true, clip: 'kept' }))
      await until('they are saved', () => told().length === 3)
      check('a clip begun before they were stored goes on', () => {
        assert.deepEqual(pieces(asked).at(-1), ['kept', Buffer.concat([replay('the last seconds'), replay('before Record')]).toString()])
        assert.equal(browser.recorders.at(-1).state, 'recording')
      })
      await press('Stop')
      await until('that clip is saved', () => told().length === 4)

      const colours = gamePicture()
      const frame = browser.cameras[0].send(cameraPicture(colours, { mixed: 1, pair: true }), 1234)
      await until('the picture went through', () => browser.pictures.length)
      check('the page shows the pixels of the game, four times their size, at the time they were sent', () => {
        const [{ width, height, pixels, timestamp }] = browser.pictures
        assert.deepEqual([width, height, timestamp, frame.closed], [640, 576, 1234, true])
        assert.ok(pixels.every((pixel, at) => pixel === shown(colours[at])))
      })
      check('the enlarged canvas requests frequent reads for the encoder', () => {
        assert.deepEqual(browser.pictures[0].options, { alpha: false, willReadFrequently: true })
      })
      scenario.byMethod['plugin.hermretro.capture_image'] = { ok: true, path: '/games/comet/captures/shot.png' }
      await press('Screenshot')
      await settle()
      check('a screenshot is that picture', () => {
        const { id, instance, kind, png } = scenario.paramsByMethod['plugin.hermretro.capture_image']
        assert.deepEqual([id, instance, kind], ['aaa111aaa111', 'comet-1', 'screenshot'])
        isPicture(png, colours)
        assert.deepEqual(told().at(-1), ['success', 'Screenshot saved', 'Show in folder'])
      })
    }
  },
  {
    name: 'unplugged',
    body: async helpers => {
      const { act, check, settle, until } = helpers
      const { answers, asked, browser, connect, press, toFrame, told, view } = await playing(helpers)
      await connect()
      await press('Record')
      const recorder = browser.recorders.at(-1)
      recorder.give('one')
      recorder.last = 'the last moment'
      await act(async () => browser.cameras[0].end())
      await until('the clip is saved', () => told().length)
      check('pulling the cable saves what was recorded and says so once', () => {
        assert.deepEqual(pieces(asked), [['c1', 'one'], ['c1', 'the last moment']])
        assert.deepEqual(told(), [['warning', 'Chromatic disconnected', 'Show in folder']])
      })
      check('and the emulator is back', () => {
        assert.equal(view(), null)
        assert.equal(browser.microphones[0].readyState, 'ended')
        assert.equal(held(toFrame), 'release')
      })
      await connect()
      await act(async () => browser.cameras.at(-1).end())
      check('with nothing recording there is no file to show', () => assert.deepEqual(told().at(-1), ['warning', 'Chromatic disconnected']))
      const begun = Promise.withResolvers()
      answers.begin = () => begun.promise
      await connect()
      await press('Record')
      const recorders = browser.recorders.length
      await press('Chromatic')
      await act(async () => begun.resolve({ ok: true, clip: 'late' }))
      await settle()
      check('let go of before its recording began, it is not recorded', () => assert.equal(browser.recorders.length, recorders))
    }
  },
  {
    name: 'not stored',
    body: async helpers => {
      const { act, check, until } = helpers
      const { answers, asked, browser, connect, named, press, told } = await playing(helpers)
      await connect()
      await press('Record')
      answers.append = () => ({ ok: false, code: 'IO_ERROR', error: 'The disk is full.' })
      browser.recorders.at(-1).give('one')
      await until('the recording ended', () => told().length)
      check('a recording that cannot be stored ends by itself, with the reason', () => {
        assert.deepEqual(told(), [['warning', 'The disk is full.', 'Show in folder']])
        assert.ok(named('Record'))
        assert.equal(asked.at(-1).action, 'finish')
      })
      answers.append = () => ({ ok: true })
      await press('Record')
      browser.recorders.at(-1).last = 'until then'
      await act(async () => browser.recorders.at(-1).fail())
      await until('it is saved', () => told().length === 2)
      check('one the browser ends is saved, and it says so', () => {
        assert.deepEqual(pieces(asked).at(-1), ['c2', 'until then'])
        assert.deepEqual(told().at(-1), ['warning', 'The recording stopped.', 'Show in folder'])
        assert.ok(named('Record'))
      })
      answers.begin = () => ({ ok: false, code: 'NO_GAME', error: 'This game is not in the library any more.' })
      const recorders = browser.recorders.length
      await press('Record')
      check('one that cannot begin records nothing, and can be tried again', () => {
        assert.deepEqual(told().at(-1), ['error', 'This game is not in the library any more.'])
        assert.equal(browser.recorders.length, recorders)
        assert.ok(!named('Record').disabled)
      })
    }
  },
  {
    name: 'a late refusal',
    body: async helpers => {
      const { act, check, until } = helpers
      const { answers, asked, browser, connect, named, press, told } = await playing(helpers)
      const response = Promise.withResolvers()
      await connect()
      await press('Record')
      answers.append = () => response.promise
      browser.recorders.at(-1).give('waiting')
      await until('the first piece is on its way', () => pieces(asked).length)
      await press('Stop')
      answers.append = () => ({ ok: true })
      await press('Record')
      const second = browser.recorders.at(-1)
      await act(async () => response.resolve({ ok: false, code: 'IO_ERROR', error: 'Disk full.' }))
      await until('it says what happened to the first clip', () => told().length)
      check('a refused piece of a previous clip never stops the current one', () => {
        assert.equal(second.state, 'recording')
        assert.ok(named('Stop'))
        assert.equal(told()[0][1], 'Disk full.')
      })
      await press('Stop')
    }
  },
  {
    name: 'an encoder that cannot restart',
    body: async helpers => {
      const { act, check, until } = helpers
      const { asked, browser, connect, named, press, told } = await playing(helpers)
      await connect()
      await press('Record')
      const recorder = browser.recorders.at(-1)
      recorder.give('saved')
      recorder.last = 'ending'
      browser.refuse.recording = true
      await press('Stop')
      await until('the clip is saved', () => told().some(([, message]) => message === 'Video saved'))
      check('when the next buffer fails the previous clip still gets all its pieces', () => {
        assert.deepEqual(pieces(asked), [['c1', 'saved'], ['c1', 'ending']])
        assert.equal(recorder.state, 'inactive')
        assert.ok(!named('Record').disabled && named('Last 30 s').disabled)
      })
      await press('Record')
      check('a failed start releases its empty recording without losing the camera', () => {
        assert.equal(asked.at(-1).action, 'finish')
        assert.equal(told().at(-1)[1], 'Encoder unavailable.')
        assert.equal(browser.cameras.at(-1).readyState, 'live')
      })
      delete browser.refuse.recording
      await press('Record')
      await press('Stop')
      check('another recording starts the buffer again', () => assert.ok(!named('Last 30 s').disabled))
      await act(async () => browser.recorders.at(-1).fail())
      check('the page never offers a buffer that stopped early', () => {
        assert.ok(!named('Record').disabled && named('Last 30 s').disabled)
      })
      await press('Chromatic')
    }
  },
  {
    name: 'on a Mac',
    body: async helpers => {
      const { act, check, dom, holdTimers, settle, until } = helpers
      const { answers, asked, browser, connect, named, press, told } = await playing(helpers, { mac: true, sounds: ['Chromatic - Player 0'] })
      const focus = async () => {
        await act(async () => dom.window.dispatchEvent(new dom.window.Event('focus')))
        await settle()
      }
      const ready = () => until('it can be recorded', () => !named('Record').disabled)
      const states = tracks => tracks.map(({ readyState }) => readyState)
      const clock = holdTimers(500)
      await connect()
      browser.cameras[0].send(BLACK)
      await settle()
      check('while the picture is black, macOS may still be asking: no sound is opened and nothing can be recorded', () => {
        assert.deepEqual([browser.cameras.length, browser.microphones.length, browser.recorders.length], [1, 0, 0])
        assert.ok(named('Record').disabled && named('Last 30 s').disabled)
      })
      await focus()
      check('back in the window, the camera is opened anew', () => assert.deepEqual(states(browser.cameras), ['ended', 'live']))
      browser.cameras[1].send(BLACK)
      await clock.fire()
      check('and again after a while in it', () => assert.deepEqual(states(browser.cameras), ['ended', 'ended', 'live']))
      browser.cameras.at(-1).send(LIT)
      await until('the Mac microphone opens', () => browser.microphones.length)
      check('the sound follows the first picture at once, and the camera stays', () => {
        assert.deepEqual([browser.cameras.length, browser.microphones.length], [3, 1])
        assert.ok(!clock.delays().includes(5_000), 'the retry timer is cancelled')
      })
      check('the first replay waits for audio samples, even with the microphone open', () => {
        assert.equal(browser.recorders.length, 0)
        assert.ok(named('Record').disabled && named('Last 30 s').disabled)
      })
      browser.microphones[0].play(0, 0)
      await ready()
      check('a silent sample starts the replay and cancels the wait', () => {
        assert.equal(browser.recorders.length, 1)
        assert.ok(!clock.delays().includes(500))
      })
      browser.recorders.at(-1).last = replay('last seconds')
      await press('Last 30 s')
      await until('the Mac replay is saved', () => told().length)
      const begun = Promise.withResolvers()
      const { begin } = answers
      answers.begin = () => begun.promise
      await press('Record')
      await focus()
      await act(async () => begun.resolve({ ok: true, clip: 'c1' }))
      await focus()
      check('the sound of a recording is left alone, also while it begins', () => {
        assert.equal(browser.microphones.length, 1)
        assert.equal(browser.recorders.at(-1).state, 'recording')
      })
      check('both the replay and the recording identify the Mac that captured them', () => {
        const clips = asked.filter(({ action }) => action === 'begin')
        assert.deepEqual(clips.map(({ last30, mac }) => [last30, mac]), [[true, true], [false, true]])
      })
      answers.begin = begin
      await press('Stop')
      browser.microphones[0].play(0, 0)
      browser.recorders.at(-1).last = replay('before focus')
      await settle()
      await focus()
      await focus()
      check('a replacement microphone also gets time to start', () => {
        assert.ok(named('Record').disabled && clock.delays().includes(500))
      })
      await clock.fire()
      await ready()
      check('one that stayed silent is opened once more after that, for the answer to its own question', () => {
        assert.deepEqual(states(browser.microphones), ['ended', 'live'])
        assert.deepEqual(browser.recorders.at(-1).tracks.slice(1), [browser.microphones[1]])
      })
      browser.recorders.at(-1).last = replay('after focus')
      await press('Last 30 s')
      await until('the replay after focus is saved', () => told().length === 3)
      check('a silent game keeps its pictures through the microphone retry', () => {
        assert.equal(pieces(asked).at(-1)[1], Buffer.concat([replay('before focus'), replay('after focus')]).toString())
      })
      await press('Chromatic')

      await connect()
      browser.cameras.at(-1).send(LIT)
      await until('the next microphone opens', () => browser.microphones.length === 3)
      browser.microphones.at(-1).play(0, 0.25)
      await ready()
      const remembering = browser.recorders.at(-1)
      await settle()
      await focus()
      check('one that was heard stays, and with it what is remembered', () => {
        assert.deepEqual(states(browser.microphones), ['ended', 'ended', 'live'])
        assert.deepEqual([browser.recorders.at(-1) === remembering, remembering.state], [true, 'recording'])
      })
      await press('Chromatic')

      browser.refuse.audio = { name: 'NotAllowedError' }
      const before = told().length
      await connect()
      browser.cameras.at(-1).send(LIT)
      await ready()
      await focus()
      check('a refused one is told once', () => {
        assert.deepEqual(told().slice(before), [['warning', 'Allow the microphone for Hermes in System Settings.']])
      })
      await press('Chromatic')

      await connect()
      let release = browser.hold()
      browser.cameras.at(-1).send(LIT)
      await settle()
      await press('Chromatic')
      release()
      await settle()
      check('and not at all once the Chromatic was let go of', () => assert.equal(told().length, before + 1))
      delete browser.refuse.audio

      await connect()
      release = browser.hold()
      browser.cameras.at(-1).send(LIT)
      await settle()
      await press('Chromatic')
      release()
      await settle()
      check('a sound that opens after that is closed again', () => assert.deepEqual(states(browser.microphones.slice(3)), ['ended']))
      const { length } = browser.cameras
      await connect()
      release = browser.hold()
      await focus()
      await press('Chromatic')
      release()
      await settle()
      check('and so is a camera', () => assert.deepEqual(states(browser.cameras.slice(length)), ['ended', 'ended']))
      await connect()
      await press('Chromatic')
      await clock.fire()
      check('and none is opened later', () => assert.deepEqual(states(browser.cameras.slice(length)), ['ended', 'ended', 'ended']))

      const count = browser.recorders.length
      await connect()
      browser.cameras.at(-1).send(LIT)
      await until('waiting for the first audio sample', () => clock.delays().includes(500))
      await press('Chromatic')
      await clock.fire()
      check('disconnecting during that wait releases both inputs and starts no replay', () => {
        assert.deepEqual(states([browser.cameras.at(-1), browser.microphones.at(-1)]), ['ended', 'ended'])
        assert.equal(browser.recorders.length, count)
      })
    }
  },
  {
    name: 'out of sight',
    body: async helpers => {
      const { act, check, nav, scenario, settle, tab } = helpers
      const { later, looks, stop } = lookingAfter(helpers)
      const { answers, asked, browser, connect, named, press, told, view } = await playing(helpers)
      const mark = () => nav().querySelector('[aria-label="recording"]')
      await connect()
      const begun = Promise.withResolvers()
      const { begin } = answers
      answers.begin = () => begun.promise
      await press('Record')
      await tab('Games')
      await tab('Emulator')
      check('a recording that is still beginning cannot be begun twice', () => assert.ok(named('Record').disabled))
      await act(async () => begun.resolve({ ok: true, clip: 'c1' }))
      answers.begin = begin
      check('a recording in view needs no mark', () => assert.ok(named('Stop') && !mark()))
      await tab('Games')
      await later(600_000)
      check('on another page the Emulator is marked, and it goes on', () => {
        assert.ok(mark())
        assert.equal(browser.recorders.at(-1).state, 'recording')
      })
      await tab('Emulator')
      check('back on the Emulator it is still shown', () => assert.ok(view() && !mark()))
      await later(3_700_000)
      check('after an hour a recording is saved', () => {
        assert.equal(asked.findLast(({ action }) => action !== 'prepare').action, 'finish')
        assert.deepEqual(told().at(-1), ['success', 'Video saved', 'Show in folder'])
      })
      await later(600_000)
      check('in view it stays connected', () => assert.ok(view()))
      await tab('Games')
      await later(110_000)
      assert.equal(browser.cameras[0].readyState, 'live')
      await later(20_000)
      check('two minutes out of view, with nothing recording, it is let go', () => {
        assert.equal(browser.cameras[0].readyState, 'ended')
        assert.deepEqual(looks, ['ended'])
      })

      await tab('Emulator')
      await connect()
      answers.prepare = () => { throw new Error('timed out') }
      await later(0)
      check('a backend that does not answer changes nothing', () => assert.ok(view()))
      answers.prepare = () => ({ ok: true, hardware_enabled: false })
      await later(0)
      check('turning the hardware tools off ends it', () => {
        assert.equal(view(), null)
        assert.deepEqual(told().at(-1), ['warning', 'Chromatic hardware tools are off.'])
      })
      answers.prepare = () => ({ ok: true, hardware_enabled: true, instance: 'comet-1' })
      await connect()
      await press('Record')
      browser.recorders.at(-1).give('one')
      await settle()
      await act(async () => { scenario.connectionId = 'another' })
      await settle()
      check('another studio connection ends it, and says where a recording is', () => {
        assert.equal(browser.cameras.at(-1).readyState, 'ended')
        assert.deepEqual(told().at(-1), ['warning', 'The recording stopped. Its video will be in the game’s captures.'])
      })
      stop()
    }
  },
  {
    name: 'another game',
    body: async helpers => {
      const { act, check, click, ctx, nav, plugin, settle, tab, until } = helpers
      const { browser, connect, document, press, told, view } = await playing(helpers)
      const states = () => browser.cameras.map(({ readyState }) => readyState)
      await connect()
      await press('Record')
      await tab('Games')
      await click('Play', [...document.querySelectorAll('.cs-gcard')].find(card => card.querySelector('h3').textContent === 'Old Orbit'))
      await settle()
      check('another game has its emulator, and what is recorded for the first one goes on, marked', () => {
        assert.ok(!view() && nav().querySelector('[aria-label="recording"]'))
        assert.equal(browser.recorders.at(-1).state, 'recording')
      })
      await connect()
      await until('the clip is saved', () => told().length)
      check('connected for that game, the first one lets go of it, and its clip is saved', () => {
        assert.deepEqual(states(), ['ended', 'live'])
        assert.deepEqual(told(), [['success', 'Video saved', 'Show in folder']])
      })
      await act(async () => plugin.register({ ...ctx, registerMany: () => {} }))
      check('a reload of the plugin lets go of it', () => assert.deepEqual(states(), ['ended', 'ended']))
    }
  },
  {
    name: 'only another player has audio',
    body: async helpers => {
      const { browser, connect, named, view } = await playing(helpers, { sounds: ['Chromatic - Player 02 (374e:0102)'] })
      await connect()
      helpers.check('Player 1 records video without opening Player 2’s microphone', () => {
        assert.equal(browser.microphones.length, 0)
        assert.deepEqual(view().querySelector('video').srcObject.getTracks().map(({ kind }) => kind), ['video'])
        assert.ok(!named('Record').disabled && named('Sound').disabled)
      })
    }
  },
  {
    name: 'which one',
    body: async helpers => {
      const { act, check, settle } = helpers
      const players = [1, 2]
      const { browser, dialog, named, press, view } = await playing(helpers, { players })
      await press('Chromatic')
      check('several Chromatics are offered by their player number', () => assert.ok(named('Player 1') && named('Player 2') && !named('Connect')))
      await press('Player 2')
      check('the one chosen is opened, with its own sound', () => {
        assert.deepEqual([browser.cameras[0].constraints.deviceId, browser.microphones[0].constraints.deviceId], [{ exact: 'camera-2' }, { exact: 'sound-2' }])
      })
      await press('Chromatic')
      players.length = 0
      await press('Chromatic')
      check('without one the dialog says so', () => assert.match(dialog(), /No Chromatic found/))
      players.push(1)
      await press('Try again')
      browser.refuse.video = { name: 'NotReadableError' }
      await press('Connect')
      check('one that does not open says why, and can be tried again', () => {
        assert.match(dialog(), /Another app may be using your Chromatic’s camera/)
        assert.ok(!view() && named('Try again'))
      })
      delete browser.refuse.video
      await press('Try again')
      const release = browser.hold()
      await press('Connect')
      await press('Cancel')
      await act(async () => release())
      await settle()
      check('a dialog closed meanwhile connects nothing', () => {
        assert.ok(!view() && !dialog())
        assert.equal(browser.cameras.at(-1).readyState, 'ended')
        assert.equal(browser.microphones.length, 1)
      })
      browser.refuse.audio = { name: 'NotAllowedError' }
      await press('Chromatic')
      await press('Connect')
      check('without its sound the picture is still shown', () => {
        assert.deepEqual(view().querySelector('video').srcObject.getTracks().map(({ kind }) => kind), ['video'])
        assert.ok(!named('Record').disabled && named('Sound').disabled)
        assert.deepEqual(helpers.scenario.notices.at(-1).message, 'Allow the microphone for Hermes in System Settings.')
      })
    }
  },
  {
    name: 'Ask Hermes, and beside the chat',
    body: async helpers => {
      const { check, click, currentTab, dom, mount, scenario, settle, tab, until } = helpers
      const { browser, connect, named, press, studio, view } = await playing(helpers)
      const sent = []
      const draft = () => studio.node.querySelector('textarea[aria-label="Message Hermes"]')?.value ?? ''
      scenario.byMethod['plugin.hermretro.capture_image'] = ({ png, instance }) => {
        sent.push({ png, instance })
        return { ok: true, path: `/games/comet/captures/shot-${sent.length}.png` }
      }
      const askAbout = async (colours, scope = studio.node) => {
        browser.cameras.at(-1).send(cameraPicture(colours))
        await settle()
        await click('Ask Hermes', scope)
      }
      const { player } = scenario
      scenario.player = { isPending: true }
      await studio.rerender()
      assert.ok(named('Ask Hermes').disabled)
      await connect()
      check('it can be shown to Hermes while the emulator has nothing to show', () => assert.ok(!named('Ask Hermes').disabled))
      scenario.player = player
      await studio.rerender()
      await askAbout(gamePicture(1))
      await until('a picture was sent', () => sent.length)
      check('Ask Hermes uses the connected copy of the game', () => {
        assert.equal(sent[0].instance, 'comet-1')
        isPicture(sent[0].png, gamePicture(1))
      })
      await tab('Emulator')
      await press('Chromatic')

      await click('Open beside the chat', studio.node)
      await connect()
      const stage = studio.node.querySelector('.cs-rp-stage')
      stage.requestFullscreen = async () => { stage.full = true }
      await press('Full screen')
      check('while the game plays beside the chat, the page still shows it', () => {
        assert.ok(stage.contains(view()) && stage.full)
        const under = stage.querySelector('.cs-rp-away button')
        assert.equal(dom.window.getComputedStyle(under).visibility, 'hidden', 'nothing under it can be seen or reached')
      })
      const side = await mount({ render: scenario.workspaces.at(-1).options.render })
      const toFrame = []
      side.node.querySelector('iframe').contentWindow.postMessage = message => toFrame.push(message)
      await press('Chromatic')
      assert.ok(!view())
      await connect()
      check('and beside the chat it takes the place of the emulator', () => {
        assert.ok(side.node.querySelector('.cs-chroma'))
        assert.equal(held(toFrame), 'hold')
      })
      await askAbout(gamePicture(2), side.node)
      await until('the second screenshot reached Build', () => draft().includes('/games/comet/captures/shot-2.png'))
      check('the chat tab uses the same connection for Ask Hermes', () => {
        assert.equal(currentTab(), 'Build')
        assert.equal(sent[1].instance, 'comet-1')
        isPicture(sent[1].png, gamePicture(2))
      })
      const previous = draft()
      await tab('Emulator')
      scenario.byMethod['plugin.hermretro.capture_image'] = { ok: false, error: 'The game changed before saving.' }
      await askAbout(gamePicture(3), side.node)
      await until('the picture was refused', () => scenario.notices.some(n => n.message.includes('game changed')))
      await settle()
      check('a refused Chromatic frame leaves the player open', () => assert.equal(currentTab(), 'Emulator'))
      await tab('Build')
      check('a refused Chromatic frame leaves the game draft alone', () => assert.equal(draft(), previous))
      await side.close()
    }
  },
  {
    name: 'in the tool panel',
    body: async helpers => {
      const { check, click, dom, mount, nav, scenario, tab } = helpers
      const { later, stop } = lookingAfter(helpers)
      const { browser, connect, press } = await playing(helpers)
      const measure = layout(helpers)
      const mark = () => nav().querySelector('[aria-label="recording"]')
      dom.window.document.documentElement.dataset.shell = 'portal'
      await click('Open beside the chat')
      const side = await mount({ render: scenario.workspaces.at(-1).options.render })
      await measure(500)
      await tab('Games')
      await connect()
      await measure(500)
      check('the tab shows it, as large as it has room for', () => {
        const { width, height } = side.node.querySelector('.cs-chroma video').style
        assert.deepEqual([width, height], ['480px', '432px'])
      })
      await press('Record')
      await measure(0)
      check('a tab Hermes does not display shows nothing: its recording is marked', () => assert.ok(!side.node.querySelector('.cs-chroma') && mark()))
      await measure(500)
      check('until it is back', () => assert.ok(side.node.querySelector('.cs-chroma') && !mark()))
      await press('Stop')
      await later(600_000)
      assert.equal(browser.cameras[0].readyState, 'live')
      await measure(0)
      await later(130_000)
      check('and without one it is let go of after two minutes', () => assert.equal(browser.cameras[0].readyState, 'ended'))
      stop()
    }
  },
  {
    name: 'after Install on Chromatic',
    body: async helpers => {
      const { check, click, currentTab, dom, mount, scenario, settle, tab } = helpers
      const { dialog, document, installed, named, press, record, studio, told } = await playing(helpers)
      const shows = game => document.querySelector('.cs-rp-stage iframe').title.startsWith(game)
      await click('Open beside the chat')
      const side = await mount({ render: scenario.workspaces.at(-1).options.render })
      await tab('Games')
      await installed('ccc333ccc333', 'Old Orbit')
      check('its notice offers to record the game', () => assert.deepEqual(told(), [['success', 'Installed on Chromatic: Old Orbit', 'Record']]))
      await record()
      check('which opens its emulator and asks for the Chromatic there, not at another game’s', () => {
        assert.equal(currentTab(), 'Emulator')
        assert.match(studio.node.querySelector('[role="dialog"]').textContent, /Connect Chromatic/)
        assert.ok(!side.node.querySelector('[role="dialog"]'))
      })
      await side.close()
      await studio.rerender()
      check('for that game', () => assert.ok(shows('Old Orbit')))
      await press('Cancel')
      await tab('Games')
      await tab('Emulator')
      check('once', () => assert.equal(dialog(), null))
      await installed('ccc333ccc333', 'Old Orbit')
      await record()
      check('from the emulator it asks right there', () => assert.match(dialog(), /Connect Chromatic/))
      await press('Cancel')
      const { status } = scenario
      scenario.status = { ...status, isError: true, error: new Error('timed out') }
      await studio.rerender()
      await record()
      assert.ok(named('Chromatic').disabled && !dialog())
      scenario.status = status
      await studio.rerender()
      await settle()
      check('while the backend is away, once it is back', () => assert.match(dialog(), /Connect Chromatic/))
      await press('Cancel')
      const frame = document.querySelector('.cs-rp-stage iframe')
      assert.ok(frame)
      await tab('Games')
      await record()
      check('which comes back when it was left meanwhile', () => {
        assert.equal(currentTab(), 'Emulator')
        assert.match(dialog(), /Connect Chromatic/)
      })
      await press('Cancel')
      for (const page of ['Games', 'Emulator']) {
        await tab(page)
        await press('Settings')
        assert.ok(document.querySelector('.cs-opt-box'))
        await record()
        check(`also from the Settings menu over ${page}`, () => {
          assert.equal(currentTab(), 'Emulator')
          assert.match(dialog(), /Connect Chromatic/)
        })
        await press('Cancel')
        assert.equal(dialog(), null)
      }
      check('and its game runs on', () => assert.ok(document.querySelector('.cs-rp-stage iframe') === frame))
      await installed('aaa111aaa111', 'Comet Drift')
      await record()
      check('another game’s opens the emulator of that one', () => {
        assert.ok(shows('Comet Drift'))
        assert.match(dialog(), /Connect Chromatic/)
      })
      await press('Connect')
      await record()
      check('and with that game’s Chromatic already shown there is nothing to ask', () => assert.equal(dialog(), null))
      await tab('Games')
      delete dom.window.MediaStreamTrackProcessor
      await installed('ccc333ccc333', 'Old Orbit')
      check('nothing is offered where a Chromatic cannot be shown', () => assert.deepEqual(told().at(-1), ['success', 'Installed on Chromatic: Old Orbit']))
    }
  },
  {
    name: 'after Install on Chromatic, beside the chat',
    body: async helpers => {
      const { check, click, currentTab, mount, page, scenario, settle, tab } = helpers
      const measure = layout(helpers)
      const { dialog, installed, press, record, studio } = await playing(helpers)
      const asks = ({ node }) => /Connect Chromatic/.test(node.querySelector('[role="dialog"]')?.textContent)
      await click('Open beside the chat')
      const side = await mount({ render: scenario.workspaces.at(-1).options.render })
      await measure(500)
      await tab('Games')
      await installed('aaa111aaa111', 'Comet Drift')
      await record()
      check('a tab of the game asks right there', () => assert.ok(asks(side) && !asks(studio) && currentTab() === 'Games'))
      await press('Cancel')
      await measure(0)
      await record()
      check('unless Hermes does not display it: then the page does', () => assert.ok(asks(studio) && !asks(side) && currentTab() === 'Emulator'))
      await press('Cancel')
      await tab('Games')
      await studio.close()
      await measure(500)
      check('nothing is asked again when it is back', () => assert.equal(dialog(), null))
      await record()
      check('the tab needs no page', () => assert.ok(asks(side) && !scenario.navigations.length))
      await press('Cancel')
      await installed('ccc333ccc333', 'Old Orbit', side)
      await record()
      check('another game’s opens the page on its emulator', () => {
        assert.deepEqual(scenario.navigations, ['/hermretro/'])
        assert.deepEqual([scenario.storage.page, scenario.storage.emulatorGame], ['emulator', 'ccc333ccc333'])
      })
      await measure(0)
      await measure(500)
      assert.equal(dialog(), null)
      const opened = await mount(page)
      await settle()
      check('which asks', () => assert.ok(asks(opened) && !asks(side)))
      await press('Cancel')
      await opened.close()
      await record()
      const { now } = Date
      Date.now = () => now() + 30_000
      const late = await mount(page)
      await settle()
      check('but nothing is asked by itself long after', () => assert.ok(late.node.querySelector('.cs-rp-bar') && !dialog()))
    }
  },
  {
    name: 'a notice from another studio',
    body: async helpers => {
      const { act, check, currentTab, mount, page, scenario, settle, tab } = helpers
      const { asked, dialog, installed, record, studio } = await playing(helpers)
      await tab('Games')
      await installed('aaa111aaa111', 'Comet Drift')
      await studio.close()
      await record()
      assert.equal(scenario.storage.page, 'emulator')
      await act(async () => { scenario.connectionId = 'another' })
      const opened = await mount(page)
      await settle()
      check('the new studio never picks up a pending request to connect', () => {
        assert.ok(opened.node.querySelector('.cs-rp-bar'))
        assert.equal(dialog(), null)
        assert.equal(asked.length, 0)
      })
      await tab('Games')
      await record()
      check('and pressing the old notice leaves it alone', () => {
        assert.equal(currentTab(), 'Games')
        assert.equal(dialog(), null)
        assert.equal(asked.length, 0)
      })
    }
  },
  {
    name: 'a picture that cannot be read',
    body: async helpers => {
      const { check, until } = helpers
      const { browser, connect, told, view } = await playing(helpers)
      await connect()
      const frame = browser.cameras[0].send({ bytes: new Uint8Array(8), planes: null })
      await until('it was let go', () => !view())
      check('ends it and says so', () => {
        assert.deepEqual(told(), [['warning', 'The picture of your Chromatic could not be read.']])
        assert.ok(frame.closed)
      })
    }
  },
  {
    name: 'where it cannot be shown',
    body: async helpers => {
      const { check, dom } = helpers
      const { document, named, studio } = await playing(helpers)
      assert.ok(named('Chromatic'))
      delete dom.window.MediaStreamTrackProcessor
      await studio.rerender()
      await helpers.tab('Games')
      await helpers.tab('Emulator')
      check('the button is left out', () => assert.ok(document.querySelector('.cs-rp-bar') && !named('Chromatic')))
    }
  }
])
