import {
  Button,
  Codicon,
  jsx,
  jsxs,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useValue
} from '#sdk'
import { resumeBuildChat } from '#pages/build/chat/actions.js'
import { BUILD_HELPER_PANEL } from '#pages/build/chat/store.js'
import { waitingMessages } from '#pages/build/chat/reducer.js'
import { automaticReplies, queuedReplies } from '#pages/build/chat/queue.js'
import { QueuedReply } from './queued-reply.jsx'
import { useUpdating } from '#areas/update/index.js'
import { InlinePlayer } from '#pages/build/player/inline-player.js'
import { canPlayInBuild, PlayCard } from '#pages/build/player/play-card.js'
import { OpenAsset } from '#pages/build/viewer/stage.js'
import { AGENT } from '#core/ids.js'
import { AssetGame } from '#pages/build/assets/cache.js'
import { findHelper, helperGroups } from './helpers/helper-groups.js'
import { HelperProviders, useHelperProviders } from './helpers/helper-provider.js'
import { firstSend, placeLimit, readingPlace, returnToPlace, settleEntries, trackScrollPlace } from './reading-place.js'
import { TurnMemo } from './turn-view.js'
import { buildHistory, deriveTurns, playtestFor, turnBuilt } from './turns.js'
import { FOLD } from './worked.js'
import { PlanView } from '#pages/build/plan/plan-view.js'

const TURN_PAGE = 40
const atEnd = element => element.scrollHeight - element.scrollTop - element.clientHeight < 64

function sameValue(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  if (Array.isArray(a)) return a.length === b.length && a.every((item, index) => sameValue(item, b[index]))
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every(key => Object.hasOwn(b, key) && sameValue(a[key], b[key]))
}

