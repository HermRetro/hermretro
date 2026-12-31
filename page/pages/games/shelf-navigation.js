import { useLayoutEffect, useRef } from '#sdk'

function actionOf(button) {
  if (button?.closest?.('.caret, .cs-gmenu')) return '.caret'
  if (button?.closest?.('.main')) return '.main'
  const secondary = button?.closest?.('[data-shelf-action]')?.dataset.shelfAction
  if (secondary === 'edit' || secondary === 'share') return '[data-shelf-action=' + secondary + ']'
  return '.cs-cart'
}

const focusable = '.cs-cart:not(:disabled), .main:not(:disabled), .caret:not(:disabled)'
const requested = new WeakMap()

function availableButton(card, action) {
  return card.querySelector(action + ':not(:disabled)') ?? card.querySelector(focusable)
}

// Only shelf shortcuts carry a preferred action. Tab should still enter at the first button.
function focusCard(card, action) {
  const button = availableButton(card, action)
  if (!button) requested.set(card, action)
  const target = button ?? card
  target.focus({ preventScroll: true })
}

export function focusAfterMount(card) {
  const action = requested.get(card) ?? '.cs-cart'
  requested.delete(card)
  availableButton(card, action)?.focus({ preventScroll: true })
}

function move(event) {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
  const from = event.target.closest?.('[data-shelf-id]')
  if (!from || !event.currentTarget.contains(from) || event.target.closest('.cs-gmenu, [role=dialog]')) return
  const by = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -1, ArrowDown: 1 }
  const key = event.key
  if (!by[key] && key !== 'Home' && key !== 'End') return
  const cards = [...event.currentTarget.querySelectorAll('[data-shelf-id]')]
  const at = cards.indexOf(from)
  let next = key === 'Home' ? 0 : key === 'End' ? cards.length - 1 : at + by[key]
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const direction = by[key]
    const row = from.getBoundingClientRect()
    // Read only the intervening cards. Grid columns change with the window and the section.
    while (cards[next] && cards[next].getBoundingClientRect().top === row.top) next += direction
    let closest = cards[next]?.getBoundingClientRect()
    while (closest && cards[next + direction]) {
      const candidate = cards[next + direction].getBoundingClientRect()
      if (candidate.top !== closest.top || Math.abs(candidate.left - row.left) >= Math.abs(closest.left - row.left)) break
      next += direction
      closest = candidate
    }
  }
  event.preventDefault()
  const target = cards[next]
  if (!target) return
  focusCard(target, actionOf(event.target))
  target.scrollIntoView?.({ block: 'nearest' })
}

// Cards stay in document order within the two grids. Find the first visible row without
// measuring the whole library. Only read when scrolling ends or the page is being left.
function remember(scroller, library) {
  const scroll = scroller.scrollTop
  if (!scroll) return { scroll }
  const cards = library.querySelectorAll('[data-shelf-id]')
  const top = scroller.getBoundingClientRect().top
  const header = scroller.querySelector('.cs-top')?.getBoundingClientRect().bottom ?? top
  let low = 0
  let high = cards.length
  while (low < high) {
    const mid = (low + high) >>> 1
    if (cards[mid].getBoundingClientRect().bottom > header) high = mid
    else low = mid + 1
  }
  const anchor = cards[low]
  return { scroll, id: anchor?.dataset.shelfId, offset: (anchor?.getBoundingClientRect().top ?? top) - top }
}

function restore(scroller, library, place) {
  if (!place) return
  const anchor = place.id && [...library.querySelectorAll('[data-shelf-id]')].find(card => card.dataset.shelfId === place.id)
  scroller.scrollTop = anchor
    ? scroller.scrollTop + anchor.getBoundingClientRect().top - scroller.getBoundingClientRect().top - place.offset
    : place.scroll
}

export function useShelfNavigation(visit, shown, options, available) {
  const root = useRef(null)
  const position = useRef(null)
  const focused = useRef(null)
  const onFocus = event => {
    const card = event.target.closest?.('[data-shelf-id]')
    focused.current = card && event.currentTarget.contains(card)
      ? { id: card.dataset.shelfId, action: actionOf(event.target), button: event.target } : null
  }

  const onBlur = event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) focused.current = null
  }

  useLayoutEffect(() => {
    const library = root.current
    const scroller = library?.closest('.cs-studio-scroll')
    if (!available || !scroller) return
    restore(scroller, library, visit.place)
    const settled = () => { position.current = remember(scroller, library) }
    const moving = () => { position.current = null }
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
      if (position.current?.id) restore(scroller, library, position.current)
    }) : null
    resize?.observe(scroller)
    scroller.addEventListener('scroll', moving, { passive: true })
    scroller.addEventListener('scrollend', settled)
    return () => {
      resize?.disconnect()
      scroller.removeEventListener('scroll', moving)
      scroller.removeEventListener('scrollend', settled)
      visit.place = position.current ?? remember(scroller, library)
      position.current = null
      scroller.scrollTop = 0
    }
  }, [available, visit])

  const previous = useRef(shown)
  useLayoutEffect(() => {
    const library = root.current
    const scroller = library?.closest('.cs-studio-scroll')
    const before = previous.current
    previous.current = shown
    if (!available || !scroller) return
    // Follow the same cartridge through refreshes, never through an intentional search or sort.
    if (options !== visit.options) {
      position.current = null
      if (scroller.scrollTop) library.querySelector('.cs-library-tools')?.scrollIntoView?.({ block: 'nearest' })
    } else if (position.current && before !== shown) {
      restore(scroller, library, position.current)
    }
    const last = focused.current
    if (!last || last.button.isConnected || document.activeElement !== document.body || document.querySelector('[role=dialog]')) return
    const cards = library.querySelectorAll('[data-shelf-id]')
    const index = before.findIndex(game => game.id === last.id)
    const target = [...cards].find(card => card.dataset.shelfId === last.id) ?? cards[Math.min(index, cards.length - 1)]
    if (target) focusCard(target, last.action)
    else library.querySelector('input[type=search]')?.focus()
  }, [available, shown, options, visit])

  return { root, move, onFocus, onBlur }
}
