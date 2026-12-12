const TURN_PARTS = '.cs-b-user, .cs-b-her > *, .cs-b-bc > *'
// How much of a turn stays in view when a place kept in it is further down than the turn now reaches.
const TURN_FOOT = 64

function firstVisibleTurn(turns, top) {
  for (let index = 0; index < turns.length; index += 1) {
    const box = turns[index].getBoundingClientRect()

    if (box.bottom > top) {
      return { index, node: turns[index], box }
    }
  }

  return null
}

function placeFromTurns(turns, found, top, bottom) {
  if (!found) {
    return null
  }

  let startNode = null
  let startTop = 0
  let acrossNode = null
  let acrossTop = 0

  for (let i = found.index; i < Math.min(turns.length, found.index + 2); i += 1) {
    for (const part of turns[i].querySelectorAll(TURN_PARTS)) {
      const box = part.getBoundingClientRect()

      if (!startNode && box.top >= top && box.top < bottom) {
        startNode = part
        startTop = box.top
      }

      if (box.top < top && box.bottom > top) {
        acrossNode = part
        acrossTop = box.top
      }
    }
  }

  if (startNode) {
    return { node: startNode, offset: startTop - top }
  }

  if (acrossNode) {
    return { node: acrossNode, offset: acrossTop - top }
  }

  return { node: found.node, offset: found.box.top - top }
}

/** The first part of the turn that starts in the view, so that what loads above it, in its own turn too, moves it.
 *  Never something under the view: what moves that is not what the user reads. */
export function readingPlace(element) {
  const { top, bottom } = element.getBoundingClientRect()
  const turns = element.querySelectorAll('[data-turn]')

  return placeFromTurns(turns, firstVisibleTurn(turns, top), top, bottom)
}

// Stored conversation → where its reader left it: the turn at the top of the view, and how far into that turn the
// view began (negative when the turn began inside the view). A turn's parts come and go, so the place is the turn's.
const places = new Map()

/** Nothing while they follow its end. */
export function keepPlace(stored, element, following) {
  if (following) {
    places.delete(stored)
    return
  }

  const { top } = element.getBoundingClientRect()
  const found = firstVisibleTurn(element.querySelectorAll('[data-turn]'), top)

  if (stored && found) {
    places.set(stored, { turn: found.node.dataset.turn, into: top - found.box.top })
  } else {
    places.delete(stored)
  }
}

/** Updates both the kept reading anchor and saved turn position in one DOM scan. */
export function trackScrollPlace(stored, element, following) {
  if (following) {
    places.delete(stored)
    return null
  }

  const { top, bottom } = element.getBoundingClientRect()
  const turns = element.querySelectorAll('[data-turn]')
  const found = firstVisibleTurn(turns, top)

  if (stored && found) {
    places.set(stored, { turn: found.node.dataset.turn, into: top - found.box.top })
  } else {
    places.delete(stored)
  }

  return placeFromTurns(turns, found, top, bottom)
}

export function placeLimit(stored, turns, page) {
  const index = turns.findIndex(turn => turn.key === places.get(stored)?.turn)

  return index === -1 ? null : Math.max(page, turns.length - index)
}

export function returnToPlace(stored, element) {
  const place = places.get(stored)
  const turn = place && [...element.querySelectorAll('[data-turn]')].find(node => node.dataset.turn === place.turn)

  if (turn) {
    const box = turn.getBoundingClientRect()

    element.scrollTop += box.top - element.getBoundingClientRect().top + Math.min(place.into, Math.max(0, box.bottom - box.top - TURN_FOOT))
  }
}

/** Whether `items` is one message sent from this page a moment ago: the send that brought an empty conversation's
 *  transcript on screen, whose message comes in like any other that arrives. */
export function firstSend(items, now = Date.now()) {
  return items?.length === 1 && Boolean(items[0].submission) && now - items[0].at < 1_000
}

export function settleEntries(element) {
  for (const animation of element?.getAnimations?.({ subtree: true }) ?? []) {
    if (animation.animationName === 'cs-b-in') {
      animation.finish()
    }
  }
}
