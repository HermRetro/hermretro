import assert from 'node:assert/strict'
import { gamesStudio, libraryGames } from '../../games-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'games-library-visit',
    body: async helpers => {
      const { act, answered, check, click, dom, key, scenario, tab, typeInto } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const doc = dom.window.document
      const [comet, robo, ace, orbit] = games
      const library = [
        { ...comet, displayTitle: 'Comète 10' }, robo, ace, { ...orbit, section: 'downloaded', source: false },
        { ...comet, id: 'bbb444bbb444', displayTitle: 'Comète 2', state: 'unchecked', webExport: false, rom: null }
      ]
      const shelf = games => answered({ games, unavailable: [], pending: [], gamesDir: '/games' })
      scenario.games = shelf(library)
      await studio.rerender()
      const find = selector => studio.node.querySelector(selector)
      const titles = () => [...studio.node.querySelectorAll('[data-shelf-id] h3')].map(node => node.textContent)
      const search = () => find('input[aria-label="Search games"]')
      const select = async (name, value) => act(async () => {
        const select = find('select[aria-label="' + name + ' games"]')
        select.value = value
        select.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
      })
      const first = () => find('[data-shelf-id] .cs-cart')
      const calls = scenario.calls.length
      await select('Sort', 'az')
      check('numeric title sort respects the two sections', () => assert.deepEqual(titles(), ['Ace Arena', 'Comète 2', 'Comète 10', 'Robo Run', 'Old Orbit']))
      await typeInto(search(), '  COMETE   shooter ')
      check('mixed-case search matches accents and genres without extra requests', () => {
        assert.deepEqual(titles(), ['Comète 2', 'Comète 10'])
        assert.equal(scenario.calls.length, calls)
        assert.equal(find('.cs-library-count').textContent, '2 / 5')
      })
      await select('Filter', 'ready')
      assert.deepEqual(titles(), ['Comète 10'])
      await select('Filter', 'unchecked')
      assert.deepEqual(titles(), ['Comète 2'])
      await typeInto(search(), 'absent')
      assert.ok(studio.node.textContent.includes('No matching games'))
      assert.ok(!find('.cs-empty'))
      await key('keydown', 'Escape', search())
      assert.deepEqual(titles(), ['Comète 2'])
      await select('Filter', 'downloaded')
      assert.deepEqual(titles(), ['Old Orbit'])
      await select('Filter', 'attention')
      check('unfinished games keep their own recovery actions', () => {
        assert.deepEqual(titles(), ['Ace Arena', 'Robo Run', 'Old Orbit'])
        assert.equal(find('.cs-gcard .main').textContent, 'Build')
        assert.equal(find('[data-shelf-id="' + robo.id + '"] .main').textContent, 'Fix in chat')
      })
      await click('Clear filters')
      await select('Sort', 'za')
      await act(async () => find('.cs-gcard .main').focus())
      await key('keydown', 'ArrowRight', doc.activeElement)
      assert.equal(doc.activeElement.closest('article').dataset.shelfId, comet.id)
      await key('keydown', 'End', doc.activeElement)
      assert.equal(doc.activeElement.closest('article').dataset.shelfId, orbit.id)
      await key('keydown', 'Home', doc.activeElement)
      assert.equal(doc.activeElement.closest('article').dataset.shelfId, robo.id)
      await act(async () => find('[data-shelf-id] .caret').click())
      const menu = find('.cs-gmenu')
      await key('keydown', 'End', doc.activeElement)
      assert.ok(doc.activeElement === [...menu.querySelectorAll('button:not(:disabled)')].at(-1), 'focus reaches the last action')
      let desktopEscape = false
      const desktop = event => { desktopEscape = true; event.preventDefault() }
      doc.addEventListener('keydown', desktop)
      await key('keydown', 'Escape', doc.activeElement)
      doc.removeEventListener('keydown', desktop)
      check('End stays in the menu and Escape restores focus before Desktop handles the key', () => {
        assert.equal(desktopEscape, false)
        assert.ok(!find('.cs-gmenu'))
        assert.ok(doc.activeElement === find('[data-shelf-id] .caret'), 'focus returns to More')
      })
      await typeInto(search(), 'dodge')
      await select('Filter', 'mine')
      const scroll = find('.cs-studio-scroll')
      scroll.scrollTop = 522
      await act(async () => first().click())
      await tab('Games')
      check('Play and return restores the query, filters, sort order and scroll position', () => {
        assert.equal(search().value, 'dodge')
        assert.equal(find('[aria-label="Filter games"]').value, 'mine')
        assert.equal(find('[aria-label="Sort games"]').value, 'za')
        assert.deepEqual(titles(), ['Comète 10', 'Comète 2'])
        assert.equal(scroll.scrollTop, 522)
      })
      await click('Clear filters')
      let attempts = 0
      scenario.games = { ...shelf([comet]), isError: true, error: new Error('Disconnected'), refetch: () => { attempts++ } }
      await studio.rerender()
      await click('Retry')
      assert.equal(attempts, 1)
      assert.deepEqual(titles(), ['Comet Drift'])
      scenario.games = { ...shelf([]), data: { games: [], unavailable: [comet.id], gamesDir: '/games' }, refetch: () => { attempts++ } }
      await studio.rerender()
      await click('Retry')
      check('a partial read keeps Retry and the games folder even when no cards loaded', () => {
        assert.equal(attempts, 2)
        assert.ok(find('.cs-gfolder'))
        assert.equal(find('.cs-missing-games').textContent, 'Comet Drift')
        assert.ok(!find('[data-shelf-id]'))
        assert.equal(scenario.queries.findLast(q => q.key === 'gameUpdates').enabled, false)
        assert.ok(!find('.cs-empty'))
      })
      const unreadable = scenario.games
      scenario.games = { ...shelf([]), refetch: () => { attempts++ } }
      await studio.rerender()
      await act(async () => find('[aria-label="Refresh games"]').click())
      assert.equal(attempts, 3)
      scenario.games = unreadable
      await studio.rerender()
      check('a confirmed removal forgets the name even if that ID later becomes unreadable', () => {
        assert.ok(!find('.cs-missing-games'))
      })
      scenario.games = shelf([{ ...comet, install: { local: true } }])
      await studio.rerender()
      check('local imports do not schedule remote update checks', () => {
        assert.equal(scenario.queries.findLast(q => q.key === 'gameUpdates').enabled, false)
      })
      await studio.close()
    }
  },
  {
    name: 'games-library-refresh',
    body: async helpers => {
      const { act, answered, check, click, dom, scenario, typeInto } = helpers
      const { games, studio } = await gamesStudio(helpers)
      const doc = dom.window.document
      const scroller = studio.node.querySelector('.cs-studio-scroll')
      const cards = () => [...studio.node.querySelectorAll('[data-shelf-id]')]
      const [first, second, third, fourth] = games
      const load = async (games, unavailable = []) => {
        scenario.games = answered({ games, unavailable })
        await studio.rerender()
      }
      // Give the DOM harness a responsive grid. Inserting a game above the viewport
      // moves the anchor by a different amount depending on the number of columns.
      let columns = 1
      for (const card of cards()) {
        card.getBoundingClientRect = () => {
          const list = cards()
          const index = list.indexOf(card)
          const top = Math.floor(index / columns) * 100 - scroller.scrollTop
          return { top, bottom: top + 100, left: (index % columns) * 80 }
        }
      }
      const settleScroll = top => {
        scroller.scrollTop = top
        scroller.dispatchEvent(new dom.window.Event('scroll'))
        scroller.dispatchEvent(new dom.window.Event('scrollend'))
      }
      const button = cards()[2].querySelector('.caret')
      await act(async () => button.focus())
      settleScroll(210)
      await load([fourth, first, second, third])
      check('a refresh preserves the first visible game and focused control', () => {
        assert.equal(scroller.scrollTop, 310)
        assert.ok(doc.activeElement === button)
      })
      columns = 2
      settleScroll(110)
      await load([second, third, first, fourth])
      check('after a resize, the next refresh follows the new first visible cartridge', () => {
        assert.equal(scroller.scrollTop, 10)
      })
      await load([second, first, fourth], [third.id])
      check('when a focused cartridge disappears its adjacent action receives focus', () => {
        assert.ok(doc.activeElement === cards()[1].querySelector('.caret'))
        assert.equal(studio.node.querySelector('.cs-missing-games').textContent, third.title)
      })
      await click('Add game')
      await click('Download from GitHub', doc.querySelector('.cs-download'))
      const field = doc.querySelector('[aria-label="Game link"]')
      await typeInto(field, 'example/unfinished')
      await load([], [first.id, second.id, fourth.id])
      await load(games)
      check('an unreadable shelf and recovery leave a pending download review intact', () => {
        assert.ok(doc.querySelector('[aria-label="Game link"]') === field)
        assert.equal(field.value, 'example/unfinished')
      })
      await studio.close()
    }
  },
  {
    name: 'large-games-library',
    body: async ({ act, answered, buildScenario, check, dom, key, mount, page, scenario, typeInto }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const observers = new Map()
      globalThis.IntersectionObserver = class {
        constructor(callback, options) {
          this.root = options.root
          this.nodes = new Set()
          this.callback = callback
          observers.set(options.rootMargin, this)
        }
        observe(node) { this.nodes.add(node) }
        unobserve(node) { this.nodes.delete(node) }
        disconnect() { this.nodes.clear() }
      }
      const [sample] = libraryGames(1000)
      const games = Array.from({ length: 500 }, (_, i) => ({ ...sample, id: 'g' + i, title: 'Game ' + i + (i < 33 ? ' amber' : '') + (i < 32 ? ' glow' : ''), imageVersion: 'v' + i }))
      scenario.games = answered({ games })
      const studio = await mount(page)
      const doc = dom.window.document
      const cards = () => [...studio.node.querySelectorAll('[data-shelf-id]')]
      const visible = async (observer, targets, isIntersecting) => act(async () => observer.callback(targets.map(target => ({ target, isIntersecting }))))
      const near = observers.get('480px 0px')
      await visible(near, cards().slice(0, 12), true)
      const pictures = observers.get('0px')
      check('only nearby cards have live controls or query observers in a 500-game library', () => {
        assert.equal(cards().length, 500)
        assert.equal(near.nodes.size, 500)
        assert.ok(near.root === studio.node.querySelector('.cs-studio-scroll'), 'preload margin uses the scrolling panel')
        assert.equal(pictures.root, null)
        assert.equal(pictures.nodes.size, 12)
        assert.equal(studio.node.querySelectorAll('.cs-gcard .cs-split').length, 12)
      })
      await visible(pictures, [...pictures.nodes].slice(0, 5), true)
      check('the lookahead does not fetch artwork', () => {
        const enabled = scenario.queries.filter(q => q.key === 'gameImage' && q.enabled)
        assert.equal(new Set(enabled.map(q => q.queryKey[3])).size, 5)
        assert.equal(enabled[0].staleTime, Infinity)
        assert.equal(enabled[0].gcTime, 5 * 60_000)
      })
      const search = studio.node.querySelector('input[aria-label="Search games"]')
      const renders = () => scenario.queries.filter(q => q.key === 'gameImage').length
      const before = renders()
      for (const text of ['amb', 'amber', 'amber gl', 'amber', 'glow', 'amber glow']) {
        await typeInto(search, text)
        assert.equal(cards().length, text.includes('g') ? 32 : 33)
      }
      check('typing across 32 and 33 matches keeps unchanged cards and observers in place', () => {
        assert.equal(renders(), before)
        assert.equal(near.nodes.size, 32)
        assert.equal(pictures.nodes.size, 12)
      })
      await typeInto(search, '')
      assert.equal(near.nodes.size, 500)
      const first = cards()[0].querySelector('.cs-cart')
      await act(async () => first.focus())
      await key('keydown', 'End', first)
      check('the keyboard reaches and activates a distant card without scrolling through the others', () => {
        assert.ok(doc.activeElement === cards()[499].querySelector('.cs-cart'))
        assert.equal(pictures.nodes.size, 13)
      })
      for (const action of ['.caret', '.main', '[data-shelf-action=edit]', '[data-shelf-action=share]']) {
        await act(async () => cards()[0].querySelector(action).focus())
        assert.equal(pictures.nodes.size, 12)
        await key('keydown', 'End', doc.activeElement)
        assert.ok(doc.activeElement === cards()[499].querySelector(action), 'End follows ' + action)
      }
      await visible(near, cards().slice(0, 12), false)
      assert.equal(pictures.nodes.size, 1)
      await key('keydown', 'Home', doc.activeElement)
      check('jumping to a parked cartridge keeps the action in either direction', () => {
        assert.ok(doc.activeElement === cards()[0].querySelector('[data-shelf-action=share]'))
        assert.equal(observers.get('0px').nodes.size, 1)
      })
      await act(async () => search.focus())
      await typeInto(search, 'game 499')
      assert.equal(cards().length, 1)
      assert.equal(near.nodes.size, 1)
      await visible(near, cards(), true)
      assert.equal(observers.get('0px').nodes.size, 1)
      await studio.close()
      assert.equal(observers.get('0px').nodes.size, 0)
      assert.equal(near.nodes.size, 0)
      delete globalThis.IntersectionObserver
    }
  }
])