export function Transcript({ ctx, chat, contributions, stored, game, hardwareOn, playerOpen, onPlay, onClosePlayer, onFrame, onSend, empty, focusTurn = null, onFocusHandled, turns: passedTurns = null, turnBuilds: passedBuilds = null }) {
  const plan = useContext(PlanView)
  const items = chat?.items ?? []
  const busy = Boolean(chat?.busy)
  const derivedTurns = useMemo(() => (passedTurns ? null : deriveTurns(items, busy)), [passedTurns, items, busy])
  const turns = passedTurns ?? derivedTurns
  // Each turn's build (#n), the same object while it is unchanged so finished turns do not re-render.
  const buildCache = useRef(new Map())
  const builds = useMemo(() => {
    const byIndex = new Map()
    const history = passedBuilds ?? buildHistory(turns)
    for (const build of history) {
      const known = buildCache.current.get(build.key)
      const kept = known && sameValue(known, build) ? known : build
      buildCache.current.set(build.key, kept)
      byIndex.set(build.index, kept)
    }
    return byIndex
  }, [turns, passedBuilds])
  // Each turn's helpers, the same object while they are unchanged so other turns do not re-render.
  const helperCache = useRef(new Map())
  const helpers = useMemo(() => {
    const byTurn = new Map()
    for (const [key, bundle] of helperGroups(turns, chat?.helpers)) {
      const known = helperCache.current.get(key)
      const kept = known && sameValue(known, bundle) ? known : bundle
      helperCache.current.set(key, kept)
      byTurn.set(key, kept)
    }
    return byTurn
  }, [turns, chat?.helpers])
  // The helper whose panel is open: one row, given only to its turn.
  const panel = useValue(BUILD_HELPER_PANEL)
  const pickedHelper = useMemo(() => (panel?.stored === stored ? findHelper(helpers, panel) : null), [helpers, panel, stored])
  const root = useContext(AssetGame)
  const scroller = useRef(null)
  const stuck = useRef(true)
  const [behind, setBehind] = useState(false)
  const [limit, setLimit] = useState(() => placeLimit(stored, turns, TURN_PAGE) ?? TURN_PAGE)
  const returning = useRef(false)

  // A conversation starts at its end with the page size reset, or where the reader left it.
  useLayoutEffect(() => {
    const kept = placeLimit(stored, turns, TURN_PAGE)

    returning.current = kept !== null
    stuck.current = kept === null
    setLimit(kept ?? TURN_PAGE)
    setBehind(kept !== null)
  }, [stored])

  // What the conversation already held is there at once, an earlier page of it too: only what arrives comes in.
  useLayoutEffect(() => void (firstSend(items) || settleEntries(scroller.current)), [stored, limit])

  // Earlier messages load above what the user is reading: keep their place.
  const keepFromBottom = useRef(null)
  const pendingFollow = useRef(null)
  const cancelFollow = () => {
    if (pendingFollow.current != null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(pendingFollow.current)
      pendingFollow.current = null
    }
  }
  useEffect(() => cancelFollow, [])

  // Follow the conversation while the user is at the bottom; otherwise offer a jump back.
  useLayoutEffect(() => {
    const element = scroller.current
    if (!element) return
    if (returning.current) {
      cancelFollow()
      returning.current = false
      returnToPlace(stored, element)
      noteReading()
    } else if (keepFromBottom.current != null) {
      cancelFollow()
      element.scrollTop = element.scrollHeight - keepFromBottom.current
      keepFromBottom.current = null
    } else if (stuck.current) {
      if (typeof requestAnimationFrame === 'function') {
        if (pendingFollow.current == null) {
          pendingFollow.current = requestAnimationFrame(() => {
            pendingFollow.current = null
            const node = scroller.current
            if (node && stuck.current && keepFromBottom.current == null) node.scrollTop = node.scrollHeight
          })
        }
      } else {
        element.scrollTop = element.scrollHeight
      }
    } else {
      setBehind(true)
    }
  }, [items, chat?.queued, chat?.outbox, limit])

  const reading = useRef(null)
  const noteReading = () => {
    reading.current = readingPlace(scroller.current)
  }

  // As the conversation grows, follow its end while the user is there, else keep what they read where it is.
  useEffect(() => {
    const element = scroller.current
    const column = element?.firstElementChild

    if (!column || typeof ResizeObserver !== 'function') {
      return undefined
    }

    const observer = new ResizeObserver(() => {
      const kept = reading.current

      if (keepFromBottom.current != null) {
        return
      }

      if (stuck.current) {
        element.scrollTop = element.scrollHeight
      } else if (kept?.node.isConnected) {
        element.scrollTop += kept.node.getBoundingClientRect().top - element.getBoundingClientRect().top - kept.offset
        stuck.current = Boolean(kept.closing) && atEnd(element)
        setBehind(behind => behind && !stuck.current)
      }
    })

    const hold = event => {
      stuck.current = false
      reading.current = { ...event.detail, node: event.target, offset: event.target.getBoundingClientRect().top - element.getBoundingClientRect().top }
    }

    observer.observe(column)
    element.addEventListener(FOLD, hold)

    return () => {
      observer.disconnect()
      element.removeEventListener(FOLD, hold)
    }
  }, [stored])

  const onScroll = () => {
    const element = scroller.current

    if (!element) {
      return
    }

    stuck.current = atEnd(element)
    if (!stuck.current) cancelFollow()
    reading.current = trackScrollPlace(stored, element, stuck.current)

    if (stuck.current && behind) {
      setBehind(false)
    }
  }

  const jump = () => {
    const element = scroller.current

    stuck.current = true
    setBehind(false)
    element?.scrollTo?.({ behavior: 'smooth', top: element.scrollHeight })
  }

  // "Show" in the Builds menu loads earlier messages if needed, then scrolls to the turn and highlights it.
  const [highlight, setHighlight] = useState(null)

  useEffect(() => {
    if (!focusTurn) {
      return undefined
    }

    const index = turns.findIndex(turn => turn.key === focusTurn.key)

    if (index === -1) {
      return undefined
    }

    if (index < turns.length - limit) {
      setLimit(turns.length - index)

      return undefined
    }

    const node = scroller.current?.querySelector?.(`[data-turn="${focusTurn.key}"]`)

    if (!node) {
      return undefined
    }

    // Not a smooth scroll: pictures above the turn may still load on the way, and it has to end on the turn.
    onFocusHandled(null)
    stuck.current = false
    node.scrollIntoView?.({ block: 'start' })
    noteReading()
    setHighlight({ node })

    return undefined
  }, [focusTurn, limit, turns, onFocusHandled])

  useEffect(() => {
    if (!highlight) {
      return undefined
    }
    const { node } = highlight
    node.setAttribute('data-flash', 'true')

    const id = setTimeout(() => node.removeAttribute('data-flash'), 1600)

    return () => {
      clearTimeout(id)
      node.removeAttribute('data-flash')
    }
  }, [highlight])

  const open = useContext(OpenAsset)
  const openAsset = useCallback((assets, index, opener) => open({ assets, index, opener }), [open])
  const latestBuild = useMemo(() => {
    for (let index = turns.length - 1; index >= 0; index -= 1) {
      if (turnBuilt(turns[index])) {
        return index
      }
    }

    return -1
  }, [turns])
  const first = Math.max(0, turns.length - limit)
  const playtest = useMemo(() => playtestFor(turns, builds, latestBuild), [latestBuild, turns, builds])
  const lastIndex = turns.length - 1
  // The model each turn's message went to before it: a reply names its model when that changed.
  const modelBefore = useMemo(() => {
    const result = []
    let seen = null

    turns.forEach((turn, index) => {
      result[index] = seen

      if (turn.user?.model) {
        seen = { model: turn.user.model, effort: turn.user.effort ?? '' }
      }
    })

    return result
  }, [turns])
  const providerOf = useHelperProviders(chat)

  return jsx(HelperProviders.Provider, {
    value: providerOf,
    children: jsxs('div', {
    className: 'cs-b-txwrap',
    children: [
      jsx('div', {
        className: 'cs-b-tx',
        onScroll,
        ref: scroller,
        children: jsxs('div', {
          className: 'cs-b-col',
          children: [
            first > 0
              ? jsx('div', { className: 'cs-b-earlier', children: jsx(Button, {
                    onClick: () => {
                      const element = scroller.current

                      keepFromBottom.current = element ? element.scrollHeight - element.scrollTop : null
                      setLimit(value => value + TURN_PAGE)
                    },
                    size: 'sm',
                    variant: 'ghost',
                    children: `Show ${Math.min(first, TURN_PAGE)} earlier messages`
                  }) }, 'earlier')
              : null,
            !turns.length ? empty : null,
            ...turns.slice(first).map((turn, offset) => {
              const index = first + offset

              return jsx(
                TurnMemo,
                {
                  build: builds.get(index) ?? null,
                  chatBusy: busy,
                  compacting: busy && index === lastIndex && chat.activity === 'compacting',
                  ctx,
                  hardwareOn,
                  game: index === latestBuild ? game : null,
                  isLast: index === lastIndex,
                  helpers: helpers.get(turn.key) ?? null,
                  pickedHelper: helpers.get(turn.key)?.helpers.includes(pickedHelper) ? pickedHelper : null,
                  playtest: index === latestBuild ? playtest : null,
                  live: busy && index === lastIndex,
                  turnStartedAt: busy && index === lastIndex ? (chat?.turnStartedAt ?? null) : null,
                  previousModel: modelBefore[index] ?? null,
                  onClosePlayer,
                  onFrame,
                  onOpenAsset: openAsset,
                  onPlay,
                  onSend,
                  playerOpen: index === latestBuild && playerOpen,
                  root,
                  stored,
                  turn
                },
                turn.key
              )
            }),
            contributions,
            ...[...waitingMessages(chat), ...queuedReplies(chat)].map((item, index) =>
              jsx(QueuedReply, { chat, stored, item }, item.submission ?? `q${index}`)
            ),
            chat?.lost?.length && !busy ? jsx(LostTurnCard, { chat, stored }, 'lost') : null,
            // A playable game whose conversation has not built it (it was built elsewhere): play it here, once the
            // agent is not working.
            latestBuild < first && (playerOpen || canPlayInBuild(game)) && turns.length && !busy
              ? jsxs('div', {
                  className: 'cs-b-her',
                  children: [
                    jsx(PlayCard, { ...playtest, ctx, game, hardwareOn, onPlay }),
                    playerOpen
                    ? jsx(InlinePlayer, { ...playtest, delivery: null, onSend, ctx, game, note: null, onClose: onClosePlayer, onFrame, stored }, `player:${game.id}`)
                    : null
                  ]
                })
              : null,
            plan.tail
          ]
        })
      }),
      behind ? jsxs('button', { className: 'cs-b-jump', onClick: jump, type: 'button', children: [jsx(Codicon, { name: 'arrow-down', size: 12 }), 'Latest'] }) : null
    ]
  })
  })
}

