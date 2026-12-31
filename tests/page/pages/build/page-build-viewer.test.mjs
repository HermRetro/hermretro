import assert from 'node:assert/strict'
import { mock } from 'node:test'

import { frogPost } from '../../frog-post-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-viewer',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, key, mount, page, scenario, settle, typeInto }) => {
      const game = 'fff666fff666'
      const projectRoot = '/home/u/games/FrogPost'
      const sprite = `${projectRoot}/assets/sprites/frog.png`
      const newt = `${projectRoot}/assets/sprites/newt.png`
      const pond = `${projectRoot}/assets/backgrounds/pond.png`
      const cave = `${projectRoot}/assets/backgrounds/cave.png`
      const toad = `${projectRoot}/assets/sprites/toad.png`
      const pondScene = `${projectRoot}/assets/backgrounds/pond_scene.png`
      const caveScene = `${projectRoot}/assets/backgrounds/cave_scene.png`
      const scenes = [
        { id: 'pond', name: 'Pond', background: pondScene, actors: [{ sprite }, { sprite: newt }] },
        { id: 'cave', name: 'Pond', background: caveScene, actors: [{ sprite }] }
      ]
      const piece = (path, name, kind) => ({ path, name, kind, modifiedAt: 1 })
      let project = [piece(sprite, 'Frog', 'sprite'), piece(newt, 'Newt', 'sprite'), piece(pond, 'Pond', 'background'), piece(cave, 'Cave', 'background')]
      const dataUrl = 'data:image/png;base64,AA=='
      const imagePrototype = dom.window.HTMLImageElement.prototype
      const imageSrc = Object.getOwnPropertyDescriptor(imagePrototype, 'src')

      // jsdom does not decode image data. Signal load so the popup draws its normal stage.
      Object.defineProperties(imagePrototype, {
        src: { ...imageSrc, set(value) { imageSrc.set.call(this, value); queueMicrotask(() => this.onload?.()) } },
        naturalWidth: { get: () => 16 },
        naturalHeight: { get: () => 16 }
      })
      dom.window.HTMLCanvasElement.prototype.getContext = () => null

      buildScenario({ selected: game })
      scenario.games = answered({
        games: [{ id: game, title: 'Frog Post', source: true, projectRoot, kind: 'gbstudio', state: 'ready',
          rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-frog' } }],
        device: { hardwareEnabled: false, skipped: true }
      })
      scenario.byMethod['session.resume'] = params => ({
        session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
          { role: 'user', content: 'Draw a frog.', timestamp: 1000 },
          { role: 'assistant', content: `MEDIA:${sprite}`, timestamp: 1001 }
        ]
      })
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: project })
      const requests = []
      scenario.byMethod['plugin.hermretro.asset'] = ({ path, version }) => (requests.push({ path, version }), { ok: true, path, name: path.split('/').at(-1), kind: path.includes('/sprites/') ? 'sprite' : 'background', width: 16, height: 16, versionId: '1', dataUrl })
      const frames = [[{ sliceX: 0 }], [{ sliceX: 8 }]]
      const versions = [{ id: '1', current: true }]
      scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => path === sprite
        ? { ok: true, path, kind: 'sprite', versions, scenes, sprite: { name: 'Frog', id: 'frog', canvasWidth: 16, canvasHeight: 16, animSpeed: 5,
            animations: ['Idle right', 'Idle left', 'Walk right', 'Walk left'].map((name, slot) => ({ slot, name, frames })) } }
        : path === newt
          ? { ok: true, path, kind: 'sprite', versions, scenes: [], sprite: { name: 'Newt', id: 'newt', canvasWidth: 16, canvasHeight: 16, animations: [{ slot: 0, name: 'Idle', frames: [frames[0]] }] } }
          : { ok: true, path, kind: 'background', versions, scenes: [] }

      const view = await mount(page)
      await settle()
      const opener = view.node.querySelector('button[aria-label="Look closer at frog.png"]')
      assert.ok(opener)
      mock.timers.enable({ apis: ['setInterval'] })
      try {
        await act(async () => opener.click())
        await settle()
        const dialog = view.node.querySelector('[role="dialog"]')
        const active = () => dom.window.document.activeElement
        const text = selector => dialog.querySelector(selector)?.textContent ?? null
        const pressed = scope => [...dialog.querySelectorAll(`${scope} [aria-pressed="true"]`)].filter(node => !node.closest('.cs-v-states')).map(node => node.textContent)
        const zoom = () => text('.cs-v-float.br [title="Fit"]')
        const sceneLoads = () => requests.map(request => request.path).filter(path => path.endsWith('_scene.png'))
        check('the popup takes focus when it opens', () => assert.ok(active() === dialog))
        check('the list shows the game’s pieces by kind, the sprite open on its liveliest state', () => {
          assert.deepEqual([...dialog.querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['Sprites', 'Backgrounds'])
          assert.deepEqual([...dialog.querySelectorAll('.cs-v-row')].map(node => node.textContent), ['Frog2', 'Idle', 'Walk', 'Newt', 'Pond', 'Cave'])
          assert.equal(text('.cs-v-row.on'), 'Walk')
          assert.equal(text('.cs-v-crumb'), 'Sprites / Frog')
          assert.equal(text('.cs-v-name'), 'Frog Walk')
        })
        check('a sprite with directions and backgrounds offers its views and directions', () => {
          assert.deepEqual([...dialog.querySelectorAll('.cs-v-views > :not(.cs-v-states) button')].map(node => node.textContent), ['Alone', 'On a background', 'In game', 'Right', 'Left'])
          assert.deepEqual(pressed('.cs-v-views'), ['Alone', 'Right'])
          assert.equal(dom.window.getComputedStyle(dialog.querySelector('.cs-v-states')).display, 'none', 'the compact state picker is for narrow popups')
        })
        check('it animates at the game’s speed', () => assert.equal(text('.cs-v-tag'), 'Frame 1 / 2'))
        await act(async () => mock.timers.tick(100))
        check('the frame advances', () => assert.equal(text('.cs-v-tag'), 'Frame 2 / 2'))

        await key('keydown', 'n', dialog)
        await typeInto(dialog.querySelector('.cs-v-input'), 'Bigger eyes')
        await act(async () => mock.timers.tick(100))
        check('typing in the box while the sprite animates keeps the focus and the draft', () => {
          assert.equal(text('.cs-v-tag'), 'Frame 1 / 2')
          assert.ok(active() === dialog.querySelector('.cs-v-input'))
          assert.equal(dialog.querySelector('.cs-v-input').value, 'Bigger eyes')
        })
        await key('keydown', 'Escape', dialog.querySelector('.cs-v-input'))

        for (const button of [dialog.querySelector('[aria-label="Close"]'), dialog.querySelector('[aria-label="Next frame"]')]) {
          await act(async () => button.focus())
          const space = new dom.window.KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true })

          await act(async () => button.dispatchEvent(space))
          check(`Space keeps its own meaning on ${button.getAttribute('aria-label')}`, () => assert.equal(space.defaultPrevented, false))
        }

        await act(async () => dialog.focus())
        await key('keydown', ' ', dialog)
        check('Space pauses', () => assert.ok(dialog.querySelector('[aria-label="Play"]')))
        await key('keydown', 'ArrowRight', dialog)
        check('→ steps a frame', () => assert.equal(text('.cs-v-tag'), 'Frame 2 / 2'))
        const scrubber = dialog.querySelector('[role=slider]')
        await act(() => scrubber.focus())
        await key('keydown', 'Home', scrubber)
        check('the slider is a tab stop and Home seeks rather than changing pieces', () => {
          assert.equal(scrubber.tabIndex, 0)
          assert.equal(scrubber.getAttribute('aria-valuenow'), '1')
          assert.equal(text('.cs-v-name'), 'Frog Walk')
        })
        await key('keydown', 'ArrowUp', scrubber)
        await key('keydown', 'ArrowRight', scrubber)
        check('arrow seeking stays within the animation and pauses playback', () => {
          assert.equal(scrubber.getAttribute('aria-valuenow'), '2')
          assert.ok(dialog.querySelector('[aria-label="Play"]'))
          assert.equal(text('.cs-v-name'), 'Frog Walk')
        })
        await key('keydown', 'ArrowLeft', scrubber)
        await key('keydown', 'End', scrubber)
        assert.equal(text('.cs-v-name'), 'Frog Walk')
        assert.equal(scrubber.getAttribute('aria-valuenow'), '2')
        await click('Idle', dialog.querySelector('.cs-v-list'))
        await click('Left', dialog.querySelector('.cs-v-views'))
        check('a state row and a direction pick the animation', () => {
          assert.equal(text('.cs-v-name'), 'Frog Idle')
          assert.deepEqual(pressed('.cs-v-views'), ['Alone', 'Left'])
        })
        await click('Walk', dialog.querySelector('.cs-v-states'))
        check('the compact state picker picks a state too', () => {
          assert.equal(text('.cs-v-name'), 'Frog Walk')
          assert.equal(text('.cs-v-states [aria-pressed="true"]'), 'Walk')
        })

        await key('keydown', '+', dialog)
        check('+ zooms in', () => assert.equal(zoom(), '2×'))

        await key('keydown', 'b', dialog)
        check('B shows the sprite on the first background, with the others to pick', () => {
          assert.equal(zoom(), '1×', 'a view switch starts at Fit')
          assert.ok(dialog.querySelector('.cs-v-screen canvas'))
          assert.deepEqual([...dialog.querySelectorAll('.cs-v-bg')].map(node => node.textContent), ['Pond', 'Cave'])
          assert.deepEqual(pressed('.cs-v-bgs'), ['Pond'])
          assert.ok(!dialog.querySelector('.cs-v-tag'), 'no frame tag or playback bar on a background')
        })
        for (let i = 0; i < 8; i++) await key('keydown', '+', dialog)
        check('the animated background stays at 160×144 pixels even at maximum zoom', () => {
          const canvas = dialog.querySelector('.cs-v-screen canvas')
          assert.equal(zoom(), '16×')
          assert.deepEqual([canvas.width, canvas.height], [160, 144])
          assert.equal(canvas.style.width, '2560px')
        })
        await click('Cave', dialog.querySelector('.cs-v-bgs'))
        check('another background can be picked', () => assert.deepEqual(pressed('.cs-v-bgs'), ['Cave']))
        await key('keydown', 'B', dialog)
        check('B again shows it alone', () => assert.deepEqual(pressed('.cs-v-views').slice(0, 1), ['Alone']))

        check('no scene loads before In game', () => assert.deepEqual(sceneLoads(), []))
        await click('In game', dialog.querySelector('.cs-v-views'))
        await settle()
        check('In game picks among the scenes that use it, loading the first', () => {
          assert.deepEqual(pressed('.cs-v-views'), ['In game', 'Pond'])
          assert.ok(dialog.querySelector('.cs-v-stage canvas'))
          assert.deepEqual(sceneLoads(), [pondScene])
        })
        await act(async () => dialog.querySelectorAll('.cs-v-views > .cs-v-seg:last-child button')[1].click())
        await settle()
        check('a scene with the same name as another can be picked, and loads its own background', () => {
          assert.deepEqual([...dialog.querySelectorAll('.cs-v-views > .cs-v-seg:last-child button')].map(node => node.getAttribute('aria-pressed')), ['false', 'true'])
          assert.deepEqual(sceneLoads(), [pondScene, caveScene])
        })
        await act(async () => {
          emit({ type: 'message.start', session_id: 'rt-of-st-frog' })
          emit({ type: 'message.complete', session_id: 'rt-of-st-frog', payload: { text: 'Redrew the cave.' } })
        })
        await settle()
        check('when a turn ends, the scene is drawn from its pictures again', () => assert.deepEqual(sceneLoads(), [pondScene, caveScene, caveScene]))

        await key('keydown', 'ArrowDown', dialog)
        await settle()
        check('↓ goes to the next piece', () => {
          assert.equal(text('.cs-v-name'), 'Newt')
          assert.equal(text('.cs-v-row.on'), 'Newt')
          assert.ok(!dialog.querySelector('.cs-v-tag'), 'a still sprite has no frames to show')
        })
        await key('keydown', 'ArrowDown', dialog)
        await settle()
        check('a background shows under its kind', () => {
          assert.equal(text('.cs-v-crumb'), 'Backgrounds')
          assert.equal(text('.cs-v-name'), 'Pond')
        })
        await key('keydown', 'ArrowRight', dialog)
        await settle()
        check('→ goes to the next piece where there are no frames', () => assert.equal(text('.cs-v-name'), 'Cave'))
        await key('keydown', 'ArrowUp', dialog)
        await settle()
        check('↑ goes back', () => assert.equal(text('.cs-v-name'), 'Pond'))
        check('the hints say what the keys do here', () => {
          assert.deepEqual([...dialog.querySelectorAll('.cs-v-keys > span')].map(node => node.textContent), ['↑ ↓Pieces', '← →Pieces', '+ −Zoom', 'NChange', 'EscClose'])
        })

        await act(() => dialog.querySelector('.cs-v-row.on').focus())
        await key('keydown', 'Home', active())
        await settle()
        check('Home focuses the selected first piece, including its expanded sprite state', () => {
          assert.ok(active() === dialog.querySelector('.cs-v-row.on'))
          assert.match(text('.cs-v-name'), /Frog/)
          assert.equal(dialog.querySelector('.cs-v-input').value, 'Bigger eyes')
        })
        await key('keydown', 'End', active())
        await settle()
        check('End follows the last piece instead of leaving focus on the old row', () => {
          assert.ok(active() === dialog.querySelector('.cs-v-row.on'))
          assert.equal(text('.cs-v-name'), 'Cave')
        })
        await key('keydown', 'ArrowUp', active())
        await settle()
        await key('keydown', 'n', dialog)
        const input = dialog.querySelector('.cs-v-input')
        check('N goes to the change box', () => assert.ok(active() === input))
        assert.equal(input.value, '', 'an unsent change stays with its picture')
        await typeInto(input, 'More reeds')
        await key('keydown', 'Escape', input)
        check('Escape in the box leaves it, and the popup stays open', () => {
          assert.ok(active() !== input)
          assert.ok(view.node.querySelector('[role="dialog"]'))
        })
        await key('keydown', 'Escape', dialog)
        check('Escape closes the popup and gives focus back to what opened it', () => {
          assert.ok(view.node.querySelector('[role="dialog"]') === null)
          assert.ok(active() === opener)
        })

        await act(async () => opener.click())
        const composer = view.node.querySelector('textarea[aria-label="Message Hermes"]')
        await act(async () => composer.focus())
        await key('keydown', 'Escape', composer)
        check('closing the popup keeps focus already moved outside it', () => {
          assert.ok(view.node.querySelector('[role="dialog"]') === null)
          assert.ok(active() === composer)
        })
      } finally {
        await view.close()
        mock.timers.reset()
      }

      project = [piece(sprite, 'Frog', 'sprite'), piece(toad, 'Toad', 'sprite')]
      const listed = new Map()
      globalThis.IntersectionObserver = class {
        constructor(callback) { this.callback = callback }
        observe(node) {
          listed.set(node, this.callback)
          queueMicrotask(() => this.callback([{ target: node, isIntersecting: !node.closest('.cs-v-list') }]))
        }
        unobserve() {}
        disconnect() {}
      }
      dom.window.IntersectionObserver = globalThis.IntersectionObserver
      const bare = await mount(page)
      await settle()
      await act(async () => bare.node.querySelector('button[aria-label="Look closer at frog.png"]').click())
      await settle()
      check('a game with no backgrounds offers no On a background', () => {
        assert.deepEqual([...bare.node.querySelectorAll('.cs-v-views .cs-v-seg:first-child button')].map(node => node.textContent), ['Alone', 'In game'])
        assert.ok(!bare.node.querySelector('.cs-v-keys').textContent.includes('Background'))
      })
      check('a list row out of view loads no picture', () => assert.ok(!requests.some(request => request.path === toad)))
      const toadRow = [...bare.node.querySelectorAll('.cs-v-row')].find(node => node.textContent === 'Toad')
      const scrollTo = isIntersecting => act(async () => listed.get(toadRow)([{ target: toadRow, isIntersecting }]))
      await scrollTo(true)
      await settle()
      check('a row coming into view shows its picture', () => assert.ok(toadRow.querySelector('img')))
      await scrollTo(false)
      check('a row leaving view lets its picture go and keeps its name', () => {
        assert.ok(!toadRow.querySelector('img'))
        assert.equal(toadRow.textContent, 'Toad')
      })
      await bare.close()
    }
  },
  {
    name: 'page-build-viewer-recovery',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
      const game = frogPost({ session: { storedId: 'st-retry' } })
      const sprite = game.projectRoot + '/assets/sprites/stork.png'
      const pond = game.projectRoot + '/assets/backgrounds/pond.png'
      const actor = game.projectRoot + '/assets/sprites/actor.png'
      const image = dom.window.HTMLImageElement.prototype
      const src = Object.getOwnPropertyDescriptor(image, 'src')
      Object.defineProperty(image, 'src', {
        ...src,
        set(value) {
          src.set.call(this, value)
          queueMicrotask(() => value.endsWith('AQ==') ? this.onerror?.() : this.onload?.())
        }
      })
      dom.window.HTMLCanvasElement.prototype.getContext = () => null
      buildScenario({ selected: game.id })
      scenario.games = answered({ games: [game] })
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-retry', running: false, messages: [
        { role: 'user', content: 'Draw a bird.', timestamp: 1000 },
        { role: 'assistant', content: 'MEDIA:' + sprite, timestamp: 1001 }
      ] })
      let lists = 0, details = 0
      const reads = new Map()
      scenario.byMethod['plugin.hermretro.assets'] = () => ++lists === 1 ? { ok: false } : {
        ok: true, assets: [{ path: pond, kind: 'background', name: 'Pond', modifiedAt: 1 }]
      }
      scenario.byMethod['plugin.hermretro.asset_info'] = () => ++details === 1 ? { ok: false } : {
        ok: true, kind: 'sprite', versions: [{ id: '1', current: true }],
        sprite: { canvasWidth: 16, canvasHeight: 16, animations: [] },
        scenes: [{ name: 'Lake', background: pond, actors: [{ sprite: actor }] }]
      }
      scenario.byMethod['plugin.hermretro.asset'] = ({ path }) => {
        const n = (reads.get(path) ?? 0) + 1
        reads.set(path, n)
        if (path === pond && n === 1) return { ok: false }
        const data = path === actor && n === 1 ? 'AQ==' : 'AA=='
        return { ok: true, path, name: path.split('/').at(-1), kind: path === pond ? 'background' : 'sprite', versionId: '1', dataUrl: 'data:image/png;base64,' + data }
      }
      const view = await mount(page)
      await settle()
      await act(async () => view.node.querySelector('button[aria-label="Look closer at stork.png"]').click())
      await settle()
      const viewer = view.node.querySelector('.cs-v')
      const field = () => viewer.querySelector('.cs-v-input')
      const status = () => viewer.querySelector('.cs-v-main > [role=status]:not(.cs-v-failure)')
      check('listing retry is outside the hidden narrow sidebar, separate from unavailable details', () => {
        assert.match(status().textContent, /Retry/)
        assert.match(viewer.querySelector('.cs-v-failure').textContent, /Details unavailable/)
        assert.ok(field().disabled)
      })
      await act(() => status().querySelector('button').focus())
      await click('Retry', status())
      assert.ok(dom.window.document.activeElement === viewer)
      await act(() => viewer.querySelector('.cs-v-failure button').focus())
      await click('Retry', viewer.querySelector('.cs-v-failure'))
      check('retrying returns the keyboard to the open viewer', () => assert.ok(dom.window.document.activeElement === viewer))
      await settle()
      assert.ok(!field().disabled)
      await typeInto(field(), 'Longer beak')
      await click('On a background', viewer)
      await settle()
      check('a failed backdrop offers retry in the stage', () => assert.match(viewer.querySelector('.cs-v-stage').textContent, /Background unavailable/))
      await click('Retry', viewer.querySelector('.cs-v-stage'))
      await settle()
      assert.ok(viewer.querySelector('.cs-v-screen canvas'))
      await click('In game', viewer)
      await settle()
      check('an undecodable actor never silently disappears from the scene', () => assert.match(viewer.querySelector('.cs-v-stage').textContent, /Scene incomplete/))
      await click('Retry', viewer.querySelector('.cs-v-stage'))
      await settle()
      check('only the failed scene file is retried and the draft remains', () => {
        assert.ok(viewer.querySelector('.cs-v-stage canvas'))
        assert.equal(field().value, 'Longer beak')
        assert.equal(reads.get(actor), 2)
        assert.equal(reads.get(pond), 3)
        assert.equal(reads.get(sprite), 1)
        assert.equal(details, 2)
        assert.equal(lists, 2)
      })
      await view.close()
    }
  },
  {
    name: 'page-build-viewer-change',
    body: async ({ act, answered, buildScenario, check, click, emit, holdTimers, key, mount, page, scenario, settle, typeInto }) => {
      const id = 'fff666fff666'
      const root = '/home/u/games/FrogPost'
      const first = `${root}/assets/ui/frame.png`
      const second = `${root}/assets/ui/icons.png`
      const session = 'rt-of-st-frog'
      const publish = (type, payload = {}) => act(async () => emit({ type, session_id: session, payload }))

      holdTimers()
      buildScenario({ selected: id })
      scenario.games = answered({ games: [{ id, title: 'Frog Post', source: true, projectRoot: root, kind: 'gbstudio', state: 'ready',
        session: { storedId: 'st-frog' } }], device: { hardwareEnabled: false, skipped: true } })
      const report = { title: 'Frog Post', changes: [
        { kind: 'changed', text: 'Frame', asset: first }, { kind: 'changed', text: 'Icons', asset: second }
      ] }
      scenario.byMethod['session.resume'] = params => ({ session_id: session, running: false, messages: params.omit_messages ? [] : [
        { role: 'user', content: 'Edit the pictures', timestamp: 1000 },
        { role: 'assistant', content: '', timestamp: 1001, tool_calls: [{ id: 'r1', function: { name: 'chromatic_build_report', arguments: JSON.stringify(report) } }] },
        { role: 'tool', tool_call_id: 'r1', timestamp: 1005, content: JSON.stringify({ ok: true, report, reportedAt: 1_004_000 }) },
        { role: 'assistant', content: 'Done', timestamp: 1010 }
      ] })
      const live = new Map([[first, '2'], [second, '2']])
      const imageRequests = []
      scenario.byMethod['plugin.hermretro.asset'] = ({ path, version, at }) => {
        const versionId = version ?? (at ? '2' : live.get(path))
        imageRequests.push({ path, version, at, versionId })

        return { ok: true, path, kind: 'ui', name: path.split('/').at(-1), width: 16, height: 16, versionId,
          dataUrl: `data:image/png;base64,${Buffer.from(`${path}#${versionId}`).toString('base64')}` }
      }
      const walk = { slot: 0, name: 'Walk', frames: [[{ sliceX: 0 }], [{ sliceX: 8 }]] }
      const jump = { slot: 1, name: 'Jump', frames: [[{ sliceX: 0 }]] }
      let gone = false
      let held = null
      const infoRequests = []
      const describe = ({ path }) => gone && path === first ? { ok: false, code: 'MISSING' } : path === first && live.get(first) !== '2'
        ? { ok: true, path, kind: 'sprite', versions: [{ id: live.get(first), current: true }], sprite: { name: 'Frame', id: 'frame', canvasWidth: 16, canvasHeight: 16, animations: live.get(first) === '3' ? [walk, jump] : [walk] } }
        : { ok: true, path, kind: 'ui', versions: ['2', live.get(path)].map(id => ({ id, current: id === live.get(path) })) }
      scenario.byMethod['plugin.hermretro.asset_info'] = params => {
        infoRequests.push(params.path)
        return held ? held.then(() => describe(params)) : describe(params)
      }
      const submits = []
      let admit
      const receipt = new Promise(resolve => { admit = resolve })
      scenario.byMethod['prompt.submit'] = params => { submits.push(params); return receipt }

      const view = await mount(page)
      const dialog = () => view.node.querySelector('.cs-v')
      const send = () => [...dialog().querySelectorAll('button')].find(button => button.textContent === 'Send')
      const shownPath = () => dialog().querySelector('.cs-v-name').title
      await settle()
      const card = view.node.querySelector('.cs-b-bc')
      await click('Details', card)
      await settle()
      const opener = card.querySelector('.cs-b-bc-changes button[aria-label="Look closer at frame.png"]')
      assert.ok(opener)
      await act(async () => opener.click())
      await settle()
      check('the report\u2019s pictures are this turn\u2019s', () => {
        assert.deepEqual([...dialog().querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['This turn'])
        assert.deepEqual([...dialog().querySelectorAll('.cs-v-row')].map(node => node.textContent), ['frame.png', 'icons.png'])
      })
      await publish('message.start', { turn_id: 'unrelated-turn' })
      check('Send is disabled during an unrelated Build turn', () => assert.equal(send().disabled, true))
      await publish('message.complete', { text: 'Finished the other work.' })
      check('Send is available again after the unrelated turn', () => assert.equal(send().disabled, false))

      await typeInto(dialog().querySelector('.cs-v-input'), 'Redraw the frame')
      await click('Send', dialog())
      check('the change is asked for its own picture, which shows the agent working on it', () => {
        assert.ok(dialog().querySelector('.cs-v-working'))
        assert.equal(submits.length, 1)
        assert.match(submits[0].text, /frame\.png:\nRedraw the frame$/)
      })
      await key('keydown', 'ArrowDown', dialog())
      check('another picture stays reachable, with Send disabled during the change', () => {
        assert.equal(shownPath(), second)
        assert.equal(send().disabled, true)
        assert.ok(!dialog().querySelector('.cs-v-working'))
      })
      await act(async () => admit({ status: 'queued' }))
      await publish('message.start', { turn_id: 'frame-change' })
      await key('keydown', 'Enter', dialog().querySelector('.cs-v-input'))
      check('an admitted change still prevents another one during the turn', () => {
        assert.equal(send().disabled, true)
        assert.equal(submits.length, 1)
      })

      live.set(first, '3')
      await publish('message.complete', { text: 'Redrew the frame.' })
      check('the other picture can be changed again once the turn ends', () => assert.equal(send().disabled, false))
      await key('keydown', 'ArrowUp', dialog())
      await settle()
      check('returning to the changed picture shows its new version', () => {
        assert.equal(shownPath(), first)
        assert.equal(dialog().querySelector('.cs-v-input').value, '', 'the submitted draft cleared while another piece was open')
        assert.ok(imageRequests.some(request => request.path === first && !request.at && !request.version && request.versionId === '3'))
      })
      check('its row in the list shows the new version too', () => {
        assert.equal(dialog().querySelector('.cs-v-row img').src, `data:image/png;base64,${Buffer.from(`${first}#3`).toString('base64')}`)
      })

      await settle()
      await click('Jump', dialog().querySelector('.cs-v-list'))
      check('a state of the redrawn sprite can be picked', () => assert.equal(dialog().querySelector('.cs-v-name').textContent, 'Frame Jump'))
      await typeInto(dialog().querySelector('.cs-v-input'), 'Drop the jump')
      await click('Send', dialog())
      live.set(first, '4')
      await publish('message.start', { turn_id: 'jump-change' })
      await publish('message.complete', { text: 'Dropped the jump.' })
      await settle()
      check('a sprite that loses the picked state falls back to one it still has', () => assert.equal(dialog().querySelector('.cs-v-tag')?.textContent, 'Frame 1 / 2'))

      gone = true
      await key('keydown', 'ArrowDown', dialog())
      await settle()
      check('the current version of a picture can be changed', () => assert.equal(send().disabled, false))
      await key('keydown', 'ArrowUp', dialog())
      await settle()
      check('a picture whose file is gone cannot be changed', () => assert.equal(send().disabled, true))
      gone = false
      await key('keydown', 'Escape', dialog())
      await act(async () => view.node.querySelector('button[aria-label="Look closer at frame.png"]').click())
      await settle()
      check('opened again, the report shows its own version, which cannot be changed', () => {
        assert.equal(send().disabled, true)
        assert.equal(dialog().querySelector('.cs-v-row img').src, `data:image/png;base64,${Buffer.from(`${first}#2`).toString('base64')}`)
      })

      await key('keydown', 'ArrowDown', dialog())
      await settle()
      check('the other picture of the report is still current', () => assert.equal(send().disabled, false))
      let release
      held = new Promise(resolve => { release = resolve })
      const asked = infoRequests.length
      live.set(second, '3')
      await publish('message.start', { turn_id: 'chat-redraw' })
      await publish('message.complete', { text: 'Redrew the icons.' })
      await settle()
      check('when any turn ends, the picture is looked at again, and cannot be changed until the answer comes', () => {
        assert.ok(infoRequests.slice(asked).includes(second))
        assert.equal(send().disabled, true)
      })
      held = null
      await act(async () => release())
      await settle()
      check('a picture redrawn by the turn cannot be changed from its old version', () => assert.equal(send().disabled, true))
      await view.close()
    }
  },
  {
    name: 'page-build-art-card',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle, typeInto }) => {
      const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
      const plan = { all: STAGES, approved: ['brief', 'style'], shown: 'art', questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [] }
      const root = '/home/u/games/FrogPost/assets'
      const piece = (name, kind, modifiedAt = 1) => ({ name, kind, path: `${root}/${kind}/${name}.png`, modifiedAt })
      const frog = piece('Frog', 'sprite', 3000)
      const heron = piece('Heron', 'sprite')
      const pond = piece('Pond', 'background', 3000)
      const cave = piece('Cave', 'background')
      const hud = piece('Hud', 'ui')
      const frames = [[{ sliceX: 0 }], [{ sliceX: 8 }]]
      const frogSprite = {
        name: 'Frog', id: 'frog', canvasWidth: 16, canvasHeight: 16, animSpeed: 7,
        animations: ['Idle right', 'Idle left', 'Hop right', 'Hop left', 'Swim'].map((name, slot) => ({ slot, name, frames: name.startsWith('Idle') ? [frames[0]] : frames }))
      }
      const watched = []
      globalThis.IntersectionObserver = class {
        constructor(callback, options) { this.callback = callback; this.root = options?.root }
        observe(node) { watched.push({ node, callback: this.callback, root: this.root }) }
        unobserve() {}
        disconnect() {}
      }
      const seen = (test, isIntersecting) => act(async () => { for (const entry of watched) if (entry.node.isConnected && test(entry.node)) entry.callback([{ isIntersecting, target: entry.node }]) })
      const show = test => seen(test, true)
      const isCard = node => node.matches('.cs-b-pm-artcard')
      dom.window.HTMLCanvasElement.prototype.getContext = () => null
      const imageSrc = Object.getOwnPropertyDescriptor(dom.window.HTMLImageElement.prototype, 'src')
      Object.defineProperty(dom.window.HTMLImageElement.prototype, 'src', { ...imageSrc, set(value) { imageSrc.set.call(this, value); queueMicrotask(() => this.onload?.()) } })
      const timers = new Map()
      const { setInterval: realSetInterval, clearInterval: realClearInterval } = globalThis
      globalThis.setInterval = (fn, ms, ...rest) => { const id = realSetInterval(fn, ms, ...rest); timers.set(id, ms); return id }
      globalThis.clearInterval = id => { timers.delete(id); realClearInterval(id) }
      const frameTimers = () => [...timers.values()].filter(ms => Math.round(ms) === 133).length

      buildScenario({ selected: 'fff666fff666' })
      scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, stages: plan })], device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: [
        { role: 'user', content: 'Approved: style.', timestamp: 2000 }, { role: 'assistant', content: 'The art is ready.', timestamp: 3100 }] })
      scenario.byMethod['plugin.hermretro.build'] = params => (params.action === 'plan' ? { ok: true, plan } : { ok: true })
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [frog, pond, heron, hud, cave, piece('Cover', 'cover')] })
      scenario.byMethod['plugin.hermretro.asset'] = ({ path }) => ({ ok: true, path, name: path.split('/').at(-1), kind: 'sprite', width: 16, height: 16, versionId: '1', dataUrl: 'data:image/png;base64,AA==' })
      const infos = []
      scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => {
        infos.push(path)
        return { ok: true, path, kind: path.includes('/sprite/') ? 'sprite' : 'background', versions: [{ id: '1', current: true }], scenes: [], ...(path === frog.path ? { sprite: frogSprite } : {}) }
      }

      const view = await mount(page)
      await settle(50)
      const find = selector => view.node.querySelector(selector)
      let top = 0
      Object.defineProperty(find('.cs-b-pm-art-scroll'), 'scrollTop', { configurable: true, get: () => top, set: value => { top = value } })
      const rail = () => Object.fromEntries([...view.node.querySelectorAll('.cs-b-pm-rail [role="tab"]')].map(tab => [tab.firstChild.textContent, Number(tab.lastChild.textContent)]))
      const shown = () => [...find('.cs-b-pm-art-scroll').children].map(node => node.matches('small') ? `# ${node.textContent}` : node.matches('.cs-b-pm-set') ? `set ${node.querySelector('b').firstChild.textContent}` : node.textContent)

      check('the rail counts every category, New and Noted', () => {
        assert.deepEqual(rail(), { All: 5, Sprites: 2, Backgrounds: 2, Interface: 1, New: 2, Noted: 0 })
        assert.equal(find('.cs-b-pm-rail [aria-selected="true"]').firstChild.textContent, 'All')
        assert.ok(find('.cs-b-pm-rail button:disabled').textContent.startsWith('Noted'))
      })
      check('All shows each kind under its name: sprites as rows, the rest as tiles', () => {
        assert.deepEqual(shown(), ['# Sprites', 'set Frog', 'set Heron', '# Backgrounds', 'NewPond', 'Cave', '# Interface', 'Hud'])
      })
      check('the pieces scroll inside a card of fixed height', () => {
        const style = dom.window.getComputedStyle(find('.cs-b-pm-art'))
        assert.equal(style.height, '420px')
        assert.equal(dom.window.getComputedStyle(find('.cs-b-pm-art-scroll')).overflowY, 'auto')
      })
      check('a sprite reads its info only once its row comes into view', () => assert.deepEqual(infos, []))

      await show(node => node.matches('.cs-b-pm-set') && node.textContent.startsWith('Frog'))
      await settle(50)
      check('a card out of the chat’s view asks nothing, even for a row in view in its grid', () => assert.deepEqual(infos, []))
      const rootOf = test => watched.find(entry => entry.node.isConnected && test(entry.node)).root
      check('the card watches the chat’s view and its rows watch its grid', () => {
        assert.equal(rootOf(isCard), null)
        assert.ok(rootOf(node => node.matches('.cs-b-pm-set')) === find('.cs-b-pm-art-scroll'), 'a row watches the grid')
        assert.ok(rootOf(node => node.matches('.cs-b-pm-tile')) === find('.cs-b-pm-art-scroll'), 'a tile watches the grid')
      })
      await show(isCard)
      await settle(50)
      const frogRow = () => [...view.node.querySelectorAll('.cs-b-pm-set')].find(node => node.textContent.startsWith('Frog'))
      check('a sprite row shows each of its animations, once, and no count', () => {
        assert.deepEqual(infos, [frog.path])
        assert.deepEqual([...frogRow().querySelectorAll('.cs-b-pm-tile')].map(node => node.textContent), ['Idle', 'Hop', 'Swim'])
        assert.equal(frogRow().querySelector('b').textContent, 'FrogNew')
      })
      check('New stays on the name’s line, the name giving way first', () => {
        const name = frogRow().querySelector('b')
        assert.equal(dom.window.getComputedStyle(name).flexWrap, 'nowrap')
        assert.equal(dom.window.getComputedStyle(name.querySelector('span')).textOverflow, 'ellipsis')
        assert.equal(dom.window.getComputedStyle(name.querySelector('i')).flexShrink, '0')
      })

      await show(() => true)
      await settle(50)
      const pictures = () => view.node.querySelectorAll('.cs-b-pm-pic canvas, .cs-b-pm-pic img').length
      check('a card in view plays its sprites and shows its pictures', () => {
        assert.equal(frogRow().querySelectorAll('canvas').length, 3)
        assert.ok(pictures() > 3)
        assert.equal(frameTimers(), 1)
      })
      top = 40
      await seen(isCard, false)
      await settle(50)
      check('a card scrolled out of the chat drops its pictures and timers and keeps its place', () => {
        assert.equal(pictures(), 0)
        assert.equal(frameTimers(), 0)
        assert.deepEqual(frogRow() && [...frogRow().querySelectorAll('.cs-b-pm-tile')].map(node => node.textContent), ['Idle', 'Hop', 'Swim'])
        assert.equal(top, 40)
      })
      await show(isCard)
      await settle(50)
      check('back in view, it plays again', () => {
        assert.equal(frogRow().querySelectorAll('canvas').length, 3)
        assert.equal(frameTimers(), 1)
        assert.equal(top, 40)
      })

      await click('Backgrounds', find('.cs-b-pm-rail'))
      check('a category shows only its own pieces, without headings, from the top', () => {
        assert.deepEqual(shown(), ['NewPond', 'Cave'])
        assert.equal(top, 0)
      })
      await click('New', find('.cs-b-pm-rail'))
      check('New shows the pieces changed since the last message', () => assert.deepEqual(shown(), ['# Sprites', 'set Frog', '# Backgrounds', 'NewPond']))

      await click('Sprites', find('.cs-b-pm-rail'))
      await show(() => true)
      await settle(50)
      await click('Hop', frogRow())
      await settle(50)
      const popup = () => find('.cs-v')
      check('clicking an animation opens the popup on that sprite and animation', () => {
        assert.equal(popup().querySelector('.cs-v-name').textContent, 'Frog Hop')
        assert.equal(popup().querySelector('.cs-v-crumb').textContent, 'Sprites / Frog')
      })
      await act(async () => popup().querySelector('.cs-b-x').click())

      await click('Idle', frogRow())
      await settle(50)
      check('another animation opens on that one', () => assert.equal(popup().querySelector('.cs-v-name').textContent, 'Frog Idle'))
      await act(async () => popup().querySelector('.cs-b-x').click())

      const heronTile = () => [...view.node.querySelectorAll('.cs-b-pm-set')].find(node => node.textContent.startsWith('Heron')).querySelector('.cs-b-pm-tile')
      check('a sprite without animations shows itself as one tile', () => assert.equal(heronTile().textContent, 'Heron'))
      await act(async () => heronTile().click())
      await settle(50)
      check('clicking it opens the popup on that piece', () => assert.equal(popup().querySelector('.cs-v-name').textContent, 'Heron'))
      await typeInto(popup().querySelector('.cs-v-input'), 'Longer neck')
      await click('Cave', popup().querySelector('.cs-v-list'))
      await settle()
      check('a Guided note stays on its own piece', () => assert.equal(popup().querySelector('.cs-v-input').value, ''))
      await click('Heron', popup().querySelector('.cs-v-list'))
      await settle()
      check('an unsaved Guided note survives inspecting another piece', () => {
        assert.equal(popup().querySelector('.cs-v-input').value, 'Longer neck')
        assert.equal(rail().Noted, 0)
      })
      await click('Save note', popup())
      await act(async () => popup().querySelector('.cs-b-x').click())
      await click('Noted', find('.cs-b-pm-rail'))
      check('Noted shows the pieces with a note, marked', () => {
        assert.equal(rail().Noted, 1)
        assert.deepEqual(shown(), ['# Sprites', 'set Heron'])
        assert.ok(find('.cs-b-pm-set b > em[aria-label="Noted"]'))
      })
      await act(async () => heronTile().click())
      await settle(50)
      await typeInto(popup().querySelector('.cs-v-input'), '')
      await click('Save note', popup())
      await act(async () => popup().querySelector('.cs-b-x').click())
      const selected = () => find('.cs-b-pm-rail [aria-selected="true"]').firstChild.textContent
      check('when its last note goes, Noted gives way to All', () => {
        assert.equal(selected(), 'All')
        assert.equal(rail().Noted, 0)
      })
      const caveTile = () => [...view.node.querySelectorAll('.cs-b-pm-tile')].find(node => node.textContent === 'Cave')
      await act(async () => caveTile().click())
      await settle(50)
      await typeInto(popup().querySelector('.cs-v-input'), 'Darker')
      await click('Save note', popup())
      await act(async () => popup().querySelector('.cs-b-x').click())
      check('a later note elsewhere leaves All selected', () => {
        assert.equal(selected(), 'All')
        assert.ok(caveTile())
      })
      await view.close()
      globalThis.setInterval = realSetInterval
      globalThis.clearInterval = realClearInterval
      delete globalThis.IntersectionObserver
    }
  },
  {
    name: 'page-build-report-images',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, key, mount, page, scenario, settle }) => {
      const game = 'fff666fff666'
      const projectRoot = '/home/u/games/TinkerShop'
      const player = `${projectRoot}/assets/sprites/workshop_player.png`
      const room = `${projectRoot}/assets/backgrounds/workshop.png`
      const cover = `${projectRoot}/cover.png`
      const report = (id, timestamp, changes) => ({
        role: 'assistant', content: '', timestamp, tool_calls: [{
          id, function: { name: 'chromatic_build_report', arguments: JSON.stringify({ title: 'Tinker Shop', changes }) }
        }]
      })
      const roomChange = [{ kind: 'changed', text: 'Workshop room', asset: `file://${room}` }]
      const playerChange = { kind: 'changed', text: 'Workshop player', asset: player }
      const reportResult = reportedAt => ({ ok: true, reportedAt, report: { title: 'Tinker Shop', changes: roomChange } })

      buildScenario({ selected: game })
      scenario.games = answered({ games: [{ id: game, title: 'Tinker Shop', source: true, projectRoot, kind: 'gbstudio', state: 'ready',
        rom: null, webExport: true, thumb: null, chat: null, error: null, session: { storedId: 'st-tinker' } }],
      device: { hardwareEnabled: false, skipped: true } })
      scenario.byMethod['session.resume'] = params => ({ session_id: `rt-of-${params.session_id}`, running: false, messages: params.omit_messages ? [] : [
        { role: 'user', content: 'Make the shop and its player.', timestamp: 1000 },
        report('r1', 1001, [{ kind: 'added', text: 'Workshop player', asset: 'assets/sprites/workshop_player.png' },
          { kind: 'added', text: 'Workshop room', asset: `file://${room}` }]),
        { role: 'tool', tool_call_id: 'r1', timestamp: 1005 },
        { role: 'assistant', content: 'The shop is ready.', timestamp: 1010 },
        { role: 'user', content: 'Edit the workshop room.', timestamp: 2000 },
        { role: 'assistant', content: '', timestamp: 2001, tool_calls: [{ id: 'r2', function: {
          name: 'tool_call', arguments: JSON.stringify({ calls: [{
            name: 'chromatic_build_report', arguments: { title: 'Tinker Shop', changes: [...roomChange, playerChange] }
          }] })
        } }] },
        { role: 'tool', tool_call_id: 'r2', tool_name: 'chromatic_build_report', timestamp: 2007, content: JSON.stringify({ ...reportResult(2_005_001.625),
          report: { title: 'Tinker Shop', changes: [...roomChange, playerChange] } }) },
        { role: 'assistant', content: `Made the changes.\nMEDIA:${cover}`, timestamp: 2010 }
      ] })

      const history = [
        { id: '10', at: 1_004_000 }, { id: '11', at: 1_900_000 }, { id: '12', at: 2_004_000 },
        { id: '13', at: 2_006_000 }, { id: '14', at: 2_200_000, current: true }
      ]
      const playerHistory = [{ id: '21', at: 1_004_000 }, { id: '22', at: 2_003_000 }, { id: '23', at: 2_200_000, current: true }]
      const kind = path => path === player ? 'sprite' : path === room ? 'background' : 'cover'
      const imageUrl = (path, id) => `data:image/png;base64,${Buffer.from(`${path}#${id}`).toString('base64')}`
      scenario.byMethod['plugin.hermretro.asset'] = ({ path, root, version, at }) => {
        assert.equal(root, projectRoot)
        assert.ok([player, room, cover].includes(path))
        const versions = path === room ? history : path === player ? playerHistory : []
        const live = versions.at(-1)
        const entry = version ? versions.find(item => item.id === version) : at ? versions.findLast(item => item.at <= at) : live
        const dataUrl = imageUrl(path, entry?.id ?? '1')

        return { ok: true, path, name: path.split('/').at(-1), kind: kind(path), width: 16, height: 16, dataUrl,
          versionId: entry?.id ?? '1', earlier: Boolean(entry && entry !== live) }
      }
      scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => ({ ok: true, path, kind: kind(path),
        versions: path === room ? history.map(entry => ({ ...entry, file: `/kept/${entry.id}.png` })) : [] })
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [
        { path: player, name: 'Player', kind: 'sprite', modifiedAt: 1 }, { path: room, name: 'Workshop', kind: 'background', modifiedAt: 1 }
      ] })

      // jsdom needs a stand-in for decoding images and drawing the popup's stage.
      const imagePrototype = dom.window.HTMLImageElement.prototype
      const imageSrc = Object.getOwnPropertyDescriptor(imagePrototype, 'src')
      Object.defineProperties(imagePrototype, {
        src: { ...imageSrc, set(value) { imageSrc.set.call(this, value); queueMicrotask(() => this.onload?.()) } },
        naturalWidth: { get: () => 16 },
        naturalHeight: { get: () => 16 }
      })
      dom.window.HTMLCanvasElement.prototype.getContext = function () {
        return {
          clearRect() {},
          drawImage: image => { this.dataset.imageSrc = image.src },
          getImageData: () => ({ data: [] })
        }
      }

      const view = await mount(page)
      await settle()
      const cards = view.node.querySelectorAll('.cs-b-bc')
      assert.equal(cards.length, 2)
      check('the result shows each edited picture beside what it replaced, with Details closed', () => {
        assert.equal(cards[1].querySelectorAll('.cs-b-bc-info .cs-b-ba').length, 2)
        assert.ok(cards[1].querySelector('button[aria-label="Look closer at before version of workshop.png"]'))
        assert.ok(cards[1].querySelector('button[aria-label="Look closer at before version of workshop_player.png"]'))
        assert.ok(cards[1].querySelector('.cs-b-bc-details') === null, 'the second card has no report details')
      })
      for (const card of cards) {
        await click('Details', card)
      }
      const dialog = () => view.node.querySelector('[role="dialog"]')
      const thumbnail = (card, label) => {
        const area = label.includes('version of') ? card : card.querySelector('.cs-b-bc-changes')
        return area?.querySelector(`button[aria-label="${label}"]`)
      }
      const open = async (card, label) => {
        const opener = thumbnail(card, label)
        assert.ok(opener, label)
        await act(async () => opener.click())
        await settle()
      }
      const close = () => key('keydown', 'Escape', dialog())
      const shownPath = () => dialog()?.querySelector('.cs-v-name')?.title
      const stageImage = () => dialog()?.querySelector('.cs-v-canvas canvas')?.dataset.imageSrc
      const roomLabel = 'Look closer at workshop.png'

      check('each report thumbnail shows the room at the report time', () => {
        assert.equal(thumbnail(cards[0], roomLabel).querySelector('img').src, imageUrl(room, '10'))
        assert.equal(thumbnail(cards[1], roomLabel).querySelector('img').src, imageUrl(room, '12'))
      })

      await open(cards[0], 'Look closer at workshop_player.png')
      check('a report-only turn opens the player thumbnail', () => assert.equal(shownPath(), player))
      await key('keydown', 'ArrowRight', dialog())
      check('the popup steps to the other report image at the report time', () => {
        assert.equal(shownPath(), room)
        assert.equal(stageImage(), imageUrl(room, '10'))
      })
      await close()
      await open(cards[0], roomLabel)
      check('the second thumbnail of a report-only turn opens the room', () => assert.equal(shownPath(), room))
      await close()

      await open(cards[1], roomLabel)
      check('the report thumbnail opens the room at the version on the card', () => {
        assert.equal(shownPath(), room)
        assert.equal(stageImage(), imageUrl(room, '12'))
      })
      await close()

      for (const [label, version] of [['before', '11'], ['after', '13']]) {
        await open(cards[1], `Look closer at ${label} version of workshop.png`)
        check(`the ${label} image opens the room at its version`, () => {
          assert.equal(shownPath(), room)
          assert.equal(stageImage(), imageUrl(room, version))
        })
        await close()
      }

      await open(cards[1], 'Look closer at after version of workshop_player.png')
      check('the second comparison opens at the end-of-turn version', () => {
        assert.equal(shownPath(), player)
        assert.equal(stageImage(), imageUrl(player, '22'))
      })
      await close()

      const session_id = 'rt-of-st-tinker'
      await act(async () => {
        emit({ type: 'message.start', session_id })
        emit({ type: 'tool.complete', session_id, payload: {
          tool_id: 'late-report', name: 'chromatic_build_report',
          result: reportResult(2_005_002.625)
        } })
        emit({ type: 'message.complete', session_id, payload: { text: 'The delayed report is ready.' } })
      })
      await settle()
      const liveCard = [...view.node.querySelectorAll('.cs-b-bc')].at(-1)
      await click('Details', liveCard)
      check('a delayed completion shows the image from the Hermes report time', () => {
        assert.equal(thumbnail(liveCard, roomLabel).querySelector('img').src, imageUrl(room, '12'))
      })
      await open(liveCard, roomLabel)
      check('the delayed report opens the same image shown on the card', () => assert.equal(stageImage(), imageUrl(room, '12')))
      await close()

      await open(cards[1], 'Look closer at before version of workshop.png')
      await key('keydown', 'n', dialog())
      check('an earlier version shows, but cannot be changed', () => {
        assert.equal(dialog().querySelector('.cs-v-input').disabled, true)
        assert.ok(dom.window.document.activeElement !== dialog().querySelector('.cs-v-input'))
        assert.ok(!dialog().querySelector('.cs-v-keys').textContent.includes('Change'))
      })
      await close()

      await view.close()
    }
  }
])
