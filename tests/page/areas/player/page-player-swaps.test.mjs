import assert from 'node:assert/strict'
import { runScenarios } from '../../harness.mjs'

const activePlayer = async ({ act, answered, buildScenario, check, click, ctx, dom, emit, frameAnswersWait, intervals, plugin, render, scenario, tab, typeInto, until }) => {
  buildScenario()
  scenario.status.data.flags = ['discover']
  frameAnswersWait()
  const doc = dom.window.document
  const id = 'aaa111aaa111'
  const rom = { sha256: 'a'.repeat(64), size: 32768 }
  const source = { url: 'discover:123', canonical: 'discover:123', ref: 'approved' }
  const install = {
    origin: source.url, mode: 'game', commit: 'b'.repeat(40), version: '1.0.0',
    update: { available: true, version: '1.0.0', remoteVersion: '2.0.0' }, previous: { version: '0.9.0' }
  }
  const game = { id, title: 'Comet Drift', state: 'ready', webExport: true, rom, install }
  const other = { ...game, id: 'ccc333ccc333', title: 'Old Orbit', install: { ...install, origin: 'discover:456' } }
  const listing = { id: '123', title: game.title, repository: 'pilot/drift', genre: 'Arcade', version: '2.0.0', commit: 'c'.repeat(40), rom, cover: {}, screenshots: [] }
  scenario.storage.page = 'games'
  scenario.games = answered({ ok: true, games: [game, other], unavailable: [], pending: [] })
  scenario.gameBuildStatus = answered({ ok: true, game })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  scenario.discoverList = answered({ games: [listing] })

  const starts = []
  const opens = []
  scenario.byMethod['plugin.hermretro.player'] = params => {
    opens.push(params.id)
    return { url: 'http://127.0.0.1:4567/tok/game/index.html', romSha256: rom.sha256 }
  }
  const start = (params, kind, target) => {
    const job = { id: params.requestId, game: target, kind, state: 'running' }
    starts.push({ params, job })
    return { ok: true, job }
  }
  scenario.byMethod['plugin.hermretro.game_update'] = params => start(params, 'update', params.updateId)
  scenario.byMethod['plugin.hermretro.game_go_back'] = params => start(params, 'go_back', params.id)
  scenario.byMethod['plugin.hermretro.game_install'] = params => params.action === 'discoverPreview'
    ? { ok: true, source, commit: listing.commit, id: 'd'.repeat(32), title: game.title, rom, modes: { game: { ok: true } }, alreadyInstalled: [{ id, sameSource: true }] }
    : start(params, 'update', params.holder)

  const frame = () => doc.querySelector('.cs-rp-stage iframe')
  const menu = async (action, target = game) => {
    await act(async () => doc.querySelector(`button[aria-label="More for ${target.title}"]`).click())
    await click(action, doc.querySelector('.cs-gmenu'))
  }
  const tell = fields => act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...starts.at(-1).job, ...fields } }))
  const success = { state: 'succeeded', result: { id, changed: true } }
  const messages = []
  const count = type => messages.filter(command => command.type === type).length
  const says = data => act(async () => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame().contentWindow, data })))
  const flushed = kept => says({ cs: 'flushed', id: messages.findLast(message => message.type === 'flush').id, kept })
  const listen = async () => {
    frame().contentWindow.postMessage = command => messages.push(command)
    await says({ cs: 'listening', saves: true })
    return frame()
  }
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
  await render()
  await click('Play', doc.querySelector('[aria-label="More for Comet Drift"]').closest('.cs-gcard'))
  await until('the selected game opened', frame)
  const original = await listen()
  await tab('Games')
  await menu('Update', other)
  await tell({ ...success, result: { id: other.id, changed: true } })
  check('an unrelated update neither saves nor restarts the retained emulator', () => {
    assert.equal(count('flush'), 0)
    assert.ok(frame() === original)
    assert.deepEqual(opens, [id])
  })
  await menu('Update')
  check('the shelf waits for the current save before admitting the update', () => {
    assert.equal(count('flush'), 1)
    assert.equal(starts.length, 1)
  })
  await flushed(false)
  check('a failed save resumes the same frame without starting the update', () => {
    assert.equal(starts.length, 1)
    assert.equal(count('resume'), 1)
    assert.ok(frame() === original)
  })
  await menu('Update')
  await flushed(true)
  await tab('Emulator')
  check('the original frame stays held across navigation until the job ends', () => {
    assert.equal(starts.length, 2)
    assert.equal(count('resume'), 1)
    assert.ok(frame() === original)
  })
  // No gateway event. The background status check must find the successful update.
  scenario.byMethod['plugin.hermretro.game_jobs'] = () => ({ ok: true, jobs: [{ ...starts.at(-1).job, ...success }] })
  await act(async () => intervals.find(timer => timer.ms === 2_000).fn())
  await until('the new save revision loads even for identical ROM bytes and URL', () => frame() && frame() !== original)
  const updated = await listen()
  check('the old frame is retired without a second save against the new folder', () => {
    assert.equal(count('flush'), 2)
    assert.deepEqual(opens, [id, id])
  })
  scenario.status.data.flags = []
  await render()
  await tab('Games')
  await menu('Go back to 0.9.0')
  await flushed(true)
  const expect = { baseline: { commit: install.commit, mode: 'game', edited: true }, previous: 'e'.repeat(40), saveWarning: 'restore' }
  await tell({ state: 'needsChoice', expect })
  check('a pending rollback choice releases the original game', () => {
    assert.equal(starts.at(-1).job.kind, 'go_back')
    assert.equal(count('resume'), 2)
    assert.ok(frame() === updated)
  })
  await act(async () => plugin.register({ ...ctx, registerMany: () => {} }))
  check('registering again during a choice leaves the player available', () => {
    assert.ok(frame() === updated)
    assert.equal(intervals.filter(timer => timer.ms === 2_000).length, 0)
  })
  await click('Keep both', doc.querySelector('.cs-dl-choice'))
  assert.equal(starts.length, 3)
  await flushed(true)
  assert.equal(starts.at(-1).params.choice, 'keep_both')
  await tell({ ...success, result: { ...success.result, remix: '/games/Edited' } })
  await until('Go back with Keep both reopens the original library id', () => frame() && frame() !== updated)
  const restored = await listen()
  check('the choice rechecks the save and opens the restored version', () => {
    assert.equal(count('flush'), 4)
    assert.deepEqual(opens, [id, id, id])
  })
  scenario.status.data.flags = ['discover']
  await render()
  await tab('Discover')
  await click(game.title)
  await click('Update', doc.querySelector('.cs-dis-game'))
  assert.equal(starts.length, 4)
  await flushed(true)
  assert.equal(starts.at(-1).params.holder, id)
  await tell({ state: 'succeeded', result: { id, changed: false } })
  check('an unchanged release resumes the held game without restarting', () => {
    assert.equal(count('resume'), 3)
    assert.ok(frame() === restored)
  })
  await tab('Games')
  await menu('Go back to 0.9.0')
  await flushed(true)
  await tell({ state: 'failed', error: { code: 'CHANGED', error: 'The game changed.' } })
  check('a rejected rollback releases the original frame', () => {
    assert.equal(count('resume'), 4)
    assert.ok(frame() === restored)
  })
  await tab('Discover')
  await click(game.title)
  await click('Update', doc.querySelector('.cs-dis-game'))
  await flushed(true)
  await tell({ state: 'failed', error: { code: 'UPDATED', changed: true } })
  await tab('Emulator')
  await until('the detail update replaces the retained frame', () => frame() && frame() !== restored)
  check('a failure after replacing the reviewed holder still refreshes the save', () => {
    assert.equal(count('flush'), 7)
    assert.deepEqual(opens, [id, id, id, id])
  })

  const retained = await listen()
  const prior = starts.length
  const plan = { ok: true, choices: [{ part: 'everything', ok: true }], trash: { ok: true }, chats: [], saves: true, revision: 'plan', filesRevision: 'files' }
  let reads = 0
  scenario.byMethod['plugin.hermretro.game_delete'] = params => {
    if (params.action === 'delete') return start(params, 'delete', params.id)
    reads++
    return plan
  }
  await tab('Games')
  await menu('Delete')
  check('the delete plan waits for the active save', () => {
    assert.equal(count('flush'), 8)
    assert.equal(reads, 0)
  })
  await flushed(true)
  assert.equal(reads, 1)
  await click('Delete', doc.querySelector('.cs-delete'))
  const beforeDelete = scenario.notices.length
  await flushed(false)
  check('a failed final save reports once, blocks Delete and resumes the original game', () => {
    assert.equal(scenario.notices.length, beforeDelete + 1)
    assert.equal(count('flush'), 9)
    assert.equal(starts.length, prior)
    assert.ok(frame() === retained)
    assert.ok(scenario.notices.some(note => note.kind === 'error' && /save the game/i.test(note.message)))
  })

  await menu('Delete')
  await flushed(true)
  const resumed = count('resume')
  const store = ctx.storage.set
  ctx.storage.set = (key, value) => {
    if (key === 'gameJobs') throw new Error('Storage full')
    store(key, value)
  }
  await click('Delete', doc.querySelector('.cs-delete'))
  await flushed(true)
  ctx.storage.set = store
  check('an unrecorded Delete never reaches the gateway and releases the saved game for the next change', () => {
    assert.equal(starts.length, prior)
    assert.equal(count('resume'), resumed + 1)
    assert.ok(frame() === retained)
    assert.match(scenario.notices.at(-1).message, /Could not save the request/)
  })

  const identity = 'e'.repeat(32)
  const holder = { id, title: game.title, filesRevision: 'files' }
  scenario.byMethod['plugin.hermretro.game_inspect'] = () => ({
    ok: true, id: identity, title: game.title, source: { url: 'https://github.com/pilot/comet', ref: 'main' }, commit: listing.commit, rom,
    modes: { game: { ok: true, size: rom.size } }, alreadyInstalled: [{ ...holder, sameSource: false }],
    conflict: { holder, changes: { game: { deleted: [], replaced: ['game.json'], added: [] } }, rename: { title: 'Comet (1)', taken: [] } }
  })
  scenario.byMethod['plugin.hermretro.game_install'] = params => start(params, 'install', params.identity)
  const download = () => doc.querySelector('.cs-download')
  const conflict = () => doc.querySelector('.cs-dl-conflict')
  await click('Add game')
  await click('Download from GitHub', download())
  await typeInto(download().querySelector('input[aria-label="Game link"]'), 'pilot/comet')
  await click('Preview', download())
  await click('Download game', download())
  await click('Overwrite', conflict())
  await flushed(true)
  const resumes = count('resume')
  await click('Overwrite', conflict())
  check('Overwrite holds the original player by the library id before starting', () => {
    assert.equal(count('flush'), 13)
    assert.equal(starts.length, prior)
  })
  await flushed(true)
  assert.equal(starts.at(-1).params.conflict.holder, id)
  assert.equal(count('resume'), resumes)
  const warning = 'The original game was kept.'
  await tell({ state: 'succeeded', result: { id: 'ddd444ddd444', changed: true, playable: true, warning } })
  check('a replacement that kept both games also keeps the original frame and reports the warning', () => {
    assert.equal(count('resume'), resumes + 1)
    assert.ok(frame() === retained)
    assert.ok(scenario.notices.some(note => note.kind === 'warning' && note.message === warning))
  })
}