/** A conversation paused because Hermes restarted in the middle of a turn: nothing runs until the user
 *  says to go on. */
function LostTurnCard({ chat, stored }) {
  const waiting = waitingMessages(chat).length + automaticReplies(chat).length
  const updating = useUpdating()

  return jsxs('div', {
    className: 'cs-b-card warn',
    children: [
      jsxs('div', { className: 'cs-row', children: [jsx(Codicon, { name: 'debug-pause', size: 14 }), jsx('b', { children: `${AGENT} stopped partway through` })] }),
      jsx('p', {
        className: 'cs-small',
        children: `Hermes restarted while ${AGENT} was working, so its last turn did not finish. What it already made is kept. ${
          waiting ? `Continue to send your ${waiting === 1 ? 'waiting message' : `${waiting} waiting messages`}.` : `Continue to have ${AGENT} pick up where it stopped.`
        }`
      }),
      chat.lostFailure ? jsx('p', { className: 'cs-small', children: chat.lostFailure }) : null,
      jsx('div', {
        className: 'cs-row',
        children: jsx(Button, { disabled: Boolean(chat.resuming || updating), onClick: () => void resumeBuildChat(stored), size: 'sm', children: chat.resuming ? 'Continuing…' : 'Continue' })
      })
    ]
  })
}
