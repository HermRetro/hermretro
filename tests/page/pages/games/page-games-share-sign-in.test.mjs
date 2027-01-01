import assert from 'node:assert/strict'
import { libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

const COMMAND = '/tools/gh auth login --hostname github.com --web'
const WAITING = { ok: true, state: 'waiting', code: 'AB12-CD34', url: 'https://github.com/login/device' }
const KEY = 'githubSignIn'

async function open(h) {
  const { answered, buildScenario, click, ctx, dom, holdTimers, mount, page, scenario, settle, until } = h
  const games = libraryGames(1000).slice(0, 2)
  buildScenario({ selected: games[0].id })
  scenario.storage.page = 'games'
  scenario.games = answered({ ok: true, games: games.map(game => ({ ...game, published: true })), pending: [], device: { hardwareEnabled: false } })
  scenario.gameJobs = answered({ ok: true, jobs: [] })
  const opened = []
  ctx.os.openExternal = async url => { opened.push(url); return !state.browserless }
  const calls = []
  const state = { signedIn: false, start: { ok: true, signIn: 'handle-1' }, status: { ok: true, state: 'waiting' }, cancel: { ok: true } }
  scenario.byMethod['plugin.hermretro.game_share_setup'] = params => {
    calls.push(params)
    if (params.action === 'status') return { ok: true, git: true, gh: true, loginCommand: COMMAND, accounts: state.signedIn ? ['ada'] : [] }
    return { signIn: state.start, signInStatus: state.status, cancelSignIn: state.cancel }[params.action]
  }
  scenario.byMethod['plugin.hermretro.game_share'] = params => {
    calls.push(params)
    const answer = {
      ok: state.signedIn, warnings: [], manifest: [{ path: 'build/game.gbc', size: 1 }], rom: 'build/game.gbc', version: '1.0.1',
      blocking: !state.signedIn ? [{ code: 'GH_SIGNED_OUT', message: 'The GitHub CLI is not signed in to github.com.' }]
        : ['private', 'current'].includes(params.visibility) ? [] : [{ code: 'REPO_PRIVATE', message: 'ada/comet is private.' }],
      published: { version: '1.0.0', repo: 'ada/comet', source: true, commit: 'a'.repeat(40) },
      github: state.signedIn ? { signedIn: true, login: 'ada' } : { signedIn: false },
      repo: { name: 'ada/comet', ...(state.signedIn && { state: 'occupied', visibility: 'private' }) }, licenses: ['MIT'], licence: 'MIT', copyright: 'Ada'
    }
    return state.held ? state.held.promise.then(() => answer) : answer
  }
  const clock = holdTimers(300)
  await mount(page)
  await settle()
  const panel = () => dom.window.document.querySelector('.cs-share')
  const count = action => calls.filter(call => call.action === action).length
  const setup = () => panel().querySelector('.cs-share-setup')
  const press = async (label, scope = setup()) => {
    await click(label, scope)
    await settle()
  }
  const share = index => press('Share', [...dom.window.document.querySelectorAll('.cs-gcard')].find(card => card.textContent.includes(games[index].title)))
  const poll = async () => {
    const reads = count('signInStatus')
    await clock.fire()
    await until('the next status was read', () => count('signInStatus') > reads)
    await settle()
  }
  const button = label => [...setup().querySelectorAll('button')].find(node => node.textContent === label)
  return { button, calls, clock, count, opened, panel, poll, press, scenario, setup, share, state }
}

await runScenarios([
  {
    name: 'share-sign-in-background',
    body: async h => {
      const { clock, count, poll, press, share, state } = await open(h)
      const doc = h.dom.window.document
      const visibility = async value => {
        Object.defineProperty(doc, 'visibilityState', { configurable: true, value })
        await h.act(async () => doc.dispatchEvent(new h.dom.window.Event('visibilitychange')))
        await h.settle()
      }
      await share(0)
      await press('Sign in')
      const before = count('signInStatus')
      await visibility('hidden')
      await clock.fire()
      assert.equal(count('signInStatus'), before)
      state.status = null
      await visibility('visible')
      assert.equal(count('signInStatus'), before + 1)
      await poll()
      assert.ok(clock.delays().includes(4000))
      state.status = WAITING
      await poll()
      assert.ok(clock.delays().includes(2000))
      await press('Cancel')
      await visibility('visible')
      assert.equal(count('signInStatus'), before + 3)
    }
  },
  {
    name: 'share-sign-in-walk',
    body: async h => {
      const { button, calls, clock, count, opened, panel, poll, press, scenario, setup, share, state } = await open(h)
      await share(0)
      h.check('a signed-out dialog offers Sign in, starts nothing and shows no command', () => {
        assert.ok(button('Sign in'))
        assert.doesNotMatch(panel().textContent, /gh auth login/)
        assert.deepEqual(calls.map(call => call.action), ['status', 'review'])
      })
      await press('Sign in')
      h.check('until gh prints the code the button waits for it', () => {
        assert.ok(!button('Sign in'))
        assert.equal(button('Copy code and open GitHub').disabled, true)
        assert.equal(scenario.storage[KEY], 'handle-1')
        assert.equal(calls.at(-1).signIn, 'handle-1')
        assert.ok(clock.delays().includes(300))
      })
      state.status = WAITING
      await poll()
      h.check('the code shows once gh has printed it, and is read less often from then', () => {
        assert.equal(setup().querySelector('code').textContent, 'AB12-CD34')
        assert.ok(clock.delays().includes(2000) && !clock.delays().includes(300))
      })
      await press('Copy code and open GitHub')
      h.check('one button copies the code and opens GitHub', () => {
        assert.deepEqual(scenario.clipboard, ['AB12-CD34'])
        assert.deepEqual(opened, ['https://github.com/login/device'])
        assert.deepEqual(scenario.notices, [])
      })
      state.browserless = true
      await press('Copy code and open GitHub')
      h.check('a browser that does not open leaves the address', () => {
        assert.deepEqual(scenario.notices.splice(0).map(notice => notice.message), ['https://github.com/login/device'])
      })
      state.status = null
      await poll()
      h.check('an unanswered read keeps the code and reads again', () => {
        assert.equal(setup().querySelector('code').textContent, 'AB12-CD34')
        assert.ok(clock.delays().includes(2000))
      })
      state.status = { ok: true, state: 'done', plainText: false }
      state.signedIn = true
      const [statuses, reviews] = [count('status'), count('review')]
      state.held = Promise.withResolvers()
      await poll()
      h.check('while GitHub is asked again there is no account to choose', () => {
        assert.match(panel().textContent, /Checking…/)
        assert.ok(!panel().querySelector('[aria-label=Account]'))
      })
      await h.act(async () => state.held.resolve())
      await h.settle()
      h.check('a finished sign-in asks GitHub once more and shows the repository', () => {
        assert.equal(setup(), null)
        assert.match(panel().textContent, /Private repository.*Prepare update/)
        assert.doesNotMatch(panel().textContent, /is private/)
        assert.deepEqual([count('status'), count('review')], [statuses + 1, reviews + 1])
        assert.equal(scenario.storage[KEY], null)
        assert.deepEqual(scenario.notices, [])
        assert.ok(!clock.delays().includes(2000))
      })
    }
  },
  {
    name: 'share-sign-in-resumes',
    body: async h => {
      const { button, clock, count, poll, press, scenario, setup, share, state } = await open(h)
      state.status = WAITING
      await share(0)
      await press('Sign in')
      await h.tab('Build')
      const reads = count('signInStatus')
      await clock.fire()
      h.check('a closed dialog reads nothing', () => assert.equal(count('signInStatus'), reads))
      await h.tab('Games')
      await h.settle()
      await share(1)
      h.check("another game's Share shows the same sign-in", () => {
        assert.equal(setup().querySelector('code').textContent, 'AB12-CD34')
        assert.equal(count('signIn'), 1)
      })
      scenario.storage[KEY] = 'handle-2'
      state.status = { ok: true, state: 'gone' }
      await poll()
      h.check('one taken over by another window goes back to Sign in and leaves the other its handle', () => {
        assert.ok(button('Sign in'))
        assert.doesNotMatch(setup().textContent, /AB12|gh auth login/)
        assert.equal(scenario.storage[KEY], 'handle-2')
      })
    }
  },
  {
    name: 'share-sign-in-cancel',
    body: async h => {
      const { button, calls, count, press, scenario, setup, share, state } = await open(h)
      state.status = WAITING
      await share(0)
      await press('Sign in')
      state.cancel = { ok: false, error: 'Connection lost.' }
      await press('Cancel sign-in')
      h.check('a cancel that did not arrive keeps the code and says so', () => {
        assert.match(setup().textContent, /AB12-CD34.*Connection lost/)
      })
      state.cancel = { ok: true }
      const reviews = count('review')
      await press('Cancel sign-in')
      h.check('Cancel sign-in ends the sign-in by its handle and asks GitHub again', () => {
        assert.equal(calls.findLast(call => call.action === 'cancelSignIn').signIn, 'handle-1')
        assert.equal(count('review'), reviews + 1)
        assert.ok(button('Sign in'))
        assert.doesNotMatch(setup().textContent, /AB12|gh auth login|Connection lost/)
        assert.equal(scenario.storage[KEY], null)
      })
    }
  },
  {
    name: 'share-sign-in-failure',
    body: async h => {
      const { button, count, panel, poll, press, scenario, setup, share, state } = await open(h)
      await share(0)
      state.start = { ok: false, code: 'GITHUB_UNAVAILABLE', error: 'GitHub could not be reached.' }
      await press('Sign in')
      h.check('one that could not start says why and shows the command', () => {
        assert.equal(setup().querySelector('[role=alert]').textContent, 'GitHub could not be reached.')
        assert.equal(setup().querySelector('code').textContent, COMMAND)
        assert.ok(button('Sign in'))
      })
      state.start = { ok: true, signIn: 'handle-1' }
      await press('Sign in')
      h.check('starting again clears the failure', () => assert.doesNotMatch(setup().textContent, /gh auth login|could not be reached/))
      state.status = { ok: true, state: 'failed', plainText: false }
      const reviews = count('review')
      await poll()
      h.check('a failed sign-in asks GitHub again and shows the command beside Sign in', () => {
        assert.equal(count('review'), reviews + 1)
        assert.equal(setup().querySelector('[role=alert]').textContent, 'Sign-in failed.')
        assert.equal(setup().querySelector('code').textContent, COMMAND)
        assert.ok(button('Sign in'))
      })
      const refused = { ok: false, code: 'NOT_STUDIO', error: 'Open the studio.' }
      for (const before of [{ ok: true, state: 'waiting' }, WAITING]) {
        state.status = before
        await press('Sign in')
        state.status = refused
        await poll()
        h.check(`a refused read ${before.code ? 'after' : 'before'} the code says why and offers the command`, () => {
          assert.equal(setup().querySelector('[role=alert]').textContent, 'Open the studio.')
          assert.equal(setup().querySelector('code').textContent, COMMAND)
          assert.ok(button('Sign in'))
        })
        state.status = WAITING
        await h.tab('Build')
        await h.tab('Games')
        await h.settle()
        await share(0)
        h.check('reopening Share after it shows the same sign-in', () => {
          assert.equal(setup().querySelector('code').textContent, 'AB12-CD34')
          assert.equal(scenario.storage[KEY], 'handle-1')
        })
        await press('Cancel sign-in')
      }
      state.status = { ok: true, state: 'done', plainText: true }
      state.signedIn = true
      await press('Sign in')
      h.check('a login stored in plain text is notified once', () => {
        assert.match(panel().textContent, /Prepare update/)
        assert.deepEqual(scenario.notices, [{ kind: 'warning', message: 'GitHub CLI saved your login in plain text.' }])
      })
    }
  },
  {
    name: 'share-sign-in-already',
    body: async h => {
      const { count, panel, press, scenario, setup, share, state } = await open(h)
      await share(0)
      state.start = { ok: true, signedIn: true }
      state.signedIn = true
      await press('Sign in')
      h.check('an account already active goes on to the repository', () => {
        assert.equal(setup(), null)
        assert.match(panel().textContent, /Prepare update/)
        assert.equal(count('signInStatus'), 0)
        assert.equal(scenario.storage[KEY], null)
      })
    }
  }
])