const id = 'aaa111aaa111'
const gameJobs = {
  savedrequest: { method: 'plugin.hermretro.game_update', params: { updateId: id }, sentAt: 1 },
  background: { scope: JSON.stringify(['local', null]), method: 'plugin.hermretro.game_share', params: { kind: 'export', id: 'bbb222bbb222' }, sentAt: 1 }
}
await runScenarios([{ name: 'active player', liveQueries: ['player'], body: activePlayer }, {
  name: 'job storage becomes available after the shelf opens',
  async body({ act, answered, buildScenario, check, click, ctx, dom, emit, render, scenario }) {
    buildScenario()
    const game = { id, title: 'Comet Drift', state: 'ready', webExport: true, install: { mode: 'game', previous: { version: '1' } } }
    const existing = { background: gameJobs.background }
    Object.assign(scenario.storage, { page: 'games', gameJobs: existing })
    scenario.games = answered({ ok: true, games: [game], unavailable: [], pending: [] })
    scenario.gameJobs = answered({ ok: true, jobs: [] })
    const { get, set } = ctx.storage
    ctx.storage.get = (key, fallback) => {
      if (key === 'gameJobs') throw new Error('Storage unavailable')
      return get(key, fallback)
    }
    let job
    scenario.byMethod['plugin.hermretro.game_go_back'] = params => {
      job = { id: params.requestId, game: id, kind: 'go_back', state: 'running' }
      ctx.storage.set = (key, value) => {
        if (key === 'gameJobs') throw new Error('Storage read-only')
        set(key, value)
      }
      return { ok: true, job }
    }
    const doc = dom.window.document
    const back = async () => {
      await act(async () => doc.querySelector('button[aria-label="More for Comet Drift"]').click())
      await click('Go back to 1', doc.querySelector('.cs-gmenu'))
    }
    await render()
    await back()
    check('a failed job read cannot overwrite a saved transfer', () => {
      assert.equal(job, undefined)
      assert.deepEqual(scenario.storage.gameJobs, existing)
    })
    ctx.storage.get = get
    const errors = []
    const report = console.error
    try {
      console.error = (...args) => errors.push(args.join(' '))
      await render()
      await back()
    } finally {
      console.error = report
    }
    check('recovering the saved queue never updates another component during render', () => assert.deepEqual(errors, []))
    check('retry records the new change alongside the interrupted transfer', () => {
      assert.ok(scenario.storage.gameJobs[job.id])
      assert.deepEqual(scenario.storage.gameJobs.background, existing.background)
    })
    await act(async () => emit({ type: 'plugin.hermretro.job', payload: { ...job, state: 'failed', error: { error: 'Game changed.' } } }))
    ctx.storage.set = set
    check('a read-only receipt does not prevent the admitted job from settling', () => {
      assert.equal(scenario.notices.at(-1).message, 'Game changed.')
      assert.equal(doc.querySelector('button[aria-label="More for Comet Drift"]').disabled, false)
    })
  }
}, {
  name: 'a chat player holds the game across profile changes without opening Studio',
  initialStorage: { gameJobs: { savedrequest: { ...gameJobs.savedrequest,
    scope: JSON.stringify(['local', JSON.stringify(['local', 'hermretro', 'home', 'verified'])]) } } },
  liveQueries: ['player'],
  async body({ act, answered, buildScenario, check, emit, intervals, mount, scenario, settle, until }) {
    const saved = scenario.storage.gameJobs
    buildScenario()
    scenario.storage.gameJobs = saved
    const game = { id, title: 'Comet Drift', state: 'ready', webExport: true, rom: { sha256: 'a'.repeat(64), size: 32768 } }
    scenario.firstRun = { ...scenario.firstRun, installation: 'home', profile_state: 'owned' }
    scenario.gameBuildStatus = answered({ ok: true, game })
    let opens = 0
    scenario.byMethod['plugin.hermretro.player'] = () => {
      opens++
      return { url: 'http://127.0.0.1:4567/tok/game/index.html', romSha256: game.rom.sha256 }
    }
    const reads = []
    const job = { id: 'savedrequest', game: id, kind: 'update', state: 'running' }
    scenario.byMethod['plugin.hermretro.game_jobs'] = params => {
      reads.push(params.ids)
      return { ok: true, jobs: [{ ...job }] }
    }
    const poll = () => act(async () => intervals.find(item => item.ms === 2000).fn())
    await act(async () => emit({ type: 'tool.complete', session_id: 'other', payload: {
      tool_id: 'present', name: 'chromatic_present_game', args: {},
      result: { ok: true, studio: { gameId: id, title: game.title, presentedAt: 1 } }
    } }))
    await settle()
    const side = await mount({ render: scenario.workspaces[0].options.render })
    await settle()
    assert.equal(opens, 0)
    await poll()
    await act(async () => { scenario.appProfile = 'writing' })
    await settle()
    check('a cold chat open and a new profile on this connection both keep the same hold', () => {
      assert.equal(opens, 0)
      assert.deepEqual(reads, [['savedrequest']])
    })
    await poll()
    assert.equal(opens, 0)
    job.state = 'succeeded'
    await poll()
    await until('chat player opens after the update', () => side.node.querySelector('iframe'))
    assert.equal(opens, 1)
    assert.deepEqual(scenario.storage.gameJobs, {})
  }
}, {
  name: 'a missed legacy job belongs to no studio until the first receipt',
  initialStorage: { gameJobs: { savedrequest: gameJobs.savedrequest } },
  async body({ act, check, intervals, scenario }) {
    const original = scenario.storage.gameJobs
    const job = { id: 'savedrequest', game: id, kind: 'update', state: 'needsChoice' }
    const timer = () => intervals.find(item => item.ms === 2000)
    const reads = []
    scenario.firstRun = { ...scenario.firstRun, installation: 'home', profile_state: 'owned', state: 'repair' }
    scenario.byMethod['plugin.hermretro.game_jobs'] = () => {
      reads.push(scenario.connectionId)
      return { ok: true, jobs: scenario.connectionId ? [job] : [] }
    }
    await act(async () => timer().fn())
    check('paused repair reconciles once without abandoning another studio’s update', () => {
      assert.equal(reads.length, 1)
      assert.equal(timer(), undefined)
      assert.deepEqual(scenario.storage.gameJobs, original)
      assert.deepEqual(scenario.notices, [])
    })
    await act(async () => { scenario.connectionId = 'original' })
    await act(async () => timer().fn())
    check('the original gateway claims the saved choice and polling stops', () => {
      const entry = scenario.storage.gameJobs.savedrequest
      assert.equal(JSON.parse(entry.scope)[0], 'original')
      assert.equal(entry.awaitingChoice, true)
      assert.equal(timer(), undefined)
      assert.equal(reads.length, 2)
    })
  }
}, {
  name: 'a full shelf miss also keeps an unclaimed update for the original connection',
  initialStorage: { gameJobs: { savedrequest: gameJobs.savedrequest } },
  async body({ act, answered, buildScenario, check, intervals, render, scenario, settle, tab }) {
    const saved = scenario.storage.gameJobs
    buildScenario()
    Object.assign(scenario.storage, { page: 'games', gameJobs: saved })
    scenario.games = answered({ ok: true, games: [], unavailable: [], pending: [] })
    scenario.gameJobs = answered({ ok: true, jobs: [], askedAt: Date.now() })
    await render()
    await settle()
    check('a missing legacy request stops the shelf timer without deleting its record', () => {
      assert.deepEqual(scenario.storage.gameJobs, saved)
      assert.equal(scenario.queries.findLast(item => item.key === 'gameJobs').refetchInterval, false)
    })
    await tab('Build')
    const timer = () => intervals.find(item => item.ms === 2000)
    assert.equal(timer(), undefined)
    await act(async () => { scenario.connectionId = 'original' })
    await settle()
    assert.ok(timer())
  }
}, {
  name: 'a confirmed legacy choice stays with the studio that reported it',
  initialStorage: { gameJobs: { savedrequest: gameJobs.savedrequest } },
  liveQueries: ['player'],
  async body({ act, answered, buildScenario, check, emit, intervals, mount, scenario, settle, until }) {
    const requests = scenario.storage.gameJobs
    buildScenario()
    scenario.storage.gameJobs = requests
    const job = { id: 'savedrequest', game: id, kind: 'update', state: 'needsChoice' }
    const timer = () => intervals.find(item => item.ms === 2000)
    let reads = 0
    scenario.firstRun = { ...scenario.firstRun, installation: 'home', profile_state: 'owned' }
    scenario.byMethod['plugin.hermretro.game_jobs'] = () => {
      reads++
      return { ok: true, jobs: scenario.connectionId ? [] : [job] }
    }
    const initial = timer()
    await act(async () => initial.fn())
    const saved = scenario.storage.gameJobs.savedrequest
    assert.deepEqual(JSON.parse(saved.scope), ['local', JSON.stringify(['local', 'hermretro', 'home', 'verified'])])
    await act(async () => { scenario.connectionId = 'elsewhere' })
    await act(async () => initial.fn())
    check('an empty list from a different connection cannot discard the original choice', () => {
      assert.equal(reads, 1)
      assert.equal(timer(), undefined)
      assert.deepEqual(scenario.storage.gameJobs.savedrequest, saved)
    })
    await act(async () => { scenario.connectionId = null })
    await act(async () => timer().fn())
    assert.equal(reads, 2)
    assert.deepEqual(scenario.storage.gameJobs.savedrequest, saved)
    const game = { id, title: 'Comet Drift', state: 'ready', webExport: true, rom: { sha256: 'a'.repeat(64), size: 32768 } }
    scenario.gameBuildStatus = answered({ ok: true, game })
    let opens = 0
    scenario.byMethod['plugin.hermretro.player'] = () => {
      opens++
      return { url: 'http://127.0.0.1:4567/tok/game/index.html', romSha256: game.rom.sha256 }
    }
    await act(async () => emit({ type: 'tool.complete', session_id: 'other', payload: {
      tool_id: 'present', name: 'chromatic_present_game', args: {},
      result: { ok: true, studio: { gameId: id, title: game.title, presentedAt: 1 } }
    } }))
    await settle()
    const side = await mount({ render: scenario.workspaces[0].options.render })
    const frame = () => side.node.querySelector('iframe')
    await until('the game can play while waiting for a choice', frame)
    const playing = frame()
    await act(async () => { scenario.appProfile = 'writing' })
    await settle()
    assert.ok(frame() === playing)
    await act(async () => timer().fn())
    await settle()
    check('an unanswered choice never interrupts a live chat player across profile discovery', () => {
      assert.ok(frame() === playing)
      assert.equal(opens, 1)
      assert.equal(timer(), undefined)
    })
  }
}, {
  name: 'reopen on Emulator during a pending update',
  initialStorage: { gameJobs },
  liveQueries: ['player'],
  async body({ act, answered, buildScenario, check, dom, intervals, render, scenario, until }) {
    buildScenario()
    Object.assign(scenario.storage, { page: 'emulator', emulatorGame: id, gameJobs })
    const rom = { sha256: 'a'.repeat(64), size: 32768 }
    const game = { id, title: 'Comet Drift', state: 'ready', webExport: true, rom }
    scenario.games = answered({ ok: true, games: [game], unavailable: [], pending: [] })
    scenario.gameBuildStatus = answered({ ok: true, game })
    let opens = 0
    scenario.byMethod['plugin.hermretro.player'] = () => {
      opens++
      return { url: 'http://127.0.0.1:4567/tok/game/index.html', romSha256: rom.sha256 }
    }
    const job = { id: 'savedrequest', game: id, kind: 'update', state: 'running' }
    const reads = []
    scenario.byMethod['plugin.hermretro.game_jobs'] = params => {
      reads.push(params.ids)
      return { ok: true, jobs: [{ ...job }] }
    }
    const timers = () => intervals.filter(item => item.ms === 2_000)
    const visibility = state => act(async () => {
      const doc = dom.window.document
      Object.defineProperty(doc, 'visibilityState', { configurable: true, value: state })
      doc.dispatchEvent(new dom.window.Event('visibilitychange'))
    })
    await render()
    const [timer] = timers()
    assert.equal(timers().length, 1)
    await visibility('hidden')
    await act(async () => timer.fn())
    check('a hidden studio releases the timer and ignores a queued callback', () => {
      assert.equal(timers().length, 0)
      assert.deepEqual(reads, [])
    })
    await visibility('visible')
    check('returning checks the held game and interrupted export in one read', () => {
      assert.deepEqual(reads, [['savedrequest', 'background']])
      assert.equal(timers().length, 1)
      assert.equal(scenario.storage.gameJobs.background, undefined)
      assert.match(scenario.notices.at(-1).message, /Connection lost/)
    })
    check('restoring the Emulator tab does not open a game mid-swap', () => assert.equal(opens, 0))
    job.state = 'succeeded'
    await act(async () => timers()[0].fn())
    assert.deepEqual(reads.at(-1), ['savedrequest'])
    assert.equal(timers().length, 0)
    await until('reconciliation unblocks the cold open', () => dom.window.document.querySelector('.cs-rp-stage iframe'))
    check('a restored update opens the new save revision exactly once', () => {
      assert.equal(opens, 1)
      assert.deepEqual(scenario.storage.gameJobs, {})
    })
  }
}])
